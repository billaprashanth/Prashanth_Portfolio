const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
const ease = t => 1 - (1 - t) ** 3;

/* ---------- headings open up, nav changes ground ---------- */
{
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .4 });
  $$('h2').forEach(h => io.observe(h));
  const nav = $('#nav'), ground = () => { nav.classList.toggle('on', scrollY > 40); $('#totop').classList.toggle('on', scrollY > innerHeight * .8); };
  addEventListener('scroll', ground, { passive: true }); ground();
}

/* sizes a canvas for the screen's pixel density */
function fit(cv) {
  const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
  cv.width = w * d; cv.height = h * d;
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
  return [c, w, h];
}
/* runs a draw loop only while the element is on screen */
function whileSeen(el, draw) {
  let id = 0;
  const loop = t => { draw(t); id = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { cancelAnimationFrame(id); if (e.isIntersecting && !still) id = requestAnimationFrame(loop); }).observe(el);
  if (still) draw(0);
}

/* ---------- hero: the pointer is a question, dots are passages ---------- */
{
  const cv = $('#field'); let c, W, H, pts = [], m = { x: 0, y: 0, tx: 0, ty: 0, used: false };
  const make = () => {
    [c, W, H] = fit(cv);
    const n = Math.min(190, W * H / 6500 | 0);
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, a: Math.random() * 6.28, r: 2 + Math.random() * 2.2 }));
    if (!m.used) { m.x = m.tx = W * .55; m.y = m.ty = H * .3; }
  };
  make(); new ResizeObserver(() => { make(); if (still) draw(0); }).observe(cv);
  $('.hero').addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); m.tx = e.clientX - b.left; m.ty = e.clientY - b.top; m.used = true; });
  function draw(t) {
    if (!m.used) { m.tx = W * (.5 + .34 * Math.sin(t / 3800)); m.ty = H * (.42 + .26 * Math.cos(t / 2900)); }
    m.x += (m.tx - m.x) * .07; m.y += (m.ty - m.y) * .07;
    c.clearRect(0, 0, W, H);
    for (const p of pts) { p.px = p.x + Math.cos(p.a + t / 2600) * 9; p.py = p.y + Math.sin(p.a + t / 3100) * 9; p.d = Math.hypot(p.px - m.x, p.py - m.y); }
    const near = [...pts].sort((a, b) => a.d - b.d).slice(0, 6);
    c.fillStyle = 'rgba(12,53,71,.32)';
    for (const p of pts) { c.beginPath(); c.arc(p.px, p.py, p.r, 0, 6.3); c.fill(); }
    c.strokeStyle = '#0c3547'; c.lineWidth = 1.6;
    for (const p of near) { c.globalAlpha = Math.max(.25, 1 - p.d / 260); c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(p.px, p.py); c.stroke(); }
    c.globalAlpha = 1; c.fillStyle = '#fff';
    for (const p of near) { c.beginPath(); c.arc(p.px, p.py, 6, 0, 6.3); c.fill(); }
    c.fillStyle = '#0c3547'; c.beginPath(); c.arc(m.x, m.y, 8, 0, 6.3); c.fill();
  }
  whileSeen($('.hero'), draw);
}

/* ---------- ask my resume: TF-IDF search in the browser ---------- */
const DOCS = [
  ['Wipro', 'Builds a generative AI agent at Wipro that turns a ServiceNow ticket’s short description into step-by-step resolution guidance for support engineers.'],
  ['Wipro', 'Developed a RAG pipeline with LangChain and a vector database that retrieves relevant chunks from company documents and similar past incidents.'],
  ['Wipro', 'Built a user-facing assistant that helps people solve issues themselves before raising a ServiceNow request.'],
  ['Wipro', 'Implemented gatekeeper and guardrail layers to control user requests and LLM responses.'],
  ['Wipro', 'Project Engineer at Wipro in Hyderabad since March 2026, working as a developer. This is his current full-time job.'],
  ['ExcelR', 'Data Science Intern at ExcelR Solutions, June to September 2025. Built classification and regression machine learning models.'],
  ['ExcelR', 'Implemented NLP pipelines with text cleaning, TF-IDF and named entity recognition during the internship.'],
  ['ClaimGuard AI', 'ClaimGuard AI is a LangGraph workflow of 16 agents that reads medical insurance claims and routes them to approval, human review or fraud investigation.'],
  ['ClaimGuard AI', 'Fraud score combines 40+ explainable rules with a gradient boosting model: 0.92 ROC-AUC, 0.89 precision and 0.78 recall on synthetic held-out data.'],
  ['ClaimGuard AI', 'ClaimGuard AI is deployed live as a FastAPI service with Docker, automated tests, GitHub Actions CI and an audit trail.'],
  ['Interview Coach', 'AI Interview Coach is a panel of three AI interviewers that reads a resume and job description, asks adaptive follow-up questions and gives a hire or no-hire report.'],
  ['Interview Coach', 'Evaluation dashboard compares LLM scores with blind human ratings using weighted kappa, correlation, MAE and bias.'],
  ['Interview Coach', 'Swappable LLM provider layer supports Google Gemini and OpenAI-compatible APIs, with a React and TypeScript frontend.'],
  ['Earlier projects', 'Code authorship detection separates AI-generated from human-written code with 87% accuracy using embeddings and classifiers.'],
  ['Earlier projects', 'Personal health assistant built with FastAPI and React, with a symptom checker covering 41 diseases.'],
  ['Earlier projects', 'Image super-resolution GAN trained in TensorFlow for deep learning on 685 image pairs, served with Flask.'],
  ['Skills', 'Programming and data skills: Python, SQL, Pandas, NumPy, Oracle and SQLite databases.'],
  ['Skills', 'Cloud and DevOps skills: Azure DevOps, Docker, Git, GitHub Actions CI/CD and ServiceNow.'],
  ['Skills', 'Generative AI skills: LLMs, prompt engineering, embeddings, vector databases, agents, guardrails, LangChain and LangGraph.'],
  ['Skills', 'AI tools used for development: Claude, GitHub Copilot and Microsoft Copilot.'],
  ['Education', 'B.Tech degree in Artificial Intelligence from Anurag University, Hyderabad, 2025, with a CGPA of 8.64 out of 10.'],
  ['Education', 'Oracle Cloud Infrastructure certifications: Data Science Professional and AI Foundations Associate, April 2026.']
];
{
  const STOP = new Set('a an the of to and or in on for with is are was were be has have had he his him she they it its this that what which who how why when where does do did can could you your i me my at as by from about any there than then tell built build use used using know work worked doing'.split(' '));
  const SAME = { rag: 'retrieve vector embeddings langchain', cloud: 'azure devops', retrieval: 'rag', study: 'degree university', studied: 'degree university', college: 'degree university', education: 'degree university', qualification: 'degree', cert: 'certification', job: 'wipro current', company: 'wipro', employer: 'wipro', now: 'current', experience: 'wipro intern', internship: 'intern', multiagent: 'agents langgraph', agentic: 'agents', chatbot: 'assistant', bot: 'assistant', database: 'databases sql', live: 'deployed', deploy: 'deployed', production: 'deployed', test: 'evaluation tests', evaluate: 'evaluation', accuracy: 'evaluation precision', ml: 'machine learning', frontend: 'react', backend: 'fastapi', hallucination: 'guardrail rag', safety: 'guardrail', location: 'hyderabad' };
  const stem = w => w.length > 4 ? w.replace(/(ies)$/, 'y').replace(/(ments?|ing|ed|es|s)$/, '').replace(/e$/, '') : w.replace(/s$/, '');
  const cut = s => s.toLowerCase().replace(/multi-agent/g, 'multiagent').match(/[a-z0-9.+]+/g) || [];
  const terms = s => cut(s).filter(w => !STOP.has(w)).map(stem);
  const D = DOCS.map(([g, t]) => { const f = {}; terms(g + ' ' + t).forEach(w => f[w] = (f[w] || 0) + 1); return f; });
  const df = {}; D.forEach(f => Object.keys(f).forEach(w => df[w] = (df[w] || 0) + 1));
  const idf = w => Math.log(1 + D.length / (df[w] || D.length * 9));
  const norm = D.map(f => Math.sqrt(Object.entries(f).reduce((s, [w, n]) => s + (n * idf(w)) ** 2, 0)));
  const search = q => {
    const own = cut(q).filter(w => !STOP.has(w)), wts = {};
    own.forEach(w => { wts[stem(w)] = 1; });
    own.forEach(w => (SAME[w] || SAME[stem(w)] || '').split(' ').filter(Boolean).forEach(x => wts[stem(x)] ??= .6));
    return [D.map((f, i) => [i, Object.entries(wts).reduce((s, [w, k]) => s + (f[w] ? k * (1 + Math.log(f[w])) * idf(w) ** 2 : 0), 0) / norm[i]]).filter(r => r[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3), wts];
  };

  const cv = $('#map'), names = [...new Set(DOCS.map(d => d[0]))]; let c, W, H, P = [], dust = [], Q = { x: 0, y: 0, tx: 0, ty: 0 }, hot = [], t0 = 0;
  const spot = { 'Wipro': [.24, .2], 'ExcelR': [.72, .13], 'ClaimGuard AI': [.78, .43], 'Interview Coach': [.2, .54], 'Earlier projects': [.72, .74], 'Skills': [.3, .85], 'Education': [.5, .33] };
  const lay = () => {
    [c, W, H] = fit(cv); const k = {};
    P = DOCS.map(([g], i) => { const n = k[g] = (k[g] || 0) + 1, a = n * 2.4 + g.length, r = 14 + n * 9; return { x: spot[g][0] * W + Math.cos(a) * r * 1.3, y: spot[g][1] * H + Math.sin(a) * r, i }; });
    dust = Array.from({ length: 130 }, (_, i) => { const s = Math.sin(i * 91.7) * 43758.5, u = Math.sin(i * 47.3) * 12543.1; return [(s - Math.floor(s)) * W, (u - Math.floor(u)) * H]; });
    aim(true);
  };
  const aim = jump => {
    const h = hot.length ? hot : [{ i: 0 }]; let s = 0, x = 0, y = 0;
    h.forEach(o => { const w = o.s || 1; s += w; x += P[o.i].x * w; y += P[o.i].y * w; });
    Q.tx = x / s * .82 + W * .5 * .18; Q.ty = y / s * .82 + H * .5 * .18;
    const n = hot[0] && Math.hypot(P[hot[0].i].x - Q.tx, P[hot[0].i].y - Q.ty) < 34; if (n) { Q.tx += W * .13; Q.ty += H * .09; }
    if (jump) { Q.x = Q.tx; Q.y = Q.ty; }
  };
  function draw(t) {
    Q.x += (Q.tx - Q.x) * .08; Q.y += (Q.ty - Q.y) * .08;
    const grow = still ? 1 : ease(Math.min(1, Math.max(0, (t - t0 - 350) / 700)));
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#2b5567'; for (const [x, y] of dust) { c.beginPath(); c.arc(x, y, 2, 0, 6.3); c.fill(); }
    const on = new Set(hot.map(h => h.i));
    hot.forEach((h, k) => { const p = P[h.i]; c.strokeStyle = '#f5b51f'; c.lineWidth = 4 - k; c.beginPath(); c.moveTo(Q.x, Q.y); c.lineTo(Q.x + (p.x - Q.x) * grow, Q.y + (p.y - Q.y) * grow); c.stroke(); });
    for (const p of P) { const o = on.has(p.i), g = o ? grow : 0; c.fillStyle = o ? '#fff' : '#7fa3b1'; c.beginPath(); c.arc(p.x, p.y + (still ? 0 : Math.sin(t / 1400 + p.i) * 2), 5.500 + g * 4.500, 0, 6.3); c.fill(); }
    c.font = `600 ${W < 420 ? 14 : 17}px Anek, sans-serif`; c.textAlign = 'center';
    for (const n of names) { const ps = P.filter(p => DOCS[p.i][0] === n), lit = ps.some(p => on.has(p.i)); c.fillStyle = lit ? '#fff' : '#a9c2cc'; c.fillText(n, Math.min(W - 58, Math.max(58, spot[n][0] * W)), Math.min(H - 8, Math.max(...ps.map(p => p.y)) + 32)); }
    c.fillStyle = '#f5b51f'; c.beginPath(); c.arc(Q.x, Q.y, 11, 0, 6.3); c.fill();
  }
  const esc = s => s.replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
  const run = q => {
    const [r, w] = search(q); hot = r.map(([i, s]) => ({ i, s })); t0 = performance.now(); aim();
    $('#hits').innerHTML = r.length ? r.map(([i]) => `<li><b>${DOCS[i][0]}</b><br>${esc(DOCS[i][1]).replace(/[A-Za-z0-9.+]+/g, x => w[stem(x.toLowerCase())] && !STOP.has(x.toLowerCase()) ? `<mark>${x}</mark>` : x)}</li>`).join('')
      : '<li>No passage matches that. Try a tool, a project name or a topic such as evaluation.</li>';
    if (still) draw(0);
  };
  $('#sugg').innerHTML = ['How is fraud scored?', 'What does he do at Wipro?', 'Which cloud tools?', 'Where did he study?'].map(s => `<button type="button">${s}</button>`).join('');
  $('#sugg').onclick = e => { if (e.target.tagName === 'BUTTON') { $('#q').value = e.target.textContent; run(e.target.textContent); } };
  $('#askf').onsubmit = e => { e.preventDefault(); run($('#q').value); };
  new ResizeObserver(() => { lay(); if (still) draw(0); }).observe(cv);
  lay(); run($('#q').value);
  whileSeen($('.map'), draw);
  document.fonts?.ready.then(() => still && draw(0));
}

/* ---------- Wipro flow: a ticket moves through the agent ---------- */
{
  const flow = $('#flow'), steps = $$('.step', flow), typed = $('#typed'), text = typed.textContent; let go = 0;
  const play = async () => {
    const me = ++go; steps.forEach(s => s.classList.remove('go', 'now')); await wait(350);
    for (const s of steps) {
      if (me !== go) return;
      steps.forEach(x => x.classList.remove('now')); s.classList.add('go', 'now');
      if (s === steps[0] && !still) for (let i = 0; i <= text.length; i++) { if (me !== go) return; typed.textContent = text.slice(0, i); await wait(34); }
      await wait(s === steps[2] ? 1500 : 850);
    }
    steps.forEach(x => x.classList.remove('now'));
  };
  $('#replay').onclick = play;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); play(); } }, { threshold: .5 }); io.observe(flow);
}

/* ---------- ClaimGuard: replay saved runs ---------- */
{
  const LANE = ['billing', 'history', 'medical', 'policy', 'provider'];
  const SHORT = { intake: 'Register the claim', classify: 'Identify documents', extract: 'Read the fields', validate: 'Check completeness', knowledge: 'Look up policy and hospital', billing: 'Billing', history: 'History', medical: 'Medical', policy: 'Policy', provider: 'Hospital', ml_scoring: 'Machine learning score', decision: 'Fraud decision' };
  const END = { settlement: 'Work out payment', siu: 'Open an investigation', request_docs: 'Request documents' };
  const box = $('#agents'), files = $('#files'), score = $('#score'), bar = $('#bar'), dec = $('#dec'), why = $('#why'); let go = 0;
  files.innerHTML = CLAIMS.map((c, i) => `<button type="button" data-i="${i}" aria-pressed="false">${c.title}<span>₹${c.amount.toLocaleString('en-IN')} claimed</span></button>`).join('');
  const tell = (el, s) => { el.textContent = s; };
  async function run(i) {
    const me = ++go, c = CLAIMS[i], has = new Set(c.trace.map(t => t[0])), end = Object.keys(END).find(k => has.has(k));
    $$('button', files).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    const one = k => `<div class="ag${has.has(k) ? '' : ' off'}" data-k="${k}">${SHORT[k] || END[k]}</div>`;
    box.innerHTML = ['intake', 'classify', 'extract', 'validate', 'knowledge'].map(one).join('') + `<div class="lane">${LANE.map(one).join('')}</div>` + ['ml_scoring', 'decision', end].map(one).join('');
    tell(score, c.score == null ? '–' : '0'); bar.style.width = 0; tell(dec, 'Reading the claim'); why.innerHTML = '';
    const order = ['intake', 'classify', 'extract', 'validate', 'knowledge', LANE, 'ml_scoring', 'decision', end];
    for (const o of order) {
      const els = [o].flat().filter(k => has.has(k)).map(k => $(`[data-k=${k}]`, box)); if (!els.length) continue;
      els.forEach(e => e.classList.add('now'));
      if (o === LANE) tell(dec, 'Five checks at once'); if (o === 'ml_scoring') tell(dec, 'Scoring the risk');
      if (o === 'decision' && c.score != null) await count(c.score, me); else await wait(o === LANE ? 900 : 300);
      if (me !== go) return;
      els.forEach(e => e.classList.replace('now', 'done'));
    }
    tell(dec, c.decision);
    (c.reasons.length ? c.reasons : [c.score == null ? 'The discharge summary is missing, so the claim stops here until it arrives.' : 'No suspicious findings.']).forEach((r, k) => { const li = document.createElement('li'); li.textContent = r; li.style.animationDelay = k * .12 + 's'; why.append(li); });
  }
  const count = (to, me) => new Promise(done => {
    const set = v => { score.textContent = Math.round(v); bar.style.width = v + '%'; };
    if (still) { set(to); return done(); }
    const t0 = performance.now(), f = t => { if (me !== go) return done(); const k = Math.min(1, Math.max(0, (t - t0) / 1100)); set(to * ease(k)); k < 1 ? requestAnimationFrame(f) : done(); };
    requestAnimationFrame(f);
  });
  files.onclick = e => { const b = e.target.closest('button'); if (b) { io.disconnect(); run(+b.dataset.i); } };
  run(3); go++; // draw the empty graph first
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(3); } }, { threshold: .35 }); io.observe($('.desk'));
}

/* ---------- interview screenshots slide apart, hero photo sinks ---------- */
if (!still) {
  const shots = $('#shots'), [a, b] = $$('img', shots), me = $('.me'); let tick = false;
  const move = () => {
    tick = false; const r = shots.getBoundingClientRect(), k = Math.min(1, Math.max(0, 1 - (r.top + r.height * .25) / innerHeight));
    const e = ease(k); a.style.transform = `translate(${-14 * (1 - e)}%,${14 * (1 - e)}%)`; b.style.transform = `translate(${14 * (1 - e)}%,${-8 * (1 - e)}%)`;
    if (scrollY < innerHeight) me.style.marginBottom = -scrollY * .12 + 'px';
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true }); move();
}

/* ---------- copy email ---------- */
$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('prashanthbilla003@gmail.com'); b.textContent = 'Email copied'; } catch { b.textContent = 'Select the address above'; }
  setTimeout(() => b.textContent = 'Copy email', 2200);
};
