// ===================== NEUROLEARN APP =====================
// Personalized Learning Ecosystem for Every Cognitive Profile
// Backend: Python Flask + Google Gemini API

const API_BASE = 'http://localhost:5000';

(function() {
  'use strict';

  const state = {
    currentPage: 'landing',
    cognitiveProfile: null,
    focusTimer: { minutes: 25, seconds: 0, running: false, interval: null, totalSeconds: 25*60 },
    streakCount: 3,
    chatHistory: []
  };

  // ============ NAV ============
  function initNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', e => { e.preventDefault(); navigateTo(link.dataset.page); });
    });
    document.querySelectorAll('.feature-card').forEach(card => {
      card.addEventListener('click', () => navigateTo(card.dataset.page));
    });
    const toggle = document.getElementById('navToggle');
    if (toggle) toggle.addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));
    const heroBtn = document.getElementById('heroGetStarted');
    if (heroBtn) heroBtn.addEventListener('click', () => navigateTo('scanner'));
    const learnBtn = document.getElementById('heroLearnMore');
    if (learnBtn) learnBtn.addEventListener('click', () => document.getElementById('featuresSection').scrollIntoView({behavior:'smooth'}));
  }

  function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const target = document.getElementById('page' + page.charAt(0).toUpperCase() + page.slice(1));
    if (target) target.classList.add('active');
    const link = document.querySelector('.nav-link[data-page="'+page+'"]');
    if (link) link.classList.add('active');
    state.currentPage = page;
    document.getElementById('navLinks').classList.remove('open');
    window.scrollTo({top:0,behavior:'smooth'});
    if (page === 'dashboard') initDashboardCharts();
    if (page === 'transformer') loadSampleTopic('newton');
  }

  // ============ HERO ============
  function initHeroAnimations() {
    document.querySelectorAll('.stat-number').forEach(el => {
      const target = parseInt(el.dataset.target);
      let current = 0;
      const inc = target / 40;
      const timer = setInterval(() => {
        current += inc;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.round(current);
      }, 50);
    });
    const container = document.getElementById('heroParticles');
    if (!container) return;
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      const colors = ['#7c6cf0','#c084fc','#38bdf8'];
      p.style.cssText = 'position:absolute;width:'+(2+Math.random()*3)+'px;height:'+(2+Math.random()*3)+'px;background:'+colors[Math.floor(Math.random()*3)]+';border-radius:50%;opacity:'+(0.15+Math.random()*0.25)+';left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation:particleFloat '+(6+Math.random()*12)+'s ease-in-out infinite;animation-delay:'+Math.random()*5+'s;';
      container.appendChild(p);
    }
    const style = document.createElement('style');
    style.textContent = '@keyframes particleFloat{0%,100%{transform:translate(0,0);opacity:0.2}50%{transform:translate('+(Math.random()>0.5?'':'-')+(15+Math.random()*30)+'px,-'+(15+Math.random()*30)+'px);opacity:0.5}}';
    document.head.appendChild(style);
  }

  // ============ SCANNER ============
  function initScanner() {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    document.getElementById('uploadBtn').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => { if (fileInput.files.length) runScan(); });
    document.getElementById('useSampleBtn').addEventListener('click', runScan);
    ['dragenter','dragover'].forEach(e => uploadZone.addEventListener(e, ev => { ev.preventDefault(); uploadZone.classList.add('dragover'); }));
    ['dragleave','drop'].forEach(e => uploadZone.addEventListener(e, ev => { ev.preventDefault(); uploadZone.classList.remove('dragover'); }));
    uploadZone.addEventListener('drop', e => { e.preventDefault(); runScan(); });
    document.getElementById('applyProfileBtn').addEventListener('click', () => alert('✅ Cognitive profile applied to all modules!'));
  }

  function runScan() {
    document.querySelector('.upload-content').style.display = 'none';
    document.getElementById('uploadProgress').style.display = 'block';
    const steps = ['Parsing document...','Extracting text (OCR)...','Running NLP analysis...','Identifying cognitive traits...','Building profile...'];
    let pct = 0;
    const interval = setInterval(() => {
      pct += 2;
      document.getElementById('progressText').textContent = pct+'%';
      document.getElementById('progressLabel').textContent = steps[Math.min(Math.floor(pct/20),steps.length-1)];
      const circle = document.getElementById('progressBar');
      if (circle) circle.style.strokeDashoffset = 283-(283*pct/100);
      if (pct >= 100) { clearInterval(interval); setTimeout(showScanResults,500); }
    }, 60);
  }

  function showScanResults() {
    document.getElementById('uploadProgress').style.display = 'none';
    document.getElementById('scanResults').style.display = 'block';
    const profile = {
      'Attention Span':{value:'Moderate',score:65},'Processing Speed':{value:'Above Average',score:78},
      'Reading Level':{value:'Grade 8',score:72},'Visual Learning':{value:'Strong',score:88},
      'Working Memory':{value:'Moderate',score:60},'Executive Function':{value:'Developing',score:55},
      'Auditory Processing':{value:'Average',score:70},'Focus Duration':{value:'15–20 min',score:58}
    };
    const grid = document.getElementById('profileGrid');
    grid.innerHTML = '';
    Object.entries(profile).forEach(([key,data]) => {
      const item = document.createElement('div');
      item.className = 'profile-item';
      item.innerHTML = '<div class="profile-item-label">'+key+'</div><div class="profile-item-value">'+data.value+'</div><div class="profile-item-bar"><div class="profile-item-fill" style="width:0%"></div></div>';
      grid.appendChild(item);
      setTimeout(() => { item.querySelector('.profile-item-fill').style.width = data.score+'%'; }, 300);
    });
    state.cognitiveProfile = profile;
  }

  // ============ LESSON TRANSFORMER ============
  const sampleTopics = {
    newton: "Newton's Laws of Motion describe the relationship between forces and the motion of objects.\n\nFirst Law (Inertia): An object at rest stays at rest, and an object in motion stays in motion with the same speed and direction, unless acted upon by an external force. Think of a book on a table — it won't move unless you push it.\n\nSecond Law (F=ma): The acceleration of an object depends on the force applied and its mass. A heavier object needs more force to accelerate. This is why it's harder to push a truck than a bicycle.\n\nThird Law (Action-Reaction): For every action, there is an equal and opposite reaction. When you push against a wall, the wall pushes back with equal force.",
    photosynthesis: "Photosynthesis is the process by which plants convert sunlight into food. It takes place primarily in the leaves, using a green pigment called chlorophyll.\n\nThe process requires three ingredients: sunlight, water (from roots), and carbon dioxide (from air). Plants absorb carbon dioxide through tiny pores called stomata.\n\nThe chemical equation is: 6CO2 + 6H2O + Light Energy = C6H12O6 + 6O2\n\nThis means plants take in carbon dioxide and water, use light energy, and produce glucose (sugar) and oxygen. The oxygen is released into the air, which is what we breathe!",
    history: "World War II (1939-1945) was the deadliest conflict in human history, involving over 70 nations.\n\nCauses: The Treaty of Versailles, the Great Depression, and the rise of fascism in Germany, Italy, and Japan created conditions for war. Adolf Hitler's invasion of Poland in September 1939 triggered the conflict.\n\nMajor Events: The Battle of Britain, the attack on Pearl Harbor (1941), D-Day (June 6, 1944), and the Battle of Stalingrad were turning points.\n\nConclusion: Germany surrendered in May 1945 (V-E Day). Japan surrendered in August 1945 after atomic bombs were dropped on Hiroshima and Nagasaki. The war led to the creation of the United Nations."
  };

  function initTransformer() {
    document.querySelectorAll('.topic-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        loadSampleTopic(btn.dataset.topic);
      });
    });
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    document.getElementById('transformBtn').addEventListener('click', transformLesson);
    loadSampleTopic('newton');
  }

  function loadSampleTopic(topic) {
    const input = document.getElementById('lessonInput');
    if (input && sampleTopics[topic]) input.value = sampleTopics[topic];
  }

  function transformLesson() {
    const text = document.getElementById('lessonInput').value.trim();
    if (!text) return;
    const mode = document.querySelector('.mode-btn.active').dataset.mode;
    const output = document.getElementById('transformerOutput');
    output.innerHTML = '<div style="padding:40px;text-align:center"><div class="typing-indicator"><span></span><span></span><span></span></div><p style="color:var(--text-muted);margin-top:12px;font-size:13px">AI is transforming your lesson...</p></div>';

    fetch(API_BASE + '/api/transform-lesson', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({text:text, mode:mode})
    })
    .then(r => r.json())
    .then(data => {
      if (data.error) throw new Error(data.error);
      const formatted = data.transformed.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>');
      const modeNames = {visual:'📊 Visual',auditory:'🎧 Audio',kinesthetic:'🤲 Interactive',simplified:'💡 Simplified'};
      output.innerHTML = '<div class="lesson-card"><h3>'+(modeNames[mode]||'📚')+ ' — AI Transformed</h3><p>'+formatted+'</p></div>';
    })
    .catch(() => transformLocal(text, mode, output));
  }

  function transformLocal(text, mode, output) {
    const paras = text.split('\n\n').filter(p => p.trim());
    let html = '';
    if (mode === 'visual') {
      html += '<div class="lesson-card"><h3>📊 Visual Summary</h3><div class="diagram-container"><pre style="text-align:left;color:#c084fc;font-size:13px">';
      paras.forEach((p,i) => { html += (i?'  ├── ':'📌 ')+p.split(/[:.!]/)[0].trim().substring(0,40)+'\n'; });
      html += '</pre></div></div>';
      paras.forEach((p,i) => { html += '<div class="lesson-card"><h3>'+['🔵','🟢','🟣','🟡'][i%4]+' Concept '+(i+1)+'</h3><p>'+p+'</p></div>'; });
    } else if (mode === 'auditory') {
      html += '<div class="lesson-card"><h3>🎧 Audio Lesson</h3><p>Click to hear this lesson read aloud</p><button class="btn btn-primary" onclick="window.speakText(document.getElementById(\'lessonInput\').value)">🔊 Play Audio</button></div>';
      paras.forEach((p,i) => { html += '<div class="lesson-card"><h3>🎵 Section '+(i+1)+'</h3><p>'+p+'</p></div>'; });
    } else if (mode === 'kinesthetic') {
      html += '<div class="lesson-card"><h3>🤲 Interactive Check</h3><p>Test your understanding:</p></div>';
      paras.forEach((p,i) => {
        html += '<div class="lesson-card"><h3>❓ Question '+(i+1)+'</h3><p>Explain: <strong>"'+p.split(/[.!]/)[0].trim()+'"</strong></p><textarea style="width:100%;padding:12px;border-radius:10px;background:rgba(0,0,0,0.25);border:1px solid rgba(255,255,255,0.06);color:#e8e8f0;margin-top:10px;font-family:inherit" rows="3" placeholder="Type your answer..."></textarea><button class="btn btn-ghost" style="margin-top:8px" onclick="this.textContent=\'✅ Great thinking!\'">Check Answer</button></div>';
      });
    } else {
      html += '<div class="lesson-card"><h3>💡 Simplified</h3><p>Broken down into simpler language:</p></div>';
      paras.forEach((p,i) => {
        html += '<div class="lesson-card"><h3>📝 Part '+(i+1)+'</h3><p>'+p.replace(/\b\w{10,}\b/g, m => '<span style="color:#c084fc;border-bottom:1px dashed #c084fc">'+m+'</span>')+'</p></div>';
      });
    }
    output.innerHTML = html;
  }

  // ============ FOCUS MODE ============
  function initFocusMode() {
    document.querySelectorAll('.session-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.session-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        setFocusTime(parseInt(btn.dataset.minutes));
      });
    });
    document.getElementById('timerStart').addEventListener('click', toggleTimer);
    document.getElementById('timerDecrease').addEventListener('click', () => adjustTime(-5));
    document.getElementById('timerIncrease').addEventListener('click', () => adjustTime(5));
    document.getElementById('addTaskBtn').addEventListener('click', addTask);
    document.getElementById('taskInput').addEventListener('keypress', e => { if (e.key==='Enter') addTask(); });
    document.querySelectorAll('.ambient-btn').forEach(btn => btn.addEventListener('click', () => btn.classList.toggle('active')));
    // Timer SVG gradient
    const svg = document.getElementById('timerSvg');
    if (svg) {
      const defs = document.createElementNS('http://www.w3.org/2000/svg','defs');
      const grad = document.createElementNS('http://www.w3.org/2000/svg','linearGradient');
      grad.id = 'timerGrad';
      ['#7c6cf0','#c084fc','#38bdf8'].forEach((c,i) => {
        const stop = document.createElementNS('http://www.w3.org/2000/svg','stop');
        stop.setAttribute('offset',(i*50)+'%'); stop.setAttribute('stop-color',c);
        grad.appendChild(stop);
      });
      defs.appendChild(grad); svg.insertBefore(defs, svg.firstChild);
    }
  }

  function setFocusTime(min) {
    if (state.focusTimer.running) return;
    state.focusTimer.minutes = min; state.focusTimer.seconds = 0;
    state.focusTimer.totalSeconds = min*60; updateTimerDisplay();
  }
  function adjustTime(d) {
    if (state.focusTimer.running) return;
    setFocusTime(Math.max(1, Math.min(60, state.focusTimer.minutes+d)));
  }
  function toggleTimer() {
    const btn = document.getElementById('timerStart');
    if (state.focusTimer.running) {
      clearInterval(state.focusTimer.interval); state.focusTimer.running = false; btn.textContent = '▶ Resume';
    } else {
      state.focusTimer.running = true; btn.textContent = '⏸ Pause';
      state.focusTimer.totalSeconds = state.focusTimer.minutes*60+state.focusTimer.seconds;
      state.focusTimer.interval = setInterval(tickTimer, 1000);
    }
  }
  function tickTimer() {
    const t = state.focusTimer;
    if (t.seconds === 0) {
      if (t.minutes === 0) {
        clearInterval(t.interval); t.running = false;
        document.getElementById('timerStart').textContent = '▶ Start Focus';
        state.streakCount++;
        document.getElementById('streakCount').textContent = state.streakCount;
        document.getElementById('streakFill').style.width = Math.min(100,state.streakCount*20)+'%';
        alert('🎉 Focus session complete!'); setFocusTime(25); return;
      }
      t.minutes--; t.seconds = 59;
    } else { t.seconds--; }
    updateTimerDisplay();
  }
  function updateTimerDisplay() {
    const t = state.focusTimer;
    document.getElementById('timerTime').textContent = String(t.minutes).padStart(2,'0')+':'+String(t.seconds).padStart(2,'0');
    const remaining = t.minutes*60+t.seconds, total = t.totalSeconds||1500;
    const prog = document.getElementById('timerProgress');
    if (prog) prog.style.strokeDashoffset = 2*Math.PI*90*(1-remaining/total);
  }
  function addTask() {
    const input = document.getElementById('taskInput'), text = input.value.trim();
    if (!text) return;
    const id = 'task_'+Date.now(), item = document.createElement('div');
    item.className = 'task-item';
    item.innerHTML = '<input type="checkbox" id="'+id+'"><label for="'+id+'">'+text+'</label>';
    document.getElementById('taskList').appendChild(item); input.value = '';
  }

  // ============ DYSLEXIA ============
  function initDyslexia() {
    document.querySelectorAll('.font-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const fonts = {opendyslexic:"'OpenDyslexic',sans-serif",lexie:"'Comic Sans MS',sans-serif",inter:"'Inter',sans-serif",comic:"'Comic Neue',cursive"};
        document.getElementById('dyslexiaPreview').style.fontFamily = fonts[btn.dataset.font]||"'Inter',sans-serif";
      });
    });
    const sliderMap = {fontSizeSlider:{u:'px',d:'fontSizeVal'},lineHeightSlider:{u:'',d:'lineHeightVal'},letterSpacingSlider:{u:'px',d:'letterSpacingVal'},wordSpacingSlider:{u:'px',d:'wordSpacingVal'}};
    Object.entries(sliderMap).forEach(([id,c]) => {
      document.getElementById(id).addEventListener('input', function() {
        document.getElementById(c.d).textContent = this.value+c.u;
        const p = document.getElementById('dyslexiaPreview');
        p.style.fontSize = document.getElementById('fontSizeSlider').value+'px';
        p.style.lineHeight = document.getElementById('lineHeightSlider').value;
        p.style.letterSpacing = document.getElementById('letterSpacingSlider').value+'px';
        p.style.wordSpacing = document.getElementById('wordSpacingSlider').value+'px';
      });
    });
    document.querySelectorAll('.overlay-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.overlay-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const colors = {none:'transparent',cream:'#fdf6e3',blue:'#d4e8ff',green:'#d4f5d4',pink:'#ffd4e8',yellow:'#fff9d4'};
        const p = document.getElementById('dyslexiaPreview');
        p.style.backgroundColor = colors[btn.dataset.overlay]||'transparent';
        p.style.color = btn.dataset.overlay==='none'?'':'#222';
      });
    });
    document.getElementById('toggleRuler').addEventListener('change', function() {
      document.getElementById('readingRuler').style.display = this.checked?'block':'none';
    });
    document.addEventListener('mousemove', e => {
      const r = document.getElementById('readingRuler');
      if (r && r.style.display !== 'none') r.style.top = (e.clientY-20)+'px';
    });
    document.getElementById('toggleSyllables').addEventListener('change', function() {
      if (this.checked) {
        document.getElementById('dyslexiaPreview').querySelectorAll('p').forEach(p => {
          p.innerHTML = p.textContent.split(' ').map(w => {
            if (w.length > 4) { const m=Math.ceil(w.length/2); return '<span style="color:#c084fc">'+w.substring(0,m)+'</span><span style="color:#38bdf8">'+w.substring(m)+'</span>'; }
            return w;
          }).join(' ');
        });
      }
    });
    document.getElementById('speakTextBtn').addEventListener('click', () => speakText(document.getElementById('dyslexiaPreview').textContent));
  }

  function speakText(text) {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.rate = 0.85; speechSynthesis.speak(u);
    }
  }
  window.speakText = speakText;

  // ============ AI COMPANION (Gemini-powered) ============
  function initCompanion() {
    document.getElementById('chatSendBtn').addEventListener('click', sendMessage);
    document.getElementById('chatInput').addEventListener('keypress', e => {
      if (e.key==='Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
    document.querySelectorAll('.quick-topic-btn').forEach(btn => {
      btn.addEventListener('click', () => { document.getElementById('chatInput').value = btn.dataset.topic; sendMessage(); });
    });
  }

  function sendMessage() {
    const input = document.getElementById('chatInput'), text = input.value.trim();
    if (!text) return;
    addChatMsg(text, 'user');
    state.chatHistory.push({role:'user',content:text});
    input.value = '';

    // Typing indicator
    const typing = document.createElement('div');
    typing.className = 'chat-message bot'; typing.id = 'typingMsg';
    typing.innerHTML = '<div class="message-avatar">🤖</div><div class="message-content"><div class="typing-indicator"><span></span><span></span><span></span></div></div>';
    document.getElementById('chatMessages').appendChild(typing);
    scrollChat();

    const style = document.getElementById('explanationStyle').value;
    fetch(API_BASE + '/api/chat', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({message:text, style:style, history:state.chatHistory})
    })
    .then(r => r.json())
    .then(data => {
      typing.remove();
      if (data.error) throw new Error(data.error);
      const resp = data.response.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
      addChatMsg(resp, 'bot');
      state.chatHistory.push({role:'model',content:data.response});
    })
    .catch(() => {
      typing.remove();
      const resp = localResponse(text, style);
      addChatMsg(resp, 'bot');
      state.chatHistory.push({role:'model',content:resp});
    });
  }

  function addChatMsg(text, sender) {
    const msg = document.createElement('div');
    msg.className = 'chat-message '+sender;
    msg.innerHTML = '<div class="message-avatar">'+(sender==='bot'?'🤖':'👤')+'</div><div class="message-content"><p>'+text+'</p></div>';
    document.getElementById('chatMessages').appendChild(msg);
    scrollChat();
  }
  function scrollChat() { const m=document.getElementById('chatMessages'); m.scrollTop=m.scrollHeight; }

  function localResponse(q, style) {
    const ql = q.toLowerCase();
    if (ql.includes('newton') || ql.includes('motion') || ql.includes('force'))
      return "Newton's Laws are three rules about motion:<br><br><strong>1. Inertia:</strong> Things stay still or keep moving unless pushed.<br><strong>2. F=ma:</strong> Heavier things need more force.<br><strong>3. Action-Reaction:</strong> Push something, it pushes back! 🏀";
    if (ql.includes('photosynthesis') || ql.includes('plant'))
      return "Photosynthesis = how plants make food! 🌱<br><br><strong>Ingredients:</strong> Sunlight ☀️ + Water 💧 + CO₂ 💨<br><strong>Result:</strong> Sugar 🍬 + Oxygen 🌬️<br><br>Happens in leaves using chlorophyll!";
    if (ql.includes('water cycle'))
      return "The Water Cycle:<br><br><strong>1.</strong> Evaporation ☀️ → water turns to vapor<br><strong>2.</strong> Condensation ☁️ → vapor forms clouds<br><strong>3.</strong> Precipitation 🌧️ → rain falls<br><strong>4.</strong> Collection 💧 → water gathers, repeats!";
    if (ql.includes('fraction') || ql.includes('pizza'))
      return "Think of a pizza cut into 8 slices! 🍕<br><br>Eat 3 slices = <strong>3/8</strong> of the pizza.<br>Bottom number (8) = total slices<br>Top number (3) = slices you took!";
    if (ql.includes('dna') || ql.includes('genetic'))
      return "DNA is your body's recipe book! 🧬<br><br>It's a twisty ladder (double helix) in every cell. The rungs are made of 4 chemicals: A, T, C, G. Their order creates instructions for everything about you!";
    return "Great question! 🤔 The Python server with Gemini AI isn't running yet.<br><br>Start it with: <strong>python server.py</strong><br><br>For now, try quick topics like Newton's Laws or Photosynthesis! 📚";
  }

  // ============ DASHBOARD ============
  function initDashboard() {
    const students = [
      {name:'Aarav Sharma',profile:'ADHD',style:'Visual',focus:82,eng:88,status:'active'},
      {name:'Priya Patel',profile:'Dyslexia',style:'Auditory',focus:75,eng:92,status:'focus'},
      {name:'Rohan Kumar',profile:'Standard',style:'Kinesthetic',focus:90,eng:85,status:'active'},
      {name:'Ananya Singh',profile:'ADHD + Dyslexia',style:'Visual',focus:60,eng:78,status:'break'},
      {name:'Dev Gupta',profile:'Standard',style:'Reading/Writing',focus:95,eng:94,status:'active'},
      {name:'Isha Reddy',profile:'ADHD',style:'Auditory',focus:68,eng:81,status:'focus'},
      {name:'Arjun Mehta',profile:'Standard',style:'Visual',focus:88,eng:90,status:'active'},
      {name:'Kavya Nair',profile:'Dyslexia',style:'Kinesthetic',focus:72,eng:86,status:'active'}
    ];
    const tbody = document.getElementById('studentTableBody');
    const statusMap = {active:['status-active','Active'],focus:['status-focus','In Focus'],break:['status-break','On Break']};
    students.forEach(s => {
      const [cls,lbl] = statusMap[s.status];
      const row = document.createElement('tr');
      row.innerHTML = '<td><strong>'+s.name+'</strong></td><td>'+s.profile+'</td><td>'+s.style+'</td><td>'+s.focus+'%</td><td><div class="engagement-bar"><div class="engagement-fill" style="width:'+s.eng+'%"></div></div>'+s.eng+'%</td><td><span class="status-badge '+cls+'">'+lbl+'</span></td>';
      tbody.appendChild(row);
    });
    document.getElementById('studentSearch').addEventListener('input', function() {
      const t = this.value.toLowerCase();
      tbody.querySelectorAll('tr').forEach(r => r.style.display = r.textContent.toLowerCase().includes(t)?'':'none');
    });
  }

  let chartsInit = false;
  function initDashboardCharts() {
    if (chartsInit) return; chartsInit = true;
    const s = document.getElementById('learningStyleChart');
    if (s && typeof Chart !== 'undefined') {
      new Chart(s, {
        type:'doughnut',
        data:{labels:['Visual','Auditory','Kinesthetic','Reading/Writing'],datasets:[{data:[35,25,22,18],backgroundColor:['#7c6cf0','#c084fc','#38bdf8','#22d3ee'],borderWidth:0}]},
        options:{responsive:true,plugins:{legend:{position:'bottom',labels:{color:'#6b6b8d',padding:16,font:{size:11}}}},cutout:'65%'}
      });
    }
    const e = document.getElementById('engagementChart');
    if (e && typeof Chart !== 'undefined') {
      new Chart(e, {
        type:'line',
        data:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],datasets:[{label:'Engagement %',data:[72,78,85,82,90,76,88],borderColor:'#7c6cf0',backgroundColor:'rgba(124,108,240,0.08)',fill:true,tension:0.4,pointBackgroundColor:'#c084fc',pointBorderColor:'#fff',pointBorderWidth:2,pointRadius:4}]},
        options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:false,min:50,max:100,grid:{color:'rgba(255,255,255,0.03)'},ticks:{color:'#6b6b8d'}},x:{grid:{color:'rgba(255,255,255,0.03)'},ticks:{color:'#6b6b8d'}}}}
      });
    }
  }

  // ============ INIT ============
  function init() {
    initNavigation(); initHeroAnimations(); initScanner();
    initTransformer(); initFocusMode(); initDyslexia();
    initCompanion(); initDashboard();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
