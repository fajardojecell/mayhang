// PORTAL: index.html only
// Depends on script.js being loaded first (toggleTheme, fmt, shuffle, saveRes)
 
// ── QUESTION BANKS ──
 
const CR_QUESTIONS = [
  { q: "A colleague constantly interrupts you during meetings. What is the most professional response?", o: ["Ignore them and continue talking", "Politely address it privately after the meeting", "Interrupt them back to make a point", "Report them to HR immediately"], a: 1 },
  { q: "Two team members are in a heated argument that is affecting productivity. As a team lead, what do you do first?", o: ["Let them resolve it themselves", "Separate them and listen to each side privately", "Take sides with whoever you think is right", "Ignore it and hope it resolves itself"], a: 1 },
  { q: "A client is angry about a delayed project. How do you handle it?", o: ["Blame the delay on your team", "Apologize, explain the situation, and offer a solution", "Tell them delays are normal and unavoidable", "Avoid their calls until the project is done"], a: 1 },
  { q: "You disagree with your manager's decision on a project. What is the best course of action?", o: ["Complain to your colleagues", "Request a private meeting to share your perspective respectfully", "Refuse to follow the decision", "Do it your own way without informing anyone"], a: 1 },
  { q: "A coworker takes credit for your idea in a team meeting. You should:", o: ["Confront them aggressively in front of everyone", "Say nothing and let it go permanently", "Calmly clarify your contribution in the moment", "Complain to everyone except the person involved"], a: 2 },
  { q: "What is the first step in resolving a workplace conflict?", o: ["Escalate to management immediately", "Identify and understand the root cause", "Avoid the person involved", "Send a complaint email"], a: 1 },
  { q: "A new team member is struggling and causing delays. The best approach is to:", o: ["Report them to the manager right away", "Offer guidance and support to help them improve", "Do their work for them silently", "Exclude them from important tasks"], a: 1 },
  { q: "During a negotiation, the other party becomes aggressive. You should:", o: ["Match their aggression to show strength", "Stay calm, acknowledge their concerns, and redirect the discussion", "Walk out of the negotiation immediately", "Give in to all their demands to end the conflict"], a: 1 },
  { q: "Which of the following best describes active listening in conflict resolution?", o: ["Waiting for your turn to speak", "Fully concentrating, understanding, and responding thoughtfully", "Nodding without paying attention", "Repeating everything the other person says"], a: 1 },
  { q: "A team member frequently misses deadlines affecting the whole group. You should:", o: ["Cover for them without saying anything", "Address it directly with them and discuss solutions", "Gossip about them to the rest of the team", "Immediately remove them from the project"], a: 1 },
  { q: "What does 'win-win' mean in conflict resolution?", o: ["One party gets everything they want", "Both parties find a mutually satisfactory solution", "The conflict is avoided entirely", "Management decides the outcome"], a: 1 },
  { q: "A customer complains loudly in a public area. The best response is to:", o: ["Argue with them publicly", "Calmly invite them to a private space and address their concern", "Ignore them until they calm down", "Call security immediately"], a: 1 },
  { q: "You receive harsh criticism from a peer about your work. The most professional response is to:", o: ["Dismiss the feedback entirely", "Get defensive and explain every decision", "Listen carefully, ask clarifying questions, and thank them", "Criticize their work in return"], a: 2 },
  { q: "Which communication style is most effective in resolving conflict?", o: ["Passive — avoid expressing opinions", "Aggressive — dominate the conversation", "Assertive — express needs clearly and respectfully", "Passive-aggressive — hint at issues without addressing them"], a: 2 },
  { q: "When mediating a conflict between two people, a mediator should:", o: ["Take the side of the person they know better", "Remain neutral and help both parties communicate", "Make the final decision for both parties", "Share confidential information to speed up resolution"], a: 1 },
  { q: "Which of the following is NOT a healthy conflict resolution strategy?", o: ["Compromise", "Collaboration", "Avoidance as a permanent solution", "Active listening"], a: 2 },
  { q: "A teammate sends you an angry email. The best first response is to:", o: ["Reply with an equally emotional message", "Forward it to your manager without responding", "Take time to calm down before responding professionally", "Delete it and pretend you never received it"], a: 2 },
  { q: "Empathy in conflict resolution means:", o: ["Agreeing with everything the other person says", "Understanding and acknowledging the other person's feelings and perspective", "Feeling sorry for the other person", "Avoiding difficult conversations"], a: 1 },
  { q: "The goal of conflict resolution in a workplace is to:", o: ["Determine who is right and who is wrong", "Punish the person who started the conflict", "Restore working relationships and find a productive solution", "Ensure the conflict never happens again by removing one party"], a: 2 },
  { q: "What should you do if a conflict cannot be resolved between two parties directly?", o: ["Escalate it to a neutral third party or mediator", "Force one party to apologize", "Ignore it and separate the two parties permanently", "Make it a team discussion in a group meeting"], a: 0 }
];
 
const GR_QUESTIONS = [
  { q: "The team of engineers __ finalising the design for the new bridge.", o: ["is", "are", "were", "have"], a: 0 },
  { q: "Neither the students nor the teacher __ aware of the schedule change.", o: ["is", "are", "was", "have"], a: 1 },
  { q: "She enjoys both reading novels __ watching documentaries.", o: ["and", "but", "so", "although"], a: 0 },
  { q: "The books on the shelf __ covered in dust after the long vacation.", o: ["is", "are", "was", "has"], a: 1 },
  { q: "He walked carefully __ the slippery floor to avoid falling.", o: ["in", "across", "onto", "at"], a: 1 },
  { q: "If she __ harder, she would have passed the exam with distinction.", o: ["studies", "had studied", "studied", "study"], a: 1 },
  { q: "The new policies, along with the manager, __ being discussed in today's meeting.", o: ["is", "are", "were", "have"], a: 0 },
  { q: "The sun and the moon __ symbols often used in literature to represent opposites.", o: ["is", "are", "was", "has"], a: 1 },
  { q: "He ran through the park, __ his dog closely behind him.", o: ["having", "with", "in", "on"], a: 1 },
  { q: "The teacher said that all the students __ submitted their assignments on time.", o: ["has", "have", "is", "was"], a: 1 },
  { q: "The river reflected the moonlight, making it appear __ than usual.", o: ["bright", "brighter", "brightly", "brightness"], a: 1 },
  { q: '"Break the ice" in this conversation means __.', o: ["to shatter something", "to start a friendly conversation", "to be rude", "to stop a meeting"], a: 1 },
  { q: "Either the car keys or the wallet __ missing from the table.", o: ["is", "are", "was", "have"], a: 0 },
  { q: "The results of the study __ published last month in a renowned journal.", o: ["was", "is", "were", "has"], a: 2 },
  { q: "She looked at the painting, __ struck by its vivid colors.", o: ["being", "and", "was", "which"], a: 3 },
  { q: 'The phrase "spill the beans" means __.', o: ["to make a mess", "to reveal a secret", "to cook food", "to get confused"], a: 1 },
  { q: "Many a child __ fascinated by the magician's tricks.", o: ["is", "was", "are", "were"], a: 1 },
  { q: "The manager requested that the report __ completed by tomorrow.", o: ["is", "be", "are", "was"], a: 1 },
  { q: "The cat jumped __ the roof and then disappeared from sight.", o: ["into", "in", "onto", "on"], a: 2 },
  { q: "His explanation was clear and concise, __ everyone understood the instructions immediately.", o: ["so", "but", "although", "for"], a: 0 }
];
 
// ── LANDING / LOCK ──
 
let activePortal = null;
let crTimer = { timeLeft: 60, total: 60, interval: null };
let grTimer = { timeLeft: 60, total: 60, interval: null };
 
function enterPortal(t) {
  if (activePortal && activePortal !== t) return;
  activePortal = t;
 
  ['typing', 'verbal', 'excel'].forEach(x => {
    if (x !== t) document.getElementById('card-' + x).classList.add('locked');
  });
 
  document.getElementById('landing').style.display = 'none';
  document.getElementById('portal').style.display = 'block';
 
 if (t === 'typing') {
    document.querySelector('.mb').style.display = '';
    setTimeout(() => { openGroup('typing'); showSec('ta'); }, 50);
  } else if (t === 'verbal') {
    showVerbalPortal();
  } else if (t === 'excel') {
    showExcelPortal();
  }
}
 
function goLanding() {
  activePortal = null;
  window.crState = null;
  window.grState = null;
  clearInterval(crTimer.interval);
  clearInterval(grTimer.interval);
  ['typing', 'verbal', 'excel'].forEach(x => {
    document.getElementById('card-' + x).classList.remove('locked');
  });

  // Clean up injected sidebars and verbal content
  document.querySelectorAll('#sbg-verbal, #sbk-verbal, #sbg-excel, #sbk-excel').forEach(el => el.remove());
  document.querySelectorAll('.sb-locked-row').forEach(el => el.remove());
  const verbalMb = document.getElementById('verbal-mb');
  if (verbalMb) verbalMb.remove();

  // Reset typing sidebar
  document.getElementById('sbg-typing').style.display = '';
  document.getElementById('sbk-typing').style.display = '';
  document.getElementById('sbg-typing').classList.remove('open');
  document.getElementById('sbk-typing').style.maxHeight = '0';

  // Restore typing mb
  document.querySelector('.mb').style.display = '';

  document.getElementById('landing').style.display = 'block';
  document.getElementById('portal').style.display = 'none';
}
// ── SIDEBAR GROUPS ──
 
function openGroup(g) {
  const kids = document.getElementById('sbk-' + g);
  const hdr = document.getElementById('sbg-' + g);
  if (kids && hdr) {
    kids.style.maxHeight = kids.scrollHeight + 'px';
    hdr.classList.add('open');
  }
}
 
function toggleGroup(g) {
  const kids = document.getElementById('sbk-' + g);
  const hdr = document.getElementById('sbg-' + g);
  const isOpen = hdr.classList.contains('open');
  hdr.classList.toggle('open', !isOpen);
  kids.style.maxHeight = isOpen ? '0' : kids.scrollHeight + 'px';
}
 
// ── SECTIONS (Typing Portal) ──
 
const SECS = ['ta', 'wt', 'kt'];
const BC_MAP = { ta: 'SELECT TEST', wt: 'WORD TYPING TEST', kt: 'KNOWLEDGE TEST' };
 
function showSec(name) {
  SECS.forEach(s => document.getElementById('sec-' + s).classList.remove('on'));
  document.getElementById('sec-' + name).classList.add('on');
  document.getElementById('bc').textContent = BC_MAP[name] || name.toUpperCase();
  ['ta', 'wt', 'kt'].forEach(n => {
    const el = document.getElementById('nav-' + n);
    if (el) el.classList.toggle('active', n === name);
  });
 
  if (name === 'ta') {
    document.getElementById('ta-level').value = '';
    document.getElementById('ta-sub-wrap').style.display = 'none';
    document.getElementById('ta-start-btn').disabled = true;
  }
 
  if (name === 'wt') {
    document.getElementById('wt-time').value = '60';
    document.getElementById('wt-level').value = 'medium';
  }
 
  if (name === 'kt') {
    document.getElementById('kt-set').value = '';
    document.getElementById('kt-start-btn').disabled = true;
  }
}
 
// ── TYPING ASSESSMENT ──
 
function taLevelChange() {
  const v = document.getElementById('ta-level').value;
  const wrap = document.getElementById('ta-sub-wrap');
  wrap.style.display = v === 'professional' ? 'block' : 'none';
  document.getElementById('ta-start-btn').disabled = !v;
}
 
function startTA() {
  const level = document.getElementById('ta-level').value;
  const time = document.getElementById('ta-time').value;
  if (!level) return;
  const subtopic = document.getElementById('ta-subtopic').value;
  sessionStorage.setItem('testConfig', JSON.stringify({
    type: 'ta', level, subtopic, time: parseInt(time)
  }));
  sessionStorage.setItem('appTheme', dark ? 'dark' : 'light');
  window.location.href = 'test-stage.html';
}
 
// ── WORD TYPING ──
 
function startWT() {
  const time = document.getElementById('wt-time').value;
  const level = document.getElementById('wt-level').value;
  sessionStorage.setItem('testConfig', JSON.stringify({
    type: 'wt', level, time: parseInt(time)
  }));
  sessionStorage.setItem('appTheme', dark ? 'dark' : 'light');
  window.location.href = 'test-stage.html';
}
 
// ── KNOWLEDGE TEST ──
 
function ktSetChange() {
  document.getElementById('kt-start-btn').disabled = !document.getElementById('kt-set').value;
}
 
function startKT() {
  const key = document.getElementById('kt-set').value;
  if (!key) return;
  sessionStorage.setItem('testConfig', JSON.stringify({
    type: 'kt', set: key
  }));
  sessionStorage.setItem('appTheme', dark ? 'dark' : 'light');
  window.location.href = 'test-stage.html';
}
 
// ── VERBAL PORTAL ──
 
function showVerbalPortal() {
 document.getElementById('sbg-typing').style.display = 'none';
  document.getElementById('sbk-typing').style.display = 'none';
  document.querySelectorAll('.sb-locked-row').forEach(el => el.remove());

  // Hide typing mb instead of destroying it
  document.querySelector('.mb').style.display = 'none';

  // Remove old verbal sidebar if exists
  const oldSbg = document.getElementById('sbg-verbal');
  const oldSbk = document.getElementById('sbk-verbal');
  if (oldSbg) oldSbg.remove();
  if (oldSbk) oldSbk.remove();

  // Create verbal content area if it doesn't exist
  if (!document.getElementById('verbal-mb')) {
    const vMb = document.createElement('div');
    vMb.id = 'verbal-mb';
    document.querySelector('.mb').insertAdjacentElement('afterend', vMb);
  }
  document.getElementById('verbal-mb').style.display = '';

  const sidebar = document.querySelector('.sb');
  const secLbl = sidebar.querySelector('.sb-sec-lbl');

  secLbl.insertAdjacentHTML('afterend', `
    <div class="sb-group open" id="sbg-verbal" onclick="toggleGroup('verbal')">
      <span>🎤 VERBAL / KNOWLEDGE</span><span class="sa">▾</span>
    </div>
    <div class="sb-kids" id="sbk-verbal" style="max-height:300px;">
      <div class="sb-kid active" id="nav-vc" onclick="showVerbalSec('vc')">
        Verbal Communication<span class="sk-sub"></span>
      </div>
      <div class="sb-kid" id="nav-cr" onclick="showVerbalSec('cr')">
        Conflict Resolution<span class="sk-sub"></span>
      </div>
      <div class="sb-kid" id="nav-gr" onclick="showVerbalSec('gr')">
        Grammar Test<span class="sk-sub"></span>
      </div>
    </div>
    <div class="sb-locked-row">
      <span>⌨️ TYPING ASSESSMENT</span><span class="lk-badge">🔒 Locked</span>
    </div>
    <div class="sb-locked-row">
      <span>📊 EXCEL ASSESSMENT</span><span class="lk-badge">🔒 Locked</span>
    </div>
  `);
 
  document.querySelector('.bc').innerHTML = 'VERBAL / KNOWLEDGE / <span id="bc" style="color:var(--accent)">VERBAL COMMUNICATION</span>';
  showVerbalSec('vc');
}
 
function showVerbalSec(name) {
  clearInterval(crTimer.interval);
  clearInterval(grTimer.interval);
 
  const bcMap = { vc: 'VERBAL COMMUNICATION', cr: 'CONFLICT RESOLUTION', gr: 'GRAMMAR TEST' };
  const bcEl = document.getElementById('bc');
  if (bcEl) bcEl.textContent = bcMap[name] || name.toUpperCase();
 
  ['vc', 'cr', 'gr'].forEach(n => {
    const el = document.getElementById('nav-' + n);
    if (el) el.classList.toggle('active', n === name);
  });
 
  const mb = document.getElementById('verbal-mb');
  if (name === 'vc') {
    mb.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:calc(100vh - 110px);">
        <div style="width:100%;max-width:700px;">
          <div style="background:var(--card);border:1px solid var(--border);border-radius:20px;padding:40px 44px;">
            <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--accent);margin-bottom:6px;"></div>
            <div style="font-family:'Syne',sans-serif;font-size:1.3rem;font-weight:800;color:#44D7E9;margin-bottom:20px;">S-INTRODUCTON RECORDING</div>
            <div style="background:var(--bg3);border:1px solid var(--border);border-radius:12px;padding:20px 24px;margin-bottom:16px;">
              <div style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--text2);margin-bottom:10px;">PROMPT</div>
              <p style="font-size:.92rem;line-height:1.75;color:var(--text);margin:0;">In <strong>5 minutes</strong>, record about <strong>yourself</strong> — your experience, your skills, and <strong>why you are applying to Upstaff</strong>.</p>
            </div>
            <div style="background:var(--bg3);border:1px solid var(--border);border-radius:12px;padding:20px 24px;margin-bottom:16px;">
              <div style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--text2);margin-bottom:10px;">INSTRUCTIONS</div>
              <ol style="font-size:.88rem;line-height:2.2;color:var(--text);padding-left:18px;margin:0;">
                <li>Click the <a href="https://vocaroo.com" target="_blank" style="color:var(--accent);text-decoration:none;font-weight:700;">Vocaroo link</a> to start your recording.</li>
                <li>Save the file as your <strong>FULL NAME</strong>.</li>
                <li>Send it to <a href="mailto:recruitment@upstaff.com.au" style="color:var(--accent);text-decoration:none;font-weight:700;">recruitment@upstaff.com.au</a> <em>or</em> paste the link below.</li>
              </ol>
            </div>
            <div style="background:rgba(245,158,11,.07);border:1px solid rgba(245,158,11,.3);border-radius:12px;padding:16px 20px;margin-bottom:24px;">
              <div style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--yellow);margin-bottom:10px;">TIPS</div>
              <ul style="font-size:.85rem;line-height:2.2;color:var(--text);padding-left:18px;margin:0;">
                <li>Be in a <strong>quiet environment</strong></li>
                <li>Speak <strong>clearly and naturally</strong></li>
                <li>Be <strong>confident</strong> — just be yourself!</li>
              </ul>
            </div>
            <div style="margin-bottom:20px;">
              <label style="display:block;font-size:.8rem;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);margin-bottom:8px;">Paste Vocaroo Link or Recording URL</label>
              <input type="text" id="vc-link" placeholder="https://vocaroo.com/..."
                style="width:100%;padding:14px 18px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:.95rem;outline:none;box-sizing:border-box;"
                onfocus="this.style.borderColor='var(--accent)'" onblur="this.style.borderColor='var(--border)'">
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <a href="https://vocaroo.com" target="_blank"
                style="padding:12px 22px;background:var(--accent);color:#000;border-radius:10px;font-family:'Syne',sans-serif;font-weight:700;font-size:.88rem;text-decoration:none;display:inline-flex;align-items:center;gap:6px;">
                🎙️ OPEN VOCAROO
              </a>
              <button onclick="saveVCLink()"
              
        
              <button onclick="submitVC()"
                style="padding:12px 22px;background:var(--accent);color:#000;border:none;border-radius:10px;font-family:'Syne',sans-serif;font-weight:700;font-size:.88rem;cursor:pointer;">
                SUBMIT
              </button>
            </div>
          </div>
        </div>
      </div>`;
 
  } else if (name === 'cr') {
    if (!window.crState) {
      window.crState = { ans: new Array(CR_QUESTIONS.length).fill(null), cur: 0 };
    }
    mb.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;padding:28px 36px 60px;width:100%;">
        <div style="width:100%;max-width:820px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;flex-direction:column;gap:2px;">
              <div style="font-size:.9rem;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--accent);"></div>
              <span id="cr-qnum" style="font-size:.8rem;color:var(--text2);background:var(--bg3);border:1px solid var(--border);border-radius:20px;padding:4px 14px;display:inline-block;"></span>
            </div>
            <div class="ts-timer">
              <div class="ts-timer-num" id="cr-tnum">60</div>
              <div class="ts-timer-lbl">seconds left</div>
              <div class="ts-timer-bar"><div class="ts-timer-fill" id="cr-tbar" style="width:100%;"></div></div>
            </div>
          </div>
          <div style="height:5px;background:var(--border);border-radius:3px;margin-bottom:24px;overflow:hidden;">
            <div id="cr-pfill" style="height:100%;background:linear-gradient(90deg,var(--accent),#38bdf8);border-radius:3px;transition:width .35s ease;width:0%;"></div>
          </div>
          <div id="cr-qarea"></div>
          <div id="cr-nav" style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;">
            <button class="ts-qb" id="cr-prev" onclick="crNav(-1)">← Previous</button>
            <button class="ts-qb pri" id="cr-next" onclick="crNav(1)">Next →</button>
          </div>
          <div id="cr-results" style="display:none;background:var(--card);border:1px solid var(--border);border-radius:20px;padding:40px 44px;margin-top:16px;">
            <div style="font-size:2rem;margin-bottom:8px;"></div>
            <div style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;color:var(--accent);margin-bottom:6px;">Conflict Resolution Results</div>
            <div style="color:var(--text2);font-size:.85rem;margin-bottom:24px;"></div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:24px;">
              <div style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
                <div id="cr-r-score" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--accent);">-</div>
                <div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Score</div>
              </div>
              <div style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
                <div id="cr-r-acc" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--accent);">-</div>
                <div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Accuracy</div>
              </div>
              <div style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
                <div id="cr-r-correct" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--red);">-</div>
                <div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Correct</div>
              </div>
              <div style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
                <div id="cr-r-wrong" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--red);">-</div>
                <div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Wrong</div>
              </div>
            </div>
            <div style="height:1px;background:var(--border);margin-bottom:20px;"></div>
           <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <button onclick="window.crState=null;showVerbalSec('cr')" style="padding:10px 20px;border:1px solid var(--border);border-radius:9px;background:transparent;color:var(--text);cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.875rem;">Retake</button>
             
              <button onclick="submitCR()" id="cr-submit-btn" style="padding:10px 22px;border:none;border-radius:9px;background:var(--green);color:#fff;cursor:pointer;font-family:'Syne',sans-serif;font-weight:700;font-size:.875rem;">Submit</button>
            </div>
          </div>
        </div>
      </div>`;
    renderCRQ();
    crTimer = { timeLeft: 60, total: 60, interval: null };
    crTimer.interval = setInterval(crTick, 1000);
 
  } else if (name === 'gr') {
    if (!window.grState) {
      window.grState = { ans: new Array(GR_QUESTIONS.length).fill(null), cur: 0 };
    }
    mb.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;padding:28px 36px 60px;width:100%;">
        <div style="width:100%;max-width:820px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;flex-direction:column;gap:2px;">
              <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--accent);"></div>
              <span id="gr-qnum" style="font-size:.8rem;color:var(--text2);background:var(--bg3);border:1px solid var(--border);border-radius:20px;padding:4px 14px;display:inline-block;"></span>
            </div>
            <div class="ts-timer">
              <div class="ts-timer-num" id="gr-tnum">30</div>
              <div class="ts-timer-lbl">seconds left</div>
              <div class="ts-timer-bar"><div class="ts-timer-fill" id="gr-tbar" style="width:100%;"></div></div>
            </div>
          </div>
          <div style="height:5px;background:var(--border);border-radius:3px;margin-bottom:24px;overflow:hidden;">
            <div id="gr-pfill" style="height:100%;background:linear-gradient(90deg,var(--accent),#38bdf8);border-radius:3px;transition:width .35s ease;width:0%;"></div>
          </div>
          <div id="gr-qarea"></div>
          <div id="gr-nav" style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;">
            <button class="ts-qb" id="gr-prev" onclick="grNav(-1)">← Previous</button>
            <button class="ts-qb pri" id="gr-next" onclick="grNav(1)">Next →</button>
          </div>
          <div id="gr-results" style="display:none;background:var(--card);border:1px solid var(--border);border-radius:20px;padding:40px 44px;margin-top:16px;">
            <div style="font-size:2rem;margin-bottom:8px;"></div>
            <div style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;color:var(--accent);margin-bottom:6px;">Grammar Test Results</div>
            <div style="color:var(--text2);font-size:.85rem;margin-bottom:24px;"></div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:24px;">
              <div style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
                <div id="gr-r-score" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--accent);">-</div>
                <div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Score</div>
              </div>
              <div style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
                <div id="gr-r-acc" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--accent);">-</div>
                <div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Accuracy</div>
              </div>
              <div style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
                <div id="gr-r-correct" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--green);">-</div>
                <div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Correct</div>
              </div>
              <div style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
                <div id="gr-r-wrong" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--red);">-</div>
                <div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Wrong</div>
              </div>
            </div>
            <div style="height:1px;background:var(--border);margin-bottom:20px;"></div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <button onclick="window.grState=null;showVerbalSec('gr')" style="padding:10px 20px;border:1px solid var(--border);border-radius:9px;background:transparent;color:var(--text);cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.875rem;">Retake</button>
              
              <button onclick="submitGR()" id="gr-submit-btn" style="padding:10px 22px;border:none;border-radius:9px;background:var(--green);color:#fff;cursor:pointer;font-family:'Syne',sans-serif;font-weight:700;font-size:.875rem;">Submit</button>
            </div>
          </div>
        </div>
      </div>`;
    renderGRQ();
    grTimer = { timeLeft: 60, total: 60, interval: null };
    grTimer.interval = setInterval(grTick, 1000);
  }
}
 
// ── CR & GR TIMERS ──
 
function crTick() {
  crTimer.timeLeft--;
  const el = document.getElementById('cr-tnum');
  const bar = document.getElementById('cr-tbar');
  if (!el) { clearInterval(crTimer.interval); return; }
  el.textContent = crTimer.timeLeft;
  el.style.color = crTimer.timeLeft <= 5 ? 'var(--red)' : crTimer.timeLeft <= 10 ? 'var(--yellow)' : 'var(--accent)';
  if (bar) bar.style.width = (crTimer.timeLeft / crTimer.total * 100) + '%';
  if (crTimer.timeLeft <= 0) finishCR();
}
 
function grTick() {
  grTimer.timeLeft--;
  const el = document.getElementById('gr-tnum');
  const bar = document.getElementById('gr-tbar');
  if (!el) { clearInterval(grTimer.interval); return; }
  el.textContent = grTimer.timeLeft;
  el.style.color = grTimer.timeLeft <= 5 ? 'var(--red)' : grTimer.timeLeft <= 10 ? 'var(--yellow)' : 'var(--accent)';
  if (bar) bar.style.width = (grTimer.timeLeft / grTimer.total * 100) + '%';
  if (grTimer.timeLeft <= 0) finishGR();
}
 
function saveVCLink() {
  const link = document.getElementById('vc-link').value.trim();
  if (!link) return;
  const t = document.getElementById('toast');
  t.textContent = 'Recording Submitted Successfully';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}
 
function submitVC() {
  const link = document.getElementById('vc-link').value.trim();
  if (!link) {
    const t = document.getElementById('toast');
    t.textContent = 'Please paste your Vocaroo link first!';
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
    return;
  }
  const t = document.getElementById('toast');
  t.textContent = '✅ Recording submitted successfully!';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
 
// ── CR & GR TIMERS ──
 
function setCRTime(val) {
  clearInterval(crTimer.interval);
  const t = Math.max(10, Math.min(300, parseInt(val) || 60));
  crTimer.timeLeft = t;
  crTimer.total = t;
  document.getElementById('cr-tnum').textContent = t;
  crTimer.interval = setInterval(crTick, 1000);
}
 
function crTick() {
  crTimer.timeLeft--;
  const el = document.getElementById('cr-tnum');
  if (!el) { clearInterval(crTimer.interval); return; }
  el.textContent = crTimer.timeLeft;
  el.style.color = crTimer.timeLeft <= 5 ? 'var(--red)' : crTimer.timeLeft <= 10 ? 'var(--yellow)' : 'var(--accent)';
  if (crTimer.timeLeft <= 0) finishCR();
}
 
function setGRTime(val) {
  clearInterval(grTimer.interval);
  const t = Math.max(10, Math.min(300, parseInt(val) || 60));
  grTimer.timeLeft = t;
  grTimer.total = t;
  document.getElementById('gr-tnum').textContent = t;
  grTimer.interval = setInterval(grTick, 1000);
}
 
function grTick() {
  grTimer.timeLeft--;
  const el = document.getElementById('gr-tnum');
  if (!el) { clearInterval(grTimer.interval); return; }
  el.textContent = grTimer.timeLeft;
  el.style.color = grTimer.timeLeft <= 5 ? 'var(--red)' : grTimer.timeLeft <= 10 ? 'var(--yellow)' : 'var(--accent)';
  if (grTimer.timeLeft <= 0) finishGR();
}
 
// ── CONFLICT RESOLUTION ──
 
function renderCRQ() {
  const s = window.crState;
  const q = CR_QUESTIONS[s.cur];
  const total = CR_QUESTIONS.length;
  document.getElementById('cr-qnum').textContent = `${s.cur + 1} / ${total}`;
  document.getElementById('cr-pfill').style.width = `${((s.cur + 1) / total) * 100}%`;
  document.getElementById('cr-qarea').innerHTML = `
    <div style="background:var(--card);border:1px solid var(--border);border-radius:16px;padding:28px 32px;margin-bottom:20px;">
      <div style="font-size:1rem;font-weight:500;line-height:1.7;color:var(--text);margin-bottom:20px;">${s.cur + 1}. ${q.q}</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${q.o.map((op, i) => `
          <button onclick="selectCR(${i})"
            style="padding:12px 18px;background:${s.ans[s.cur] === i ? 'rgba(45,212,191,.1)' : 'var(--bg3)'};border:1.5px solid ${s.ans[s.cur] === i ? 'var(--accent)' : 'var(--border)'};border-radius:10px;color:${s.ans[s.cur] === i ? 'var(--accent)' : 'var(--text)'};text-align:left;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.9rem;display:flex;align-items:center;gap:10px;transition:all .15s;">
            <span style="width:26px;height:26px;border-radius:6px;background:${s.ans[s.cur] === i ? 'var(--accent)' : 'var(--bg2)'};color:${s.ans[s.cur] === i ? '#000' : 'var(--text)'};display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:.75rem;font-weight:700;flex-shrink:0;border:1px solid var(--border);">
              ${String.fromCharCode(65 + i)}
            </span>${op}
          </button>`).join('')}
      </div>
    </div>`;
  document.getElementById('cr-prev').disabled = s.cur === 0;
  document.getElementById('cr-next').textContent = s.cur === total - 1 ? 'Submit' : 'Next →';
}
 
function selectCR(i) {
  window.crState.ans[window.crState.cur] = i;
  renderCRQ();
}
 
function crNav(d) {
  const s = window.crState;
  if (d === 1 && s.cur === CR_QUESTIONS.length - 1) { finishCR(); return; }
  s.cur = Math.max(0, Math.min(CR_QUESTIONS.length - 1, s.cur + d));
  renderCRQ();
}
 
function finishCR() {
  clearInterval(crTimer.interval);
  const s = window.crState;
  let cor = 0;
  CR_QUESTIONS.forEach((q, i) => { if (s.ans[i] === q.a) cor++; });
  const total = CR_QUESTIONS.length;
  const acc = Math.round((cor / total) * 100);
  const passColor = acc >= 50 ? 'var(--green)' : 'var(--red)';
  document.getElementById('cr-r-score').textContent = `${cor}/${total}`;
  document.getElementById('cr-r-score').style.color = passColor;
  document.getElementById('cr-r-acc').textContent = acc + '%';
  document.getElementById('cr-r-acc').style.color = passColor;
  document.getElementById('cr-r-correct').textContent = cor;
  document.getElementById('cr-r-correct').style.color = 'var(--green)';
  document.getElementById('cr-r-wrong').textContent = total - cor;
  document.getElementById('cr-r-wrong').style.color = 'var(--red)';
  document.getElementById('cr-qarea').style.display = 'none';
  document.getElementById('cr-nav').style.display = 'none';
  document.getElementById('cr-results').style.display = 'block';
  document.getElementById('cr-qnum').style.display = 'none';
  document.getElementById('cr-pfill').parentElement.style.display = 'none';
  const timerEl = document.querySelector('.ts-timer');
  if (timerEl) timerEl.style.display = 'none';
}
 
// ── GRAMMAR TEST ──
 
function renderGRQ() {
  const s = window.grState;
  const q = GR_QUESTIONS[s.cur];
  const total = GR_QUESTIONS.length;
  document.getElementById('gr-qnum').textContent = `${s.cur + 1} / ${total}`;
  document.getElementById('gr-pfill').style.width = `${((s.cur + 1) / total) * 100}%`;
  document.getElementById('gr-qarea').innerHTML = `
    <div style="background:var(--card);border:1px solid var(--border);border-radius:16px;padding:28px 32px;margin-bottom:20px;">
      <div style="font-size:1rem;font-weight:500;line-height:1.7;color:var(--text);margin-bottom:20px;">${s.cur + 1}. ${q.q}</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${q.o.map((op, i) => `
          <button onclick="selectGR(${i})"
            style="padding:12px 18px;background:${s.ans[s.cur] === i ? 'rgba(45,212,191,.1)' : 'var(--bg3)'};border:1.5px solid ${s.ans[s.cur] === i ? 'var(--accent)' : 'var(--border)'};border-radius:10px;color:${s.ans[s.cur] === i ? 'var(--accent)' : 'var(--text)'};text-align:left;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.9rem;display:flex;align-items:center;gap:10px;transition:all .15s;">
            <span style="width:26px;height:26px;border-radius:6px;background:${s.ans[s.cur] === i ? 'var(--accent)' : 'var(--bg2)'};color:${s.ans[s.cur] === i ? '#000' : 'var(--text)'};display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:.75rem;font-weight:700;flex-shrink:0;border:1px solid var(--border);">
              ${String.fromCharCode(65 + i)}
            </span>${op}
          </button>`).join('')}
      </div>
    </div>`;
  document.getElementById('gr-prev').disabled = s.cur === 0;
  document.getElementById('gr-next').textContent = s.cur === total - 1 ? 'Submit' : 'Next →';
}
 
function selectGR(i) {
  window.grState.ans[window.grState.cur] = i;
  renderGRQ();
}
 
function grNav(d) {
  const s = window.grState;
  if (d === 1 && s.cur === GR_QUESTIONS.length - 1) { finishGR(); return; }
  s.cur = Math.max(0, Math.min(GR_QUESTIONS.length - 1, s.cur + d));
  renderGRQ();
}
 
function finishGR() {
  clearInterval(grTimer.interval);
  const s = window.grState;
  let cor = 0;
  GR_QUESTIONS.forEach((q, i) => { if (s.ans[i] === q.a) cor++; });
  const total = GR_QUESTIONS.length;
  const acc = Math.round((cor / total) * 100);
  const passColor = acc >= 50 ? 'var(--green)' : 'var(--red)';
  document.getElementById('gr-r-score').textContent = `${cor}/${total}`;
  document.getElementById('gr-r-score').style.color = passColor;
  document.getElementById('gr-r-acc').textContent = acc + '%';
  document.getElementById('gr-r-acc').style.color = passColor;
  document.getElementById('gr-r-correct').textContent = cor;
  document.getElementById('gr-r-correct').style.color = 'var(--green)';
  document.getElementById('gr-r-wrong').textContent = total - cor;
  document.getElementById('gr-r-wrong').style.color = 'var(--red)';
  document.getElementById('gr-qarea').style.display = 'none';
  document.getElementById('gr-nav').style.display = 'none';
  document.getElementById('gr-results').style.display = 'block';
  document.getElementById('gr-qnum').style.display = 'none';
  document.getElementById('gr-pfill').parentElement.style.display = 'none';
  const timerEl = document.querySelector('.ts-timer');
  if (timerEl) timerEl.style.display = 'none';
}
 
// ── EXCEL PORTAL ──
 
function showExcelPortal() {
  document.getElementById('sbg-typing').style.display = 'none';
  document.getElementById('sbk-typing').style.display = 'none';
  document.querySelectorAll('.sb-locked-row').forEach(el => el.remove());
 
  const sidebar = document.querySelector('.sb');
  const secLbl = sidebar.querySelector('.sb-sec-lbl');
 
  secLbl.insertAdjacentHTML('afterend', `
    <div class="sb-group open" id="sbg-excel" onclick="toggleGroup('excel')">
      <span>📊 EXCEL ASSESSMENT</span><span class="sa">▾</span>
    </div>
    <div class="sb-kids" id="sbk-excel" style="max-height:200px;">
      <div class="sb-kid active" id="nav-excel">
        Excel Test<span class="sk-sub">20 questions · 20 min</span>
      </div>
    </div>
    <div class="sb-locked-row">
      <span>⌨️ Typing Assessment</span><span class="lk-badge">🔒 Locked</span>
    </div>
    <div class="sb-locked-row">
      <span>🎤 Verbal / Knowledge</span><span class="lk-badge">🔒 Locked</span>
    </div>
  `);
 
  document.querySelector('.bc').innerHTML = 'EXCEL ASSESSMENT / <span id="bc" style="color:var(--accent)">COMING SOON</span>';
  document.querySelector('.mb').innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:calc(100vh - 110px);text-align:center;">
      <div style="font-size:3rem;margin-bottom:16px;">📊</div>
      <div style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;color:var(--accent);margin-bottom:8px;">Excel Assessment</div>
      <div style="color:var(--text2);font-size:.9rem;">This assessment is coming soon.</div>
      <button class="back-btn" style="margin-top:24px;width:auto;padding:10px 24px;" onclick="goLanding()">← Back to Portal</button>
    </div>`;
}
function submitCR() {
  const btn = document.getElementById('cr-submit-btn');
  if (!btn) return;
  const t = document.getElementById('toast');
  t.textContent = 'Results submitted successfully!';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
  btn.disabled = true;
  btn.textContent = '✅ Submitted';
  btn.style.opacity = '0.6';
}

function submitGR() {
  const btn = document.getElementById('gr-submit-btn');
  if (!btn) return;
  const t = document.getElementById('toast');
  t.textContent = 'Results submitted successfully!';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
  btn.disabled = true;
  btn.textContent = '✅ Submitted';
  btn.style.opacity = '0.6';
}