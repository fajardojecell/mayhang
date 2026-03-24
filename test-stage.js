// TEST STAGE: test-stage.html only
// Depends on script.js being loaded first (dark, toggleTheme, fmt, shuffle, escHtml, saveRes, goBack)

// TYPING ASSESSMENT
const PASS = {
  easy: "The cat sat on the mat. It was a sunny day outside. Birds were singing in the trees. A gentle breeze blew through the open window. The cat stretched and yawned slowly. Children played happily in the garden nearby.",
  medium: "Technology has transformed the way we live and work in modern society. Every day, new innovations emerge that challenge our understanding of what is possible. People must adapt quickly to these rapid changes to stay competitive in their chosen careers.",
  hard: "The proliferation of sophisticated artificial intelligence systems has precipitated unprecedented transformations across multifaceted industries, compelling organizations to reassess foundational operational paradigms and embrace technological innovation with deliberate strategic intentionality.",
  story: "Once upon a time, in a village nestled between misty mountains and an emerald forest, there lived a young girl named Elara. She had a gift she could hear the whispers of the wind and understand what the ancient trees were saying. One morning she discovered a glowing seed near the old oak and knew her greatest adventure was about to begin.",
  education: "Education is the foundation of personal growth and societal development. Teachers, trainers, and educators play a vital role in shaping the minds of the next generation. They guide students not only in academics but also in critical thinking and social skills. The profession requires patience, dedication, and a passion for helping others succeed. With advancements in technology, education now extends beyond classrooms into online platforms and e-learning programs. Educators must continually adapt to new teaching methods and tools to engage learners effectively. Collaboration with parents and communities also strengthens the impact of education. Ultimately, education empowers individuals to reach their full potential and contribute meaningfully to society.",
  business: "Business professionals drive economic growth and organizational success. Entrepreneurs, managers, and analysts oversee operations, finances, and strategy to achieve objectives. The profession requires leadership, decision-making, problem-solving, and communication skills. Business spans industries from finance and marketing to operations and consulting. Professionals must adapt to changing markets, customer demands, and technological advancements. Collaboration with teams and stakeholders is crucial for sustainable success. Strategic planning, innovation, and resource management are daily responsibilities. Through their work, business professionals create value, employment, and opportunities for communities.",
  engineering: "Engineers must balance creativity with practicality in every project. They analyse data, conduct tests, and troubleshoot problems to meet design requirements. Safety, cost efficiency, and environmental impact are critical considerations. Engineers often lead teams, communicate ideas, and coordinate with stakeholders. Continuous learning ensures they remain competitive in evolving industries. Many engineers specialise in emerging technologies such as renewable energy and robotics. Their work bridges theory and real-world application. Engineering plays a key role in innovation and societal progress.",
  legal: "The legal profession upholds justice, fairness, and societal order. Lawyers, judges, and paralegals interpret laws, resolve disputes, and protect individual rights. Strong analytical skills, critical thinking, and ethical judgment are essential in legal work. Legal professionals navigate complex regulations, contracts, and litigation processes. They also advise clients, mediate conflicts, and contribute to policy development. Constant learning and research are part of maintaining expertise in a changing legal landscape. Collaboration with colleagues, clients, and government bodies is common. Ultimately, law ensures stability, accountability, and protection within society.",
  agriculture: "Agriculture forms the backbone of food production and global sustainability. Farmers, agronomists, and agricultural specialists work to cultivate crops, raise livestock, and manage natural resources. The profession combines traditional knowledge with modern technology to maximize yield and efficiency. Understanding soil, climate, and crop cycles is crucial for successful farming. Agriculture also involves problem-solving, resource management, and adaptation to changing environmental conditions. Innovations in machinery, irrigation, and biotechnology continue to improve productivity. Professionals in this field ensure food security and contribute to economic development. Their work connects nature, science, and human needs in a vital way.",
  sports: "Sports professionals inspire, motivate, and entertain through physical skill and teamwork. Athletes, coaches, and trainers dedicate themselves to achieving peak performance and developing others abilities. The profession demands discipline, resilience, and a strong understanding of physical health. Sports also foster leadership, collaboration, and strategic thinking. Beyond competition, sports promote fitness, mental well-being, and community engagement. Emerging roles in sports science, analytics, and coaching technology have expanded career opportunities. Professionals must adapt to evolving rules, training methods, and performance metrics. Ultimately, sports play a key role in culture, health, and personal development.",
  medical: "The medical profession is dedicated to preserving health and saving lives. Doctors, nurses, and allied health professionals provide care, diagnose illnesses, and guide patients toward recovery. Medical work requires strong knowledge, precision, empathy, and decision-making under pressure. Professionals continuously update their skills to keep pace with medical research and technological advancements. Collaboration among healthcare teams ensures comprehensive patient care. Beyond treatment, the profession emphasizes prevention, education, and wellness promotion. Healthcare workers also face emotional and physical challenges but contribute significantly to society. Their work forms the backbone of a healthy and thriving community.",
  law: "The legal profession upholds justice, fairness, and societal order. Lawyers, judges, and paralegals interpret laws, resolve disputes, and protect individual rights. Strong analytical skills, critical thinking, and ethical judgment are essential in legal work. Legal professionals navigate complex regulations, contracts, and litigation processes. They also advise clients, mediate conflicts, and contribute to policy development. Constant learning and research are part of maintaining expertise in a changing legal landscape. Collaboration with colleagues, clients, and government bodies is common. Ultimately, law ensures stability, accountability, and protection within society."
};

let ta = {};

function initTA(cfg) {
  document.getElementById('bc-label').textContent = 'Typing Assessment';
  const key = cfg.level === 'professional' ? cfg.subtopic : cfg.level;
  const title 
= (cfg.level === 'professional' ? cfg.subtopic : cfg.level).replace(/^\w/, c => c.toUpperCase()) + ' Typing Test';
  const words = (PASS[key] || PASS.medium).split(' ');
  ta = { words, idx: 0, typed: [], timeLeft: cfg.time, total: cfg.time, interval: null, started: false, typos: 0, inputLocked: false, _lastVal: '' };

  document.getElementById('test-container').innerHTML = `
    <div class="ts-hdr">
      <div class="ts-hdr-left">
       
        <div class="ts-test-title" id="ta-title">${title}</div>
      </div>
      <div class="ts-hdr-right">
        <button class="ts-skip-btn" onclick="finishTA()">&#9197; Skip</button>
        <div class="ts-timer">
          <div class="ts-timer-num" id="ta-tnum">${cfg.time <30 ? cfg.time : fmt(cfg.time)}</div>
          <div class="ts-timer-lbl">seconds left</div>
          <div class="ts-timer-bar"><div class="ts-timer-fill" id="ta-tbar"></div></div>
        </div>
      </div>
    </div>
    <div class="ts-passage-wrap" id="ta-passage-wrap">
      <div id="ta-passage"></div>
    </div>
<div class="ts-input-wrap">
  <div class="ts-input-mirror" id="ta-mirror"></div>
  <textarea id="ta-input" class="ts-input" placeholder="Start typing here..."
    onkeydown="taKey(event)" oninput="taLiveInput()"
    autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
    rows="3"></textarea>
</div>
    <div class="ts-input-hint"></div>
    <div class="ts-results" id="ta-results">
      <div class="ts-res-title">Typing Results</div>
      <div class="ts-res-grid">
        <div class="ts-res-stat"><div class="ts-res-val" id="ta-r-wpm">-</div><div class="ts-res-lbl">WPM</div></div>
        <div class="ts-res-stat"><div class="ts-res-val" id="ta-r-acc">-</div><div class="ts-res-lbl">Accuracy</div></div>
        <div class="ts-res-stat"><div class="ts-res-val" id="ta-r-typos">-</div><div class="ts-res-lbl">Typos</div></div>
        <div class="ts-res-stat"><div class="ts-res-val" id="ta-r-correct">-</div><div class="ts-res-lbl">Correct Words</div></div>
      </div>
      <div class="ts-res-divider"></div>
      <div class="ts-res-actions">
        <button class="ts-btn-back" onclick="goBack()">&#8592; Back to Portal</button>
        <button class="ts-btn-save" onclick="saveRes('Typing Test')">Submit Results</button>
      </div>
    </div>`;

  const inp = document.getElementById('ta-input');
  ['mousedown', 'mouseup', 'click', 'select', 'keyup'].forEach(ev => inp.addEventListener(ev, taForceEnd));
  inp.focus();
  renderTAPassage('');
}

function taForceEnd() {
  const inp = document.getElementById('ta-input');
  setTimeout(() => inp.setSelectionRange(inp.value.length, inp.value.length), 0);
}

function renderTAPassage(cur) {
  const el = document.getElementById('ta-passage');
  let html = '';
  ta.words.forEach((word, i) => {
    if (i < ta.idx) {
      const ok = ta.typed[i] === word;
      // Always show the ORIGINAL word, colored green or red
      html += `<span style="color:${ok ? 'var(--green)' : 'var(--red)'};">${escHtml(word)}</span> `;
    } else if (i === ta.idx) {
      html += '<span>';
      const ic = cur.split('');
      word.split('').forEach((ch, ci) => {
        let col = 'var(--text2)', ul = 'border-bottom:2px solid var(--accent);';
        if (ci < ic.length) { col = ic[ci] === ch ? 'var(--green)' : 'var(--red)'; ul = ''; }
        const isc = ci === ic.length;
        html += `<span style="color:${col};${ul}${isc ? 'border-bottom:2px solid var(--accent);' : ''}">${escHtml(ch)}</span>`;
      });
      if (ic.length > word.length) html += `<span style="color:var(--red);">${escHtml(ic.slice(word.length).join(''))}</span>`;
      html += '</span> ';
    } else {
      html += `<span style="color:var(--text2);">${escHtml(word)}</span> `;
    }
  });
  el.innerHTML = html;
  setTimeout(() => {
    const s = el.querySelectorAll('span');
    if (s[ta.idx]) s[ta.idx].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, 10);
}

function taLiveInput() {
  if (ta.inputLocked) return;
  if (!ta.started) { ta.started = true; ta.interval = setInterval(taTick, 1000); }
  const inp = document.getElementById('ta-input');
  const val = inp.value;
  ta._lastVal = val;

  const spaceCount = val.endsWith(' ')
    ? val.trimEnd().split(' ').length
    : val.split(' ').length - 1;

  if (spaceCount < ta.idx) {
    const diff = ta.idx - spaceCount;
    ta.idx -= diff;
    ta.typed.splice(ta.idx, diff);
  }

  const curWord = val.trimEnd().split(' ').pop() || '';
  const t = ta.words[ta.idx] || '';
  const isCorrect = curWord.split('').every((c, i) => i < t.length && c === t[i]);
  inp.style.borderColor = curWord ? (isCorrect ? 'var(--green)' : 'var(--red)') : 'var(--border)';

  renderInputMirror();
  renderTAPassage(curWord);
}

function renderInputMirror() {
  const inp = document.getElementById('ta-input');
  const mirror = document.getElementById('ta-mirror');
  if (!mirror || !inp) return;

  const parts = inp.value.split(' ');
  let html = '';

  parts.forEach((part, i) => {
    if (i < ta.typed.length) {
      const ok = ta.typed[i] === ta.words[i];
      html += `<span style="color:${ok ? 'var(--green)' : 'var(--red)'};">${escHtml(part)}</span>`;
    } else {
      if (part) {
        const t = ta.words[ta.idx] || '';
        const isCorrect = part.split('').every((c, ci) => ci < t.length && c === t[ci]);
        html += `<span style="color:${isCorrect ? 'var(--green)' : 'var(--red)'};">${escHtml(part)}</span>`;
      } else {
        html += `<span></span>`;
      }
    }
    if (i < parts.length - 1) html += ' ';
  });

  mirror.innerHTML = html;
  mirror.style.height = inp.offsetHeight + 'px'; // ← add this
  mirror.scrollTop = inp.scrollTop;               // ← add this
}



function taKey(e) {
  if (ta.inputLocked) return;
  const inp = document.getElementById('ta-input');

  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    const val = inp.value.trim().split(' ').pop();
    if (!val) return;
    if (!ta.started) { ta.started = true; ta.interval = setInterval(taTick, 1000); }
    if (val !== ta.words[ta.idx]) ta.typos++;
    ta.typed.push(val);
    ta.idx++;
    inp.value = inp.value.trimEnd() + ' ';
    ta._lastVal = inp.value;
    inp.style.borderColor = 'var(--border)';
    renderTAPassage('');
    if (ta.idx >= ta.words.length) finishTA();
    return;
  }

  // Allow backspace freely — no restrictions
  if (e.key === 'Backspace') return;

  if (e.key === 'Delete') { e.preventDefault(); return; }
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
    e.preventDefault(); return;
  }
  if ((e.ctrlKey || e.metaKey) && ['a', 'z', 'x', 'c', 'A', 'Z', 'X', 'C'].includes(e.key)) {
    e.preventDefault(); return;
  }
}

function taTick() {
  ta.timeLeft--;
  const el = document.getElementById('ta-tnum');
  el.textContent = ta.timeLeft < 60 ? ta.timeLeft : fmt(ta.timeLeft);
  el.style.color = ta.timeLeft <= 10 ? 'var(--red)' : ta.timeLeft <= 30 ? 'var(--yellow)' : 'var(--accent)';
  document.getElementById('ta-tbar').style.width = (ta.timeLeft / ta.total * 100) + '%';
  if (ta.timeLeft <= 0) finishTA();
}

function finishTA() {
  clearInterval(ta.interval);
  ta.inputLocked = true;
  document.getElementById('ta-input').disabled = true;
  const cor = ta.typed.filter((w, i) => w === ta.words[i]).length;
  const elapsed = ta.total - ta.timeLeft;
  const wpm = Math.round(cor / Math.max(elapsed / 60, .016));
  const total = ta.typed.length;
  const acc = total > 0 ? Math.round((cor / total) * 100) : 0;
  document.getElementById('ta-r-wpm').textContent = wpm;
document.getElementById('ta-r-wpm').style.color = 'var(--green)';
document.getElementById('ta-r-acc').textContent = acc + '%';
document.getElementById('ta-r-acc').style.color = 'var(--green)';
document.getElementById('ta-r-typos').textContent = ta.typos;
document.getElementById('ta-r-typos').style.color = 'var(--red)';
document.getElementById('ta-r-correct').textContent = cor;
document.getElementById('ta-r-correct').style.color = 'var(--green)';
  document.getElementById('ta-passage-wrap').style.display = 'none';
  document.querySelector('.ts-input-wrap').style.display = 'none';
  document.querySelector('.ts-input-hint').style.display = 'none';
  document.querySelector('.ts-hdr').style.display = 'none';
  document.getElementById('ta-results').style.display = 'block';
}

// WORD TYPING TABLE
const WB = {
  easy: ['Apple', 'Brave', 'Cloud', 'Drive', 'Earth', 'Fresh', 'Grace', 'House', 'Image', 'Jumps', 'Kings', 'Light', 'Music', 'Night', 'Ocean', 'Peace', 'Quest', 'River', 'Stone', 'Truth', 'Unity', 'Voice', 'Water', 'Youth', 'Zebra'],
  medium: ['Acknowledge', 'Beautiful', 'Challenge', 'Determine', 'Efficient', 'Frequency', 'Generate', 'Highlight', 'Influence', 'Justified', 'Knowledge', 'Landscape', 'Motivated', 'Negotiate', 'Objective', 'Practical', 'Qualified', 'Resilient', 'Strategic', 'Transform', 'Understand', 'Versatile', 'Workplace', 'Expertise', 'Benchmark'],
  hard: ['Acknowledgment', 'Circumference', 'Bureaucratic', 'Surveillance', 'Phenomenon', 'Infrastructure', 'Approximately', 'Philanthropist', 'Entrepreneurial', 'Sophisticated', 'Miscellaneous', 'Unprecedented', 'Parliamentary', 'Revolutionary', 'Accountability', 'Comprehensive', 'Disadvantageous', 'Internationally', 'Simultaneously', 'Telecommunication', 'Discrimination', 'Extravaganza', 'Multidimensional', 'Straightforward', 'Reconnaissance']
};
let wt = {};

function initWT(cfg) {
  document.getElementById('bc-label').textContent = 'Word Typing Test';
  const words = shuffle([...WB[cfg.level]]).slice(0, 20);
  wt = { words, answered: {}, correct: 0, wrong: 0, timeLeft: cfg.time, total: cfg.time, interval: null };

  document.getElementById('test-container').innerHTML = `
    <div class="ts-hdr">
      <div class="ts-hdr-left">
        <div class="ts-test-label"></div>
        
      </div>
      <div class="ts-hdr-right">
        <button class="ts-skip-btn" onclick="finishWT()">&#9197; Skip</button>
        <div class="ts-timer">
          <div class="ts-timer-num" id="wt-tnum" style="color:var(--accent);">${cfg.time < 60 ? cfg.time : fmt(cfg.time)}</div>
          <div class="ts-timer-lbl">seconds left</div>
          <div class="ts-timer-bar"><div class="ts-timer-fill" id="wt-tbar"></div></div>
        </div>
      </div>
    </div>
    <div class="ts-stats-bar" style="display:none;">
      <div class="ts-stat"><div class="ts-stat-val" id="wt-wpm">0</div><div class="ts-stat-lbl">WPM</div></div>
      <div class="ts-stat"><div class="ts-stat-val" id="wt-acc">100%</div><div class="ts-stat-lbl">Accuracy</div></div>
      <div class="ts-stat"><div class="ts-stat-val" id="wt-correct">0</div><div class="ts-stat-lbl">Correct</div></div>
      <div class="ts-stat"><div class="ts-stat-val" id="wt-total">${words.length}</div><div class="ts-stat-lbl">Total Words</div></div>
    </div>
    <div class="ts-tbl-wrap" id="wt-table-wrap" style="max-width:700px;margin:0 auto;">
      <table class="ts-tbl" style="width:100%;table-layout:fixed;">
        <thead><tr><th style="width:40px;">#</th><th style="width:180px;">WORD</th><th>YOUR INPUT</th><th style="width:80px;">STATUS</th></tr></thead>
        <tbody id="wt-tbody"></tbody>
      </table>
    </div>
    <div class="ts-results" id="wt-results">
      <div class="ts-res-title">Word Typing Results</div>
      
      <div class="ts-res-grid">
        <div class="ts-res-stat"><div class="ts-res-val" id="wtr-wpm">-</div><div class="ts-res-lbl">WPM</div></div>
        <div class="ts-res-stat"><div class="ts-res-val" id="wtr-acc">-</div><div class="ts-res-lbl">Accuracy</div></div>
        <div class="ts-res-stat"><div class="ts-res-val" id="wtr-correct">-</div><div class="ts-res-lbl">Correct</div></div>
        <div class="ts-res-stat"><div class="ts-res-val" id="wtr-wrong">-</div><div class="ts-res-lbl">Wrong / Skipped</div></div>
      </div>
      <div class="ts-res-divider"></div>
      <div class="ts-res-actions">
        <button class="ts-btn-back" onclick="goBack()">&#8592; Back to Portal</button>
        <button class="ts-btn-submit" onclick="submitRes('Word Typing')">Submit Results</button>
      </div>
    </div>`;

  buildWTTable(words);
  wt.interval = setInterval(wtTick, 1000);
  setTimeout(() => { const f = document.querySelector('#wt-tbody .ti'); if (f) f.focus(); }, 80);
}

function buildWTTable(words) {
  const tb = document.getElementById('wt-tbody');
  tb.innerHTML = '';
  words.forEach((w, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${i + 1}</td>
      <td><span class="tw">${w}</span></td>
      <td><input class="ti" id="wti-${i}" placeholder="type here..." onkeydown="wtKey(event,${i})"></td>
      <td><span class="st-dash" id="wts-${i}">-</span></td>`;
    tb.appendChild(tr);
  });
}

function wtKey(e, i) {
  // Allow backspace freely
  if (e.key === 'Backspace') return;
  
  if (e.key === 'Delete') { e.preventDefault(); return; }
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) { e.preventDefault(); return; }
  if ((e.ctrlKey || e.metaKey) && ['a', 'z', 'x', 'A', 'Z', 'X'].includes(e.key)) { e.preventDefault(); return; }
  if (e.key === 'Enter' || e.key === 'Tab') {
    e.preventDefault();
    wtSubmit(i);
    const next = document.getElementById('wti-' + (i + 1));
    if (next) next.focus();
  }
}

function wtSubmit(i) {
  if (wt.answered[i] !== undefined) return;
  const inp = document.getElementById('wti-' + i);
  const v = inp.value.trim();
  if (!v) return;
  const ok = v === wt.words[i];
  wt.answered[i] = ok;
  inp.disabled = true;
  inp.classList.add(ok ? 'ok' : 'err');
  document.getElementById('wts-' + i).innerHTML = ok ? '<span class="st-ok">&#10003;</span>' : '<span class="st-err">&#10007;</span>';
  if (ok) wt.correct++; else wt.wrong++;
  updateWTLive();
  if (Object.keys(wt.answered).length >= wt.words.length) finishWT();
}

function updateWTLive() {
  const elapsed = wt.total - wt.timeLeft;
  const wpm = elapsed > 0 ? Math.round(wt.correct / Math.max(elapsed / 60, .001)) : 0;
  const tot = wt.correct + wt.wrong;
  const acc = tot > 0 ? Math.round((wt.correct / tot) * 100) : 100;
  document.getElementById('wt-wpm').textContent = wpm;
  document.getElementById('wt-acc').textContent = acc + '%';
  document.getElementById('wt-correct').textContent = wt.correct;
}

function wtTick() {
  wt.timeLeft--;
  const el = document.getElementById('wt-tnum');
  el.textContent = wt.timeLeft < 60 ? wt.timeLeft : fmt(wt.timeLeft);
  el.style.color = wt.timeLeft <= 10 ? 'var(--red)' : wt.timeLeft <= 20 ? 'var(--yellow)' : 'var(--accent)';
  document.getElementById('wt-tbar').style.width = (wt.timeLeft / wt.total * 100) + '%';
  if (wt.timeLeft <= 0) finishWT();
}

function finishWT() {
  clearInterval(wt.interval);
  const elapsed = wt.total - wt.timeLeft;
  const wpm = Math.round(wt.correct / Math.max(elapsed / 60, .016));
  const tot = wt.correct + wt.wrong;
  const acc = tot > 0 ? Math.round((wt.correct / tot) * 100) : 100;
 document.getElementById('wtr-wpm').textContent = wpm;
  document.getElementById('wtr-wpm').style.color = 'var(--green)';
  document.getElementById('wtr-acc').textContent = acc + '%';
  document.getElementById('wtr-acc').style.color = 'var(--green)';
  document.getElementById('wtr-correct').textContent = wt.correct;
  document.getElementById('wtr-correct').style.color = 'var(--green)';
  document.getElementById('wtr-wrong').textContent = wt.wrong;
  document.getElementById('wtr-wrong').style.color = 'var(--red)';
  document.getElementById('wt-table-wrap').style.display = 'none';
  document.querySelector('.ts-stats-bar').style.display = 'none';
  document.querySelector('.ts-hdr').style.display = 'none';
  document.getElementById('wt-results').style.display = 'block';
}

// KNOWLEDGE TEST
const KS = {
  sva1: { questions: [
    { q: 'The box of old letters __ under the bed.', o: ['remain', 'remains', 'were', 'have'], a: 1 },
    { q: 'Several of the students __ already left.', o: ['has', 'is', 'have', 'was'], a: 2 },
    { q: 'Neither the manager nor the employees __ willing to compromise.', o: ['is', 'was', 'are', 'has'], a: 2 },
    { q: 'The quality of the products __ improved over time.', o: ['have', 'were', 'has', 'are'], a: 2 },
    { q: 'A number of issues __ raised during the discussion.', o: ['was', 'has', 'were', 'is'], a: 2 },
    { q: 'The number of complaints __ decreasing steadily.', o: ['are', 'have', 'is', 'were'], a: 2 },
    { q: 'Each of the participants __ given a certificate.', o: ['were', 'have', 'was', 'are'], a: 2 },
    { q: 'The team, along with their coach, __ practicing daily.', o: ['are', 'were', 'is', 'have'], a: 2 },
    { q: 'Either the keys or the wallet __ on the table.', o: ['is', 'are', 'were', 'have'], a: 0 },
    { q: 'There __ many reasons to reconsider the decision.', o: ['is', 'was', 'are', 'has'], a: 2 },
    { q: 'A pair of glasses __ on the desk.', o: ['are', 'were', 'is', 'have'], a: 2 },
    { q: 'The results of the experiment __ published last week.', o: ['was', 'has', 'were', 'is'], a: 2 },
    { q: 'Everyone in the room __ their own opinion.', o: ['have', 'has', 'are', 'were'], a: 1 },
    { q: 'Many a worker __ faced this challenge before.', o: ['have', 'are', 'has', 'were'], a: 2 },
    { q: 'The books on the shelf __ covered in dust.', o: ['is', 'was', 'are', 'has'], a: 2 },
  ]},
  comp1: { questions: [
    { q: 'The bouquet of roses on the windowsill __ fresh this morning.', o: ['smell', 'smells', 'smelled', 'smelling'], a: 1 },
    { q: 'Despite his fear, he walked __ the dark alley with determination.', o: ['into', 'onto', 'in', 'at'], a: 0 },
    { q: 'Neither the manager nor the assistants __ willing to compromise on the proposal.', o: ['is', 'are', 'was', 'have'], a: 1 },
    { q: 'The thunder roared like a lion, and lightning __ across the sky.', o: ['dance', 'danced', 'dances', 'dancing'], a: 1 },
    { q: 'She enjoys reading novels, __ watching documentaries on history.', o: ['but', 'and', 'so', 'although'], a: 1 },
    { q: 'Each of the paintings in the gallery __ carefully examined by the visitors.', o: ['is', 'are', 'was', 'have'], a: 0 },
    { q: 'If he __ earlier, he would not have missed the train.', o: ['leaves', 'left', 'had left', 'leave'], a: 2 },
    { q: 'The river near the village __ peaceful in the mornings.', o: ['is', 'are', 'were', 'have'], a: 0 },
    { q: 'The little boy ran __ the park, laughing with delight.', o: ['at', 'into', 'onto', 'through'], a: 3 },
    { q: 'Her words were as sharp as a knife, cutting __ the tension in the room.', o: ['through', 'over', 'in', 'on'], a: 0 },
    { q: 'Either the notebooks or the pen __ missing from the desk.', o: ['is', 'are', 'were', 'have'], a: 0 },
    { q: 'The students completed the project quickly, __ they had underestimated its difficulty.', o: ['because', 'although', 'but', 'so'], a: 1 },
    { q: 'The choir, along with the conductor, __ singing beautifully during the recital.', o: ['are', 'is', 'were', 'have'], a: 1 },
    { q: 'She was over the moon when she received the letter, which __ unexpected but delightful.', o: ['is', 'was', 'were', 'has'], a: 1 },
    { q: 'The moonlight danced on the water, making the lake appear as __ as a silver mirror.', o: ['bright', 'brighter', 'brightness', 'brightly'], a: 3 },
  ]},
  gram1: { questions: [
    { q: 'The team of engineers __ finalising the design for the new bridge.', o: ['is', 'are', 'were', 'have'], a: 0 },
    { q: 'Neither the students nor the teacher __ aware of the schedule change.', o: ['is', 'are', 'was', 'have'], a: 1 },
    { q: 'She enjoys both reading novels __ watching documentaries.', o: ['and', 'but', 'so', 'although'], a: 0 },
    { q: 'The books on the shelf __ covered in dust after the long vacation.', o: ['is', 'are', 'was', 'has'], a: 1 },
    { q: 'He walked carefully __ the slippery floor to avoid falling.', o: ['in', 'across', 'onto', 'at'], a: 1 },
    { q: 'If she __ harder, she would have passed the exam with distinction.', o: ['studies', 'had studied', 'studied', 'study'], a: 1 },
    { q: "The new policies, along with the manager, __ being discussed in today's meeting.", o: ['is', 'are', 'were', 'have'], a: 0 },
    { q: 'The sun and the moon __ symbols often used in literature to represent opposites.', o: ['is', 'are', 'was', 'has'], a: 1 },
    { q: 'He ran through the park, __ his dog closely behind him.', o: ['having', 'with', 'in', 'on'], a: 1 },
    { q: 'The teacher said that all the students __ submitted their assignments on time.', o: ['has', 'have', 'is', 'was'], a: 1 },
    { q: 'The river reflected the moonlight, making it appear __ than usual.', o: ['bright', 'brighter', 'brightly', 'brightness'], a: 1 },
    { q: '"Break the ice" in this conversation means __.', o: ['to shatter something', 'to start a friendly conversation', 'to be rude', 'to stop a meeting'], a: 1 },
    { q: 'Either the car keys or the wallet __ missing from the table.', o: ['is', 'are', 'was', 'have'], a: 0 },
    { q: 'The results of the study __ published last month in a renowned journal.', o: ['was', 'is', 'were', 'has'], a: 2 },
    { q: 'She looked at the painting, __ struck by its vivid colors.', o: ['being', 'and', 'was', 'which'], a: 3 },
    { q: 'The phrase "spill the beans" means __.', o: ['to make a mess', 'to reveal a secret', 'to cook food', 'to get confused'], a: 1 },
    { q: "Many a child __ fascinated by the magician's tricks.", o: ['is', 'was', 'are', 'were'], a: 1 },
    { q: 'The manager requested that the report __ completed by tomorrow.', o: ['is', 'be', 'are', 'was'], a: 1 },
    { q: 'The cat jumped __ the roof and then disappeared from sight.', o: ['into', 'in', 'onto', 'on'], a: 2 },
    { q: 'His explanation was clear and concise, __ everyone understood the instructions immediately.', o: ['so', 'but', 'although', 'for'], a: 0 },
  ]},
  sva2: { questions: [
    { q: 'The stack of old newspapers in the corner of the attic __ damp from the morning humidity.', o: ['are', 'is', 'were', 'have'], a: 1 },
    { q: 'Several of the students in the science club __ already completed their experiments before the deadline.', o: ['has', 'have', 'is', 'was'], a: 1 },
    { q: 'Neither the chef nor the waiters __ aware of the sudden change in the menu.', o: ['is', 'are', 'was', 'have'], a: 1 },
    { q: 'The variety of exotic fruits at the market __ attracting more customers every week.', o: ['are', 'is', 'were', 'have'], a: 1 },
    { q: 'A number of birds __ nesting in the old tree behind the library.', o: ['is', 'has', 'were', 'are'], a: 3 },
    { q: 'The number of complaints from residents __ increased since the new construction began.', o: ['are', 'is', 'have', 'were'], a: 1 },
    { q: 'Each of the paintings in the gallery __ carefully inspected by the curator before the exhibition.', o: ['have', 'was', 'is', 'are'], a: 2 },
    { q: 'The committee members, along with their advisor, __ discussing the proposal for the upcoming event.', o: ['are', 'is', 'were', 'have'], a: 1 },
    { q: 'Either the notebook or the pen __ missing from the study desk this morning.', o: ['are', 'were', 'is', 'have'], a: 2 },
    { q: 'There __ several obstacles preventing the team from completing the project on time.', o: ['is', 'are', 'was', 'has'], a: 1 },
    { q: 'A pair of shoes __ left outside the entrance overnight.', o: ['were', 'is', 'are', 'have'], a: 1 },
    { q: 'The results of the survey __ surprising many of the researchers who expected different trends.', o: ['is', 'was', 'were', 'has'], a: 2 },
    { q: 'Everyone in the neighborhood __ invited to participate in the annual cleanup drive.', o: ['are', 'has', 'have', 'is'], a: 3 },
    { q: 'Many a traveler __ found themselves lost in the winding streets of the old city.', o: ['has', 'are', 'have', 'was'], a: 0 },
    { q: 'The books on the top shelf, along with a few notebooks, __ covered in a thick layer of dust.', o: ['is', 'are', 'was', 'have'], a: 1 },
  ]}
};
let kt = {};

function initKT(cfg) {
  document.getElementById('bc-label').textContent = 'Knowledge Test';
  kt = { qs: KS[cfg.set].questions, ans: new Array(KS[cfg.set].questions.length).fill(null), cur: 0, timeLeft: 30, interval: null };

  document.getElementById('test-container').innerHTML = `
    <div class="ts-kt-wrap">
      <div class="ts-kt-hdr">
        <div class="ts-test-label"></div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="ts-kt-qnum" id="kt-qnum"></span>
          <div class="ts-timer" style="min-width:80px;">
            <div class="ts-timer-num" id="kt-tnum" style="font-size:1.4rem;">30</div>
            <div class="ts-timer-lbl">sec left</div>
            <div class="ts-timer-bar"><div class="ts-timer-fill" id="kt-tbar" style="width:100%;"></div></div>
          </div>
        </div>
      </div>
      <div class="ts-pbar"><div class="ts-pfill" id="kt-pfill"></div></div>
      <div id="kt-qarea"></div>
      <div class="ts-q-nav" id="kt-qnav">
        <button class="ts-qb" id="kt-prev" onclick="ktNav(-1)">← Previous</button>
        <button class="ts-qb pri" id="kt-next" onclick="ktNav(1)">Next →</button>
      </div>
     <div class="ts-results" id="kt-results" style="display:none;margin:0 auto;">
        <div class="ts-res-icon"></div>
        <div class="ts-res-title">Knowledge Test Results</div>
        <div class="ts-res-grid">
          <div class="ts-res-stat"><div class="ts-res-val" id="kr-score">-</div><div class="ts-res-lbl">Score</div></div>
          <div class="ts-res-stat"><div class="ts-res-val" id="kr-acc">-</div><div class="ts-res-lbl">Accuracy</div></div>
          <div class="ts-res-stat"><div class="ts-res-val" id="kr-correct">-</div><div class="ts-res-lbl">Correct</div></div>
          <div class="ts-res-stat"><div class="ts-res-val" id="kr-wrong">-</div><div class="ts-res-lbl">Wrong</div></div>
        </div>
        <div class="ts-res-divider"></div>
        <div class="ts-res-actions">
          <button class="ts-btn-back" onclick="goBack()">← Back to Portal</button>
          <button class="ts-btn-save" onclick="saveRes('Knowledge Test')">Submit Results</button>
        </div>
      </div>
    </div>`;

  kt.interval = setInterval(ktTick, 1000);
  renderKQ();
}

function ktTick() {
  kt.timeLeft--;
  const el = document.getElementById('kt-tnum');
  if (!el) { clearInterval(kt.interval); return; }
  el.textContent = kt.timeLeft;
  el.style.color = kt.timeLeft <= 5 ? 'var(--red)' : kt.timeLeft <= 10 ? 'var(--yellow)' : 'var(--accent)';
  document.getElementById('kt-tbar').style.width = (kt.timeLeft / 30 * 100) + '%';
  if (kt.timeLeft <= 0) finishKT();
}

function renderKQ() {
  const q = kt.qs[kt.cur], total = kt.qs.length, ua = kt.ans[kt.cur];
  document.getElementById('kt-qnum').textContent = `${kt.cur + 1} / ${total}`;
  document.getElementById('kt-pfill').style.width = `${((kt.cur + 1) / total) * 100}%`;
  document.getElementById('kt-qarea').innerHTML = `
    <div class="ts-q-card">
      <div class="ts-q-txt">${kt.cur + 1}. ${q.q}</div>
      <div class="ts-opts">${q.o.map((op, i) => `
        <button class="ts-opt ${ua === i ? 'sel' : ''}" onclick="selectK(${i})">
          <span class="ts-opt-letter">${String.fromCharCode(65 + i)}</span>${op}
        </button>`).join('')}
      </div>
    </div>`;
  document.getElementById('kt-prev').disabled = kt.cur === 0;
  document.getElementById('kt-next').textContent = kt.cur === total - 1 ? 'Submit' : 'Next \u2192';
}

function selectK(i) { kt.ans[kt.cur] = i; renderKQ(); }

function ktNav(d) {
  if (d === 1 && kt.cur === kt.qs.length - 1) { finishKT(); return; }
  kt.cur = Math.max(0, Math.min(kt.qs.length - 1, kt.cur + d));
  renderKQ();
}

function finishKT() {
  clearInterval(kt.interval);
  let cor = 0;
  kt.qs.forEach((q, i) => { if (kt.ans[i] === q.a) cor++; });
  const total = kt.qs.length, acc = Math.round((cor / total) * 100);
  document.getElementById('kr-score').textContent = `${cor}/${total}`;
  document.getElementById('kr-acc').textContent = acc + '%';
  document.getElementById('kr-correct').textContent = cor;
  document.getElementById('kr-wrong').textContent = total - cor;
  document.getElementById('kt-qarea').style.display = 'none';
  document.getElementById('kt-qnav').style.display = 'none';
  document.querySelector('.ts-kt-hdr').style.display = 'none';
  document.querySelector('.ts-pbar').style.display = 'none';
  document.getElementById('kt-results').style.display = 'block';
}

// ── LOAD CONFIG — must run after all functions above are defined ──
const raw = sessionStorage.getItem('testConfig');
const savedTheme = sessionStorage.getItem('appTheme');

if (savedTheme === 'light') {
  dark = false;
  document.body.setAttribute('data-theme', 'light');
  document.getElementById('thLbl').textContent = 'Dark';
  document.getElementById('themeIcon').innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
}

if (!raw) {
  document.getElementById('test-container').innerHTML = '<p style="color:var(--text2);text-align:center;margin-top:80px;font-size:.95rem;">No test config found. <a href="/html/index.html" style="color:var(--accent);">Back to portal</a></p>';
} else {
  const cfg = JSON.parse(raw);
  if (cfg.type === 'ta') initTA(cfg);
  else if (cfg.type === 'wt') initWT(cfg);
  else if (cfg.type === 'kt') initKT(cfg);
}