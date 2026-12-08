// Abrantes Fit - ficha ABC hipertrofia, 3x/semana, ~40 min
const FICHA = {
  A: { nome: 'Peito, ombro e tríceps', ex: [
    { n: 'Supino reto com halteres', g: 'Dumbbell_Bench_Press', s: 3, r: '8 a 12', d: 90, v: 'supino reto com halteres execução',
      t: 'Escápulas encaixadas no banco, desça os halteres até a linha do peito e empurre sem bater um no outro.' },
    { n: 'Supino inclinado na máquina', g: 'Leverage_Incline_Chest_Press', s: 3, r: '10 a 12', d: 75, v: 'supino inclinado máquina execução',
      t: 'Ajuste o banco para a pegada ficar na altura do peito. Desça controlando em 2 segundos.' },
    { n: 'Desenvolvimento com halteres', g: 'Dumbbell_Shoulder_Press', s: 3, r: '8 a 12', d: 90, v: 'desenvolvimento com halteres execução',
      t: 'Sentado com as costas apoiadas. Desça até os cotovelos ficarem na linha dos ombros.' },
    { n: 'Elevação lateral', g: 'Side_Lateral_Raise', s: 3, r: '12 a 15', d: 60, v: 'elevação lateral execução correta',
      t: 'Cotovelos levemente flexionados, suba até a altura dos ombros sem balançar o corpo.' },
    { n: 'Tríceps na polia com corda', g: 'Triceps_Pushdown_-_Rope_Attachment', s: 3, r: '10 a 15', d: 60, v: 'tríceps corda polia execução',
      t: 'Cotovelos colados ao corpo. No final, abra a corda para os lados e segure 1 segundo.' },
  ]},
  B: { nome: 'Costas e bíceps', ex: [
    { n: 'Puxada frontal', g: 'Wide-Grip_Lat_Pulldown', s: 3, r: '8 a 12', d: 90, v: 'puxada frontal execução correta',
      t: 'Peito para cima, puxe a barra até a parte de cima do peito levando os cotovelos para baixo.' },
    { n: 'Remada baixa no cabo', g: 'Seated_Cable_Rows', s: 3, r: '8 a 12', d: 90, v: 'remada baixa execução',
      t: 'Coluna reta, puxe até o abdômen juntando as escápulas. Não jogue o tronco para trás.' },
    { n: 'Remada unilateral com halter', g: 'One-Arm_Dumbbell_Row', s: 3, r: '10 a 12', d: 60, v: 'remada unilateral halter execução',
      t: 'Apoie joelho e mão no banco. Puxe o halter em direção ao quadril. Faça cada lado.' },
    { n: 'Crucifixo inverso', g: 'Reverse_Flyes', s: 3, r: '12 a 15', d: 60, v: 'crucifixo inverso halteres execução',
      t: 'Tronco inclinado à frente, abra os braços para os lados focando na parte de trás do ombro.' },
    { n: 'Rosca direta com barra W', g: 'EZ-Bar_Curl', s: 3, r: '8 a 12', d: 75, v: 'rosca direta barra w execução',
      t: 'Cotovelos parados ao lado do corpo. Suba sem balançar e desça devagar.' },
    { n: 'Rosca martelo', g: 'Hammer_Curls', s: 2, r: '10 a 12', d: 60, v: 'rosca martelo execução',
      t: 'Pegada neutra (palmas viradas uma para a outra). Suba controlando.' },
  ]},
  C: { nome: 'Pernas', ex: [
    { n: 'Agachamento livre (ou hack)', g: 'Barbell_Squat', s: 3, r: '8 a 10', d: 120, v: 'agachamento livre execução correta',
      t: 'Pés na largura dos ombros, joelhos acompanham a ponta dos pés. Desça até a coxa ficar paralela ao chão.' },
    { n: 'Leg press', g: 'Leg_Press', s: 3, r: '10 a 12', d: 90, v: 'leg press 45 execução',
      t: 'Lombar sempre encostada. Não trave os joelhos no final do movimento.' },
    { n: 'Cadeira extensora', g: 'Leg_Extensions', s: 3, r: '12 a 15', d: 60, v: 'cadeira extensora execução',
      t: 'Suba até estender as pernas, segure 1 segundo e desça devagar.' },
    { n: 'Mesa flexora', g: 'Lying_Leg_Curls', s: 3, r: '10 a 12', d: 60, v: 'mesa flexora execução',
      t: 'Quadril colado no banco. Puxe o rolo até perto do glúteo e volte controlando.' },
    { n: 'Stiff com halteres', g: 'Stiff-Legged_Dumbbell_Deadlift', s: 3, r: '8 a 12', d: 90, v: 'stiff com halteres execução',
      t: 'Joelhos levemente flexionados, leve o quadril para trás com a coluna reta. Sinta alongar a parte de trás da coxa.' },
    { n: 'Panturrilha em pé', g: 'Standing_Calf_Raises', s: 3, r: '12 a 15', d: 45, v: 'panturrilha em pé execução',
      t: 'Desça bem o calcanhar, suba ao máximo e segure 1 segundo no topo.' },
  ]},
};

const $ = (s) => document.querySelector(s);
const LS = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem('af_' + k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem('af_' + k, JSON.stringify(v)),
};

let hist = LS.get('hist', []);           // [{data, treino, itens:[{n, carga, series}]}]
let cargas = LS.get('cargas', {});       // {nomeEx: kg}
let sessao = LS.get('sessao', null);     // {treino, data, feitos:{idx:[bool]}, carga:{idx:kg}}

function proximoTreino() {
  if (!hist.length) return 'A';
  const ult = hist[hist.length - 1].treino;
  return { A: 'B', B: 'C', C: 'A' }[ult];
}
const hojeStr = () => new Date().toISOString().slice(0, 10);

function novaSessao(t) {
  sessao = { treino: t, data: hojeStr(), feitos: {}, carga: {} };
  FICHA[t].ex.forEach((e, i) => { sessao.feitos[i] = Array(e.s).fill(false); sessao.carga[i] = cargas[e.n] ?? ''; });
  LS.set('sessao', sessao);
}
if (!sessao || sessao.data !== hojeStr()) novaSessao(proximoTreino());

$('#hoje').textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

function renderTabs() {
  const prox = proximoTreino();
  $('#tabs').innerHTML = Object.keys(FICHA).map((k) =>
    `<button class="tab ${sessao.treino === k ? 'on' : ''}" data-t="${k}"><b>${k}</b><span>${FICHA[k].nome}</span>${k === prox ? '<span class="next">próximo</span>' : ''}</button>`).join('');
  document.querySelectorAll('.tab').forEach((b) => b.onclick = () => {
    if (b.dataset.t === sessao.treino) return;
    const algo = Object.values(sessao.feitos).some((a) => a.some(Boolean));
    if (algo && !confirm('Trocar de treino? As séries marcadas hoje serão apagadas.')) return;
    novaSessao(b.dataset.t); render();
  });
}

function renderLista() {
  const f = FICHA[sessao.treino];
  $('#lista').innerHTML = f.ex.map((e, i) => {
    const feitos = sessao.feitos[i];
    const done = feitos.every(Boolean);
    const ult = cargas[e.n];
    return `<div class="ex ${done ? 'done' : ''}" id="ex${i}">
      <div class="media"><img src="gifs/${e.g}.gif" alt="${e.n}" loading="lazy"><div class="num">${i + 1}</div></div>
      <div class="body">
        <h2>${e.n}</h2>
        <div class="meta"><b>${e.s} séries</b> de <b>${e.r}</b> repetições · descanso ${e.d}s</div>
        <div class="sets">${feitos.map((ok, j) => `<button class="set ${ok ? 'ok' : ''}" data-i="${i}" data-j="${j}">${ok ? '✓' : j + 1 + 'ª'}</button>`).join('')}</div>
        <div class="row">
          <label class="load"><small>Carga</small><input type="number" inputmode="decimal" step="0.5" data-c="${i}" value="${sessao.carga[i]}" placeholder="0"><small>kg</small></label>
          <button class="btn g" data-tip="${i}">Como fazer</button>
          <a class="btn g" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.v)}">▶ Vídeo</a>
        </div>
        ${ult ? `<div class="last" style="margin-top:8px">Última carga: ${ult} kg</div>` : ''}
        <div class="tip">${e.t}</div>
      </div></div>`;
  }).join('');

  document.querySelectorAll('.set').forEach((b) => b.onclick = () => {
    const i = +b.dataset.i, j = +b.dataset.j;
    sessao.feitos[i][j] = !sessao.feitos[i][j];
    LS.set('sessao', sessao);
    if (sessao.feitos[i][j]) {
      const e = FICHA[sessao.treino].ex[i];
      const fimEx = sessao.feitos[i].every(Boolean);
      if (!(fimEx && i === FICHA[sessao.treino].ex.length - 1)) iniciarTimer(e.d, e.n);
    }
    renderLista(); renderProg();
  });
  document.querySelectorAll('[data-c]').forEach((inp) => inp.oninput = () => {
    sessao.carga[+inp.dataset.c] = inp.value; LS.set('sessao', sessao);
  });
  document.querySelectorAll('[data-tip]').forEach((b) => b.onclick = () => $('#ex' + b.dataset.tip).classList.toggle('open'));
}

function renderProg() {
  const all = Object.values(sessao.feitos).flat();
  $('#prog').style.width = (100 * all.filter(Boolean).length / all.length) + '%';
}

function render() { renderTabs(); renderLista(); renderProg(); }

// Cronômetro de descanso
let tFim = 0, tInt = null;
function iniciarTimer(seg, nome) {
  tFim = Date.now() + seg * 1000;
  $('#tEx').textContent = nome;
  $('#timer').classList.add('show');
  clearInterval(tInt); tick(); tInt = setInterval(tick, 250);
}
function tick() {
  const r = Math.max(0, Math.ceil((tFim - Date.now()) / 1000));
  $('#tVal').textContent = Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0');
  if (r === 0) { pararTimer(); bip(); if (navigator.vibrate) navigator.vibrate([300, 150, 300]); toast('Bora, próxima série!'); }
}
function pararTimer() { clearInterval(tInt); $('#timer').classList.remove('show'); }
$('#tMais').onclick = () => { tFim += 15000; tick(); };
$('#tPular').onclick = pararTimer;
function bip() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.25].forEach((t) => { const o = c.createOscillator(); o.frequency.value = 880; o.connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.15); });
  } catch {}
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 2500); }

// Finalizar
$('#btnFim').onclick = () => {
  const f = FICHA[sessao.treino];
  const all = Object.values(sessao.feitos).flat();
  if (!all.some(Boolean)) { toast('Marque pelo menos uma série'); return; }
  if (!all.every(Boolean) && !confirm('Ainda faltam séries. Finalizar mesmo assim?')) return;
  const itens = f.ex.map((e, i) => {
    const c = sessao.carga[i];
    if (c !== '' && c != null) cargas[e.n] = c;
    return { n: e.n, carga: c, series: sessao.feitos[i].filter(Boolean).length + '/' + e.s };
  });
  hist.push({ data: new Date().toISOString(), treino: sessao.treino, itens });
  LS.set('hist', hist); LS.set('cargas', cargas);
  pararTimer();
  toast('Treino ' + sessao.treino + ' concluído! 💪');
  novaSessao(proximoTreino());
  render(); window.scrollTo(0, 0);
};

// Histórico
function semanaKey(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x.toISOString().slice(0, 10); }
function renderHist() {
  $('#sTotal').textContent = hist.length;
  const sem = semanaKey(new Date());
  $('#sSemana').textContent = hist.filter((h) => semanaKey(h.data) === sem).length;
  const semanas = new Set(hist.map((h) => semanaKey(h.data)));
  let seq = 0, d = new Date(); if (!semanas.has(semanaKey(d))) d.setDate(d.getDate() - 7);
  while (semanas.has(semanaKey(d))) { seq++; d.setDate(d.getDate() - 7); }
  $('#sSeq').textContent = seq;
  $('#histLista').innerHTML = hist.length ? hist.slice().reverse().map((h) => `
    <div class="item"><div class="top"><span class="badge">${h.treino}</span>
    <span>${new Date(h.data).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}</span></div>
    <ul>${h.itens.map((it) => `<li>${it.n}: ${it.carga ? it.carga + ' kg' : 'sem carga'} · ${it.series} séries</li>`).join('')}</ul></div>`).join('')
    : '<div class="empty">Nenhum treino finalizado ainda.<br>Bora começar o treino A!</div>';
}

document.querySelectorAll('nav button').forEach((b) => b.onclick = () => {
  document.querySelectorAll('nav button').forEach((x) => x.classList.toggle('on', x === b));
  $('#vTreino').classList.toggle('hidden', b.dataset.v !== 'vTreino');
  $('#vHist').classList.toggle('hidden', b.dataset.v !== 'vHist');
  if (b.dataset.v === 'vHist') renderHist();
  window.scrollTo(0, 0);
});

render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
