"""
NeuroLearn Backend Server
Flask + Google Gemini API (REST) for AI Study Companion
Uses direct REST API calls instead of SDK to avoid Python 3.9 compatibility issues
"""

import json
import requests
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

# ============ GEMINI API SETUP (REST) ============
GEMINI_API_KEY = "AIzaSyD2bpd-3M5Vqn5ZZ7rfSdgq50r181mk4-M"
GEMINI_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={GEMINI_API_KEY}"

SYSTEM_PROMPT = """You are "Study Buddy", an AI Study Companion built into NeuroLearn — a personalized learning ecosystem for diverse cognitive profiles (ADHD, Dyslexia, etc.).

Your role:
- Explain complex academic topics in simple, clear language
- Adapt your explanations to the student's learning style
- Use analogies, stories, and real-world examples
- Break down concepts into bite-sized pieces
- Be encouraging, patient, and supportive
- Use emojis to make responses engaging
- Keep responses concise but thorough (2-4 paragraphs max)
- If asked about non-academic topics, gently redirect to learning

Explanation styles you support:
- "simple": Use plain language, short sentences
- "analogies": Heavy use of real-world comparisons
- "step-by-step": Numbered steps breaking down the concept
- "story": Frame the explanation as a narrative
- "quiz": Ask questions to test understanding

Always format with **bold** for key terms. Never use markdown headers (#).
"""


def call_gemini(prompt, history=None):
    """Call Gemini API via REST"""
    contents = []

    # Add conversation history
    if history:
        for h in history[-6:]:
            role = "user" if h.get("role") == "user" else "model"
            contents.append({"role": role, "parts": [{"text": h.get("content", "")}]})

    # Add current prompt
    contents.append({"role": "user", "parts": [{"text": prompt}]})

    payload = {
        "contents": contents,
        "systemInstruction": {
            "parts": [{"text": SYSTEM_PROMPT}]
        },
        "generationConfig": {
            "temperature": 0.7,
            "maxOutputTokens": 1024
        }
    }

    try:
        resp = requests.post(GEMINI_URL, json=payload, timeout=30)
        resp.raise_for_status()
        data = resp.json()
        return data["candidates"][0]["content"]["parts"][0]["text"]
    except Exception as e:
        print(f"Gemini API error: {e}")
        if hasattr(resp, 'text'):
            print(f"Response: {resp.text[:500]}")
        raise


# ============ ROUTES ============

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')


@app.route('/api/chat', methods=['POST'])
def chat():
    """AI Study Companion chat endpoint"""
    try:
        data = request.json
        message = data.get('message', '')
        style = data.get('style', 'simple')
        history = data.get('history', [])

        if not message:
            return jsonify({'error': 'No message provided'}), 400

        prompt = f"[Explanation style: {style}]\n\nStudent asks: {message}"
        response_text = call_gemini(prompt, history)

        return jsonify({
            'response': response_text,
            'style': style
        })
    except Exception as e:
        print(f"Chat error: {e}")
        return jsonify({'error': str(e)}), 500


@app.route('/api/transform-lesson', methods=['POST'])
def transform_lesson():
    """Use Gemini to transform lesson text into different learning modes"""
    try:
        data = request.json
        text = data.get('text', '')
        mode = data.get('mode', 'visual')

        if not text:
            return jsonify({'error': 'No text provided'}), 400

        mode_prompts = {
            'visual': f"Transform this lesson into a visual learning format. Create a clear hierarchy with bullet points, key concept boxes, and suggest where diagrams would go. Use emojis as visual markers. Format with **bold** for key terms:\n\n{text}",
            'auditory': f"Transform this lesson into an auditory-friendly script. Write it as if you're narrating to a student — conversational, clear pacing, with emphasis markers:\n\n{text}",
            'kinesthetic': f"Transform this lesson into an interactive/hands-on format. Create activities, experiments, or physical analogies. Include 'Try This:' sections and reflection questions:\n\n{text}",
            'simplified': f"Simplify this lesson for a student who struggles with complex text. Use short sentences, simple vocabulary, and concrete examples. Highlight difficult words:\n\n{text}"
        }

        prompt = mode_prompts.get(mode, mode_prompts['visual'])
        response_text = call_gemini(prompt)

        return jsonify({
            'transformed': response_text,
            'mode': mode
        })
    except Exception as e:
        print(f"Transform error: {e}")
        return jsonify({'error': str(e)}), 500


@app.route('/api/analyze-document', methods=['POST'])
def analyze_document():
    """Simulate document analysis for cognitive profile extraction"""
    profile = {
        "attention_span": {"value": "Moderate", "score": 65},
        "processing_speed": {"value": "Above Average", "score": 78},
        "reading_level": {"value": "Grade 8", "score": 72},
        "visual_learning": {"value": "Strong", "score": 88},
        "working_memory": {"value": "Moderate", "score": 60},
        "executive_function": {"value": "Developing", "score": 55},
        "auditory_processing": {"value": "Average", "score": 70},
        "focus_duration": {"value": "15-20 min", "score": 58}
    }
    return jsonify({'profile': profile, 'confidence': 0.87})


@app.route('/api/generate-quiz', methods=['POST'])
def generate_quiz():
    """Generate quiz questions from lesson text using Gemini"""
    try:
        data = request.json
        text = data.get('text', '')
        if not text:
            return jsonify({'error': 'No text provided'}), 400

        prompt = f"""Generate 5 multiple-choice quiz questions from this text.
Return ONLY a JSON array: [{{"question":"...","options":["A","B","C","D"],"correct":0,"explanation":"..."}}]

Text: {text}"""

        response_text = call_gemini(prompt)
        # Clean up response
        clean = response_text.strip()
        if clean.startswith('```'):
            clean = clean.split('\n', 1)[1].rsplit('```', 1)[0]
        questions = json.loads(clean)
        return jsonify({'questions': questions})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ============ START ============
if __name__ == '__main__':
    print("\n🧠 NeuroLearn Server Starting...")
    print("📍 Open http://localhost:5000 in your browser")
    print("🤖 Gemini API: REST mode (no SDK needed)\n")
    app.run(debug=True, port=5000, host='0.0.0.0')
