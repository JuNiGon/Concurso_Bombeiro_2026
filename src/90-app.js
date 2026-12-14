{
// ====== Constantes do edital ======
const EXAM = { date: new Date(2027, 0, 24, 13, 0), dur: 270, p1: 50, p2: 70, min: { p1: 10, p2: 21, tot: 36 } };
const KEY = 'cbmal-qpbm1-v1';
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const fmtT = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(x).padStart(2, '0'); };
const fmtD = ts => new Date(ts).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + new Date(ts).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

// ====== Estado e persistência ======
let S = { v: 1, upd: 0, studied: {}, q: {}, sims: [], cur: null, imported: [], theme: '' };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) { }
let dbDoc = null, syncT = null;
function save(nosync) {
  S.upd = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
  if (!nosync && dbDoc) { clearTimeout(syncT); syncT = setTimeout(() => dbDoc.set(JSON.parse(JSON.stringify(S))).catch(() => { }), 3000); }
}
// sincronização opcional na nuvem do Claude (mesma conta, outros aparelhos)
(async () => {
  try {
    if (!window.claude || !claude.use) return;
    const db = await claude.use('db'); const user = await claude.use('user');
    if (!db || !user) return;
    const uid = await user.id(); if (!uid) return;
    const doc = db.collection('data/users/' + uid).doc('progresso');
    const snap = await doc.get();
    if (snap.exists) {
      const r = snap.data();
      if (r && r.upd > (S.upd || 0)) { S = Object.assign({}, S, JSON.parse(JSON.stringify(r))); save(true); route(); toast('Progresso sincronizado da nuvem'); }
      else if (S.upd > (r?.upd || 0)) doc.set(JSON.parse(JSON.stringify(S))).catch(() => { });
    } else if (S.upd) doc.set(JSON.parse(JSON.stringify(S))).catch(() => { });
    dbDoc = doc;
  } catch (e) { }
})();

// ====== Dados ======
const SUBS = SUBJ;
const subById = {}; const topById = {};
SUBS.forEach(s => { subById[s.id] = s; s.topicos.forEach(t => { t.s = s.id; topById[t.id] = t; }); });
let QS = [], QMAP = new Map();
function buildQS() {
  QS = QBANK.map(x => ({ ...x, s: topById[x.t].s, safe: true }));
  (S.imported || []).forEach(x => { if (topById[x.t] && !QS.some(y => y.id === x.id)) QS.push({ ...x, s: topById[x.t].s, safe: false }); });
  QMAP = new Map(QS.map(x => [x.id, x]));
}
buildQS();
const qById = id => QMAP.get(id);

// ====== Repetição espaçada ======
// peso: nunca respondida = 3; erro: ×2 + 6 (máx 40); acerto: ×0,5 (×0,6 extra com 3+ acertos seguidos; mín 0,25)
function qs(id) { return S.q[id]; }
function weight(id) {
  const st = qs(id); if (!st) return 3;
  const days = (Date.now() - (st.last || 0)) / 864e5;
  return st.w * (1 + Math.min(days, 14) / 7);
}
function record(id, ok, blank) {
  const st = S.q[id] || { n: 0, ok: 0, st: 0, w: 3, last: 0, lr: null, err: 0 };
  if (blank) { st.w = Math.min(40, st.w * 1.5 + 1); st.last = Date.now(); S.q[id] = st; return; }
  st.n++; st.last = Date.now();
  if (ok) { st.ok++; st.st++; st.w = Math.max(0.25, st.w * 0.5 * (st.st >= 3 ? 0.6 : 1)); st.lr = 1; }
  else { st.st = 0; st.err = (st.err || 0) + 1; st.w = Math.min(40, st.w * 2 + 6); st.lr = 0; }
  S.q[id] = st;
}
function pickWeighted(pool, n, avoid) {
  const out = []; let arr = pool.filter(q => !(avoid || []).includes(q.id));
  if (!arr.length) arr = pool.slice();
  arr = arr.map(q => ({ q, w: weight(q.id) }));
  while (out.length < n && arr.length) {
    const tot = arr.reduce((a, x) => a + x.w, 0); let r = Math.random() * tot, i = 0;
    for (; i < arr.length - 1; i++) { r -= arr[i].w; if (r <= 0) break; }
    out.push(arr[i].q); arr.splice(i, 1);
  }
  return out;
}
function prioLabel(id) {
  const st = qs(id); if (!st) return '<span class="chip">Nunca respondida</span>';
  const w = st.w;
  if (st.lr === 0) return `<span class="chip red">${ic('fire')} Prioridade alta · errou ${st.err}×</span>`;
  if (w < 1) return '<span class="chip ok">Dominada · aparece pouco</span>';
  return `<span class="chip">Respondida ${st.n}× · ${st.ok} acerto(s)</span>`;
}

// ====== Utilidades de UI ======
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2400); }
function sico(s, size) { return `<span class="sico" style="background:${s.cor}">${ic(s.icon)}</span>`; }
function subProg(s) { const tot = s.topicos.length, d = s.topicos.filter(t => S.studied[t.id]).length; return { tot, d, p: pct(d, tot) }; }
function stats(filterSub) {
  let n = 0, ok = 0; const per = {};
  for (const id in S.q) { const st = S.q[id]; const q = qById(id); if (!q || !st.n) continue; if (filterSub && q.s !== filterSub) continue; n += st.n; ok += st.ok; const p = per[q.s] || (per[q.s] = { n: 0, ok: 0 }); p.n += st.n; p.ok += st.ok; }
  return { n, ok, per };
}
function setTheme(t) { if (t) document.documentElement.dataset.theme = t; const dark = (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark'; $('#themeBtn').innerHTML = ic(dark ? 'sun' : 'moon'); }
$('#themeBtn').addEventListener('click', () => { const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); S.theme = cur === 'dark' ? 'light' : 'dark'; save(); setTheme(S.theme); });
setTheme(S.theme);

// ====== Roteamento ======
let view = {};
function route() {
  const h = (location.hash || '#inicio').slice(1);
  const [r, a] = h.split('-');
  document.querySelectorAll('.nav a').forEach(x => x.classList.toggle('on', x.dataset.r === r));
  clearInterval(simTick);
  if (r === 'trilha') renderTrilha(a);
  else if (r === 'questoes') renderQuestoes(a);
  else if (r === 'simulado') renderSimulado();
  else renderHome();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);

// ====== INÍCIO ======
function renderHome() {
  const now = new Date(); const diff = EXAM.date - now; const days = Math.max(0, Math.ceil(diff / 864e5));
  const totT = SUBS.reduce((a, s) => a + s.topicos.length, 0), doneT = Object.keys(S.studied).filter(k => topById[k]).length;
  const st = stats(); const last = S.sims[S.sims.length - 1];
  app.innerHTML = `
  <section class="hero">
    <div style="position:relative;z-index:1">
      <p class="kick">Cebraspe · CBM/AL · Cargo 2: Soldado Combatente (QPBM/1)</p>
      <h1>Sua trilha até a farda, organizada pelo edital</h1>
      <p>Resumos de todos os assuntos cobrados, questões Certo/Errado que voltam com mais frequência quando você erra e um simulado no tempo real da prova.</p>
      <div class="facts"><span class="chip">120 itens C/E</span><span class="chip">P1: 50 básicos</span><span class="chip">P2: 70 específicos</span><span class="chip">4h30 com a redação</span><span class="chip">1 errado anula 1 certo</span></div>
      <div class="flex" style="margin-top:22px"><a class="btn lime" href="#trilha">${ic('book')} Estudar a trilha</a><a class="btn" href="#questoes">${ic('target')} Treinar questões</a></div>
    </div>
    <div class="count">
      <div><b>${days}</b><small>dias para a prova</small></div>
      <div><b>${pct(doneT, totT)}%</b><small>da trilha estudada</small></div>
      <div><b>${st.n ? pct(st.ok, st.n) + '%' : '–'}</b><small>de acerto</small></div>
      <p style="grid-column:1/-1;margin:4px 0 0;font-size:13px;color:#9fb0d6">Prova objetiva e discursiva prevista para 24/01/2027 (novo cronograma após a retomada do concurso). Confirme sempre no site do Cebraspe.</p>
    </div>
  </section>
  <section class="sec">
    <div class="sechd"><div><h2>Como é a prova</h2><p>Extraído do Edital nº 1 – CBM/AL, de 21/5/2026.</p></div></div>
    <div class="kpis">
      <div class="kpi"><small>P1 · Conhecimentos básicos</small><b>50 itens</b><small>Mínimo para não ser eliminado: 10 pontos</small></div>
      <div class="kpi"><small>P2 · Conhecimentos específicos</small><b>70 itens</b><small>Mínimo: 21 pontos</small></div>
      <div class="kpi"><small>Conjunto P1 + P2</small><b>≥ 36</b><small>pontos líquidos no total</small></div>
      <div class="kpi"><small>P3 · Discursiva (Atualidades)</small><b>30 pts</b><small>Até 30 linhas; aprovação com 15</small></div>
    </div>
    <p class="note" style="margin-top:10px">Cada item marcado em concordância com o gabarito vale +1; em discordância, −1; em branco, 0. O edital não fixa quantos itens cada disciplina terá; o simulado usa uma distribuição estimada, mostrada na área Simulado.</p>
  </section>
  <section class="sec">
    <div class="sechd"><div><h2>Continue de onde parou</h2><p>Matérias com menos progresso primeiro.</p></div><a class="btn ghost sm" href="#trilha">Ver todas</a></div>
    <div class="grid">${SUBS.filter(s => s.prova !== 'P3').map(s => ({ s, p: subProg(s) })).sort((a, b) => a.p.p - b.p.p).slice(0, 4).map(({ s }) => subCard(s)).join('')}</div>
  </section>
  ${last ? `<section class="sec"><div class="card flex"><span class="sico" style="background:var(--lime)">${ic('trophy')}</span><div class="sp"><h3>Último simulado: ${last.net} pontos líquidos</h3><span class="note">${fmtD(last.end)} · ${last.ok} certos, ${last.no} errados, ${last.bl} em branco</span></div><a class="btn sm" href="#simulado">Ver histórico</a></div></section>` : ''}`;
}

// ====== ÁREA 1: TRILHA ======
function subCard(s) {
  const p = subProg(s);
  return `<a class="scard" href="#trilha-${s.id}" style="text-decoration:none;color:inherit">
    <div class="flex">${sico(s)}<span class="chip ${s.prova === 'P2' ? 'mint' : ''}">${s.prova === 'P3' ? 'Discursiva' : s.prova}</span></div>
    <h3>${esc(s.nome)}</h3>
    <div class="meta">${s.topicos.length} assuntos${s.sim ? ` · ~${s.sim} itens no simulado` : ''}</div>
    <div class="bar"><i style="width:${p.p}%"></i></div>
    <div class="rowb"><span>${p.d} de ${p.tot} estudados</span><b>${p.p}%</b></div></a>`;
}
function renderTrilha(sid) {
  const s = subById[sid];
  if (!s) {
    const totT = SUBS.reduce((a, s) => a + s.topicos.length, 0), doneT = Object.keys(S.studied).filter(k => topById[k]).length;
    app.innerHTML = `<div class="sechd"><div><h1>Trilha de conteúdo</h1><p>Todas as matérias do edital para o Cargo 2. ${doneT} de ${totT} assuntos estudados.</p></div></div>
    <div class="bar" style="height:12px;margin-bottom:24px"><i style="width:${pct(doneT, totT)}%"></i></div>
    <h2 style="margin-bottom:12px">P1 · Conhecimentos básicos</h2><div class="grid">${SUBS.filter(s => s.prova === 'P1').map(subCard).join('')}</div>
    <h2 style="margin:30px 0 12px">P2 · Conhecimentos específicos</h2><div class="grid">${SUBS.filter(s => s.prova === 'P2').map(subCard).join('')}</div>
    <h2 style="margin:30px 0 12px">P3 · Prova discursiva</h2><div class="grid">${SUBS.filter(s => s.prova === 'P3').map(subCard).join('')}</div>`;
    return;
  }
  const p = subProg(s); const st = stats(s.id);
  app.innerHTML = `<button class="back" onclick="location.hash='#trilha'">${ic('left')} Todas as matérias</button>
  <div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:18px">${sico(s)}
    <div class="sp"><h1 style="font-size:clamp(26px,3.6vw,38px)">${esc(s.nome)}</h1><div class="note">${s.prova === 'P3' ? 'Somente prova discursiva' : (s.prova === 'P1' ? 'Prova P1 · Conhecimentos básicos' : 'Prova P2 · Conhecimentos específicos')} · ${s.topicos.length} assuntos${st.n ? ` · ${pct(st.ok, st.n)}% de acerto em ${st.n} respostas` : ''}</div>
    <div class="bar" style="margin-top:10px"><i style="width:${p.p}%"></i></div></div>
    ${s.sim ? `<a class="btn" href="#questoes-${s.id}">${ic('target')} Praticar a matéria</a>` : ''}</div>
  ${s.aviso ? `<div class="box w" style="margin:0 0 16px"><h3>${ic('alert')} Atenção</h3>${esc(s.aviso)}</div>` : ''}
  <div class="tlist">${s.topicos.map(t => `<button class="trow ${S.studied[t.id] ? 'done' : ''}" data-t="${t.id}"><span class="ck">${S.studied[t.id] ? ic('check') : ''}</span><span class="tt"><b>${esc(t.titulo)}</b><small>Edital: ${esc(t.ref)} · ${QS.filter(q => q.t === t.id).length} questões</small></span>${ic('right')}</button>`).join('')}</div>`;
  app.querySelectorAll('.trow').forEach(b => b.addEventListener('click', () => openTopic(b.dataset.t)));
}
function openTopic(tid) {
  const t = topById[tid]; const s = subById[t.s]; const nq = QS.filter(q => q.t === tid).length;
  const d = $('#drawer');
  d.innerHTML = `<div class="dhd">${sico(s)}<div class="sp"><div class="note">${esc(s.nome)} · Edital ${esc(t.ref)}</div><h2>${esc(t.titulo)}</h2></div><button class="xbtn" id="dx" aria-label="Fechar">${ic('x')}</button></div>
  <div class="dbody lesson">${t.html}
    ${t.pontos.length ? `<div class="box k"><h3>${ic('star')} O que mais cai no Cebraspe</h3><ul>${t.pontos.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
    ${t.macetes.length ? `<div class="box m"><h3>${ic('bulb')} Macete</h3><ul>${t.macetes.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
  </div>
  <div class="dft"><button class="btn ${S.studied[tid] ? 'sec2' : ''}" id="dmark">${ic('check')} ${S.studied[tid] ? 'Estudado · desmarcar' : 'Marcar como estudado'}</button>
  ${nq ? `<button class="btn dark" id="dprac">${ic('target')} Praticar ${nq} questões deste assunto</button>` : ''}</div>`;
  d.classList.add('on'); d.setAttribute('aria-hidden', 'false'); $('#ov').classList.add('on');
  $('#dx').onclick = closeDrawer; $('#dx').focus();
  $('#dmark').onclick = () => { if (S.studied[tid]) delete S.studied[tid]; else { S.studied[tid] = Date.now(); toast('Assunto marcado como estudado'); } save(); openTopic(tid); if ((location.hash || '').startsWith('#trilha')) { const y = scrollY; renderTrilha(t.s); scrollTo(0, y); } };
  const pr = $('#dprac'); if (pr) pr.onclick = () => { closeDrawer(); qf = { s: t.s, t: tid, st: 'all' }; location.hash = '#questoes'; if (location.hash === '#questoes') renderQuestoes(); };
}
function closeDrawer() { $('#drawer').classList.remove('on'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#ov').classList.remove('on'); }
$('#ov').addEventListener('click', closeDrawer);
addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closeModal(); } });

// ====== ÁREA 2: QUESTÕES ======
let qf = { s: '', t: '', st: 'all' }, qcur = null, qans = null, recent = [], qmode = 'treino', qpage = 0;
function poolF() {
  return QS.filter(q => (!qf.s || q.s === qf.s) && (!qf.t || q.t === qf.t) && (qf.st === 'all' || (qf.st === 'wrong' && S.q[q.id] && S.q[q.id].lr === 0) || (qf.st === 'new' && !(S.q[q.id] && S.q[q.id].n))));
}
function nextQ() { const pool = poolF(); qans = null; qcur = pool.length ? pickWeighted(pool, 1, recent)[0] : null; if (qcur) { recent.push(qcur.id); if (recent.length > Math.min(5, pool.length - 1)) recent.shift(); } }
function renderQuestoes(sid) {
  if (sid && subById[sid]) { qf = { s: sid, t: '', st: 'all' }; history.replaceState(null, '', '#questoes'); qcur = null; }
  const st = stats();
  const weak = Object.entries(st.per).filter(([k, v]) => v.n >= 3).map(([k, v]) => ({ s: subById[k], e: 100 - pct(v.ok, v.n), n: v.n })).sort((a, b) => b.e - a.e).slice(0, 3);
  const wrongN = Object.values(S.q).filter(x => x.lr === 0).length;
  const answered = Object.values(S.q).filter(x => x.n).length;
  const topics = qf.s ? subById[qf.s].topicos.filter(t => QS.some(q => q.t === t.id)) : [];
  app.innerHTML = `<div class="sechd"><div><h1>Banco de questões</h1><p>${QS.length} itens Certo/Errado no estilo Cebraspe, organizados por matéria e assunto, com espaço para crescer. Quem você erra volta mais vezes.</p></div>
    <div class="flex"><button class="btn ghost sm" id="bImp">${ic('upload')} Importar JSON</button><button class="btn ghost sm" id="bBkp">${ic('copy')} Backup</button></div></div>
  <div class="kpis">
    <div class="kpi"><small>Taxa de acerto geral</small><b style="color:var(--mintd)">${st.n ? pct(st.ok, st.n) + '%' : '–'}</b><small>${st.ok} certas de ${st.n} respostas</small></div>
    <div class="kpi"><small>Questões já respondidas</small><b>${answered}</b><small>de ${QS.length} no banco</small></div>
    <div class="kpi"><small>Na fila de revisão</small><b style="color:var(--red)">${wrongN}</b><small>erradas na última tentativa</small></div>
    <div class="kpi wide"><small>Matérias com mais erros</small>${weak.length ? `<div class="weak" style="margin-top:6px">${weak.map(w => `<div><span>${esc(w.s.nome)}</span><div class="bar"><i style="width:${w.e}%"></i></div><b>${w.e}%</b></div>`).join('')}</div>` : '<p class="note" style="margin:6px 0 0">Responda ao menos 3 itens de uma matéria para ver o ranking.</p>'}</div>
  </div>
  <div class="card" style="margin-top:16px"><div class="filters">
    <label class="fld">Matéria<select id="fS"><option value="">Todas as matérias</option>${SUBS.filter(s => s.sim).map(s => `<option value="${s.id}" ${qf.s === s.id ? 'selected' : ''}>${esc(s.nome)}</option>`).join('')}</select></label>
    <label class="fld">Assunto<select id="fT" ${qf.s ? '' : 'disabled'}><option value="">Todos os assuntos</option>${topics.map(t => `<option value="${t.id}" ${qf.t === t.id ? 'selected' : ''}>${esc(t.titulo)}</option>`).join('')}</select></label>
    <div class="fld" style="flex:0 1 auto">Status<div class="seg" id="fSt">${[['all', 'Todas'], ['wrong', 'Erradas recentemente'], ['new', 'Nunca respondidas']].map(([k, l]) => `<button data-k="${k}" class="${qf.st === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
  </div><div class="flex" style="margin-top:12px"><span class="note sp">${poolF().length} questões no filtro atual</span><div class="seg" id="fM"><button data-m="treino" class="${qmode === 'treino' ? 'on' : ''}">Treino inteligente</button><button data-m="lista" class="${qmode === 'lista' ? 'on' : ''}">Lista do banco</button></div></div></div>
  <div id="qzone" style="margin-top:16px"></div>`;
  $('#fS').onchange = e => { qf.s = e.target.value; qf.t = ''; qcur = null; qpage = 0; renderQuestoes(); };
  $('#fT').onchange = e => { qf.t = e.target.value; qcur = null; qpage = 0; renderQuestoes(); };
  $('#fSt').querySelectorAll('button').forEach(b => b.onclick = () => { qf.st = b.dataset.k; qcur = null; qpage = 0; renderQuestoes(); });
  $('#fM').querySelectorAll('button').forEach(b => b.onclick = () => { qmode = b.dataset.m; renderQuestoes(); });
  $('#bImp').onclick = importModal; $('#bBkp').onclick = backupModal;
  if (qmode === 'lista') renderList(); else { if (!qcur || !poolF().some(q => q.id === qcur.id)) nextQ(); renderQ(); }
}
function qBody(q) { return q.safe ? q.item : esc(q.item); }
function qBase(q, closed) { return q.base ? `<details class="base" ${!closed && q.base.length < 1400 ? 'open' : ''}><summary style="cursor:pointer;padding:10px 0;font-weight:600">Texto de apoio</summary>${q.safe ? q.base : `<p>${esc(q.base)}</p>`}</details>` : ''; }
function renderQ() {
  const z = $('#qzone'); const q = qcur;
  if (!q) { z.innerHTML = `<div class="card empty">${ic('check')}<h3 style="margin-top:8px">Nenhuma questão neste filtro</h3><p>${qf.st === 'wrong' ? 'Você não tem erros recentes aqui. Ótimo sinal!' : 'Troque os filtros para continuar.'}</p></div>`; return; }
  const s = subById[q.s], t = topById[q.t]; const done = qans !== null;
  z.innerHTML = `<div class="qcard">
    <div class="qmeta"><span class="chip" style="background:${s.cor};color:#0e1630">${esc(s.nome)}</span><span class="chip">${esc(t.titulo)}</span>${prioLabel(q.id)}</div>
    ${qBase(q)}
    <div class="note" style="margin-bottom:6px">Julgue o item a seguir.</div>
    <div class="item">${qBody(q)}</div>
    <div class="ce">${['C', 'E'].map(k => `<button class="cebtn ${done ? (k === q.g ? 'right' : (k === qans ? 'wrong' : '')) : ''}" data-k="${k}" ${done ? 'disabled' : ''}><span class="lt">${k}</span>${k === 'C' ? 'Certo' : 'Errado'}</button>`).join('')}</div>
    ${done ? `<div class="fb ${qans === q.g ? 'ok' : 'no'}"><h3>${ic(qans === q.g ? 'check' : 'x')} ${qans === q.g ? 'Você acertou! +1 ponto' : 'Você errou. −1 ponto na prova real'}</h3><p style="margin:0 0 6px"><b>Gabarito: ${q.g === 'C' ? 'CERTO' : 'ERRADO'}.</b> ${q.safe ? q.c : esc(q.c)}</p>
      <p class="note" style="margin:8px 0 0">${qans === q.g ? 'Este item vai aparecer menos nas próximas sessões.' : 'Este item ganhou prioridade e vai voltar em breve até você acertar de forma consistente.'}</p></div>
      <div class="flex" style="margin-top:16px"><button class="btn" id="qn">Próxima questão ${ic('right')}</button><button class="btn ghost" id="qt">${ic('book')} Revisar o resumo</button></div>` : `<div class="flex" style="margin-top:14px"><span class="sp"></span><button class="btn ghost sm" id="qsk">Pular</button></div>`}
  </div>`;
  z.querySelectorAll('.cebtn').forEach(b => b.onclick = () => { qans = b.dataset.k; record(q.id, qans === q.g); save(); renderQuestoes(); });
  const n = $('#qn'); if (n) { n.onclick = () => { nextQ(); renderQuestoes(); }; n.focus(); }
  const tt = $('#qt'); if (tt) tt.onclick = () => openTopic(q.t);
  const sk = $('#qsk'); if (sk) sk.onclick = () => { nextQ(); renderQ(); };
}
function renderList() {
  const pool = poolF(); const per = 20; const pages = Math.max(1, Math.ceil(pool.length / per)); qpage = Math.min(qpage, pages - 1);
  const items = pool.slice(qpage * per, qpage * per + per);
  $('#qzone').innerHTML = `<div class="card" style="padding:6px 0">${items.length ? items.map(q => { const st = S.q[q.id]; return `<button class="qrow" data-id="${q.id}"><span class="dot ${st && st.n ? (st.lr ? 'ok' : 'no') : ''}"></span><span><b style="font-weight:500">${q.safe ? q.item.replace(/<[^>]+>/g, '') : esc(q.item)}</b><br><small class="note">${esc(subById[q.s].nome)} · ${esc(topById[q.t].titulo)}</small></span><span class="note">${st && st.n ? st.ok + '/' + st.n : 'nova'}</span></button>`; }).join('') : '<p class="empty">Nenhuma questão neste filtro.</p>'}</div>
  <div class="pager"><button class="btn ghost sm" id="pp" ${qpage ? '' : 'disabled'}>${ic('left')}</button><span class="note">Página ${qpage + 1} de ${pages}</span><button class="btn ghost sm" id="pn" ${qpage < pages - 1 ? '' : 'disabled'}>${ic('right')}</button></div>`;
  $('#pp').onclick = () => { qpage--; renderList(); }; $('#pn').onclick = () => { qpage++; renderList(); };
  $('#qzone').querySelectorAll('.qrow').forEach(b => b.onclick = () => { qcur = qById(b.dataset.id); qans = null; qmode = 'treino'; renderQuestoes(); });
}

// ====== Modais: importação e backup ======
function openModal(html) { const m = $('#modal'); m.innerHTML = `<div class="card">${html}</div>`; m.classList.add('on'); m.onclick = e => { if (e.target === m) closeModal(); }; }
function closeModal() { $('#modal').classList.remove('on'); }
function importModal() {
  const ex = JSON.stringify([{ id: 'meu-001', assunto: 'fs7', enunciado: 'A pressão a 20 m de profundidade na água é cerca de 3 atm (absoluta).', gabarito: 'C', comentario: '1 atm do ar + 2 atm da coluna de água.', texto: '' }], null, 1);
  openModal(`<div class="flex"><h2 class="sp">Importar questões (JSON)</h2><button class="xbtn" onclick="document.getElementById('modal').classList.remove('on')">${ic('x')}</button></div>
  <p class="note">Cole uma lista de itens ou escolha um arquivo .json. Campos: <b>id</b> (único), <b>assunto</b> (código do assunto, ex.: lp10, fs7, bi15), <b>enunciado</b>, <b>gabarito</b> ("C" ou "E"), <b>comentario</b> e, opcionalmente, <b>texto</b> de apoio. As questões importadas ficam salvas neste navegador.</p>
  <textarea id="impTx" rows="8" style="font-family:monospace;font-size:13px">${esc(ex)}</textarea>
  <div class="flex" style="margin-top:10px"><label class="btn ghost sm">${ic('upload')} Escolher arquivo<input type="file" accept=".json,application/json" id="impF" hidden></label><span class="sp"></span><button class="btn" id="impGo">Importar</button></div>
  <details style="margin-top:12px"><summary class="note" style="cursor:pointer">Códigos de assunto</summary><div class="note" style="max-height:200px;overflow:auto">${SUBS.map(s => `<p><b>${esc(s.nome)}</b>: ${s.topicos.map(t => `${t.id} (${esc(t.titulo)})`).join('; ')}</p>`).join('')}</div></details>
  <p class="note">Banco atual: ${QS.length} questões (${(S.imported || []).length} importadas). Não há limite fixo de questões.</p>`);
  $('#impF').onchange = async e => { const f = e.target.files[0]; if (f) $('#impTx').value = await f.text(); };
  $('#impGo').onclick = () => {
    let arr; try { arr = JSON.parse($('#impTx').value); } catch (e) { toast('JSON inválido'); return; }
    if (!Array.isArray(arr)) arr = [arr];
    let ok = 0, bad = 0;
    arr.forEach(x => {
      const t = x.assunto || x.t, g = String(x.gabarito || x.g || '').toUpperCase().slice(0, 1);
      if (!topById[t] || !x.enunciado && !x.item || !['C', 'E'].includes(g)) { bad++; return; }
      const id = 'imp-' + String(x.id || (t + '-' + Date.now() + '-' + ok));
      if (QS.some(q => q.id === id)) { bad++; return; }
      S.imported.push({ id, t, item: String(x.enunciado || x.item), g, c: String(x.comentario || x.c || ''), base: String(x.texto || x.base || '') }); ok++;
    });
    save(); buildQS(); closeModal(); toast(`${ok} questões importadas${bad ? `, ${bad} ignoradas` : ''}`); renderQuestoes();
  };
}
function backupModal() {
  openModal(`<div class="flex"><h2 class="sp">Backup do progresso</h2><button class="xbtn" onclick="document.getElementById('modal').classList.remove('on')">${ic('x')}</button></div>
  <p class="note">Seu progresso fica salvo neste navegador (localStorage) e, quando disponível, também na sua conta. Para levar para outro aparelho ou guardar uma cópia, copie o código abaixo. Para restaurar, cole um código salvo e clique em Restaurar.</p>
  <textarea id="bkTx" rows="6" style="font-family:monospace;font-size:12px">${esc(JSON.stringify(S))}</textarea>
  <div class="flex" style="margin-top:10px"><button class="btn ghost sm" id="bkCp">${ic('copy')} Copiar</button><span class="sp"></span><button class="btn dark sm" id="bkRs">Restaurar</button></div>
  <hr style="border:0;border-top:1px solid var(--line);margin:18px 0"><button class="btn ghost sm" id="bkRz" style="color:var(--red)">Zerar todo o progresso</button><span class="note" id="bkMsg"></span>`);
  $('#bkCp').onclick = async () => { try { await navigator.clipboard.writeText($('#bkTx').value); toast('Copiado'); } catch (e) { $('#bkTx').select(); toast('Selecione e copie manualmente'); } };
  $('#bkRs').onclick = () => { try { const o = JSON.parse($('#bkTx').value); if (!o || typeof o.q !== 'object') throw 0; S = Object.assign({ v: 1, studied: {}, q: {}, sims: [], cur: null, imported: [] }, o); save(); buildQS(); closeModal(); toast('Progresso restaurado'); route(); } catch (e) { toast('Código inválido'); } };
  let armed = false; $('#bkRz').onclick = () => { if (!armed) { armed = true; $('#bkMsg').textContent = ' Clique de novo para confirmar.'; return; } S = { v: 1, upd: 0, studied: {}, q: {}, sims: [], cur: null, imported: [], theme: S.theme }; save(); buildQS(); closeModal(); toast('Progresso zerado'); route(); };
}

// ====== ÁREA 3: SIMULADO ======
let simTick = null, simIdx = 0, sheetOpen = false;
function simPlan() { return SUBS.filter(s => s.sim).map(s => ({ s, n: s.sim, have: QS.filter(q => q.s === s.id).length })); }
function startSim(reserve) {
  const ids = [];
  ['P1', 'P2'].forEach(p => simPlan().filter(x => x.s.prova === p).forEach(x => {
    const pool = QS.filter(q => q.s === x.s.id);
    const pick = pickWeighted(pool, x.n);
    pick.sort((a, b) => a.t.localeCompare(b.t, undefined, { numeric: true }) || (a.base ? 0 : 1) - (b.base ? 0 : 1)).forEach(q => ids.push(q.id));
  }));
  const dur = (reserve ? EXAM.dur - 60 : EXAM.dur) * 60;
  S.cur = { ids, ans: {}, flag: {}, start: Date.now(), dur, reserve: !!reserve };
  simIdx = 0; save(); renderSimulado();
}
function renderSimulado() {
  if (S.cur) return renderSimRun();
  const plan = simPlan(); const hist = S.sims.slice().reverse();
  app.innerHTML = `<div class="sechd"><div><h1>Simulado oficial</h1><p>Mesmo formato da prova objetiva do edital: 120 itens Certo/Errado, cronômetro de 4h30 e correção "um errado anula um certo".</p></div></div>
  <div class="hero" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
    <div style="position:relative;z-index:1"><p class="kick">Modo prova real</p><h2 style="font-size:30px">120 itens · 4h30</h2>
      <p>O cronômetro fica fixo no topo, pisca nos últimos 15 minutos e encerra a prova sozinho quando zerar. Você pode navegar livremente, marcar dúvidas e deixar itens em branco, como no cartão-resposta oficial.</p>
      <label class="flex" style="margin:14px 0;color:#c9d3ea;cursor:pointer"><input type="checkbox" id="rsv" style="width:22px;height:22px;accent-color:#c6f432"> Reservar 1h para a redação (objetivas em 3h30)</label>
      <button class="btn lime" id="go">${ic('play')} Começar simulado</button>
    </div>
    <div style="position:relative;z-index:1"><table class="tb" style="color:#fff"><thead><tr><th style="color:#9fb0d6">Disciplina</th><th class="n" style="color:#9fb0d6">Itens</th></tr></thead><tbody>
      ${plan.map(x => `<tr><td>${esc(x.s.nome)} <small style="color:#9fb0d6">${x.s.prova}</small></td><td class="n">${Math.min(x.n, x.have)}</td></tr>`).join('')}
      <tr><td><b>Total</b></td><td class="n"><b>${plan.reduce((a, x) => a + Math.min(x.n, x.have), 0)}</b></td></tr></tbody></table>
      <p style="font-size:13px;color:#9fb0d6">O edital fixa 50 itens na P1 e 70 na P2, mas não a divisão por disciplina. A divisão acima é uma estimativa proporcional ao conteúdo. Os itens são sorteados priorizando os que você ainda não viu e os que errou.</p></div>
  </div>
  <section class="sec"><div class="sechd"><h2>Histórico</h2></div>
  ${hist.length ? `<div class="card" style="padding:0 6px"><table class="tb stack"><thead><tr><th>Data</th><th class="n">P1</th><th class="n">P2</th><th class="n">Total líquido</th><th class="n">Tempo</th><th></th></tr></thead><tbody>${hist.map((h, i) => `<tr><td>${fmtD(h.end)}</td><td class="n">${h.p1}</td><td class="n">${h.p2}</td><td class="n"><b>${h.net}</b></td><td class="n">${fmtT(h.used)}</td><td class="n"><button class="btn ghost sm" data-h="${S.sims.length - 1 - i}">Relatório</button></td></tr>`).join('')}</tbody></table></div>` : '<div class="card empty">Nenhum simulado feito ainda. O primeiro vira seu ponto de partida.</div>'}</section>`;
  $('#go').onclick = () => startSim($('#rsv').checked);
  app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => renderReport(S.sims[+b.dataset.h]));
}
function simLeft() { return S.cur.dur - (Date.now() - S.cur.start) / 1000; }
function renderSimRun() {
  if (simLeft() <= 0) { toast('Tempo esgotado! Prova entregue automaticamente.'); return finishSim(); }
  const c = S.cur; c.ids = c.ids.filter(id => qById(id)); if (!c.ids.length) { S.cur = null; save(); return renderSimulado(); } if (simIdx >= c.ids.length) simIdx = 0; const q = qById(c.ids[simIdx]);
  const n = c.ids.length; const answered = Object.keys(c.ans).length;
  const p1n = c.ids.filter(id => subById[qById(id)?.s]?.prova === 'P1').length;
  const s = subById[q.s];
  app.innerHTML = `<div class="timer" id="tm"><span class="clock">${ic('clock')}<span id="clk">${fmtT(simLeft())}</span></span>
    <div class="prog"><div class="rowb" style="color:#c9d3ea"><span>${answered} de ${n} marcados</span><span>${Object.keys(c.flag).length} com dúvida</span></div><div class="bar"><i style="width:${pct(answered, n)}%"></i></div></div>
    <button class="btn lime sm" id="fin">Entregar prova</button></div>
  <div class="simwrap"><div>
    <div class="qcard">
      <div class="qmeta"><span class="chip dark" style="background:var(--navy);color:#fff">Item ${simIdx + 1} de ${n}</span><span class="chip">${simIdx < p1n ? 'P1 · Básicos' : 'P2 · Específicos'}</span><span class="chip" style="background:${s.cor};color:#0e1630">${esc(s.nome)}</span></div>
      ${qBase(q)}
      <div class="item">${qBody(q)}</div>
      <div class="ce">${['C', 'E'].map(k => `<button class="cebtn ${c.ans[q.id] === k ? 'sel' : ''}" data-k="${k}"><span class="lt">${k}</span>${k === 'C' ? 'Certo' : 'Errado'}</button>`).join('')}</div>
      <div class="flex" style="margin-top:14px"><button class="btn ghost sm" id="bl" ${c.ans[q.id] ? '' : 'disabled'}>Deixar em branco</button><button class="btn ghost sm" id="fl">${ic('flag')} ${c.flag[q.id] ? 'Tirar dúvida' : 'Marcar dúvida'}</button><span class="sp"></span>
      <button class="btn sec2 sm" id="pv" ${simIdx ? '' : 'disabled'}>${ic('left')} Anterior</button><button class="btn sm" id="nx" ${simIdx < n - 1 ? '' : 'disabled'}>Próximo ${ic('right')}</button></div>
    </div>
    <p class="note">Dica Cebraspe: como um erro anula um acerto, deixar em branco o item em que você está chutando pode ser melhor que arriscar.</p>
  </div>
  <aside class="sheet"><div class="flex"><h3 class="sp">Cartão-resposta</h3></div>
    <div class="leg"><span><i style="background:var(--navy)"></i>Marcado</span><span><i style="background:var(--bg2);border:1px solid var(--line)"></i>Em branco</span><span><i style="background:var(--amber);border-radius:50%"></i>Dúvida</span></div>
    <div class="blk">P1 · Conhecimentos básicos</div><div class="gridq">${c.ids.slice(0, p1n).map((id, i) => gq(id, i)).join('')}</div>
    <div class="blk">P2 · Conhecimentos específicos</div><div class="gridq">${c.ids.slice(p1n).map((id, i) => gq(id, i + p1n)).join('')}</div>
  </aside></div>`;
  function gq(id, i) { return `<button class="gq ${c.ans[id] ? 'a' : ''} ${c.flag[id] ? 'f' : ''} ${i === simIdx ? 'cur' : ''}" data-i="${i}" aria-label="Item ${i + 1}">${c.ans[id] || i + 1}</button>`; }
  app.querySelectorAll('.cebtn').forEach(b => b.onclick = () => { c.ans[q.id] = b.dataset.k; save(true); if (simIdx < n - 1) simIdx++; renderSimRun(); });
  $('#bl').onclick = () => { delete c.ans[q.id]; save(true); renderSimRun(); };
  $('#fl').onclick = () => { if (c.flag[q.id]) delete c.flag[q.id]; else c.flag[q.id] = 1; save(true); renderSimRun(); };
  $('#pv').onclick = () => { simIdx--; renderSimRun(); };
  $('#nx').onclick = () => { simIdx++; renderSimRun(); };
  app.querySelectorAll('.gq').forEach(b => b.onclick = () => { simIdx = +b.dataset.i; renderSimRun(); window.scrollTo({ top: 0 }); });
  $('#fin').onclick = () => {
    const blank = n - Object.keys(c.ans).length;
    openModal(`<h2>Entregar a prova?</h2><p>${blank ? `Você deixou <b>${blank}</b> item(ns) em branco` : 'Todos os itens estão marcados'}${Object.keys(c.flag).length ? ` e marcou <b>${Object.keys(c.flag).length}</b> como dúvida` : ''}. Depois de entregar, não é possível alterar as respostas.</p><div class="flex"><button class="btn ghost" onclick="document.getElementById('modal').classList.remove('on')">Continuar revisando</button><button class="btn" id="fy">Entregar agora</button></div>`);
    $('#fy').onclick = () => { closeModal(); finishSim(); };
  };
  clearInterval(simTick);
  const tick = () => { const el = $('#clk'); if (!S.cur || !el) { clearInterval(simTick); return; } const l = simLeft(); el.textContent = fmtT(l); $('#tm').classList.toggle('warn', l <= 900); if (l <= 0) { clearInterval(simTick); toast('Tempo esgotado! Prova entregue automaticamente.'); finishSim(); } };
  tick(); simTick = setInterval(tick, 1000);
}
function finishSim() {
  const c = S.cur; if (!c) return; clearInterval(simTick);
  const used = Math.min(c.dur, (Date.now() - c.start) / 1000);
  const r = { end: Date.now(), used, dur: c.dur, ids: c.ids, ans: c.ans, flag: c.flag, per: {}, ok: 0, no: 0, bl: 0, p1: 0, p2: 0 };
  c.ids.forEach(id => {
    const q = qById(id); if (!q) return; const s = subById[q.s]; const a = c.ans[id];
    const p = r.per[q.s] || (r.per[q.s] = { ok: 0, no: 0, bl: 0 });
    if (!a) { p.bl++; r.bl++; record(id, false, true); }
    else if (a === q.g) { p.ok++; r.ok++; r[s.prova === 'P1' ? 'p1' : 'p2']++; record(id, true); }
    else { p.no++; r.no++; r[s.prova === 'P1' ? 'p1' : 'p2']--; record(id, false); }
  });
  r.net = r.p1 + r.p2;
  S.sims.push(r); if (S.sims.length > 30) S.sims.shift();
  S.cur = null; save(); renderReport(r);
}
function renderReport(r) {
  const n = r.ids.length; const answered = r.ok + r.no;
  const pass = r.p1 >= EXAM.min.p1 && r.p2 >= EXAM.min.p2 && r.net >= EXAM.min.tot;
  const rows = Object.entries(r.per).map(([k, v]) => { const t = v.ok + v.no + v.bl; return { s: subById[k], ...v, t, net: v.ok - v.no, ac: pct(v.ok, t) }; }).sort((a, b) => b.ac - a.ac);
  const strong = rows.filter(x => x.ac >= 70).map(x => x.s.nome), weakR = rows.filter(x => x.ac < 50).map(x => x.s.nome);
  app.innerHTML = `<button class="back" onclick="renderSimulado()">${ic('left')} Voltar ao simulado</button>
  <div class="sechd"><div><h1>Relatório de desempenho</h1><p>${fmtD(r.end)}</p></div></div>
  <div class="verdict ${pass ? 'ok' : 'no'}">${ic(pass ? 'trophy' : 'alert')}<span>${pass ? 'Você passaria das notas mínimas do edital (P1 ≥ 10, P2 ≥ 21 e total ≥ 36). Agora é subir a nota para entrar no número de aprovados.' : `Abaixo de alguma nota mínima do edital: P1 ${r.p1}/10, P2 ${r.p2}/21, total ${r.net}/36. Foque nas matérias fracas abaixo.`}</span></div>
  <div class="score" style="margin-top:14px">
    <div class="kpi"><small>Nota final líquida</small><div class="big" style="color:var(--mintd)">${r.net}</div><small>de 120 possíveis</small></div>
    <div class="kpi"><small>P1 · Básicos</small><b>${r.p1}</b><small>mínimo 10</small></div>
    <div class="kpi"><small>P2 · Específicos</small><b>${r.p2}</b><small>mínimo 21</small></div>
    <div class="kpi"><small>Certos · Errados · Branco</small><b><span style="color:var(--mintd)">${r.ok}</span> · <span style="color:var(--red)">${r.no}</span> · ${r.bl}</b><small>${pct(r.ok, answered)}% de acerto nos marcados</small></div>
    <div class="kpi"><small>Tempo gasto</small><b>${fmtT(r.used)}</b><small>de ${fmtT(r.dur)} · média ${fmtT(r.used / n)} por item</small></div>
  </div>
  <section class="sec"><div class="sechd"><div><h2>Desempenho por matéria</h2><p>${strong.length ? `Pontos fortes: ${strong.map(esc).join(', ')}.` : ''} ${weakR.length ? `Pontos fracos: ${weakR.map(esc).join(', ')}.` : ''}</p></div></div>
  <div class="card" style="padding:0 6px"><table class="tb stack"><thead><tr><th>Matéria</th><th class="n">Certos</th><th class="n">Errados</th><th class="n">Branco</th><th class="n">Líquido</th><th style="width:28%">Acerto</th></tr></thead><tbody>
  ${rows.map(x => `<tr><td>${esc(x.s.nome)}</td><td class="n">${x.ok}</td><td class="n">${x.no}</td><td class="n">${x.bl}</td><td class="n"><b>${x.net}</b></td><td><div class="flex" style="gap:8px;flex-wrap:nowrap"><div class="bar sp"><i style="width:${x.ac}%;background:${x.ac >= 70 ? 'var(--mint)' : x.ac >= 50 ? 'var(--amber)' : 'var(--red)'}"></i></div><b style="width:40px;text-align:right">${x.ac}%</b></div></td></tr>`).join('')}
  </tbody></table></div></section>
  <section class="sec"><div class="sechd"><div><h2>Revisão comentada</h2><p>Os erros deste simulado já entraram com prioridade alta no banco de questões.</p></div><div class="seg" id="rvF"><button data-k="no" class="on">Errados</button><button data-k="bl">Em branco</button><button data-k="all">Todos</button></div></div>
  <div id="rv" class="tlist"></div></section>`;
  const draw = k => {
    $('#rv').innerHTML = r.ids.map((id, i) => ({ id, i, q: qById(id), a: r.ans[id] })).filter(x => x.q && (k === 'all' || (k === 'no' && x.a && x.a !== x.q.g) || (k === 'bl' && !x.a))).map(x => {
      const ok = x.a === x.q.g; return `<div class="qcard" style="padding:18px"><div class="qmeta"><span class="chip">Item ${x.i + 1}</span><span class="chip">${esc(subById[x.q.s].nome)}</span><span class="chip ${!x.a ? '' : ok ? 'ok' : 'red'}">${!x.a ? 'Em branco' : ok ? 'Acertou' : 'Errou'} · sua resposta: ${x.a || '–'} · gabarito: ${x.q.g}</span>${r.flag && r.flag[x.id] ? `<span class="chip">${ic('flag')} dúvida</span>` : ''}</div>${qBase(x.q, true)}<div class="item" style="font-size:17px">${qBody(x.q)}</div><p style="margin:10px 0 0"><b>Comentário:</b> ${x.q.safe ? x.q.c : esc(x.q.c)}</p></div>`;
    }).join('') || '<div class="card empty">Nada para revisar neste filtro.</div>';
  };
  draw('no');
  $('#rvF').querySelectorAll('button').forEach(b => b.onclick = () => { $('#rvF').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.k); });
  window.scrollTo(0, 0);
}
window.renderSimulado = renderSimulado;

route();
}
