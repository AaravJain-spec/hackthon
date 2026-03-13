require('dotenv').config();
var express = require('express');
var cors = require('cors');
var fetch = require('node-fetch');

var app = express();
app.use(cors());
app.use(express.json());

var NVIDIA_API_KEY = process.env.NVIDIA_API_KEY;
var NVIDIA_BASE_URL = process.env.NVIDIA_BASE_URL || 'https://integrate.api.nvidia.com/v1';
var MODEL = process.env.NVIDIA_MODEL || 'z-ai/glm5';

// Helper: call NVIDIA NIM API via fetch
function callNIM(systemPrompt, userMessage, extraMessages) {
  var messages = [{ role: 'system', content: systemPrompt }];
  if (extraMessages) {
    for (var i = 0; i < extraMessages.length; i++) {
      messages.push(extraMessages[i]);
    }
  }
  messages.push({ role: 'user', content: userMessage });

  var body = JSON.stringify({
    model: MODEL,
    messages: messages,
    temperature: 0.85,
    top_p: 1,
    max_tokens: 2048,
    stream: false,
    extra_body: {
      chat_template_kwargs: {
        enable_thinking: true,
        clear_thinking: true
      }
    }
  });

  return fetch(NVIDIA_BASE_URL + '/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + NVIDIA_API_KEY
    },
    body: body
  }).then(function(res) {
    return res.json();
  }).then(function(data) {
    if (data && data.choices && data.choices.length > 0 && data.choices[0].message) {
      return data.choices[0].message.content || '';
    }
    if (data && data.error) {
      throw new Error(JSON.stringify(data.error));
    }
    return '';
  });
}

// ─────────────────────────────────────────────────────────
// POST /api/lesson/generate
// ─────────────────────────────────────────────────────────
app.post('/api/lesson/generate', function(req, res) {
  var body = req.body || {};
  var topic = body.topic || 'Photosynthesis';
  var difficulty = body.difficulty || 'Beginner';

  var base = 'You are NeuroLearn AI tutor for students with ADHD, Dyslexia and visual learning preferences. Teaching level: ' + difficulty + '. Use markdown formatting. Keep it engaging and educational.';

  var stylePrompts = {
    visual: 'Explain using VISUAL style: use vivid imagery, spatial descriptions, emojis as visual anchors, color references and metaphors.',
    story: 'Explain using STORY style: create a narrative with characters that teaches the concept through their journey. Make it memorable.',
    steps: 'Explain using STEP-BY-STEP style: precise numbered steps, clear headers, include formulas or summaries at the end.',
    quiz: 'Create a QUIZ with 4 multiple-choice questions about this topic. Show correct answers inline. End with a score.'
  };

  var makePromises = [
    callNIM(base, stylePrompts.visual + ' Topic: ' + topic),
    callNIM(base, stylePrompts.story + ' Topic: ' + topic),
    callNIM(base, stylePrompts.steps + ' Topic: ' + topic),
    callNIM(base, stylePrompts.quiz + ' Topic: ' + topic)
  ];

  Promise.all(makePromises).then(function(results) {
    res.json({
      topic: topic,
      difficulty: difficulty,
      model: MODEL,
      styles: {
        visual: results[0],
        story: results[1],
        steps: results[2],
        quiz: results[3]
      }
    });
  }).catch(function(err) {
    console.error('[/api/lesson/generate]', err.message);
    res.status(500).json({ error: err.message });
  });
});

// ─────────────────────────────────────────────────────────
// POST /api/chat/studybuddy
// ─────────────────────────────────────────────────────────
app.post('/api/chat/studybuddy', function(req, res) {
  var body = req.body || {};
  var message = body.message || '';
  var history = body.history || [];
  var learningStyle = body.learningStyle || 'visual';

  var systemPrompt = 'You are NeuroLearn Study Buddy AI powered by NVIDIA NIM (model: z-ai/glm5). ' +
    'This student is a ' + learningStyle + ' learner who may have ADHD or dyslexia. ' +
    'Be warm, patient, and encouraging. Use short paragraphs, bullet points, and bold key terms (**like this**). ' +
    'Adapt explanations to their style. Always end your response with a follow-up question or a tip.';

  var historySlice = history.slice(-10);

  callNIM(systemPrompt, message, historySlice).then(function(response) {
    if (!response) response = 'I had trouble generating a response. Please try again!';
    res.json({
      response: response,
      model: MODEL,
      role: 'assistant',
      timestamp: new Date().toISOString()
    });
  }).catch(function(err) {
    console.error('[/api/chat/studybuddy]', err.message);
    res.status(500).json({ error: err.message });
  });
});

// ─────────────────────────────────────────────────────────
// POST /api/profile/analyze
// ─────────────────────────────────────────────────────────
app.post('/api/profile/analyze', function(req, res) {
  var body = req.body || {};
  var timeOnTask = body.timeOnTask || 15;
  var quizScores = body.quizScores || [];
  var responses = body.responses || [];

  var systemPrompt = 'You are a cognitive assessment AI. Respond with valid JSON only — no markdown code fences.';
  var userPrompt = 'Analyze data and return a cognitive profile as JSON.\n' +
    'Input: time_on_task=' + timeOnTask + ', quiz_scores=' + JSON.stringify(quizScores) + ', responses=' + JSON.stringify(responses) + '\n' +
    'Output exactly this JSON structure (fill realistic values):\n' +
    '{"focusPattern":{"label":"<description>","score":<0-100>,"tag":"ADHD/Normal/Hyperfocused","recommendation":"<tip>"},' +
    '"readingStyle":{"label":"<description>","score":<0-100>,"tag":"Dyslexic/Standard/Advanced","recommendation":"<tip>"},' +
    '"learningMode":{"label":"<description>","score":<0-100>,"tag":"Visual/Auditory/Kinesthetic","recommendation":"<tip>"},' +
    '"memoryRetention":{"label":"<description>","score":<0-100>,"tag":"Spaced/Bursty/Consistent","recommendation":"<tip>"},' +
    '"processingSpeed":{"label":"<description>","score":<0-100>,"tag":"Fast/Average/Slow","recommendation":"<tip>"},' +
    '"overallProfile":"<one sentence>","topRecommendations":["<rec1>","<rec2>","<rec3>"]}';

  callNIM(systemPrompt, userPrompt).then(function(raw) {
    var profile;
    try {
      profile = JSON.parse(raw);
    } catch(e) {
      var match = raw.match(/\{[\s\S]*\}/);
      try {
        profile = match ? JSON.parse(match[0]) : { raw: raw };
      } catch(e2) {
        profile = { raw: raw };
      }
    }
    res.json({ profile: profile, model: MODEL, analyzed_at: new Date().toISOString() });
  }).catch(function(err) {
    console.error('[/api/profile/analyze]', err.message);
    res.status(500).json({ error: err.message });
  });
});

// ─────────────────────────────────────────────────────────
// POST /api/focus/intervention
// ─────────────────────────────────────────────────────────
app.post('/api/focus/intervention', function(req, res) {
  var body = req.body || {};
  var focusScore = body.focusScore || 60;
  var sessionMinutes = body.sessionMinutes || 20;
  var topic = body.topic || 'current lesson';

  var systemPrompt = 'You are NeuroLearn focus coach. Give a 2-3 sentence actionable, specific focus intervention. Be encouraging.';
  var userPrompt = 'Student focus score: ' + focusScore + '%, ' + sessionMinutes + ' min into session studying "' + topic + '". What should they do right now?';

  callNIM(systemPrompt, userPrompt).then(function(suggestion) {
    res.json({
      suggestion: suggestion,
      severity: focusScore < 50 ? 'critical' : focusScore < 70 ? 'moderate' : 'mild',
      actions: focusScore < 50
        ? ['Take 5-min break', 'Drink water', 'Start fresh session']
        : ['2-min stretch', 'Switch to quiz mode', 'Reduce chunk size'],
      model: MODEL
    });
  }).catch(function(err) {
    console.error('[/api/focus/intervention]', err.message);
    res.status(500).json({ error: err.message });
  });
});

// Health check
app.get('/api/health', function(req, res) {
  res.json({
    status: 'ok',
    service: 'NeuroLearn Backend',
    model: MODEL,
    nvidia_connected: !!NVIDIA_API_KEY,
    timestamp: new Date().toISOString()
  });
});

var PORT = process.env.PORT || 3001;
app.listen(PORT, function() {
  console.log('\nNeuroLearn Backend running on http://localhost:' + PORT);
  console.log('NVIDIA NIM Model: ' + MODEL);
  console.log('API Key: ' + (NVIDIA_API_KEY ? 'Loaded (' + NVIDIA_API_KEY.slice(0,12) + '...)' : 'MISSING!'));
  console.log('\nAvailable endpoints:');
  console.log('  POST /api/lesson/generate');
  console.log('  POST /api/chat/studybuddy');
  console.log('  POST /api/profile/analyze');
  console.log('  POST /api/focus/intervention');
  console.log('  GET  /api/health\n');
});
