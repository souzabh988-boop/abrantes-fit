// Abrantes Fit - hipertrofia, 3x/semana, ~40 min, ciclo de 26 semanas em 3 fases
const EX = {
  supinoReto: { n: 'Supino reto com halteres', g: 'Dumbbell_Bench_Press', v: 'supino reto com halteres execução', t: 'Escápulas encaixadas no banco, desça os halteres até a linha do peito e empurre sem bater um no outro.' },
  supinoIncMaq: { n: 'Supino inclinado na máquina', g: 'Leverage_Incline_Chest_Press', v: 'supino inclinado máquina execução', t: 'Ajuste o banco para a pegada ficar na altura do peito. Desça controlando em 2 segundos.' },
  supinoIncBarra: { n: 'Supino inclinado com barra', g: 'Barbell_Incline_Bench_Press_-_Medium_Grip', v: 'supino inclinado com barra execução', t: 'Banco a uns 30 graus. Desça a barra até a parte de cima do peito, cotovelos levemente fechados.' },
  crucifixo: { n: 'Crucifixo com halteres', g: 'Dumbbell_Flyes', v: 'crucifixo com halteres execução', t: 'Cotovelos levemente flexionados e fixos. Abra até sentir alongar o peito e feche como num abraço.' },
  desenv: { n: 'Desenvolvimento com halteres', g: 'Dumbbell_Shoulder_Press', v: 'desenvolvimento com halteres execução', t: 'Sentado com as costas apoiadas. Desça até os cotovelos ficarem na linha dos ombros.' },
  elevLat: { n: 'Elevação lateral', g: 'Side_Lateral_Raise', v: 'elevação lateral execução correta', t: 'Cotovelos levemente flexionados, suba até a altura dos ombros sem balançar o corpo.' },
  tricepsCorda: { n: 'Tríceps na polia com corda', g: 'Triceps_Pushdown_-_Rope_Attachment', v: 'tríceps corda polia execução', t: 'Cotovelos colados ao corpo. No final, abra a corda para os lados e segure 1 segundo.' },
  tricepsTesta: { n: 'Tríceps testa com barra W', g: 'EZ-Bar_Skullcrusher', v: 'tríceps testa barra w execução', t: 'Deitado, cotovelos apontando para o teto. Desça a barra em direção à testa e estenda sem abrir os cotovelos.' },
  puxada: { n: 'Puxada frontal', g: 'Wide-Grip_Lat_Pulldown', v: 'puxada frontal execução correta', t: 'Peito para cima, puxe a barra até a parte de cima do peito levando os cotovelos para baixo.' },
  puxadaFech: { n: 'Puxada com pegada fechada', g: 'Close-Grip_Front_Lat_Pulldown', v: 'puxada triângulo pegada fechada execução', t: 'Pegada fechada, peito para cima. Puxe até o peito levando os cotovelos para trás e para baixo.' },
  remadaBaixa: { n: 'Remada baixa no cabo', g: 'Seated_Cable_Rows', v: 'remada baixa execução', t: 'Coluna reta, puxe até o abdômen juntando as escápulas. Não jogue o tronco para trás.' },
  remadaCurv: { n: 'Remada curvada com barra', g: 'Bent_Over_Barbell_Row', v: 'remada curvada com barra execução', t: 'Tronco inclinado uns 45 graus, coluna reta. Puxe a barra em direção ao umbigo.' },
  remadaUni: { n: 'Remada unilateral com halter', g: 'One-Arm_Dumbbell_Row', v: 'remada unilateral halter execução', t: 'Apoie joelho e mão no banco. Puxe o halter em direção ao quadril. Faça cada lado.' },
  crucInv: { n: 'Crucifixo inverso', g: 'Reverse_Flyes', v: 'crucifixo inverso halteres execução', t: 'Tronco inclinado à frente, abra os braços para os lados focando na parte de trás do ombro.' },
  roscaW: { n: 'Rosca direta com barra W', g: 'EZ-Bar_Curl', v: 'rosca direta barra w execução', t: 'Cotovelos parados ao lado do corpo. Suba sem balançar e desça devagar.' },
  roscaAlt: { n: 'Rosca alternada com halteres', g: 'Dumbbell_Alternate_Bicep_Curl', v: 'rosca alternada halteres execução', t: 'Um braço de cada vez, girando a palma para cima durante a subida. Cotovelo parado.' },
  roscaMartelo: { n: 'Rosca martelo', g: 'Hammer_Curls', v: 'rosca martelo execução', t: 'Pegada neutra (palmas viradas uma para a outra). Suba controlando.' },
  agacha: { n: 'Agachamento livre (ou hack)', g: 'Barbell_Squat', v: 'agachamento livre execução correta', t: 'Pés na largura dos ombros, joelhos acompanham a ponta dos pés. Desça até a coxa ficar paralela ao chão.' },
  legPress: { n: 'Leg press', g: 'Leg_Press', v: 'leg press 45 execução', t: 'Lombar sempre encostada. Não trave os joelhos no final do movimento.' },
  bulgaro: { n: 'Agachamento búlgaro com halteres', g: 'Split_Squat_with_Dumbbells', v: 'agachamento búlgaro execução', t: 'Pé de trás apoiado no banco. Desça reto até o joelho de trás quase tocar o chão. Faça cada perna.' },
  extensora: { n: 'Cadeira extensora', g: 'Leg_Extensions', v: 'cadeira extensora execução', t: 'Suba até estender as pernas, segure 1 segundo e desça devagar.' },
  flexora: { n: 'Mesa flexora', g: 'Lying_Leg_Curls', v: 'mesa flexora execução', t: 'Quadril colado no banco. Puxe o rolo até perto do glúteo e volte controlando.' },
  flexoraSent: { n: 'Cadeira flexora', g: 'Seated_Leg_Curl', v: 'cadeira flexora execução', t: 'Coxa presa pelo apoio. Puxe o rolo para baixo e para trás, volte devagar.' },
  stiff: { n: 'Stiff com halteres', g: 'Stiff-Legged_Dumbbell_Deadlift', v: 'stiff com halteres execução', t: 'Joelhos levemente flexionados, leve o quadril para trás com a coluna reta. Sinta alongar a parte de trás da coxa.' },
  pantPe: { n: 'Panturrilha em pé', g: 'Standing_Calf_Raises', v: 'panturrilha em pé execução', t: 'Desça bem o calcanhar, suba ao máximo e segure 1 segundo no topo.' },
  pantSent: { n: 'Panturrilha sentado', g: 'Seated_Calf_Raise', v: 'panturrilha sentado execução', t: 'Desça bem o calcanhar e suba ao máximo, segurando 1 segundo no topo.' },
};
const NOMES = { A: 'Peito, ombro e tríceps', B: 'Costas e bíceps', C: 'Pernas' };
// [exercício, séries, repetições, descanso(s), drop-set na última série]
const FASES = {
  1: { nome: 'Base', foco: 'Aprender a execução e subir a carga aos poucos.', fichas: {
    A: [['supinoReto', 3, '8 a 12', 90], ['supinoIncMaq', 3, '10 a 12', 75], ['desenv', 3, '8 a 12', 90], ['elevLat', 3, '12 a 15', 60], ['tricepsCorda', 3, '10 a 15', 60]],
    B: [['puxada', 3, '8 a 12', 90], ['remadaBaixa', 3, '8 a 12', 90], ['remadaUni', 3, '10 a 12', 60], ['crucInv', 3, '12 a 15', 60], ['roscaW', 3, '8 a 12', 75], ['roscaMartelo', 2, '10 a 12', 60]],
    C: [['agacha', 3, '8 a 10', 120], ['legPress', 3, '10 a 12', 90], ['extensora', 3, '12 a 15', 60], ['flexora', 3, '10 a 12', 60], ['stiff', 3, '8 a 12', 90], ['pantPe', 3, '12 a 15', 45]] } },
  2: { nome: 'Volume', foco: 'Exercícios novos e 4 séries nos principais.', fichas: {
    A: [['supinoIncBarra', 4, '8 a 12', 90], ['crucifixo', 3, '10 a 12', 60], ['desenv', 4, '8 a 12', 90], ['elevLat', 3, '12 a 15', 60], ['tricepsTesta', 3, '10 a 12', 60]],
    B: [['puxadaFech', 4, '8 a 12', 90], ['remadaCurv', 4, '8 a 12', 90], ['remadaUni', 3, '10 a 12', 60], ['crucInv', 3, '12 a 15', 60], ['roscaAlt', 3, '8 a 12', 60], ['roscaMartelo', 2, '10 a 12', 60]],
    C: [['agacha', 4, '8 a 10', 120], ['bulgaro', 3, '10 a 12', 75], ['extensora', 3, '12 a 15', 60], ['flexoraSent', 3, '10 a 12', 60], ['stiff', 4, '8 a 12', 90], ['pantSent', 3, '12 a 15', 45]] } },
  3: { nome: 'Intensidade', foco: 'Menos repetições, mais carga e drop-set na última série.', fichas: {
    A: [['supinoReto', 4, '6 a 10', 120], ['supinoIncMaq', 3, '6 a 10', 90, 1], ['desenv', 4, '6 a 10', 120], ['elevLat', 3, '8 a 12', 60, 1], ['tricepsCorda', 3, '8 a 12', 60, 1]],
    B: [['puxada', 4, '6 a 10', 120], ['remadaCurv', 4, '6 a 10', 120], ['remadaBaixa', 3, '6 a 10', 90, 1], ['crucInv', 3, '8 a 12', 60, 1], ['roscaW', 3, '6 a 10', 75, 1], ['roscaMartelo', 2, '8 a 12', 60]],
    C: [['agacha', 4, '6 a 8', 150], ['legPress', 3, '6 a 10', 120, 1], ['extensora', 3, '8 a 12', 60, 1], ['flexora', 3, '8 a 12', 60, 1], ['stiff', 3, '6 a 10', 120], ['pantPe', 3, '8 a 12', 45, 1]] } },
};
// Semanas do ciclo: 1-8 fase 1, 9 descanso ativo, 10-17 fase 2, 18 descanso ativo, 19-26 fase 3
const TOTAL_SEM = 26;
function infoSemana(sem) {
  if (sem <= 8) return { fase: 1, deload: false, ini: 1, fim: 8 };
  if (sem === 9) return { fase: 1, deload: true, ini: 9, fim: 9 };
  if (sem <= 17) return { fase: 2, deload: false, ini: 10, fim: 17 };
  if (sem === 18) return { fase: 2, deload: true, ini: 18, fim: 18 };
  return { fase: 3, deload: false, ini: 19, fim: 26 };
}

const $ = (s) => document.querySelector(s);
const LS = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem('af_' + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('af_' + k, JSON.stringify(v)); } catch {} },
};
const pad = (n) => String(n).padStart(2, '0');
const dataStr = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const hojeStr = () => dataStr(new Date());
const parseData = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
function segundaDe(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }

let hist = LS.get('hist', []);
let cargas = LS.get('cargas', {});
let sessao = LS.get('sessao', null);
let inicio = LS.get('inicio', null);
if (!inicio) {
  // começa na segunda-feira do primeiro treino registrado, ou desta semana
  inicio = dataStr(segundaDe(hist.length ? new Date(hist[0].data) : new Date()));
  LS.set('inicio', inicio);
}

function semanaAtual() {
  const dias = Math.floor((segundaDe(new Date()) - segundaDe(parseData(inicio))) / 86400000);
  return Math.max(1, Math.floor(dias / 7) + 1);
}
function cicloAtual() {
  const sem = semanaAtual();
  const i = infoSemana(Math.min(sem, TOTAL_SEM));
  return { sem, ...i, acabou: sem > TOTAL_SEM, chave: i.fase + (i.deload ? 'd' : '') };
}
function fichaDe(t, c = cicloAtual()) {
  return FASES[c.fase].fichas[t].map(([k, s, r, d, drop]) => ({
    ...EX[k], s: c.deload ? Math.ceil(s / 2) : s, r, d, drop: !!drop && !c.deload,
  }));
}

function proximoTreino() {
  if (!hist.length) return 'A';
  return { A: 'B', B: 'C', C: 'A' }[hist[hist.length - 1].treino];
}
function novaSessao(t) {
  const c = cicloAtual();
  sessao = { treino: t, data: hojeStr(), chave: c.chave, feitos: {}, carga: {} };
  fichaDe(t, c).forEach((e, i) => { sessao.feitos[i] = Array(e.s).fill(false); sessao.carga[i] = cargas[e.n] ?? ''; });
  LS.set('sessao', sessao);
}
if (!sessao || sessao.data !== hojeStr() || sessao.chave !== cicloAtual().chave) novaSessao(proximoTreino());

$('#hoje').textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

// Aviso de fase / troca de ficha
function renderAviso() {
  const c = cicloAtual();
  const vista = LS.get('faseVista', null);
  let html = '';
  if (c.acabou) {
    html = `<div class="alerta forte"><b>Ciclo de 6 meses concluído!</b> Hora de reavaliar e começar um ciclo novo. Vá em Plano e toque em "Recomeçar ciclo".</div>`;
  } else if (vista && vista !== c.chave) {
    const msg = c.deload
      ? `Semana ${c.sem} é de <b>descanso ativo</b>: mesmos exercícios, metade das séries e uns 10% menos carga.`
      : `Começou a <b>Fase ${c.fase}: ${FASES[c.fase].nome}</b>. A ficha foi trocada. ${FASES[c.fase].foco}`;
    html = `<div class="alerta forte"><b>Hora de trocar a ficha!</b> ${msg}<button class="btn b" id="okAviso">Entendi</button></div>`;
  } else if (!c.deload && c.sem === c.fim && c.fase < 3) {
    html = `<div class="alerta">Última semana da Fase ${c.fase}. Semana que vem é de descanso ativo e depois a ficha muda.</div>`;
  } else if (c.sem === TOTAL_SEM) {
    html = `<div class="alerta">Última semana do ciclo. Na próxima semana é hora de reavaliar e montar um ciclo novo.</div>`;
  }
  if (!vista) LS.set('faseVista', c.chave);
  $('#aviso').innerHTML = html;
  const ok = $('#okAviso');
  if (ok) ok.onclick = () => { LS.set('faseVista', c.chave); renderAviso(); };
  $('#faseLinha').innerHTML = c.acabou ? 'Ciclo concluído'
    : `Semana <b>${c.sem}</b> de ${TOTAL_SEM} · ${c.deload ? 'Descanso ativo' : 'Fase ' + c.fase + ': ' + FASES[c.fase].nome}`;
}

function renderTabs() {
  const prox = proximoTreino();
  $('#tabs').innerHTML = Object.keys(NOMES).map((k) =>
    `<button class="tab ${sessao.treino === k ? 'on' : ''}" data-t="${k}"><b>${k}</b><span>${NOMES[k]}</span>${k === prox ? '<span class="next">próximo</span>' : ''}</button>`).join('');
  document.querySelectorAll('.tab').forEach((b) => b.onclick = () => {
    if (b.dataset.t === sessao.treino) return;
    const algo = Object.values(sessao.feitos).some((a) => a.some(Boolean));
    if (algo && !confirm('Trocar de treino? As séries marcadas hoje serão apagadas.')) return;
    novaSessao(b.dataset.t); render();
  });
}

function renderLista() {
  const f = fichaDe(sessao.treino);
  const c = cicloAtual();
  $('#lista').innerHTML = f.map((e, i) => {
    const feitos = sessao.feitos[i];
    const done = feitos.every(Boolean);
    const ult = cargas[e.n];
    return `<div class="ex ${done ? 'done' : ''}" id="ex${i}">
      <div class="media"><img src="gifs/${e.g}.gif" alt="${e.n}" loading="lazy"><div class="num">${i + 1}</div>${e.drop ? '<div class="drop">DROP-SET</div>' : ''}</div>
      <div class="body">
        <h2>${e.n}</h2>
        <div class="meta"><b>${e.s} séries</b> de <b>${e.r}</b> repetições · descanso ${e.d}s${c.deload ? ' · <b>carga ~10% menor</b>' : ''}</div>
        ${e.drop ? '<div class="meta">Na última série, ao falhar, tire uns 30% da carga e continue até falhar de novo.</div>' : ''}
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
      const e = f[i];
      const fimEx = sessao.feitos[i].every(Boolean);
      if (!(fimEx && i === f.length - 1)) iniciarTimer(e.d, e.n);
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

function render() { renderAviso(); renderTabs(); renderLista(); renderProg(); }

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
  const f = fichaDe(sessao.treino);
  const all = Object.values(sessao.feitos).flat();
  if (!all.some(Boolean)) { toast('Marque pelo menos uma série'); return; }
  if (!all.every(Boolean) && !confirm('Ainda faltam séries. Finalizar mesmo assim?')) return;
  const c = cicloAtual();
  const itens = f.map((e, i) => {
    const cg = sessao.carga[i];
    if (cg !== '' && cg != null && !c.deload) cargas[e.n] = cg;
    return { n: e.n, carga: cg, series: sessao.feitos[i].filter(Boolean).length + '/' + e.s };
  });
  hist.push({ data: new Date().toISOString(), treino: sessao.treino, semana: c.sem, fase: c.deload ? 'Descanso ativo' : 'Fase ' + c.fase, itens });
  LS.set('hist', hist); LS.set('cargas', cargas);
  pararTimer();
  toast('Treino ' + sessao.treino + ' concluído! 💪');
  novaSessao(proximoTreino());
  render(); window.scrollTo(0, 0);
};

// Histórico
const semanaKey = (d) => dataStr(segundaDe(new Date(d)));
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
    <span>${h.semana ? 'Sem. ' + h.semana + ' · ' : ''}${new Date(h.data).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}</span></div>
    <ul>${h.itens.map((it) => `<li>${it.n}: ${it.carga ? it.carga + ' kg' : 'sem carga'} · ${it.series} séries</li>`).join('')}</ul></div>`).join('')
    : '<div class="empty">Nenhum treino finalizado ainda.<br>Bora começar o treino A!</div>';
}

// Plano de 6 meses
function renderPlano() {
  const c = cicloAtual();
  const blocos = [
    { t: 'Fase 1: Base', s: 'Semanas 1 a 8', d: '3 séries de 8 a 12. ' + FASES[1].foco, a: 1, b: 8 },
    { t: 'Descanso ativo', s: 'Semana 9', d: 'Mesmos treinos com metade das séries e uns 10% menos carga.', a: 9, b: 9 },
    { t: 'Fase 2: Volume', s: 'Semanas 10 a 17', d: FASES[2].foco + ' Ex.: supino reto vira supino inclinado com barra.', a: 10, b: 17 },
    { t: 'Descanso ativo', s: 'Semana 18', d: 'Mesmos treinos da Fase 2 com metade das séries e menos carga.', a: 18, b: 18 },
    { t: 'Fase 3: Intensidade', s: 'Semanas 19 a 26', d: '6 a 10 repetições. ' + FASES[3].foco, a: 19, b: 26 },
  ];
  $('#semBar').innerHTML = Array.from({ length: TOTAL_SEM }, (_, i) => {
    const s = i + 1, inf = infoSemana(s);
    const cls = (inf.deload ? 'dl' : 'f' + inf.fase) + (s === c.sem ? ' cur' : '') + (s < c.sem ? ' past' : '');
    return `<i class="${cls}" title="Semana ${s}"></i>`;
  }).join('');
  $('#planoLinha').innerHTML = c.acabou ? 'Você completou as 26 semanas.' : `Você está na <b>semana ${c.sem}</b> de ${TOTAL_SEM}.`;
  $('#fases').innerHTML = blocos.map((b) => {
    const st = c.sem > b.b ? 'feito' : c.sem >= b.a ? 'agora' : '';
    return `<div class="fase ${st}"><div class="top"><b>${b.t}</b><span>${b.s}</span></div><p>${b.d}</p>${st === 'agora' ? '<span class="tag">Você está aqui</span>' : st === 'feito' ? '<span class="tag ok">Concluído</span>' : ''}</div>`;
  }).join('');
  $('#inicio').value = inicio;
  $('#btnAvancar').classList.toggle('hidden', c.acabou || c.fase === 3);
  $('#btnRecomecar').classList.toggle('hidden', !c.acabou && c.sem < 19);
}
$('#inicio').onchange = (e) => {
  if (!e.target.value) return;
  inicio = dataStr(segundaDe(parseData(e.target.value))); LS.set('inicio', inicio);
  novaSessao(sessao.treino); renderPlano(); render();
};
function moverPara(sem) {
  const d = segundaDe(new Date()); d.setDate(d.getDate() - (sem - 1) * 7);
  inicio = dataStr(d); LS.set('inicio', inicio);
  novaSessao(proximoTreino()); renderPlano(); render();
}
$('#btnAvancar').onclick = () => {
  const c = cicloAtual();
  const alvo = c.fase === 1 ? 9 : 18;
  if (confirm('Pular para o descanso ativo e depois a próxima fase? Use isso se a carga parou de subir por 2 ou 3 semanas.')) moverPara(alvo);
};
$('#btnRecomecar').onclick = () => { if (confirm('Recomeçar o ciclo de 6 meses a partir desta semana?')) moverPara(1); };

document.querySelectorAll('nav button').forEach((b) => b.onclick = () => {
  document.querySelectorAll('nav button').forEach((x) => x.classList.toggle('on', x === b));
  ['vTreino', 'vPlano', 'vHist'].forEach((v) => $('#' + v).classList.toggle('hidden', b.dataset.v !== v));
  if (b.dataset.v === 'vHist') renderHist();
  if (b.dataset.v === 'vPlano') renderPlano();
  window.scrollTo(0, 0);
});

render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
