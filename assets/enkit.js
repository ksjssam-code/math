/* ============================================================
   영어 공통: 영어 음성(TTS), 글자 쓰기 자판, 단계 진행
   core.js · g1kit.js 다음에 불러와요.
   ============================================================ */
const EN = {};
EN.voice = null;
EN.pickVoice = () => { try { const vs = speechSynthesis.getVoices(); EN.voice = vs.find(v => /en[-_]US/i.test(v.lang) && /samantha|google us|female|aria|jenny/i.test(v.name)) || vs.find(v => /en[-_]US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null; } catch (e) {} };
try { EN.pickVoice(); speechSynthesis.onvoiceschanged = EN.pickVoice; } catch (e) {}
EN.speak = (text, rate) => new Promise(res => {
  try {
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = rate || 0.75; if (EN.voice) u.voice = EN.voice;
    u.onend = res; u.onerror = res; speechSynthesis.speak(u);
    setTimeout(res, 4000);
  } catch (e) { res(); }
});
EN.stop = () => { try { speechSynthesis.cancel(); } catch (e) {} };
/* 파닉스 소리: 글자 이름(알, 아이, 비)이 아니라 글자 소리(르, 이, 브)로 읽어요.
   영어 음성은 'buh'를 '버/바'처럼 읽어서, 우리말 음성으로 '브·그·드·르'처럼 짧게 읽어요. */
EN.PH = {a: '애', b: '브', c: '크', d: '드', e: '에', f: '프', g: '그', h: '흐', i: '이', j: '즈', k: '크', l: '르', m: '므', n: '느', o: '오', p: '프', q: '쿠', r: '르', s: '스', t: '트', u: '어', v: '브', w: '우', x: '크스', y: '이', z: '즈',
  sh: '쉬', ch: '취', th: '쓰', wh: '우', ck: '크', ph: '프', qu: '쿠', ng: '응'};
EN.koVoice = null;
EN.pickKo = () => { try { const vs = speechSynthesis.getVoices(); EN.koVoice = vs.find(v => /ko[-_]KR/i.test(v.lang) && /yuna|sora|google|female|sun-?hi/i.test(v.name)) || vs.find(v => /ko[-_]KR/i.test(v.lang)) || null; } catch (e) {} };
try { EN.pickKo(); speechSynthesis.addEventListener('voiceschanged', EN.pickKo); } catch (e) {}
EN.speakKo = (text, rate) => new Promise(res => {
  try {
    const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; u.rate = rate || 0.85; if (EN.koVoice) u.voice = EN.koVoice;
    u.onend = res; u.onerror = res; speechSynthesis.speak(u); setTimeout(res, 2500);
  } catch (e) { res(); }
});
EN.sounds = w => { w = String(w).toLowerCase(); const out = []; for (let i = 0; i < w.length;) { const two = w.slice(i, i + 2); if (two.length === 2 && EN.PH[two]) { out.push(two); i += 2; } else { out.push(w[i]); i++; } } return out.filter(s => /[a-z]/.test(s)); };
EN.phon = s => { const k = EN.PH[String(s).toLowerCase()]; return k ? EN.speakKo(k) : EN.speak(s); };
EN.sayLetters = async (w, gap = 180) => { for (const s of EN.sounds(w)) { await EN.phon(s); await new Promise(r => setTimeout(r, gap)); } };
EN.seq = async (list, gap = 350) => { EN.stop(); for (const t of list) { await EN.speak(t); await new Promise(r => setTimeout(r, gap)); } };
EN.btn = (text, label, big) => h('button', {class: 'en-play' + (big ? ' big' : ''), onclick: (e) => { e.stopPropagation(); EN.stop(); EN.speak(text); }}, label || '🔊');


/* ---------------- 글자 쓰기 (화면 자판) ---------------- */
EN.activeTyper = null;
document.addEventListener('keydown', e => { const t = EN.activeTyper; if (!t || !document.body.contains(t.el)) return; if (/^[a-zA-Z]$/.test(e.key)) { t.key(e.key.toLowerCase()); e.preventDefault(); } else if (e.key === 'Backspace') { t.key('⌫'); e.preventDefault(); } });
function typer(word, opt = {}) {
  const pre = opt.prefix || ''; const need = word.slice(pre.length).toLowerCase(); let typed = []; let done = false; let fails = 0;
  const el = h('div', {class: 'en-typer'}); const slots = h('div', {class: 'en-slots'}); const fb = h('div', {class: 'g1-fb'});
  const draw = () => { slots.innerHTML = ''; pre.split('').forEach(c => slots.append(h('span', {class: 'en-slot given'}, c))); for (let i = 0; i < need.length; i++) slots.append(h('span', {class: 'en-slot' + (typed[i] ? ' full' : '') + (i === typed.length && !done ? ' cur' : '')}, typed[i] || '')); };
  const kb = h('div', {class: 'en-kb'});
  'abcdefghijklmnopqrstuvwxyz'.split('').concat(['⌫']).forEach(c => kb.append(h('button', {class: 'en-key' + (c === '⌫' ? ' del' : ''), onclick: () => api.key(c)}, c)));
  const api = {el, key(c) {
    if (done) return; EN.activeTyper = api;
    if (c === '⌫') typed.pop(); else if (typed.length < need.length) typed.push(c);
    draw(); if (typed.length === need.length) check();
  }};
  function check() {
    const ok = typed.join('') === need;
    logEvent('attempt', {tag: opt.tag || '철자 쓰기', q: opt.q || word, ok: ok ? 'O' : 'X', answer: pre + typed.join('')});
    if (ok) { done = true; el.classList.add('done'); fb.className = 'g1-fb good'; fb.textContent = G1.pick(['Great! 🎉', 'Good job! 🌟', 'Perfect! 👏']); G1.tone(true); EN.speak(word); kb.remove(); opt.onDone && opt.onDone(); }
    else if (opt.maxTries && ++fails >= opt.maxTries) { done = true; el.classList.add('done'); fb.className = 'g1-fb bad'; fb.innerHTML = '이번 문제는 틀렸어요. 끝나고 다시 확인해요.'; G1.tone(false); kb.remove(); opt.onFail && opt.onFail(); }
    else { fb.className = 'g1-fb bad'; fb.innerHTML = '다시 써 볼까요? ' + (opt.hintSound !== false ? '🔊 를 눌러 소리를 들어 봐요.' : ''); G1.tone(false); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(() => { typed = []; draw(); }, 700); }
  }
  el.append(slots, kb, fb); draw(); EN.activeTyper = api; el.addEventListener('click', () => EN.activeTyper = api);
  return api;
}
function stepRunner(steps, onDone, intro) {
  const root = h('div'); const prog = h('div', {class: 'g1-progress'}); const slot = h('div'); let i = 0;
  const draw = () => { prog.innerHTML = ''; steps.forEach((_, k) => prog.append(h('span', {class: k < i ? 'on' : ''}, k < i ? '⭐' : '☆'))); };
  function show() { draw(); slot.innerHTML = ''; if (i >= steps.length) { slot.append(h('div', {class: 'g1-big', style: 'text-align:center;margin:16px 0'}, '🎉 다 했어요! 잘했어요!')); onDone && onDone(); return; }
    slot.append(steps[i](() => { i++; if (!S.solved['en-ws-' + i + location.hash]) { markSolved('en-ws-' + i + location.hash); G1.giveSticker(); } setTimeout(show, 1000); })); }
  if (intro) root.append(G1.say(intro));
  root.append(prog, slot); show(); return root;
}


/* ---- 🎤 소리 내어 읽기 확인 (말한 문장을 듣고 단어별로 비교) ---- */
EN.SR = window.SpeechRecognition || window.webkitSpeechRecognition;
EN.words = t => { let x = String(t).toLowerCase().replace(/won['’]t/g, 'will not').replace(/can['’]t/g, 'can not');
  [[/n['’]t\b/g, ' not'], [/['’]re\b/g, ' are'], [/['’]m\b/g, ' am'], [/['’]ll\b/g, ' will'], [/['’]ve\b/g, ' have'], [/['’]d\b/g, ' would'], [/['’]s\b/g, '']].forEach(([a, b]) => { x = x.replace(a, b); });
  return x.replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean); };
EN.lev = (a, b) => { const m = a.length, n = b.length; if (!m || !n) return m + n; let p = [...Array(n + 1).keys()]; for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
EN.sameWord = (a, b) => { if (a === b || a + 's' === b || b + 's' === a) return true; const L = Math.max(a.length, b.length); return L >= 8 ? EN.lev(a, b) <= 2 : L >= 5 ? EN.lev(a, b) <= 1 : false; };
EN.match = (target, heardList) => { const tw = EN.words(target); let best = null;
  (heardList && heardList.length ? heardList : ['']).forEach(heard => { const hw = EN.words(heard); let pos = 0;
    const res = tw.map(w => { for (let k = pos; k < Math.min(hw.length, pos + 4); k++) if (EN.sameWord(w, hw[k])) { pos = k + 1; return {w, ok: true}; } return {w, ok: false}; });
    const sc = res.filter(r => r.ok).length; if (!best || sc > best.sc) best = {sc, res}; });
  return best.res; };
EN.listenLong = (maxMs, onPart) => new Promise(res => {
  if (!EN.SR) return res(null);
  let fin = false, silence = null, r; const finals = []; let interim = '';
  const end = () => { if (fin) return; fin = true; clearTimeout(silence); clearTimeout(hard); try { r.stop(); } catch (e) {} const alts = [(finals.map(a => a[0]).join(' ') + ' ' + interim).trim()]; if (finals.length === 1) finals[0].slice(1).forEach(a => alts.push((a + ' ' + interim).trim())); res(alts.filter(Boolean)); };
  try { r = new EN.SR(); } catch (e) { return res(null); }
  r.lang = 'en-US'; r.continuous = true; r.interimResults = true; r.maxAlternatives = 3;
  r.onresult = e => { interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const R = e.results[i]; if (R.isFinal) finals.push([...R].map(a => a.transcript)); else interim += R[0].transcript; }
    onPart && onPart((finals.map(a => a[0]).join(' ') + ' ' + interim).trim()); clearTimeout(silence); silence = setTimeout(end, 1600); };
  r.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { fin = true; res('denied'); } else end(); };
  r.onend = () => end();
  const hard = setTimeout(end, maxMs);
  try { r.start(); } catch (e) { res(null); }
});
