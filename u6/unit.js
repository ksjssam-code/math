/* ============================================================
   5-1 6단원 다각형의 둘레와 넓이 — 단원 구성
   (2022 개정 교과서 「6. 다각형의 둘레와 넓이」 111~144쪽 · 익힘 75~96쪽의 흐름을 따르고,
    문제는 숫자와 상황을 바꾸어 새로 만들었어요)
   ============================================================ */
const LESSONS=[
  {key:'perim1',no:1,title:'직사각형·평행사변형의 둘레',sub:'깃발 길의 둘레를 재어요',color:'var(--coral)',page:'교과서 114~115쪽 · 익힘 76~77쪽'},
  {key:'perim2',no:2,title:'마름모·정다각형의 둘레',sub:'옥수수밭 둘레에 울타리 치기',color:'var(--sky)',page:'교과서 116~117쪽 · 익힘 78~79쪽'},
  {key:'cm2',no:3,title:'넓이 단위 cm²',sub:'모눈을 세어 넓이를 비교해요',color:'var(--mint)',page:'교과서 118~119쪽 · 익힘 80~81쪽'},
  {key:'rect',no:4,title:'직사각형·정사각형의 넓이',sub:'1 cm²를 일일이 세지 않는 방법',color:'var(--grape)',page:'교과서 120~121쪽 · 익힘 82~83쪽'},
  {key:'unit',no:5,title:'m²와 km²',sub:'큰 넓이를 간단하게 나타내기',color:'#E08A2E',page:'교과서 122~125쪽 · 익힘 84~85쪽'},
  {key:'para',no:6,title:'평행사변형의 넓이',sub:'잘라서 옮기면 직사각형!',color:'#C2508A',page:'교과서 126~127쪽 · 익힘 86~87쪽'},
  {key:'tri',no:7,title:'삼각형의 넓이',sub:'두 개를 붙이면 평행사변형!',color:'var(--coral)',page:'교과서 128~131쪽 · 익힘 88~89쪽'},
  {key:'trap',no:8,title:'사다리꼴의 넓이',sub:'뒤집어 붙여 평행사변형 만들기',color:'var(--sky)',page:'교과서 132~135쪽 · 익힘 90~91쪽'},
  {key:'rhom',no:9,title:'마름모의 넓이',sub:'직사각형 안에 쏙!',color:'var(--mint)',page:'교과서 136~137쪽 · 익힘 92~93쪽'},
  {key:'project',no:10,title:'생각을 모아 해결해요',sub:'다문화 가족 지원 센터의 땅 넓이',color:'#2C8C5A',page:'교과서 138~141쪽'},
];
const CONCEPTS={
  perim1:{text:'(직사각형의 둘레) = ((가로) + ([세로])) × 2 입니다. 평행사변형은 마주 보는 두 변의 길이가 같으므로 (평행사변형의 둘레) = ((한 변의 길이) + (다른 한 변의 길이)) × [2] 입니다.',
    extra:'둘레는 도형의 <b>가장자리를 한 바퀴 돈 길이</b>예요. 단위는 cm, m 처럼 길이 단위를 써요.'},
  perim2:{text:'마름모는 네 변의 길이가 모두 같으므로 (마름모의 둘레) = (한 변의 길이) × [4] 입니다. (정다각형의 둘레) = (한 변의 길이) × ([변의 수]) 입니다.',
    extra:'정오각형은 변이 5개, 정육각형은 6개, 정팔각형은 8개예요.'},
  cm2:{text:'넓이를 나타낼 때 한 변의 길이가 [1] cm인 정사각형의 넓이를 단위로 사용할 수 있습니다. 이 넓이를 1 cm²라 쓰고 [1 제곱센티미터]라고 읽습니다.',
    extra:'모양이 달라도 1 cm² 가 몇 개 있는지가 같으면 <b>넓이가 같아요</b>.'},
  rect:{text:'(직사각형의 넓이) = ([가로]) × (세로), (정사각형의 넓이) = (한 변의 길이) × ([한 변의 길이]) 입니다.',
    extra:'가로에 1 cm² 가 몇 개씩, 세로로 몇 줄 놓이는지 생각하면 곱셈이 돼요.'},
  unit:{text:'한 변의 길이가 1 m인 정사각형의 넓이를 1 m²라 쓰고 [1 제곱미터]라고 읽습니다. 1 m² = [10000] cm² 입니다. 한 변의 길이가 1 km인 정사각형의 넓이는 1 km²이고, 1 km² = [1000000] m² 입니다.',
    extra:'1 m = 100 cm 이니까 1 m² 에는 1 cm² 가 100 × 100 = 10000개! 1 km = 1000 m 이니까 1 km² = 1000 × 1000 = 1000000 m²'},
  para:{text:'평행사변형에서 평행한 두 변을 [밑변]이라 하고, 두 밑변 사이의 거리를 [높이]라고 합니다. (평행사변형의 넓이) = (밑변의 길이) × ([높이]) 입니다.',
    extra:'밑변의 길이와 높이가 같으면 모양이 달라도 평행사변형의 넓이는 모두 같아요. 비스듬한 변의 길이는 넓이와 상관없어요!'},
  tri:{text:'(삼각형의 넓이) = (밑변의 길이) × ([높이]) ÷ [2] 입니다. 똑같은 삼각형 2개를 붙이면 평행사변형이 되기 때문입니다.',
    extra:'높이는 밑변과 마주 보는 꼭짓점에서 밑변에 <b>수직</b>으로 그은 선분의 길이예요. 둔각삼각형은 높이가 도형 바깥에 있을 수도 있어요.'},
  trap:{text:'사다리꼴에서 평행한 두 변을 밑변이라 하고 한 밑변을 윗변, 다른 밑변을 아랫변이라고 합니다. (사다리꼴의 넓이) = ((윗변의 길이) + ([아랫변의 길이])) × (높이) ÷ [2] 입니다.',
    extra:'똑같은 사다리꼴 2개를 뒤집어 붙이면 밑변이 (윗변 + 아랫변)인 평행사변형이 돼요.'},
  rhom:{text:'(마름모의 넓이) = (한 [대각선]의 길이) × (다른 대각선의 길이) ÷ [2] 입니다.',
    extra:'마름모를 둘러싸는 직사각형을 그리면 마름모의 넓이는 직사각형 넓이의 <b>반</b>이에요.'},
};
const MISCON={
  perim1:[{who:'🐰 토토',q:'가로 9 cm, 세로 5 cm인 직사각형의 둘레를 구해요.',ans:'9 × 5 = 45, 둘레는 45 cm예요.',
    opts:['맞아요','둘레와 넓이를 헷갈렸어요'],right:1,why:'둘레는 네 변의 길이의 합이에요. (9 + 5) × 2 = <b>28 cm</b>. 9 × 5 = 45는 넓이(45 cm²)예요.'},
   {who:'🦊 여우',q:'한 변이 6 cm, 다른 한 변이 4 cm인 평행사변형의 둘레는?',ans:'6 + 4 = 10 cm예요.',
    opts:['맞아요','변이 4개니까 2배 해야 해요'],right:1,why:'마주 보는 변의 길이가 같으니까 (6 + 4) × 2 = <b>20 cm</b>예요.'}],
  perim2:[{who:'🐻 곰곰',q:'한 변이 5 cm인 정육각형의 둘레는?',ans:'5 × 4 = 20 cm예요.',
    opts:['맞아요','정육각형은 변이 6개예요'],right:1,why:'(정다각형의 둘레) = (한 변) × (변의 수) ➜ 5 × 6 = <b>30 cm</b>'}],
  cm2:[{who:'🐰 토토',q:'모양이 다른 두 도형이 있어요. 둘 다 1 cm² 가 8개예요.',ans:'모양이 다르니까 넓이도 달라요.',
    opts:['맞아요','1 cm²의 개수가 같으면 넓이가 같아요'],right:1,why:'넓이는 <b>1 cm²가 몇 개인지</b>로 정해져요. 둘 다 8 cm²로 넓이가 같아요.'}],
  rect:[{who:'🦊 여우',q:'가로 7 cm, 세로 4 cm인 직사각형의 넓이를 답해요.',ans:'7 × 4 = 28 cm 예요.',
    opts:['맞아요','넓이의 단위는 cm²예요'],right:1,why:'넓이는 1 cm²가 28개라는 뜻이니까 <b>28 cm²</b>라고 써야 해요.'}],
  unit:[{who:'🐻 곰곰',q:'1 m² 는 몇 cm² 일까요?',ans:'1 m = 100 cm 이니까 1 m² = 100 cm²예요.',
    opts:['맞아요','가로 100개, 세로 100줄이라 10000 cm²예요'],right:1,why:'1 m²는 한 변이 100 cm인 정사각형이에요. 100 × 100 = <b>10000 cm²</b>'},
   {who:'🐰 토토',q:'3 km² 는 몇 m² 일까요?',ans:'1 km = 1000 m 이니까 3000 m²예요.',
    opts:['맞아요','1 km² = 1000000 m² 예요'],right:1,why:'1000 × 1000 = 1000000 ➜ 3 km² = <b>3000000 m²</b>'}],
  para:[{who:'🦊 여우',q:'밑변 8 cm, 비스듬한 변 6 cm, 높이 5 cm인 평행사변형의 넓이는?',ans:'8 × 6 = 48 cm²예요.',
    opts:['맞아요','높이를 곱해야 해요'],right:1,why:'비스듬한 변은 높이가 아니에요. 밑변에 <b>수직인</b> 높이 5 cm를 곱해요 ➜ 8 × 5 = <b>40 cm²</b>'}],
  tri:[{who:'🐻 곰곰',q:'밑변 10 cm, 높이 6 cm인 삼각형의 넓이는?',ans:'10 × 6 = 60 cm²예요.',
    opts:['맞아요','2로 나누어야 해요'],right:1,why:'삼각형은 같은 평행사변형의 반이에요 ➜ 10 × 6 ÷ 2 = <b>30 cm²</b>'}],
  trap:[{who:'🐰 토토',q:'윗변 4 cm, 아랫변 10 cm, 높이 6 cm인 사다리꼴의 넓이는?',ans:'(4 + 10) × 6 = 84 cm²예요.',
    opts:['맞아요','2로 나누는 걸 빠뜨렸어요'],right:1,why:'두 개를 붙인 평행사변형의 반이에요 ➜ (4 + 10) × 6 ÷ 2 = <b>42 cm²</b>'}],
  rhom:[{who:'🦊 여우',q:'두 대각선이 12 cm, 8 cm인 마름모의 넓이는?',ans:'12 × 8 = 96 cm²예요.',
    opts:['맞아요','2로 나누어야 해요'],right:1,why:'둘러싼 직사각형(96 cm²)의 반이에요 ➜ <b>48 cm²</b>'}],
};

/* ---------- 모눈 그림 (1칸 = 1 cm) ---------- */
function svgStr(W,H,shapes,o={}){
  const s=o.s||26,pad=24;const w=W*s+pad*2,h0=H*s+pad*2;
  let g='';if(o.grid!==false){for(let x=0;x<=W;x++)g+=`<line x1="${pad+x*s}" y1="${pad}" x2="${pad+x*s}" y2="${pad+H*s}" stroke="#DCE8F5" stroke-width="1"/>`;for(let y=0;y<=H;y++)g+=`<line x1="${pad}" y1="${pad+y*s}" x2="${pad+W*s}" y2="${pad+y*s}" stroke="#DCE8F5" stroke-width="1"/>`}
  const P=p=>`${pad+p[0]*s},${pad+p[1]*s}`;
  (shapes||[]).forEach(sh=>{
    if(sh.pts)g+=`<polygon points="${sh.pts.map(P).join(' ')}" fill="${sh.fill||'#FFD3BF'}" fill-opacity="${sh.op||0.85}" stroke="${sh.stroke||'#E2704F'}" stroke-width="2" ${sh.dash?'stroke-dasharray="5 4"':''}/>`;
    if(sh.line)g+=`<line x1="${pad+sh.line[0][0]*s}" y1="${pad+sh.line[0][1]*s}" x2="${pad+sh.line[1][0]*s}" y2="${pad+sh.line[1][1]*s}" stroke="${sh.stroke||'#3B6FD8'}" stroke-width="2" ${sh.dash!==false?'stroke-dasharray="5 4"':''}/>`;
    if(sh.t)g+=`<text x="${pad+sh.at[0]*s}" y="${pad+sh.at[1]*s}" font-size="${sh.fs||14}" text-anchor="middle" dominant-baseline="middle" fill="${sh.col||'#333'}" font-family="Gowun Dodum,sans-serif">${sh.t}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h0}" width="${Math.min(w,o.max||560)}" style="max-width:100%;height:auto">${g}</svg>`;
}

/* ============================================================
   라우팅
   ============================================================ */
const app=document.getElementById('app');
function route(){
  const r=(location.hash||'#home').slice(1);
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===r||(r.startsWith('lesson')&&a.dataset.r==='home')));
  app.innerHTML='';window.scrollTo(0,0);
  if(r.startsWith('lesson-')){const [k,t]=r.slice(7).split('/');const L=LESSONS.find(x=>x.key===k);if(L) return renderLesson(L,t===undefined?null:+t)}
  if(r==='challenge'){remember(r,'심화 유형 8가지');return renderChallenge()}
  if(r==='top-level'){remember(r,'최상위 도전');return renderTop()}
  if(r==='essay'){remember(r,'서술형 쓰기');return renderEssay()}
  if(r==='notes') return renderNotes();
  renderHome();
}
window.addEventListener('hashchange',route);

/* 어디까지 했는지 기억해서 '이어서 하기' */
function remember(r,label){S.last={r,label};save()}
function nextLesson(){return LESSONS.find(L=>M.sum(starsFor(L.key))<3)}
function firstTodo(L){const st=starsFor(L.key);const i=st.findIndex(x=>!x);return i<0?0:i}
function starsFor(k){
  const e=S.explore[k]?1:0, c=S.concept[k]?1:0, b=solvedCount(k+'-')>=5?1:0;
  if(k==='project') return [S.explore.project?1:0, S.concept.project?1:0, S.solved['project-own']?1:0];
  return [e,c,b];
}
function starHTML(arr){return arr.map(x=>`<span class="${x?'on':''}">★</span>`).join('')}

/* ---------------- HOME ---------------- */
function renderHome(){
  const total=LESSONS.reduce((s,L)=>s+M.sum(starsFor(L.key)),0);
  app.append(h('section',{class:'hero'},
    h('div',{},
      h('span',{class:'pill'},'6단원 · 다각형의 둘레와 넓이'),
      h('h1',{html:'직접 <em>재고, 세고, 잘라 옮기며</em><br>둘레와 넓이 구하는 방법을 발견해요'}),
      STUDENT?h('div',{class:'small'},`🙂 ${studentLabel()}의 탐구실`):'',
      h('p',{},'공식을 먼저 외우지 않아요. 모눈을 칠해 넓이를 세고, 평행사변형을 잘라 옮기고, 삼각형을 두 개 붙여 보면서 넓이 구하는 방법을 스스로 찾아요. 찾은 방법으로 기본 문제부터 최상위 문제까지 해결해요.'),
      h('div',{class:'row'},
        S.last?h('a',{class:'btn coral',href:'#'+S.last.r,style:'text-decoration:none'},'▶ 이어서 하기: '+S.last.label):h('a',{class:'btn coral',href:'#lesson-perim1',style:'text-decoration:none'},'1단계부터 탐구 시작'),
        (()=>{const N=nextLesson();return N&&(S.last?!S.last.r.startsWith('lesson-'+N.key):N!==LESSONS[0])?h('a',{class:'btn',href:'#lesson-'+N.key,style:'text-decoration:none'},`👉 다음 차례: ${N.no}단계 ${N.title}`):''})(),
        h('a',{class:'btn ghost',href:'#challenge',style:'text-decoration:none'},'심화 유형 바로가기')),
      h('div',{class:'small',style:'margin-top:6px'},'아래 탐구 지도에서 하고 싶은 단계와 활동을 골라서 해도 돼요.')
    ),
    h('div',{class:'card'},
      h('div',{class:'jua',style:'font-size:18px'},'나의 탐구 여정'),
      h('div',{class:'big-num'},`★ ${total} / ${LESSONS.length*3}`),
      h('div',{class:'small'},'단계마다 ① 탐구 활동 ② 개념 정리 ③ 기본 문제 5개를 해결하면 별을 받아요.'),
      h('div',{class:'small',style:'margin-top:8px'},`심화·최상위 해결: ${solvedCount('ch-')+solvedCount('top-')}문제 · 서술형: ${solvedCount('essay-')}문제`)
    )
  ));
  app.append(h('div',{class:'section-title'},h('h2',{},'탐구 지도'),h('span',{},'하고 싶은 단계를 눌러요')));
  const g=h('div',{class:'grid g3'});
  const NX=nextLesson();
  LESSONS.forEach(L=>{
    const c=h('div',{class:'card step-card',onclick:()=>location.hash='lesson-'+L.key});
    c.style.setProperty('--c',L.color);
    const st=starsFor(L.key),all=M.sum(st)===st.length;
    const badge=all?'<span class="lbadge done">✅ 완료</span>':(L===NX?'<span class="lbadge next">👉 다음 차례</span>':(M.sum(st)?'<span class="lbadge">하는 중</span>':''));
    const names=L.key==='project'?['탐구','정리','내 문제']:['탐구','개념','기본','오개념'];
    c.innerHTML=`<span class="no">${L.no}단계</span>${badge}<h3>${L.title}</h3><p>${L.sub}</p><div class="small" style="margin-top:4px">${L.page}</div><div class="stars">${starHTML(st)}</div>`;
    const jump=h('div',{class:'ljump'});
    names.forEach((n,i)=>jump.append(h('button',{class:'ljump-b'+(st[i]?' ok':''),onclick:e=>{e.stopPropagation();location.hash='lesson-'+L.key+'/'+i}},(st[i]?'✓ ':'')+n)));
    c.append(jump);
    g.append(c);
  });
  app.append(g);
  app.append(h('div',{class:'section-title'},h('h2',{},'더 높이'),h('span',{},'개념을 다졌다면 도전!')));
  app.append(h('div',{class:'grid g3'},
    h('div',{class:'card step-card',style:'--c:var(--grape)',onclick:()=>location.hash='challenge',html:`<span class="no">심화</span><h3>심화 유형 8가지</h3><p>둘레로 넓이 구하기, 넓이가 같은 도형, 겹친 도형, 길을 뺀 넓이, 계단 모양 둘레까지 유형별로 단계를 밟아 풀어요.</p>`}),
    h('div',{class:'card step-card',style:'--c:var(--ink)',onclick:()=>location.hash='top-level',html:`<span class="no">최상위</span><h3>최상위 도전 16문제</h3><p>여러 개념을 엮어야 풀리는 문제. 힌트는 아껴 쓰기!</p>`}),
    h('div',{class:'card step-card',style:'--c:var(--mint)',onclick:()=>location.hash='essay',html:`<span class="no">서술형</span><h3>풀이 과정 쓰기 5문제</h3><p>단계별로 생각을 쓰고, 채점 기준으로 스스로 점검해요.</p>`})
  ));
  app.append(h('p',{class:'foot'},'별과 진도는 이 기기에 저장되고, 푼 문제와 발견 노트는 엄마에게 전달돼요. 📮 마음 우체통은 오른쪽 아래에 있어요.'));
}

/* ---------------- LESSON ---------------- */
function renderLesson(L,startTab){
  const head=h('section',{class:'lesson-head',style:`--c:${L.color}`},
    h('div',{class:'kicker'},`${L.no}단계 · ${L.page}`),h('h1',{},L.title),h('p',{},L.sub));
  app.append(head);
  const isProj=L.key==='project';
  const tabNames=isProj?['탐구','정리','내가 만든 문제']:['탐구','개념 정리','기본 문제','오개념 탐정'];
  const tabs=h('div',{class:'tabs'});const body=h('div');
  let cur=0;
  function show(i){cur=i;[...tabs.children].forEach((t,j)=>t.classList.toggle('on',j===i));body.innerHTML='';
    S.tab=S.tab||{};S.tab[L.key]=i;remember('lesson-'+L.key+'/'+i,`${L.no}단계 ${L.title} · ${tabNames[i]}`);
    try{history.replaceState(null,'','#lesson-'+L.key+'/'+i)}catch(e){}
    const fns=isProj?[exploreProject,conceptProject,ownProject]:[EXPLORE[L.key],()=>renderConcept(L),()=>renderBasics(L),()=>renderMiscon(L)];
    body.append(fns[i](L,()=>{refreshTabs()}));
    body.append(h('div',{class:'row',style:'margin-top:20px;justify-content:space-between'},
      i>0?h('button',{class:'btn ghost',onclick:()=>{show(i-1);window.scrollTo(0,head.offsetTop)}},'← 이전'):h('span'),
      i<tabNames.length-1?h('button',{class:'btn',onclick:()=>{show(i+1);window.scrollTo(0,head.offsetTop)}},'다음: '+tabNames[i+1]+' →'):nextLessonBtn(L)));
  }
  function refreshTabs(){const st=starsFor(L.key);[...tabs.children].forEach((t,j)=>t.classList.toggle('done',!!st[j]))}
  tabNames.forEach((n,i)=>tabs.append(h('button',{class:'tab',onclick:()=>show(i)},h('span',{class:'n'},String(i+1)),n)));
  app.append(tabs,body);refreshTabs();
  const def=startTab!=null&&startTab<tabNames.length?startTab:(S.tab&&S.tab[L.key]!=null?S.tab[L.key]:firstTodo(L));
  show(Math.min(def,tabNames.length-1));
}
function nextLessonBtn(L){const i=LESSONS.indexOf(L);if(i<LESSONS.length-1){const N=LESSONS[i+1];return h('a',{class:'btn coral',href:'#lesson-'+N.key+'/0',style:'text-decoration:none'},`${N.no}단계 ${N.title} →`)}return h('a',{class:'btn coral',href:'#challenge',style:'text-decoration:none'},'심화 유형 도전 →')}

function noteBox(key,prompt){
  const ta=h('textarea',{class:'note',placeholder:'내 말로 써 보세요…'});ta.value=S.notes[key]||'';
  ta.addEventListener('input',()=>{S.notes[key]=ta.value;save()});
  ta.addEventListener('change',()=>{if(ta.value.trim())logEvent('note',{tag:'발견 노트',q:stripHtml(prompt),answer:ta.value})});
  return h('div',{class:'q-box'},h('b',{},'✏️ 나의 발견 '),h('span',{html:prompt}),ta);
}
function doneExplore(k,cb){if(!S.explore[k]){S.explore[k]=1;save();toast('탐구 별 ★ 획득!');logEvent('star',{tag:'탐구 별',q:k})}cb&&cb()}

/* ---------- 모눈 그림 도우미 (1칸 = 1 cm) ---------- */
function sv(W,H,shapes,o={}){const el=h('div',{class:'svwrap'});el.innerHTML=svgStr(W,H,shapes,o);return el}
/* + / − 조절 버튼 */
function stepper(label,v,min,max,on){const sp=h('b',{style:'min-width:28px;text-align:center'},String(v));
  return h('span',{class:'row',style:'gap:4px'},label,h('button',{class:'btn ghost small',onclick:()=>{if(v>min){v--;sp.textContent=v;on(v)}}},'−'),sp,h('button',{class:'btn ghost small',onclick:()=>{if(v<max){v++;sp.textContent=v;on(v)}}},'＋'))}
/* 여러 번 맞히기 탐구: 크기를 바꾸어 가며 계산하고, 3번 맞히면 다음 질문 */
function sizeLab(L,cb,o){
  const root=h('div');root.append(h('div',{class:'story'},h('div',{class:'who'},o.who),h('div',{html:o.story})));
  const card=h('div',{class:'card'});root.append(card);
  let a=o.a0,b=o.b0;const pic=h('div');const inp=h('input',{class:'ans',inputmode:'numeric'});const fb=h('div',{class:'fb'});const got=new Set();const rec=h('div',{class:'small'});
  const draw=()=>{pic.innerHTML='';pic.append(o.draw(a,b))};
  card.append(h('div',{class:'row'},stepper(o.la,a,1,o.max||12,v=>{a=v;draw()}),stepper(o.lb,b,1,o.maxb||8,v=>{b=v;draw()})),pic,
    h('div',{class:'row'},o.ask,inp,o.unit,h('button',{class:'btn small',onclick:()=>{const v=parseNums(inp.value)[0];const ok=v===o.f(a,b);inp.className='ans '+(ok?'right':'wrong');
      if(ok){got.add(a+'x'+b);rec.innerHTML='찾은 것: '+[...got].join(', ').replace(/x/g,'×')+` (${got.size}/3)`;fb.className='fb show good';fb.innerHTML=got.size>=3?'좋아요! 크기를 바꿔도 계산하는 규칙은 같았나요?':'맞아요! 크기를 바꿔서 한 번 더 해 보세요.';if(got.size>=3&&!q.isConnected)card.append(q)}
      else{fb.className='fb show bad';fb.innerHTML=o.wrong}}},'확인')),rec,fb);
  draw();const q=h('div',{class:'q-box'});
  o.qs.forEach((p,i)=>q.append(renderProblem(Object.assign({id:L.key+'-ex'+(i+1)},p),['①','②','③','④'][i],{color:L.color,onSolve:i===o.qs.length-1?()=>doneExplore(L.key,cb):null})));
  root.append(noteBox(L.key+'-1',o.note));
  if(S.explore[L.key])card.append(q);
  return root;
}
/* 변신 탐구: 버튼으로 그림을 바꾸어 보고 질문에 답해요 */
function morphLab(L,cb,o){
  const root=h('div');root.append(h('div',{class:'story'},h('div',{class:'who'},o.who),h('div',{html:o.story})));
  const card=h('div',{class:'card'});root.append(card);
  let k=0;const pic=h('div');const cap=h('div',{class:'fb show info'});const btns=h('div',{class:'row'});
  const draw=()=>{pic.innerHTML='';pic.append(o.views[k].pic());cap.innerHTML=o.views[k].cap;[...btns.children].forEach((b,i)=>b.classList.toggle('coral',i===k))};
  o.views.forEach((v,i)=>btns.append(h('button',{class:'btn small'+(i?'':' coral'),onclick:()=>{k=i;draw();seen.add(i);if(seen.size===o.views.length&&!q.isConnected)card.append(q)}},v.btn)));
  const seen=new Set([0]);card.append(btns,pic,cap);draw();
  const q=h('div',{class:'q-box'});
  o.qs.forEach((p,i)=>q.append(renderProblem(Object.assign({id:L.key+'-ex'+(i+1)},p),['①','②','③','④'][i],{color:L.color,onSolve:i===o.qs.length-1?()=>doneExplore(L.key,cb):null})));
  card.append(h('div',{class:'small'},'버튼을 모두 눌러 보면 질문이 나타나요.'));
  root.append(noteBox(L.key+'-1',o.note));
  if(S.explore[L.key])card.append(q);
  return root;
}
const EXPLORE={};
EXPLORE.perim1=(L,cb)=>sizeLab(L,cb,{who:'🚩',story:'체험 학습 깃발 길을 직사각형 모양으로 만들어요. 가로와 세로를 바꾸어 보며 <b>둘레(가장자리를 한 바퀴 돈 길이)</b>를 구해 보세요.',
  a0:7,b0:3,la:'가로',lb:'세로',max:12,maxb:7,ask:'둘레:',unit:'cm',f:(a,b)=>2*(a+b),
  draw:(a,b)=>sv(Math.max(a,4)+1,b+1,[{pts:[[.5,.5],[a+.5,.5],[a+.5,b+.5],[.5,b+.5]]},{t:a+' cm',at:[a/2+.5,.1]},{t:b+' cm',at:[a+1,b/2+.5]}]),
  wrong:'네 변을 모두 더해 보세요. 가로가 2개, 세로가 2개예요.',
  qs:[{q:'직사각형의 둘레를 구하는 식으로 알맞은 것은?',fields:[{kind:'choice',options:['(가로) × (세로)','((가로) + (세로)) × 2','(가로) + (세로)'],ans:1}],hints:['가로와 세로가 각각 2개씩 있어요.'],sol:'((가로) + (세로)) × 2'},
      {q:'한 변이 8 cm, 다른 한 변이 5 cm인 평행사변형의 둘레는?',fields:[{kind:'num',ans:26,unit:'cm'}],hints:['평행사변형도 마주 보는 변의 길이가 같아요.'],sol:'(8 + 5) × 2 = 26 (cm)'}],
  note:'직사각형과 평행사변형의 둘레를 구하는 방법은 어떤 점이 같은가요? 왜 그런지 써 보세요.'});
EXPLORE.perim2=(L,cb)=>{
  const root=h('div');root.append(h('div',{class:'story'},h('div',{class:'who'},'🌽'),h('div',{html:'할머니 댁 옥수수밭은 마름모 모양이에요. 밭 둘레에 울타리를 치려면 몇 m가 필요할까요? 먼저 <b>변의 길이가 모두 같은 도형</b>들의 둘레를 구해 봐요.'})));
  const card=h('div',{class:'card'});root.append(card);
  const regs=[['정삼각형',3],['정사각형',4],['정오각형',5],['정육각형',6],['정팔각형',8]];
  const poly=n=>{const pts=[];for(let i=0;i<n;i++){const t=-Math.PI/2+2*Math.PI*i/n+(n%2?0:Math.PI/n);pts.push([1.6+1.4*Math.cos(t),1.6+1.4*Math.sin(t)])}return sv(3.2,3.2,[{pts,fill:'#CFE5FF',stroke:'#3B6FD8'}],{grid:false,s:30,max:120})};
  const row=h('div',{class:'row',style:'flex-wrap:wrap'});regs.forEach(([nm,n])=>row.append(h('div',{style:'text-align:center'},poly(n),h('div',{class:'small'},nm+' (한 변 4 cm)'))));card.append(row);
  card.append(renderProblem({id:'perim2-ex1',q:'각 정다각형의 둘레를 차례로 쓰세요. (정삼각형, 정사각형, 정오각형, 정육각형, 정팔각형)',fields:regs.map(([nm,n])=>({label:nm,kind:'num',ans:4*n,unit:'cm'})),hints:['변의 수를 세어 4를 곱해요.'],sol:regs.map(([nm,n])=>`${nm} 4×${n}=${4*n}`).join(', ')},'①',{color:L.color}));
  card.append(renderProblem({id:'perim2-ex2',q:'정다각형의 둘레를 구하는 식은?',fields:[{kind:'choice',options:['(한 변의 길이) × (변의 수)','(한 변의 길이) + (변의 수)','(한 변의 길이) × 2'],ans:0}],hints:['변의 길이가 모두 같아요.'],sol:'(한 변의 길이) × (변의 수)'},'②',{color:L.color}));
  card.append(renderProblem({id:'perim2-ex3',q:'옥수수밭은 한 변이 8 m인 마름모 모양이에요. 울타리는 몇 m 필요할까요?',fields:[{kind:'num',ans:32,unit:'m'}],hints:['마름모도 네 변의 길이가 모두 같아요.'],sol:'8 × 4 = 32 (m)'},'③',{color:L.color,onSolve:()=>doneExplore('perim2',cb)}));
  root.append(noteBox('perim2-1','마름모와 정사각형의 둘레를 구하는 방법이 같은 까닭은 무엇일까요?'));
  return root;
};
EXPLORE.cm2=(L,cb)=>{
  const root=h('div');root.append(h('div',{class:'story'},h('div',{class:'who'},'🟩'),h('div',{html:'모눈 한 칸은 한 변이 1 cm인 정사각형이에요. 이 한 칸의 넓이가 <b>1 cm²</b>예요. 칸을 눌러 색칠해서 주어진 넓이의 도형을 만들어 보세요.'})));
  const card=h('div',{class:'card'});root.append(card);
  const goals=[6,10,12];let gi=0;const on=new Set();const W=10,H=6;const grid=h('div',{class:'cgrid',style:`grid-template-columns:repeat(${W},28px)`});const say=h('div',{class:'q-box'});const fb=h('div',{class:'fb'});const made=[];
  for(let i=0;i<W*H;i++)grid.append(h('i',{onclick:e=>{on.has(i)?on.delete(i):on.add(i);e.target.classList.toggle('on');upd()}}));
  const upd=()=>{say.innerHTML=gi<goals.length?`넓이가 <b>${goals[gi]} cm²</b>인 도형을 만들어 보세요. 지금 색칠한 칸: <b>${on.size}개 = ${on.size} cm²</b>`:'세 도형을 모두 만들었어요! 👏'};
  const okBtn=h('button',{class:'btn small',onclick:()=>{if(gi>=goals.length)return;if(on.size===goals[gi]){made.push(goals[gi]);gi++;on.clear();[...grid.children].forEach(c=>c.classList.remove('on'));fb.className='fb show good';fb.innerHTML=`좋아요! 1 cm²가 ${made[made.length-1]}개이니 넓이는 ${made[made.length-1]} cm²예요.`;upd();if(gi>=goals.length&&!q.isConnected)card.append(q)}else{fb.className='fb show bad';fb.innerHTML=`지금은 ${on.size}칸이에요. ${goals[gi]}칸을 색칠해야 해요.`}}},'다 만들었어요');
  card.append(say,grid,okBtn,fb);upd();
  const q=h('div',{class:'q-box'});
  q.append(renderProblem({id:'cm2-ex1',q:'가는 1 cm²가 8개, 나는 1 cm²가 9개예요. 넓이가 더 넓은 것은?',fields:[{kind:'choice',options:['가','나','같아요'],ans:1}],hints:['1 cm²의 개수를 비교해요.'],sol:'나가 9 cm²로 1 cm² 더 넓어요.'},'①',{color:L.color}));
  q.append(renderProblem({id:'cm2-ex2',q:'1 cm²를 바르게 읽은 것은?',fields:[{kind:'choice',options:['1 센티미터','1 제곱센티미터','1 센티미터 제곱'],ans:1}],hints:['넓이의 단위예요.'],sol:'1 제곱센티미터'},'②',{color:L.color,onSolve:()=>doneExplore('cm2',cb)}));
  root.append(noteBox('cm2-1','모양은 다르지만 넓이가 같은 도형을 만들어 보니 어떤 것을 알게 되었나요?'));
  if(S.explore.cm2){gi=goals.length;upd();card.append(q)}
  return root;
};
EXPLORE.rect=(L,cb)=>sizeLab(L,cb,{who:'📝',story:'메모지 모양 직사각형이에요. 가로와 세로를 바꾸어 보며 <b>1 cm²가 몇 개인지</b> 구해 보세요. 일일이 세지 않고 빨리 구하는 방법이 있을까요?',
  a0:5,b0:3,la:'가로',lb:'세로',max:12,maxb:7,ask:'넓이:',unit:'cm²',f:(a,b)=>a*b,
  draw:(a,b)=>sv(Math.max(a,4)+1,b+1,[{pts:[[.5,.5],[a+.5,.5],[a+.5,b+.5],[.5,b+.5]],fill:'#E6D9FF',stroke:'#7A55C7',op:.7},{t:a+' cm',at:[a/2+.5,.1]},{t:b+' cm',at:[a+1,b/2+.5]}]),
  wrong:'가로에 1 cm²가 몇 개씩, 세로로 몇 줄 있는지 세어 보세요.',
  qs:[{q:'직사각형의 넓이를 구하는 식은?',fields:[{kind:'choice',options:['(가로) + (세로)','(가로) × (세로)','((가로) + (세로)) × 2'],ans:1}],hints:['한 줄에 가로만큼, 세로만큼의 줄'],sol:'(가로) × (세로)'},
      {q:'한 변이 9 cm인 정사각형의 넓이는?',fields:[{kind:'num',ans:81,unit:'cm²'}],hints:['정사각형은 가로와 세로가 같아요.'],sol:'9 × 9 = 81 (cm²)'}],
  note:'직사각형의 넓이를 곱셈으로 구할 수 있는 까닭을 모눈을 이용해 설명해 보세요.'});
EXPLORE.unit=(L,cb)=>{
  const root=h('div');root.append(h('div',{class:'story'},h('div',{class:'who'},'🎪'),h('div',{html:'알뜰 시장 현수막은 가로 800 cm, 세로 150 cm예요. 넓이는 800 × 150 = 120000 cm²! 수가 너무 커요. 더 큰 단위를 써 볼까요?'})));
  const card=h('div',{class:'card'});root.append(card);
  card.append(h('div',{class:'row'},sv(10,10,[{pts:[[0,0],[10,0],[10,10],[0,10]],fill:'#E8F7EE',stroke:'#2C8C5A',op:.5},{pts:[[0,0],[1,0],[1,1],[0,1]],fill:'#2C8C5A',stroke:'#2C8C5A'}],{s:18,max:240}),
    h('div',{style:'flex:1',html:'큰 정사각형의 한 변은 <b>1 m = 100 cm</b>예요. 그림에서 작은 칸 하나는 한 변이 10 cm인 정사각형이에요.<br>작은 칸 하나 안에는 1 cm²가 10 × 10 = 100개 들어가요.'})));
  card.append(renderProblem({id:'unit-ex1',q:'그림의 작은 칸은 모두 몇 개인가요?',fields:[{kind:'num',ans:100,unit:'개'}],hints:['가로 10칸, 세로 10줄'],sol:'10 × 10 = 100'},'①',{color:L.color}));
  card.append(renderProblem({id:'unit-ex2',q:'그러면 1 m² 안에 1 cm²는 몇 개 들어가나요? (1 m² = ? cm²)',fields:[{kind:'num',ans:10000,unit:'cm²'}],hints:['작은 칸 100개 × 칸마다 100개'],sol:'100 × 100 = 10000 ➜ 1 m² = 10000 cm²'},'②',{color:L.color}));
  card.append(renderProblem({id:'unit-ex3',q:'현수막의 넓이 120000 cm²는 몇 m²인가요?',fields:[{kind:'num',ans:12,unit:'m²'}],hints:['10000 cm²가 1 m²'],sol:'120000 ÷ 10000 = 12 (m²). 또는 8 m × 1.5 m = 12 m²'},'③',{color:L.color}));
  card.append(renderProblem({id:'unit-ex4',q:'한 변이 1 km(= 1000 m)인 정사각형의 넓이는 몇 m²인가요? (1 km² = ? m²)',fields:[{kind:'num',ans:1000000,unit:'m²'}],hints:['1000 × 1000'],sol:'1 km² = 1000000 m²'},'④',{color:L.color,onSolve:()=>doneExplore('unit',cb)}));
  root.append(noteBox('unit-1','교실 바닥, 운동장, 우리 시의 넓이를 나타낼 때 각각 어떤 단위가 알맞을까요? 그 까닭도 써 보세요.'));
  return root;
};
const PGM=(o)=>[[o,0],[o+6,0],[6,4],[0,4]].map(([x,y])=>[x+.5,y+.5]);
EXPLORE.para=(L,cb)=>morphLab(L,cb,{who:'🪟',story:'난간의 평행사변형 판(밑변 6 cm, 높이 4 cm)이 하나 빠졌어요. 넓이를 알아야 새 판을 준비할 수 있어요. 버튼을 눌러 평행사변형을 <b>잘라서 옮겨</b> 보세요.',
  views:[{btn:'① 평행사변형',pic:()=>sv(10,5,[{pts:PGM(2),fill:'#F7D2E6',stroke:'#C2508A'},{line:[[2.5,.5],[2.5,4.5]]},{t:'높이 4',at:[3.4,2.5],col:'#3B6FD8'},{t:'밑변 6',at:[3.5,4.9]}]),cap:'점선이 <b>높이</b>예요. 밑변과 수직이에요.'},
    {btn:'② 삼각형 잘라 옮기기',pic:()=>sv(10,5,[{pts:[[2.5,.5],[8.5,.5],[8.5,4.5],[2.5,4.5]],fill:'#F7D2E6',stroke:'#C2508A'},{pts:[[6.5,4.5],[8.5,.5],[8.5,4.5]],fill:'#FFE88A',stroke:'#E0A020',dash:true},{t:'옮긴 삼각형',at:[7.9,3.6],fs:11}]),cap:'왼쪽 삼각형을 오른쪽으로 옮기면 <b>가로 6, 세로 4인 직사각형</b>이 돼요!'},
    {btn:'③ 더 기울이기',pic:()=>sv(12,5,[{pts:PGM(4),fill:'#F7D2E6',stroke:'#C2508A'},{line:[[4.5,.5],[4.5,4.5]]},{t:'높이 4',at:[5.4,2.5],col:'#3B6FD8'},{t:'밑변 6',at:[3.5,4.9]}]),cap:'모양은 달라졌지만 밑변 6 cm, 높이 4 cm는 그대로예요. 넓이는?'}],
  qs:[{q:'처음 평행사변형의 넓이는 몇 cm²인가요?',fields:[{kind:'num',ans:24,unit:'cm²'}],hints:['만든 직사각형의 넓이와 같아요.'],sol:'6 × 4 = 24 (cm²)'},
      {q:'③처럼 더 기울인 평행사변형의 넓이는?',fields:[{kind:'choice',options:['24 cm²보다 넓다','24 cm²로 같다','24 cm²보다 좁다'],ans:1}],hints:['밑변과 높이가 같아요.'],sol:'밑변과 높이가 같으면 넓이도 같아요.'},
      {q:'평행사변형의 넓이를 구하는 식은?',fields:[{kind:'choice',options:['(밑변) × (높이)','(밑변) × (비스듬한 변)','(밑변) × (높이) ÷ 2'],ans:0}],hints:['직사각형의 가로 = 밑변, 세로 = 높이'],sol:'(평행사변형의 넓이) = (밑변의 길이) × (높이)'}],
  note:'평행사변형을 직사각형으로 바꿀 수 있었던 까닭을 설명해 보세요. 비스듬한 변의 길이는 왜 넓이와 관계없을까요?'});
EXPLORE.tri=(L,cb)=>morphLab(L,cb,{who:'🪁',story:'삼각형 모양 연(밑변 6 cm, 높이 4 cm)을 만들었어요. 넓이는 얼마일까요? <b>똑같은 삼각형을 하나 더</b> 붙여 보세요.',
  views:[{btn:'① 삼각형',pic:()=>sv(12,5,[{pts:[[.5,4.5],[6.5,4.5],[2.5,.5]],fill:'#FFD3BF'},{line:[[2.5,.5],[2.5,4.5]]},{t:'높이 4',at:[3.4,2.6],col:'#3B6FD8'},{t:'밑변 6',at:[3.5,4.9]}]),cap:'밑변과 마주 보는 꼭짓점에서 수직으로 그은 선분이 높이예요.'},
    {btn:'② 하나 더 붙이기',pic:()=>sv(12,5,[{pts:[[.5,4.5],[6.5,4.5],[2.5,.5]],fill:'#FFD3BF'},{pts:[[6.5,4.5],[8.5,.5],[2.5,.5]],fill:'#CFE5FF',stroke:'#3B6FD8',dash:true}]),cap:'똑같은 삼각형을 돌려 붙이니 <b>밑변 6, 높이 4인 평행사변형</b>이 되었어요. 삼각형은 그 <b>반</b>!'},
    {btn:'③ 꼭짓점 옮기기',pic:()=>sv(12,5,[{pts:[[.5,4.5],[6.5,4.5],[9.5,.5]],fill:'#FFD3BF'},{line:[[9.5,.5],[9.5,4.5]]},{line:[[6.5,4.5],[9.5,4.5]],stroke:'#999'},{t:'높이 4',at:[10.5,2.6],col:'#3B6FD8'},{t:'밑변 6',at:[3.5,4.9]}]),cap:'꼭짓점을 옮겨도 밑변 6, 높이 4는 그대로예요. (높이가 삼각형 바깥에 있어요!)'}],
  qs:[{q:'처음 삼각형의 넓이는 몇 cm²인가요?',fields:[{kind:'num',ans:12,unit:'cm²'}],hints:['평행사변형 넓이 6×4의 반'],sol:'6 × 4 ÷ 2 = 12 (cm²)'},
      {q:'③의 삼각형 넓이는?',fields:[{kind:'num',ans:12,unit:'cm²'}],hints:['밑변과 높이가 같아요.'],sol:'6 × 4 ÷ 2 = 12 (cm²)'},
      {q:'삼각형의 넓이를 구하는 식은?',fields:[{kind:'choice',options:['(밑변) × (높이)','(밑변) × (높이) ÷ 2','(밑변) + (높이) ÷ 2'],ans:1}],hints:['평행사변형의 반'],sol:'(삼각형의 넓이) = (밑변의 길이) × (높이) ÷ 2'}],
  note:'밑변과 높이가 같은 삼각형들의 넓이가 모두 같은 까닭을 설명해 보세요.'});
EXPLORE.trap=(L,cb)=>morphLab(L,cb,{who:'🪑',story:'교실의 사다리꼴 책상(윗변 3 cm, 아랫변 6 cm, 높이 4 cm로 줄여 그렸어요)의 넓이를 구해요. <b>똑같은 사다리꼴을 뒤집어</b> 붙이면 어떤 도형이 될까요?',
  views:[{btn:'① 사다리꼴',pic:()=>sv(10,5,[{pts:[[1.5,.5],[4.5,.5],[6.5,4.5],[.5,4.5]],fill:'#FFE7B8',stroke:'#E08A2E'},{line:[[1.5,.5],[1.5,4.5]]},{t:'윗변 3',at:[3,.1]},{t:'아랫변 6',at:[3.5,4.9]},{t:'높이 4',at:[2.3,2.6],col:'#3B6FD8',fs:12}]),cap:'평행한 두 변이 윗변과 아랫변, 그 사이의 거리가 높이예요.'},
    {btn:'② 뒤집어 붙이기',pic:()=>sv(11,5,[{pts:[[1.5,.5],[4.5,.5],[6.5,4.5],[.5,4.5]],fill:'#FFE7B8',stroke:'#E08A2E'},{pts:[[4.5,.5],[10.5,.5],[9.5,4.5],[6.5,4.5]],fill:'#CFE5FF',stroke:'#3B6FD8',dash:true},{t:'3 + 6 = 9',at:[5,4.9]}]),cap:'평행사변형이 되었어요! 밑변은 <b>윗변 + 아랫변 = 9</b>, 높이는 4. 사다리꼴은 그 반이에요.'}],
  qs:[{q:'만든 평행사변형의 넓이는 몇 cm²인가요?',fields:[{kind:'num',ans:36,unit:'cm²'}],hints:['(3 + 6) × 4'],sol:'9 × 4 = 36 (cm²)'},
      {q:'사다리꼴의 넓이는 몇 cm²인가요?',fields:[{kind:'num',ans:18,unit:'cm²'}],hints:['평행사변형의 반'],sol:'(3 + 6) × 4 ÷ 2 = 18 (cm²)'},
      {q:'사다리꼴의 넓이를 구하는 식은?',fields:[{kind:'choice',options:['(윗변 + 아랫변) × 높이','(윗변 + 아랫변) × 높이 ÷ 2','윗변 × 아랫변 ÷ 2'],ans:1}],hints:['평행사변형의 반'],sol:'((윗변) + (아랫변)) × (높이) ÷ 2'}],
  note:'사다리꼴을 대각선으로 잘라 삼각형 2개로 나누어도 넓이를 구할 수 있어요. 그 방법도 설명해 보세요.'});
EXPLORE.rhom=(L,cb)=>morphLab(L,cb,{who:'🧣',story:'할아버지께 드릴 마름모 스카프예요. 두 대각선이 8 cm, 6 cm예요. 마름모를 <b>직사각형 안에</b> 넣어 볼까요?',
  views:[{btn:'① 마름모',pic:()=>sv(9,7,[{pts:[[.5,3.5],[4.5,.5],[8.5,3.5],[4.5,6.5]],fill:'#FFC8D8',stroke:'#C2508A'},{line:[[.5,3.5],[8.5,3.5]]},{line:[[4.5,.5],[4.5,6.5]]},{t:'8 cm',at:[6.5,3.1],col:'#3B6FD8',fs:12},{t:'6 cm',at:[5.1,1.8],col:'#3B6FD8',fs:12}]),cap:'두 대각선이 서로 수직으로 만나요.'},
    {btn:'② 직사각형으로 둘러싸기',pic:()=>sv(9,7,[{pts:[[.5,.5],[8.5,.5],[8.5,6.5],[.5,6.5]],fill:'#fff',stroke:'#999',dash:true},{pts:[[.5,3.5],[4.5,.5],[8.5,3.5],[4.5,6.5]],fill:'#FFC8D8',stroke:'#C2508A'},{t:'가로 8 = 대각선',at:[4.5,.15],fs:12},{t:'세로 6',at:[8.95,3.5],fs:12}]),cap:'둘러싼 직사각형의 가로와 세로는 마름모의 두 대각선과 같아요. 흰 삼각형 4개를 모으면 마름모와 똑같아요!'}],
  qs:[{q:'둘러싼 직사각형의 넓이는 몇 cm²인가요?',fields:[{kind:'num',ans:48,unit:'cm²'}],hints:['8 × 6'],sol:'48 cm²'},
      {q:'마름모의 넓이는 몇 cm²인가요?',fields:[{kind:'num',ans:24,unit:'cm²'}],hints:['직사각형의 반'],sol:'8 × 6 ÷ 2 = 24 (cm²)'},
      {q:'마름모의 넓이를 구하는 식은?',fields:[{kind:'choice',options:['(한 대각선) × (다른 대각선) ÷ 2','(한 변) × (한 변)','(한 대각선) × (다른 대각선)'],ans:0}],hints:['직사각형의 반'],sol:'(한 대각선의 길이) × (다른 대각선의 길이) ÷ 2'}],
  note:'마름모의 넓이를 평행사변형이나 삼각형을 이용해서 구하는 방법도 생각해 써 보세요.'});

/* ---------- 10단계: 땅의 넓이 알아보기 ---------- */
function exploreProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🏡'),h('div',{html:'다문화 가족 지원 센터를 지을 땅의 모양이에요. 아래쪽은 가로 12 m, 세로 8 m인 직사각형이고, 위쪽은 밑변 12 m, 높이 5 m인 삼각형 지붕 모양이에요. 땅의 넓이는 몇 m²일까요?'})));
  const card=h('div',{class:'card'});root.append(card);
  card.append(sv(13,14,[{pts:[[.5,13.5],[12.5,13.5],[12.5,5.5],[6.5,.5],[.5,5.5]],fill:'#D8F0DF',stroke:'#2C8C5A'},{line:[[.5,5.5],[12.5,5.5]]},{line:[[6.5,.5],[6.5,5.5]],stroke:'#E2704F'},{t:'12 m',at:[6.5,13.95]},{t:'8 m',at:[12.95,9.5]},{t:'5 m',at:[7.2,3]}],{s:22,max:320}));
  card.append(renderProblem({id:'project-a',q:'<b>방법 1</b> 직사각형 부분의 넓이는?',fields:[{kind:'num',ans:96,unit:'m²'}],hints:['12 × 8'],sol:'96 m²'},'Q1',{color:'#2C8C5A'}));
  card.append(renderProblem({id:'project-b',q:'삼각형 부분의 넓이는?',fields:[{kind:'num',ans:30,unit:'m²'}],hints:['12 × 5 ÷ 2'],sol:'30 m²'},'Q2',{color:'#2C8C5A'}));
  card.append(renderProblem({id:'project-c',q:'땅 전체의 넓이는?',fields:[{kind:'num',ans:126,unit:'m²'}],hints:['두 넓이를 더해요.'],sol:'96 + 30 = 126 (m²)'},'Q3',{color:'#2C8C5A'}));
  card.append(renderProblem({id:'project-d',q:'<b>방법 2</b> 땅을 둘러싼 큰 직사각형(가로 12 m, 세로 13 m)에서 위쪽 두 귀퉁이 삼각형(각각 밑변 6 m, 높이 5 m)을 빼서 구해 보세요.',fields:[{kind:'num',ans:126,unit:'m²'}],hints:['12 × 13 − 6 × 5 ÷ 2 × 2'],sol:'156 − 15 − 15 = 126 (m²) — 같은 답이 나와요!'},'Q4',{color:'#2C8C5A',onSolve:()=>doneExplore('project',cb)}));
  root.append(noteBox('project-1','복잡한 모양의 넓이를 구하는 두 가지 방법(나누어 더하기, 큰 도형에서 빼기)을 비교해 보세요.'));
  return root;
}
function conceptProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'concept'},h('h4',{},'여러 가지 다각형의 넓이'),h('div',{html:'직사각형 = 가로 × 세로 · 평행사변형 = 밑변 × 높이 · 삼각형 = 밑변 × 높이 ÷ 2<br>사다리꼴 = (윗변 + 아랫변) × 높이 ÷ 2 · 마름모 = 대각선 × 대각선 ÷ 2<br>복잡한 도형은 ① <b>나누어 더하거나</b> ② <b>큰 도형에서 빼요</b>.'})));
  const pr=[
    {id:'project-c1',q:'가로 10 m, 세로 7 m인 직사각형 모양 땅에서 한 변이 3 m인 정사각형 모양 화단을 빼면 남은 넓이는?',fields:[{kind:'num',ans:61,unit:'m²'}],sol:'70 − 9 = 61 (m²)'},
    {id:'project-c2',q:'밑변 9 cm, 높이 8 cm인 삼각형과 넓이가 같은 평행사변형의 밑변이 6 cm일 때 높이는?',fields:[{kind:'num',ans:6,unit:'cm'}],sol:'삼각형 36 cm² ➜ 6 × □ = 36 ➜ □ = 6'},
    {id:'project-c3',q:'둘레가 같은 두 도형은 넓이도 항상 같을까요?',fields:[{kind:'choice',options:['항상 같아요','다를 수 있어요'],ans:1}],sol:'5×1 직사각형(둘레 12, 넓이 5)과 3×3 정사각형(둘레 12, 넓이 9)'},
    {id:'project-c4',q:'2 km² 는 몇 m²인가요?',fields:[{kind:'num',ans:2000000,unit:'m²'}],sol:'1 km² = 1000000 m²'},
  ];
  pr.forEach((p,i)=>root.append(renderProblem(p,'Q'+(i+1),{color:'#2C8C5A',onSolve:()=>{if(pr.every(x=>S.solved[x.id])&&!S.concept.project){S.concept.project=1;save();toast('정리 별 ★ 획득!');logEvent('star',{tag:'정리 별',q:'project'});cb()}}})));
  return root;
}
function ownProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🛠️'),h('div',{html:'직사각형 위에 삼각형 지붕이 있는 땅을 <b>내가 정한 길이로</b> 만들고 넓이를 구해 보세요. 앱이 확인해 줘요.'})));
  const c=h('div',{class:'card'});root.append(c);
  let W0=10,R=6,T=4;const pic=h('div');const inp=h('input',{class:'ans',inputmode:'numeric'});const fb=h('div',{class:'fb'});
  const draw=()=>{pic.innerHTML='';pic.append(sv(W0+1,R+T+1,[{pts:[[.5,R+T+.5],[W0+.5,R+T+.5],[W0+.5,T+.5],[W0/2+.5,.5],[.5,T+.5]],fill:'#D8F0DF',stroke:'#2C8C5A'},{t:W0+' m',at:[W0/2+.5,R+T+.95]},{t:R+' m',at:[W0+.95,T+R/2+.5]},{t:'지붕 높이 '+T+' m',at:[W0/2+.5,T+.9],fs:12}],{s:20,max:300}))};
  c.append(h('div',{class:'row',style:'flex-wrap:wrap'},stepper('가로',W0,4,14,v=>{W0=v;draw()}),stepper('직사각형 세로',R,2,10,v=>{R=v;draw()}),stepper('지붕 높이',T,1,6,v=>{T=v;draw()})),pic,
    h('div',{class:'row'},'넓이:',inp,'m²',h('button',{class:'btn',onclick:()=>{const ans=W0*R+W0*T/2;const v=parseFloat(inp.value);const ok=Math.abs(v-ans)<1e-9;fb.className='fb show '+(ok?'good':'bad');fb.innerHTML=ok?'완벽해요! 🎉':'직사각형 부분(가로 × 세로)과 삼각형 부분(밑변 × 높이 ÷ 2)을 각각 구해 더해 보세요.';
      logEvent('attempt',{tag:'내가 만든 문제',q:`가로 ${W0}, 세로 ${R}, 지붕 ${T}`,ok:ok?'O':'X',answer:inp.value});if(ok){markSolved('project-own');cb()}}},'확인')),fb);draw();
  root.append(noteBox('project-2','지붕 높이를 1 m 늘리면 넓이는 얼마나 늘어나나요? 그 까닭은?'));
  return root;
}

/* ---------- 개념 정리 ---------- */
function renderConcept(L){
  const root=h('div');const C=CONCEPTS[L.key];
  const box=h('div',{class:'concept'});box.append(h('h4',{},'빈칸을 채워 개념을 완성해요'));
  const p=h('p',{style:'margin:0;line-height:2.4'});const blanks=[];
  C.text.split(/(\[[^\]]+\])/).forEach(part=>{
    if(part.startsWith('[')){const ans=part.slice(1,-1);const inp=h('input',{class:'blank'});inp.dataset.ans=ans;blanks.push(inp);p.append(inp)}else p.append(part);
  });
  const fb=h('div',{class:'fb'});
  const chk=h('button',{class:'btn',onclick:()=>{
    let all=true;blanks.forEach(b=>{const ok=b.value.replace(/\s/g,'')===b.dataset.ans.replace(/\s/g,'');b.className='blank '+(ok?'right':'wrong');all=all&&ok});
    fb.className='fb show '+(all?'good':'bad');fb.innerHTML=all?'개념 완성! 정리 별 ★':'빨간 칸을 다시 생각해 보세요. 탐구 활동에서 발견한 것을 떠올려요.';
    if(all&&!S.concept[L.key]){S.concept[L.key]=1;save();toast('정리 별 ★ 획득!');logEvent('star',{tag:'개념 별',q:L.key})}
  }},'확인');
  const peek=h('button',{class:'btn ghost small',onclick:()=>{blanks.forEach(b=>{b.placeholder=b.dataset.ans.slice(0,1)+'…'})}},'첫 글자 힌트');
  box.append(p,h('div',{class:'row',style:'margin-top:8px'},chk,peek),fb,h('div',{class:'small',style:'margin-top:10px',html:'📌 '+C.extra}));
  root.append(box);
  if(S.notes[L.key+'-1']) root.append(h('div',{class:'q-box'},h('b',{},'내가 탐구에서 쓴 발견'),h('div',{},S.notes[L.key+'-1'])));
  return root;
}

/* ---------- 기본 문제 ---------- */
function renderBasics(L,cb){
  const root=h('div');const list=h('div');
  const info=h('div',{class:'small'});
  function gen(){list.innerHTML='';const gens=GEN[L.key];
    const order=M.shuffle(gens).concat(M.shuffle(gens)).slice(0,5);
    order.forEach((g,i)=>list.append(renderProblem(g(),i+1,{color:L.color,regen:g,onSolve:()=>{upd();cb()}})));upd()}
  function upd(){const n=solvedCount(L.key+'-');info.innerHTML=`지금까지 이 단계에서 맞힌 문제: <b>${n}</b>개 ${n>=5?'· 기본 별 ★ 획득!':'(5개 맞히면 별 ★)'}`}
  root.append(h('div',{class:'row',style:'justify-content:space-between;margin-bottom:12px'},info,h('button',{class:'btn ghost small',onclick:gen},'🔄 새 문제 5개')));
  root.append(list);gen();
  root.append(gradeAllBar(()=>[...list.children],'기본 문제 '+L.title));
  return root;
}
function gradeAllBar(getCards,label){
  const out=h('div',{class:'fb'});
  const btn=h('button',{class:'btn coral',onclick:()=>{
    const cards=getCards();let n=0;cards.forEach(c=>{if(c.grade&&c.grade())n++});
    out.className='fb show '+(n===cards.length?'good':'info');
    const first=cards.filter(c=>c.firstTry).length,retry=cards.filter(c=>c.classList.contains('retry')).length;
    out.innerHTML=`<b class="jua" style="font-size:20px">${n} / ${cards.length}</b> 맞았어요 (한 번에 ${first}개)`+(retry?` · 아직 도전 중 ${retry}개`:'')+'<br>'+(n===cards.length?'모두 맞혔어요! 🎉':'틀린 문제는 힌트를 보고 맞힐 때까지 다시 도전해요. 막히면 📮 엄마에게 물어봐요.');
    logEvent('score',{tag:'전체 채점',q:label,ok:n===cards.length?'O':'X',answer:`${n}/${cards.length} (한 번에 ${first}, 도전 중 ${retry})`});
  }},'📝 이 페이지 전체 채점');
  return h('div',{class:'card',style:'margin-top:8px'},h('div',{class:'row'},btn,h('span',{class:'small'},'다 풀었으면 한꺼번에 채점해 보세요. (문제마다 채점해도 돼요)')),out);
}

/* ---------- 오개념 탐정 ---------- */
function renderMiscon(L){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🔍'),h('div',{html:'친구들이 문제를 풀었어요. 친구의 풀이가 맞는지, 틀렸다면 무엇이 잘못인지 찾아 주세요.'})));
  (MISCON[L.key]||[]).forEach((m,i)=>{
    const c=h('div',{class:'prob'});
    c.append(h('div',{html:`<span class="pn">탐정 ${i+1}</span><b>문제</b> ${m.q}`}),h('div',{class:'cond',html:`<b>${m.who}의 풀이</b><br>${m.ans}`}));
    const fb=h('div',{class:'fb'});const ch=h('div',{class:'choice'});
    m.opts.forEach((o,j)=>ch.append(h('button',{onclick:(e)=>{[...ch.children].forEach(x=>x.classList.remove('sel'));e.target.classList.add('sel');fb.className='fb show '+(j===m.right?'good':'bad');fb.innerHTML=(j===m.right?'명탐정! ':'다시 살펴보세요. ')+(j===m.right?m.why:'')}},o)));
    c.append(ch,fb);root.append(c);
  });
  return root;
}

/* ============================================================
   심화 유형 8가지
   ============================================================ */
/* ---------- 기본 문제 (단계마다 5문제씩, 누를 때마다 숫자가 바뀌어요) ---------- */
const FIG={
  rect:(a,b,la,lb)=>svgStr(a+1,b+1,[{pts:[[.5,.5],[a+.5,.5],[a+.5,b+.5],[.5,b+.5]]},{t:la,at:[a/2+.5,.12]},{t:lb,at:[a+.95,b/2+.5]}],{grid:false,s:Math.min(26,300/(a+1)),max:300}),
  para:(b,hh,o,lb,lh,ls)=>svgStr(b+o+1,hh+1,[{pts:[[o+.5,.5],[o+b+.5,.5],[b+.5,hh+.5],[.5,hh+.5]],fill:'#F7D2E6',stroke:'#C2508A'},{line:[[o+.5,.5],[o+.5,hh+.5]]},{t:lb,at:[b/2+.5,hh+.9]},{t:lh,at:[o+1.4,hh/2+.5],col:'#3B6FD8',fs:12},ls?{t:ls,at:[o/2+.1,hh/2+.5],fs:12}:{}],{grid:false,s:Math.min(28,300/(b+o+1)),max:300}),
  tri:(b,hh,apex,lb,lh)=>svgStr(Math.max(b,apex)+2.6,hh+1,[{pts:[[.5,hh+.5],[b+.5,hh+.5],[apex+.5,.5]]},{line:[[apex+.5,.5],[apex+.5,hh+.5]]},apex>b?{line:[[b+.5,hh+.5],[apex+.5,hh+.5]],stroke:'#999'}:{},{t:lb,at:[b/2+.5,hh+.9]},{t:lh,at:[apex+1.8,hh/2+.5],col:'#3B6FD8',fs:12}],{grid:false,s:Math.min(28,300/(Math.max(b,apex)+1.5)),max:300}),
  trap:(t,bb,hh,lt,lb,lh)=>{const o=Math.max(0,Math.floor((bb-t)/2));return svgStr(bb+1,hh+1.4,[{pts:[[o+.5,.5],[o+t+.5,.5],[bb+.5,hh+.5],[.5,hh+.5]],fill:'#FFE7B8',stroke:'#E08A2E'},{line:[[o+.5,.5],[o+.5,hh+.5]]},{t:lt,at:[o+t/2+.5,.12]},{t:lb,at:[bb/2+.5,hh+.95]},{t:lh,at:[o+1.4,hh/2+.5],col:'#3B6FD8',fs:12}],{grid:false,s:Math.min(28,300/(bb+1)),max:300})},
  rhom:(d1,d2,l1,l2)=>svgStr(d1+1,d2+1,[{pts:[[.5,d2/2+.5],[d1/2+.5,.5],[d1+.5,d2/2+.5],[d1/2+.5,d2+.5]],fill:'#FFC8D8',stroke:'#C2508A'},{line:[[.5,d2/2+.5],[d1+.5,d2/2+.5]]},{line:[[d1/2+.5,.5],[d1/2+.5,d2+.5]]},{t:l1,at:[d1*3/4+.5,d2/2+.15],col:'#3B6FD8',fs:12},{t:l2,at:[d1/2+1.3,d2/4+.5],col:'#3B6FD8',fs:12}],{grid:false,s:Math.min(28,260/(d1+1)),max:280}),
};
const REG=[['정삼각형',3],['정사각형',4],['정오각형',5],['정육각형',6],['정칠각형',7],['정팔각형',8],['정구각형',9],['정십각형',10]];
const GEN={
  perim1:[
    ()=>{const a=M.ri(4,15),b=M.ri(2,a-1);return {id:uid('perim1'),tag:'직사각형의 둘레',q:`직사각형의 둘레는 몇 cm인가요?<br>${FIG.rect(Math.min(a,12),Math.min(b,8),a+' cm',b+' cm')}`,fields:[{kind:'num',ans:2*(a+b),unit:'cm'}],hints:['(가로 + 세로) × 2'],sol:`(${a} + ${b}) × 2 = ${2*(a+b)} (cm)`}},
    ()=>{const a=M.ri(5,14),b=M.ri(3,9);const o=M.ri(1,3);return {id:uid('perim1'),tag:'평행사변형의 둘레',q:`한 변이 ${a} cm, 다른 한 변이 ${b} cm인 평행사변형의 둘레는?`,fields:[{kind:'num',ans:2*(a+b),unit:'cm'}],hints:['마주 보는 두 변의 길이가 같아요.'],sol:`(${a} + ${b}) × 2 = ${2*(a+b)} (cm)`}},
    ()=>{const a=M.ri(6,20),b=M.ri(3,a-1);const P=2*(a+b);return {id:uid('perim1'),tag:'모르는 변 구하기',q:`둘레가 ${P} cm인 직사각형이 있습니다. 가로가 ${a} cm일 때 세로는 몇 cm인가요?`,fields:[{kind:'num',ans:b,unit:'cm'}],hints:['둘레 ÷ 2 = 가로 + 세로'],sol:`${P} ÷ 2 = ${P/2}, ${P/2} − ${a} = ${b} (cm)`}},
    ()=>{const s=M.ri(3,15);return {id:uid('perim1'),tag:'정사각형의 둘레',q:`한 변이 ${s} cm인 정사각형의 둘레는?`,fields:[{kind:'num',ans:4*s,unit:'cm'}],hints:['네 변의 길이가 모두 같아요.'],sol:`${s} × 4 = ${4*s} (cm)`}},
    ()=>{const a=M.ri(5,12),b=M.ri(2,6),c=M.ri(5,12),d=M.ri(2,6);const p1=2*(a+b),p2=2*(c+d);return {id:uid('perim1'),tag:'둘레 비교',q:`가는 가로 ${a} cm, 세로 ${b} cm인 직사각형, 나는 한 변이 ${c} cm, 다른 한 변이 ${d} cm인 평행사변형입니다. 둘레가 더 긴 도형은?`,fields:[{kind:'choice',options:['가','나','같아요'],ans:p1>p2?0:p1<p2?1:2}],hints:['둘레를 각각 구해요.'],sol:`가 ${p1} cm, 나 ${p2} cm`}},
  ],
  perim2:[
    ()=>{const [nm,n]=M.pick(REG);const s=M.ri(3,15);return {id:uid('perim2'),tag:'정다각형의 둘레',q:`한 변이 ${s} cm인 ${nm}의 둘레는?`,fields:[{kind:'num',ans:s*n,unit:'cm'}],hints:[`${nm}의 변은 ${n}개`],sol:`${s} × ${n} = ${s*n} (cm)`}},
    ()=>{const s=M.ri(4,20);return {id:uid('perim2'),tag:'마름모의 둘레',q:`한 변이 ${s} m인 마름모 모양 밭의 둘레는?`,fields:[{kind:'num',ans:4*s,unit:'m'}],hints:['마름모는 네 변의 길이가 같아요.'],sol:`${s} × 4 = ${4*s} (m)`}},
    ()=>{const [nm,n]=M.pick(REG);const s=M.ri(3,12);return {id:uid('perim2'),tag:'한 변의 길이 구하기',q:`둘레가 ${s*n} cm인 ${nm}의 한 변은 몇 cm인가요?`,fields:[{kind:'num',ans:s,unit:'cm'}],hints:['둘레 ÷ 변의 수'],sol:`${s*n} ÷ ${n} = ${s} (cm)`}},
    ()=>{const s=M.ri(3,12);const [nm,n]=M.pick(REG.filter(r=>r[1]>3));return {id:uid('perim2'),tag:'변의 수 구하기',q:`한 변이 ${s} cm이고 둘레가 ${s*n} cm인 정다각형의 이름은?`,fields:[{kind:'choice',options:REG.slice(1,7).map(r=>r[0]).includes(nm)?REG.slice(1,7).map(r=>r[0]):[nm,...REG.slice(1,5).map(r=>r[0])],ans:-1}],hints:['둘레 ÷ 한 변 = 변의 수'],sol:`${s*n} ÷ ${s} = ${n} ➜ ${nm}`,_nm:nm}},
    ()=>{const s=M.ri(4,12);const [nm,n]=M.pick(REG);const m=s*n;const P=REG.filter(r=>m%r[1]===0&&r[1]!==n);if(!P.length)return GEN.perim2[0]();const [nm2,n2]=M.pick(P);return {id:uid('perim2'),tag:'둘레가 같은 정다각형',q:`한 변이 ${s} cm인 ${nm}와 둘레가 같은 ${nm2}의 한 변은 몇 cm인가요?`,fields:[{kind:'num',ans:m/n2,unit:'cm'}],hints:[`먼저 ${nm}의 둘레를 구해요.`],sol:`둘레 ${s}×${n}=${m} ➜ ${m} ÷ ${n2} = ${m/n2} (cm)`}},
  ],
  cm2:[
    ()=>{const W=M.ri(3,7),H=M.ri(2,4);const cut=M.ri(0,Math.min(W,H)-1);const n=W*H-cut;const cells=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)cells.push([x,y]);const keep=cells.slice(0,n);
      return {id:uid('cm2'),tag:'모눈 세기',q:`색칠한 도형의 넓이는 몇 cm²인가요? (모눈 한 칸 = 1 cm²)<br>${svgStr(8,5,keep.map(([x,y])=>({pts:[[x+.5,y+.5],[x+1.5,y+.5],[x+1.5,y+1.5],[x+.5,y+1.5]],fill:'#BDE6C8',stroke:'#2C8C5A',op:.9})),{s:24,max:240})}`,fields:[{kind:'num',ans:n,unit:'cm²'}],hints:['색칠한 칸을 세어요.'],sol:`1 cm²가 ${n}개 ➜ ${n} cm²`}},
    ()=>{const a=M.ri(6,14),b=M.ri(6,14);return {id:uid('cm2'),tag:'넓이 비교',q:`가는 1 cm²가 ${a}개, 나는 1 cm²가 ${b}개인 도형입니다. 어느 도형이 몇 cm² 더 넓은가요? (같으면 0)`,fields:[{kind:'choice',options:['가','나','같아요'],ans:a>b?0:a<b?1:2},{kind:'num',ans:Math.abs(a-b),unit:'cm²'}],hints:['1 cm²의 개수를 비교해요.'],sol:`${Math.abs(a-b)} cm²`}},
    ()=>{const o=M.shuffle(['1 제곱센티미터','1 센티미터','1 센티미터 제곱']);return {id:uid('cm2'),tag:'읽기',q:'1 cm²를 바르게 읽은 것을 고르세요.',fields:[{kind:'choice',options:o,ans:o.indexOf('1 제곱센티미터')}],hints:['넓이의 단위'],sol:'1 제곱센티미터'}},
    ()=>{const n=M.ri(6,16);return {id:uid('cm2'),tag:'넓이와 개수',q:`넓이가 ${n} cm²인 도형은 한 변이 1 cm인 정사각형 몇 개로 덮을 수 있나요?`,fields:[{kind:'num',ans:n,unit:'개'}],hints:['1 cm² = 한 변 1 cm인 정사각형 1개'],sol:`${n}개`}},
    ()=>{const a=M.ri(2,5),b=M.ri(2,5);return {id:uid('cm2'),tag:'두 배 넓이',q:`가로 ${a}칸, 세로 ${b}칸인 직사각형보다 넓이가 2배인 도형을 만들려면 1 cm² 모눈을 몇 칸 색칠해야 하나요?`,fields:[{kind:'num',ans:a*b*2,unit:'칸'}],hints:['먼저 처음 도형이 몇 칸인지 세어요.'],sol:`${a*b} × 2 = ${a*b*2}`}},
  ],
  rect:[
    ()=>{const a=M.ri(4,15),b=M.ri(2,10);return {id:uid('rect'),tag:'직사각형의 넓이',q:`직사각형의 넓이는 몇 cm²인가요?<br>${FIG.rect(Math.min(a,12),Math.min(b,8),a+' cm',b+' cm')}`,fields:[{kind:'num',ans:a*b,unit:'cm²'}],hints:['가로 × 세로'],sol:`${a} × ${b} = ${a*b} (cm²)`}},
    ()=>{const s=M.ri(3,15);return {id:uid('rect'),tag:'정사각형의 넓이',q:`한 변이 ${s} cm인 정사각형의 넓이는?`,fields:[{kind:'num',ans:s*s,unit:'cm²'}],hints:['한 변 × 한 변'],sol:`${s} × ${s} = ${s*s} (cm²)`}},
    ()=>{const a=M.ri(3,12),b=M.ri(3,12);return {id:uid('rect'),tag:'모르는 변 구하기',q:`넓이가 ${a*b} cm²이고 가로가 ${a} cm인 직사각형의 세로는?`,fields:[{kind:'num',ans:b,unit:'cm'}],hints:['넓이 ÷ 가로'],sol:`${a*b} ÷ ${a} = ${b} (cm)`}},
    ()=>{const s=M.ri(3,12);return {id:uid('rect'),tag:'정사각형의 한 변',q:`넓이가 ${s*s} cm²인 정사각형의 한 변은 몇 cm인가요?`,fields:[{kind:'num',ans:s,unit:'cm'}],hints:['같은 수를 두 번 곱해서 '+s*s+'가 되는 수'],sol:`${s} × ${s} = ${s*s}`}},
    ()=>{const a=M.ri(3,10),b=M.ri(3,10);const P=2*(a+b);return {id:uid('rect'),tag:'둘레로 넓이 구하기',q:`가로가 ${a} cm이고 둘레가 ${P} cm인 직사각형의 넓이는?`,fields:[{kind:'num',ans:a*b,unit:'cm²'}],hints:['먼저 세로를 구해요.'],sol:`세로 = ${P}÷2 − ${a} = ${b} ➜ ${a} × ${b} = ${a*b} (cm²)`}},
  ],
  unit:[
    ()=>{const n=M.ri(2,15);return {id:uid('unit'),tag:'m² ➜ cm²',q:`${n} m² = ? cm²`,fields:[{kind:'num',ans:n*10000,unit:'cm²'}],hints:['1 m² = 10000 cm²'],sol:`${n} × 10000 = ${n*10000}`}},
    ()=>{const n=M.ri(2,40);return {id:uid('unit'),tag:'cm² ➜ m²',q:`${n*10000} cm² = ? m²`,fields:[{kind:'num',ans:n,unit:'m²'}],hints:['10000 cm² = 1 m²'],sol:`${n*10000} ÷ 10000 = ${n}`}},
    ()=>{const n=M.ri(2,30);const r=M.pick([0,1]);return r?{id:uid('unit'),tag:'km² ➜ m²',q:`${n} km² = ? m²`,fields:[{kind:'num',ans:n*1000000,unit:'m²'}],hints:['1 km² = 1000000 m²'],sol:`${n*1000000} m²`}:{id:uid('unit'),tag:'m² ➜ km²',q:`${n*1000000} m² = ? km²`,fields:[{kind:'num',ans:n,unit:'km²'}],hints:['1000000 m² = 1 km²'],sol:`${n} km²`}},
    ()=>{const a=M.ri(2,9)*100,b=M.ri(2,9)*100;return {id:uid('unit'),tag:'cm로 잰 넓이를 m²로',q:`가로 ${a} cm, 세로 ${b} cm인 직사각형의 넓이는 몇 m²인가요?`,fields:[{kind:'num',ans:a*b/10000,unit:'m²'}],hints:['길이를 m로 먼저 바꾸면 쉬워요.'],sol:`${a/100} m × ${b/100} m = ${a*b/10000} m²`}},
    ()=>{const S0=M.shuffle([['교실 바닥','m²'],['우표','cm²'],['서울특별시','km²'],['공책 표지','cm²'],['운동장','m²'],['섬','km²']]).slice(0,1)[0];const o=['cm²','m²','km²'];return {id:uid('unit'),tag:'알맞은 단위',q:`${S0[0]}의 넓이를 나타내기에 가장 알맞은 단위는?`,fields:[{kind:'choice',options:o,ans:o.indexOf(S0[1])}],hints:['넓이가 얼마나 큰지 생각해요.'],sol:S0[1]}},
  ],
  para:[
    ()=>{const b=M.ri(4,14),hh=M.ri(3,9),o=M.ri(1,3);return {id:uid('para'),tag:'평행사변형의 넓이',q:`평행사변형의 넓이는 몇 cm²인가요?<br>${FIG.para(Math.min(b,10),Math.min(hh,6),o,'밑변 '+b+' cm','높이 '+hh+' cm')}`,fields:[{kind:'num',ans:b*hh,unit:'cm²'}],hints:['밑변 × 높이'],sol:`${b} × ${hh} = ${b*hh} (cm²)`}},
    ()=>{const b=M.ri(5,12),hh=M.ri(3,8),s=hh+M.ri(1,3);return {id:uid('para'),tag:'높이 찾기',q:`밑변이 ${b} cm, 비스듬한 변이 ${s} cm, 높이가 ${hh} cm인 평행사변형의 넓이는?`,fields:[{kind:'num',ans:b*hh,unit:'cm²'}],hints:['비스듬한 변은 높이가 아니에요.'],sol:`${b} × ${hh} = ${b*hh} (cm²)`}},
    ()=>{const b=M.ri(4,15),hh=M.ri(3,12);return {id:uid('para'),tag:'모르는 높이',q:`넓이가 ${b*hh} cm²이고 밑변이 ${b} cm인 평행사변형의 높이는?`,fields:[{kind:'num',ans:hh,unit:'cm'}],hints:['넓이 ÷ 밑변'],sol:`${b*hh} ÷ ${b} = ${hh} (cm)`}},
    ()=>{const b=M.ri(4,9),hh=M.ri(3,8);return {id:uid('para'),tag:'넓이가 같은 도형',q:`밑변이 ${b} cm, 높이가 ${hh} cm인 평행사변형 3개를 모양을 다르게 그렸습니다. 세 평행사변형의 넓이를 비교하면?`,fields:[{kind:'choice',options:['모두 같아요','많이 기울어질수록 넓어요','많이 기울어질수록 좁아요'],ans:0}],hints:['넓이는 밑변과 높이로 정해져요.'],sol:`모두 ${b*hh} cm²로 같아요.`}},
    ()=>{const b=M.ri(4,12),hh=M.ri(3,9);const k=M.pick([2,3]);return {id:uid('para'),tag:'밑변을 늘리면',q:`밑변 ${b} cm, 높이 ${hh} cm인 평행사변형에서 높이는 그대로 두고 밑변만 ${k}배로 늘렸습니다. 넓이는 몇 cm²가 되나요?`,fields:[{kind:'num',ans:b*k*hh,unit:'cm²'}],hints:['새 밑변을 먼저 구해요.'],sol:`${b*k} × ${hh} = ${b*k*hh} (cm²)`}},
  ],
  tri:[
    ()=>{let b,hh;do{b=M.ri(4,14);hh=M.ri(3,10)}while(b*hh%2);const ap=M.ri(1,b);return {id:uid('tri'),tag:'삼각형의 넓이',q:`삼각형의 넓이는 몇 cm²인가요?<br>${FIG.tri(Math.min(b,10),Math.min(hh,6),Math.min(ap,9),'밑변 '+b+' cm','높이 '+hh+' cm')}`,fields:[{kind:'num',ans:b*hh/2,unit:'cm²'}],hints:['밑변 × 높이 ÷ 2'],sol:`${b} × ${hh} ÷ 2 = ${b*hh/2} (cm²)`}},
    ()=>{let b,hh;do{b=M.ri(4,12);hh=M.ri(3,9)}while(b*hh%2);return {id:uid('tri'),tag:'높이가 밖에 있는 삼각형',q:`둔각삼각형에서 밑변이 ${b} cm이고, 마주 보는 꼭짓점에서 밑변의 연장선에 수직으로 그은 높이가 ${hh} cm입니다. 넓이는?<br>${FIG.tri(Math.min(b,8),Math.min(hh,5),Math.min(b,8)+2,'밑변 '+b+' cm','높이 '+hh+' cm')}`,fields:[{kind:'num',ans:b*hh/2,unit:'cm²'}],hints:['높이가 삼각형 밖에 있어도 공식은 같아요.'],sol:`${b} × ${hh} ÷ 2 = ${b*hh/2} (cm²)`}},
    ()=>{let b,hh;do{b=M.ri(4,16);hh=M.ri(3,12)}while(b*hh%2);return {id:uid('tri'),tag:'모르는 높이',q:`넓이가 ${b*hh/2} cm²이고 밑변이 ${b} cm인 삼각형의 높이는?`,fields:[{kind:'num',ans:hh,unit:'cm'}],hints:['넓이 × 2 ÷ 밑변'],sol:`${b*hh/2} × 2 ÷ ${b} = ${hh} (cm)`}},
    ()=>{let b,hh;do{b=M.ri(4,10);hh=M.ri(4,10)}while(b*hh%2);return {id:uid('tri'),tag:'넓이가 같은 삼각형',q:`두 평행선 사이에 밑변이 ${b} cm로 같은 삼각형 가, 나, 다를 그렸습니다. 평행선 사이의 거리가 ${hh} cm일 때, 세 삼각형의 넓이의 합은?`,fields:[{kind:'num',ans:3*b*hh/2,unit:'cm²'}],hints:['세 삼각형의 높이는 모두 평행선 사이의 거리예요.'],sol:`한 개 ${b*hh/2} cm² ➜ × 3 = ${3*b*hh/2} (cm²)`}},
    ()=>{const b=M.ri(4,12),hh=M.ri(3,9);return {id:uid('tri'),tag:'평행사변형의 반',q:`밑변 ${b} cm, 높이 ${hh} cm인 평행사변형을 대각선으로 잘라 만든 삼각형 하나의 넓이는?`,fields:[{kind:'num',ans:b*hh/2,unit:'cm²'}].map(f=>Number.isInteger(f.ans)?f:{kind:'dec',ans:b*hh/2,unit:'cm²'}),hints:['평행사변형 넓이의 반'],sol:`${b*hh} ÷ 2 = ${b*hh/2} (cm²)`}},
  ],
  trap:[
    ()=>{let t,bb,hh;do{t=M.ri(2,8);bb=t+M.ri(2,6);hh=M.ri(2,8)}while((t+bb)*hh%2);return {id:uid('trap'),tag:'사다리꼴의 넓이',q:`사다리꼴의 넓이는 몇 cm²인가요?<br>${FIG.trap(Math.min(t,6),Math.min(bb,10),Math.min(hh,6),'윗변 '+t+' cm','아랫변 '+bb+' cm','높이 '+hh+' cm')}`,fields:[{kind:'num',ans:(t+bb)*hh/2,unit:'cm²'}],hints:['(윗변 + 아랫변) × 높이 ÷ 2'],sol:`(${t} + ${bb}) × ${hh} ÷ 2 = ${(t+bb)*hh/2} (cm²)`}},
    ()=>{let t,bb,hh;do{t=M.ri(3,10);bb=t+M.ri(2,8);hh=M.ri(2,10)}while((t+bb)*hh%2);return {id:uid('trap'),tag:'사다리꼴 모양 밭',q:`윗변 ${t} m, 아랫변 ${bb} m, 높이 ${hh} m인 사다리꼴 모양 밭의 넓이는?`,fields:[{kind:'num',ans:(t+bb)*hh/2,unit:'m²'}],hints:['(윗변 + 아랫변) × 높이 ÷ 2'],sol:`(${t} + ${bb}) × ${hh} ÷ 2 = ${(t+bb)*hh/2} (m²)`}},
    ()=>{let t,bb,hh;do{t=M.ri(2,9);bb=t+M.ri(1,8);hh=M.ri(2,10)}while((t+bb)*hh%2);const A=(t+bb)*hh/2;return {id:uid('trap'),tag:'모르는 높이',q:`넓이가 ${A} cm²이고 윗변이 ${t} cm, 아랫변이 ${bb} cm인 사다리꼴의 높이는?`,fields:[{kind:'num',ans:hh,unit:'cm'}],hints:['넓이 × 2 ÷ (윗변 + 아랫변)'],sol:`${A} × 2 ÷ ${t+bb} = ${hh} (cm)`}},
    ()=>{let t,bb,hh;do{t=M.ri(2,9);bb=t+M.ri(1,8);hh=M.ri(2,10)}while((t+bb)*hh%2);const A=(t+bb)*hh/2;return {id:uid('trap'),tag:'모르는 아랫변',q:`넓이가 ${A} cm², 높이가 ${hh} cm, 윗변이 ${t} cm인 사다리꼴의 아랫변은?`,fields:[{kind:'num',ans:bb,unit:'cm'}],hints:['넓이 × 2 ÷ 높이 = 윗변 + 아랫변'],sol:`${A} × 2 ÷ ${hh} = ${t+bb} ➜ ${t+bb} − ${t} = ${bb} (cm)`}},
    ()=>{let t,bb,hh;do{t=M.ri(2,8);bb=t+M.ri(2,6);hh=M.ri(2,8)}while(t*hh%2||bb*hh%2);return {id:uid('trap'),tag:'삼각형 2개로 나누기',q:`윗변 ${t} cm, 아랫변 ${bb} cm, 높이 ${hh} cm인 사다리꼴을 대각선으로 잘라 삼각형 2개로 나누었습니다. 두 삼각형의 넓이를 차례로 쓰세요. (윗변 쪽 삼각형, 아랫변 쪽 삼각형)`,fields:[{label:'윗변 쪽',kind:'num',ans:t*hh/2,unit:'cm²'},{label:'아랫변 쪽',kind:'num',ans:bb*hh/2,unit:'cm²'}],hints:['두 삼각형의 높이는 모두 사다리꼴의 높이예요.'],sol:`${t}×${hh}÷2 = ${t*hh/2}, ${bb}×${hh}÷2 = ${bb*hh/2} ➜ 합 ${(t+bb)*hh/2} cm²`}},
  ],
  rhom:[
    ()=>{let a,b;do{a=M.ri(4,16);b=M.ri(4,14)}while(a*b%2);return {id:uid('rhom'),tag:'마름모의 넓이',q:`두 대각선이 ${a} cm, ${b} cm인 마름모의 넓이는?<br>${FIG.rhom(Math.min(a,10),Math.min(b,8),a+' cm',b+' cm')}`,fields:[{kind:'num',ans:a*b/2,unit:'cm²'}],hints:['대각선 × 대각선 ÷ 2'],sol:`${a} × ${b} ÷ 2 = ${a*b/2} (cm²)`}},
    ()=>{let a,b;do{a=M.ri(4,16);b=M.ri(4,14)}while(a*b%2);return {id:uid('rhom'),tag:'모르는 대각선',q:`넓이가 ${a*b/2} cm²이고 한 대각선이 ${a} cm인 마름모의 다른 대각선은?`,fields:[{kind:'num',ans:b,unit:'cm'}],hints:['넓이 × 2 ÷ 한 대각선'],sol:`${a*b/2} × 2 ÷ ${a} = ${b} (cm)`}},
    ()=>{const a=M.ri(4,14),b=M.ri(4,12);return {id:uid('rhom'),tag:'직사각형 안의 마름모',q:`가로 ${a} cm, 세로 ${b} cm인 직사각형의 네 변의 가운데 점을 이어 마름모를 그렸습니다. 마름모의 넓이는?`,fields:[{kind:'num',ans:a*b/2,unit:'cm²'}].map(f=>Number.isInteger(f.ans)?f:{kind:'dec',ans:a*b/2,unit:'cm²'}),hints:['마름모의 대각선 = 직사각형의 가로, 세로'],sol:`${a} × ${b} ÷ 2 = ${a*b/2} (cm²)`}},
    ()=>{const s=M.ri(3,10);return {id:uid('rhom'),tag:'정사각형도 마름모',q:`대각선의 길이가 ${2*s} cm인 정사각형의 넓이는?`,fields:[{kind:'num',ans:2*s*s,unit:'cm²'}],hints:['정사각형도 마름모예요. 두 대각선의 길이가 같아요.'],sol:`${2*s} × ${2*s} ÷ 2 = ${2*s*s} (cm²)`}},
    ()=>{const s=M.ri(3,12);return {id:uid('rhom'),tag:'마름모의 둘레와 넓이',q:`한 변이 ${s} cm인 마름모의 둘레는 몇 cm인가요?`,fields:[{kind:'num',ans:4*s,unit:'cm'}],hints:['네 변의 길이가 모두 같아요.'],sol:`${s} × 4 = ${4*s} (cm)`}},
  ],
};
// 정다각형 이름 고르기: 선택지에서 정답 위치를 채워요
GEN.perim2[3]=(()=>{const g=()=>{const s=M.ri(3,12);const [nm,n]=M.pick(REG.filter(r=>r[1]>3&&r[1]<=8));const o=M.shuffle(REG.filter(r=>r[1]>3&&r[1]<=8).map(r=>r[0])).slice(0,3);if(!o.includes(nm))o[0]=nm;const op=M.shuffle(o);return {id:uid('perim2'),tag:'변의 수 구하기',q:`한 변이 ${s} cm이고 둘레가 ${s*n} cm인 정다각형의 이름은?`,fields:[{kind:'choice',options:op,ans:op.indexOf(nm)}],hints:['둘레 ÷ 한 변 = 변의 수'],sol:`${s*n} ÷ ${s} = ${n} ➜ ${nm}`}};return g})();
GEN.project=[GEN.rect[0],GEN.para[0],GEN.tri[0],GEN.trap[0],GEN.rhom[0]];

/* ============================================================
   심화 유형 8가지
   ============================================================ */
const TYPES=[
  {no:1,title:'둘레가 주어진 직사각형의 넓이',tip:'둘레 ÷ 2 = 가로 + 세로. 가로와 세로의 차(또는 몇 배)를 이용해 두 길이를 먼저 구해요.',
    main:{q:'세로가 가로보다 5 cm 더 길고 둘레가 50 cm인 직사각형의 넓이를 구하세요.',
      steps:[{p:'가로 + 세로는?',ans:25},{p:'가로는? (25 − 5) ÷ 2',ans:10},{p:'세로는?',ans:15},{p:'넓이는?',ans:150,unit:'cm²'}]},
    gen:()=>{const a=M.ri(4,15),d=M.ri(1,8);const b=a+d;return {q:`세로가 가로보다 ${d} cm 더 길고 둘레가 ${2*(a+b)} cm인 직사각형의 넓이를 구하세요.`,fields:[{kind:'num',ans:a*b,unit:'cm²'}],hints:['둘레 ÷ 2 = 가로 + 세로',`가로 = (합 − ${d}) ÷ 2`],sol:`가로 ${a}, 세로 ${b} ➜ ${a*b} cm²`}},
    gen2:()=>{const a=M.ri(3,10),k=M.pick([2,3,4]);const b=a*k;return {q:`세로가 가로의 ${k}배이고 둘레가 ${2*(a+b)} cm인 직사각형의 넓이를 구하세요.`,fields:[{kind:'num',ans:a*b,unit:'cm²'}],hints:[`가로 + 세로 = 가로 × ${k+1}`],sol:`가로 ${a}, 세로 ${b} ➜ ${a*b} cm²`}}},
  {no:2,title:'넓이가 같을 때 모르는 길이',tip:'두 도형의 넓이가 같다면, 아는 도형의 넓이를 먼저 구하고 모르는 길이를 □로 두어 식을 세워요.',
    main:{q:'밑변 12 cm, 높이 6 cm인 평행사변형과 넓이가 같은 삼각형이 있습니다. 삼각형의 밑변이 9 cm일 때 높이를 구하세요.',
      steps:[{p:'평행사변형의 넓이는?',ans:72,unit:'cm²'},{p:'9 × □ ÷ 2 = 72 에서 9 × □ 는?',ans:144},{p:'삼각형의 높이 □는?',ans:16,unit:'cm'}]},
    gen:()=>{let b,hh,b2;do{b=M.ri(4,12);hh=M.ri(3,10);b2=M.pick(M.divs(2*b*hh).filter(x=>x>=3&&x<=20))}while(!b2);return {q:`밑변 ${b} cm, 높이 ${hh} cm인 평행사변형과 넓이가 같은 삼각형의 밑변이 ${b2} cm입니다. 삼각형의 높이는?`,fields:[{kind:'num',ans:2*b*hh/b2,unit:'cm'}],hints:['평행사변형 넓이 × 2 ÷ 삼각형 밑변'],sol:`${b*hh} × 2 ÷ ${b2} = ${2*b*hh/b2} (cm)`}},
    gen2:()=>{let a,b,hh,S0;do{a=M.ri(4,12);b=M.ri(3,10);hh=M.pick([2,3,4,5,6,8,10]);S0=2*a*b/hh}while(!Number.isInteger(S0)||S0<4||S0>40);const t=M.ri(1,Math.floor(S0/2)-1);
      return {q:`가로 ${a} cm, 세로 ${b} cm인 직사각형과 넓이가 같은 사다리꼴의 높이가 ${hh} cm, 윗변이 ${t} cm입니다. 아랫변은?`,fields:[{kind:'num',ans:S0-t,unit:'cm'}],hints:['윗변 + 아랫변 = 넓이 × 2 ÷ 높이'],sol:`${a*b} × 2 ÷ ${hh} = ${S0} ➜ ${S0} − ${t} = ${S0-t} (cm)`}}},
  {no:3,title:'겹쳐진 도형의 넓이',tip:'두 도형을 겹쳐 놓으면 겹친 부분이 두 번 세어져요. 전체 넓이 = (두 넓이의 합) − (겹친 부분의 넓이).',
    main:{q:'한 변이 12 cm인 정사각형 2개를 겹쳐 놓았더니 겹친 부분이 한 변 4 cm인 정사각형이 되었습니다. 전체 도형의 넓이는?',
      steps:[{p:'정사각형 하나의 넓이는?',ans:144},{p:'겹친 부분의 넓이는?',ans:16},{p:'전체 넓이 = 144 × 2 − 16',ans:272,unit:'cm²'}]},
    gen:()=>{const s=M.ri(6,15),o=M.ri(2,s-3);return {q:`한 변이 ${s} cm인 정사각형 2개를 겹쳐 놓았더니 겹친 부분이 한 변 ${o} cm인 정사각형이 되었습니다. 전체 도형의 넓이는?`,fields:[{kind:'num',ans:2*s*s-o*o,unit:'cm²'}],hints:['겹친 부분은 한 번만 세어요.'],sol:`${s*s} × 2 − ${o*o} = ${2*s*s-o*o} (cm²)`}},
    gen2:()=>{const s=M.ri(6,15),o=M.ri(2,s-3);return {q:`한 변이 ${s} cm인 정사각형 2개를 겹쳐 놓았더니 겹친 부분이 한 변 ${o} cm인 정사각형이 되었습니다. 전체 도형의 둘레는?`,fields:[{kind:'num',ans:8*s-4*o,unit:'cm'}],hints:['두 정사각형의 둘레 합에서 겹친 부분 안쪽으로 들어간 변을 빼요.','겹친 정사각형의 둘레만큼 빠져요.'],sol:`${4*s} × 2 − ${4*o} = ${8*s-4*o} (cm)`}}},
  {no:4,title:'길을 빼고 남은 넓이',tip:'직사각형 밭에 폭이 같은 길이 가로·세로로 나 있으면, 길을 한쪽으로 모아도 남은 넓이는 같아요. (가로 − 길 폭) × (세로 − 길 폭)',
    main:{q:'가로 20 m, 세로 14 m인 직사각형 밭에 폭 2 m인 길을 가로와 세로로 하나씩 냈습니다. 길을 뺀 밭의 넓이는?',
      steps:[{p:'길을 모으면 남은 가로는?',ans:18},{p:'남은 세로는?',ans:12},{p:'남은 넓이는?',ans:216,unit:'m²'}]},
    gen:()=>{const a=M.ri(12,30),b=M.ri(8,20),w=M.ri(1,3);return {q:`가로 ${a} m, 세로 ${b} m인 직사각형 밭에 폭 ${w} m인 길을 가로와 세로로 하나씩 냈습니다. 길을 뺀 밭의 넓이는?`,fields:[{kind:'num',ans:(a-w)*(b-w),unit:'m²'}],hints:['길을 가장자리로 모아 보세요.'],sol:`(${a} − ${w}) × (${b} − ${w}) = ${(a-w)*(b-w)} (m²)`}},
    gen2:()=>{const a=M.ri(12,30),b=M.ri(8,20),w=M.ri(1,3);return {q:`가로 ${a} m, 세로 ${b} m인 직사각형 땅의 둘레를 따라 안쪽으로 폭 ${w} m인 길을 냈습니다. 길의 넓이는?`,fields:[{kind:'num',ans:a*b-(a-2*w)*(b-2*w),unit:'m²'}],hints:['전체 넓이 − 안쪽 직사각형 넓이','안쪽은 양쪽에서 길 폭만큼 줄어요.'],sol:`${a*b} − ${a-2*w} × ${b-2*w} = ${a*b-(a-2*w)*(b-2*w)} (m²)`}}},
  {no:5,title:'계단 모양 도형의 둘레',tip:'계단 모양처럼 꺾인 변들을 바깥으로 옮기면 큰 직사각형이 돼요. 그래서 둘레는 큰 직사각형의 둘레와 같아요.',
    main:{q:'가장 긴 가로가 14 cm, 가장 긴 세로가 9 cm인 계단 모양 도형(모든 각이 직각)의 둘레는?',
      steps:[{p:'꺾인 가로 변들을 모으면 몇 cm?',ans:14},{p:'꺾인 세로 변들을 모으면 몇 cm?',ans:9},{p:'둘레는?',ans:46,unit:'cm'}]},
    gen:()=>{const a=M.ri(8,25),b=M.ri(5,18);return {q:`가장 긴 가로가 ${a} cm, 가장 긴 세로가 ${b} cm인 계단 모양 도형(모든 각이 직각)의 둘레는?`,fields:[{kind:'num',ans:2*(a+b),unit:'cm'}],hints:['변을 바깥으로 옮기면 직사각형이 돼요.'],sol:`(${a} + ${b}) × 2 = ${2*(a+b)} (cm)`}},
    gen2:()=>{const a=M.ri(10,20),b=M.ri(8,15),c=M.ri(2,4),d=M.ri(2,4);return {q:`가로 ${a} cm, 세로 ${b} cm인 직사각형의 한 귀퉁이에서 가로 ${c} cm, 세로 ${d} cm인 직사각형을 잘라 냈습니다. 남은 도형의 둘레는?`,fields:[{kind:'num',ans:2*(a+b),unit:'cm'}],hints:['귀퉁이를 잘라도 꺾인 변을 옮기면 처음 직사각형과 같아요.'],sol:`(${a} + ${b}) × 2 = ${2*(a+b)} (cm) — 넓이는 줄어도 둘레는 그대로!`}}},
  {no:6,title:'변을 늘리면 둘레와 넓이는?',tip:'정사각형의 한 변을 ○배 하면 둘레는 ○배, 넓이는 ○ × ○배가 돼요.',
    main:{q:'넓이가 64 cm²인 정사각형의 각 변을 3배로 늘였습니다. 새 정사각형의 넓이는 처음의 몇 배인가요?',
      steps:[{p:'처음 정사각형의 한 변은?',ans:8},{p:'새 정사각형의 한 변은?',ans:24},{p:'새 넓이는?',ans:576},{p:'몇 배인가요?',ans:9}]},
    gen:()=>{const s=M.ri(3,10),k=M.pick([2,3,4]);return {q:`넓이가 ${s*s} cm²인 정사각형의 각 변을 ${k}배로 늘였습니다. 새 정사각형의 넓이는 몇 cm²인가요?`,fields:[{kind:'num',ans:s*s*k*k,unit:'cm²'}],hints:['처음 한 변을 먼저 구해요.'],sol:`한 변 ${s} ➜ ${s*k} ➜ ${s*k} × ${s*k} = ${s*s*k*k}`}},
    gen2:()=>{const s=M.ri(3,10),k=M.pick([2,3,4]);return {q:`한 변이 ${s} cm인 정사각형의 각 변을 ${k}배로 늘였습니다. 둘레와 넓이는 각각 처음의 몇 배가 되나요?`,fields:[{label:'둘레',kind:'num',ans:k,unit:'배'},{label:'넓이',kind:'num',ans:k*k,unit:'배'}],hints:['둘레는 변의 길이에 비례, 넓이는 가로·세로가 모두 늘어나요.'],sol:`둘레 ${k}배, 넓이 ${k}×${k} = ${k*k}배`}}},
  {no:7,title:'색칠한 부분의 넓이',tip:'색칠한 부분이 복잡하면 ① 큰 도형 − 색칠 안 한 부분 ② 색칠한 부분을 옮겨 붙여 간단한 도형 만들기를 생각해요.',
    main:{q:'가로 16 cm, 세로 10 cm인 직사각형 안에, 윗변 전체를 밑변으로 하고 꼭짓점이 아랫변 위에 있는 삼각형을 그렸습니다. 삼각형을 뺀 나머지 부분의 넓이는?',
      steps:[{p:'직사각형의 넓이는?',ans:160},{p:'삼각형의 넓이는?',ans:80},{p:'나머지 넓이는?',ans:80,unit:'cm²'}]},
    gen:()=>{const a=M.ri(6,20),b=M.ri(4,14);if(a*b%2)return TYPES[6].gen();return {q:`가로 ${a} cm, 세로 ${b} cm인 직사각형 안에, 아랫변 전체를 밑변으로 하고 꼭짓점이 윗변 위에 있는 삼각형을 그렸습니다. 삼각형의 넓이는?`,fields:[{kind:'num',ans:a*b/2,unit:'cm²'}],hints:['삼각형의 높이 = 직사각형의 세로'],sol:`${a} × ${b} ÷ 2 = ${a*b/2} (cm²) — 직사각형의 반!`}},
    gen2:()=>{const a=M.ri(8,20),b=M.ri(6,14),c=M.ri(2,4);return {q:`가로 ${a} cm, 세로 ${b} cm인 직사각형의 네 귀퉁이에서 직각을 낀 두 변이 각각 ${c} cm인 직각삼각형을 하나씩 잘라 냈습니다. 남은 도형의 넓이는?`,fields:[{kind:'num',ans:a*b-2*c*c,unit:'cm²'}],hints:['잘라 낸 삼각형 하나의 넓이는 '+c+'×'+c+'÷2'],sol:`${a*b} − ${c*c/2} × 4 = ${a*b-2*c*c} (cm²)`}}},
  {no:8,title:'이어 붙인 정사각형의 둘레',tip:'정사각형을 한 줄로 이어 붙이면 붙인 곳마다 변 2개가 안쪽으로 숨어요. 둘레 = (한 변) × (2 × 개수 + 2).',
    main:{q:'한 변이 3 cm인 정사각형 10개를 한 줄로 겹치지 않게 이어 붙였습니다. 만든 도형의 둘레는?',
      steps:[{p:'만든 직사각형의 가로는?',ans:30},{p:'세로는?',ans:3},{p:'둘레는?',ans:66,unit:'cm'}]},
    gen:()=>{const s=M.ri(2,6),n=M.ri(5,15);return {q:`한 변이 ${s} cm인 정사각형 ${n}개를 한 줄로 겹치지 않게 이어 붙였습니다. 만든 도형의 둘레는?`,fields:[{kind:'num',ans:2*(s*n+s),unit:'cm'}],hints:['가로 = 한 변 × 개수, 세로 = 한 변'],sol:`(${s*n} + ${s}) × 2 = ${2*(s*n+s)} (cm)`}},
    gen2:()=>{const s=3,n=M.ri(5,15);const P=4*s+8*(n-1);return {q:`한 변이 3 cm인 정사각형을 한 귀퉁이씩 가로 1 cm, 세로 1 cm만큼 겹치게 비스듬히 이어 붙였습니다. 만든 도형의 둘레가 ${P} cm라면 정사각형을 몇 개 붙였나요?`,fields:[{kind:'num',ans:n,unit:'개'}],hints:['정사각형 1개일 때 둘레 12 cm','하나 더 붙일 때마다 12 − 4 = 8 cm씩 늘어요.'],sol:`12 + 8 × (□ − 1) = ${P} ➜ □ = ${n}`}}},
];

/* ============================================================
   최상위 도전 (최상위 수학 6단원 LEVEL UP TEST·HIGH LEVEL 유형을 숫자와 상황을 바꾸어 새로 만듦)
   ============================================================ */
const TOP=[
  {q:'둘레가 96 cm인 정사각형을 모양과 크기가 같은 직사각형 6개로 나누었습니다(가로 2칸, 세로 3줄). 가장 작은 직사각형 한 개의 둘레는?',fields:[{kind:'num',ans:40,unit:'cm'}],hints:['정사각형 한 변 = 96 ÷ 4','작은 직사각형: 가로 24÷2, 세로 24÷3'],sol:'한 변 24 ➜ 작은 직사각형 12 × 8 ➜ (12 + 8) × 2 = 40 (cm)'},
  {q:'한 변이 12 cm인 정사각형 2개를 겹치게 이어 붙였습니다. 한 정사각형이 다른 정사각형 밖으로 가로, 세로 모두 9 cm씩 나와 있어 겹친 부분이 정사각형입니다. 전체 도형의 넓이는?',fields:[{kind:'num',ans:279,unit:'cm²'}],hints:['겹친 정사각형의 한 변 = 12 − 9'],sol:'144 × 2 − 3 × 3 = 279 (cm²)'},
  {q:'넓이가 64 cm²인 정사각형의 각 변을 4배로 늘였습니다. 둘레와 넓이는 각각 처음의 몇 배인가요?',fields:[{label:'둘레',kind:'num',ans:4,unit:'배'},{label:'넓이',kind:'num',ans:16,unit:'배'}],hints:['한 변 8 cm ➜ 32 cm'],sol:'둘레 32 ➜ 128 (4배), 넓이 64 ➜ 1024 (16배)'},
  {q:'축척이 1 : 200000인 지도에서 직사각형 모양 공원이 가로 2 cm, 세로 3 cm로 그려져 있습니다. 공원의 실제 넓이는 몇 km²인가요?',fields:[{kind:'num',ans:24,unit:'km²'}],hints:['지도의 1 cm = 실제 200000 cm = 2 km'],sol:'실제 가로 4 km, 세로 6 km ➜ 24 km²'},
  {q:'세로가 가로보다 5 cm 더 길고 둘레가 50 cm인 직사각형이 있습니다. 이 직사각형의 네 변의 가운데 점을 이어 그린 마름모의 넓이는?',fields:[{kind:'num',ans:75,unit:'cm²'}],hints:['가로 10, 세로 15','마름모 = 직사각형의 반'],sol:'10 × 15 ÷ 2 = 75 (cm²)'},
  {q:'한 변이 3 cm인 정사각형 여러 개를 귀퉁이가 가로 1 cm, 세로 1 cm씩 겹치도록 계속 이어 붙였습니다. 만든 도형의 둘레가 108 cm라면 정사각형을 몇 개 붙였나요?',fields:[{kind:'num',ans:13,unit:'개'}],hints:['1개 12 cm, 하나 붙일 때마다 8 cm씩 늘어요.'],sol:'12 + 8 × (□ − 1) = 108 ➜ □ = 13'},
  {q:'가로 30 m, 세로 20 m인 직사각형 땅에 폭이 2 m인 길이 가로와 세로로 하나씩 나 있습니다. 길을 뺀 땅의 넓이는?',fields:[{kind:'num',ans:504,unit:'m²'}],hints:['(30 − 2) × (20 − 2)'],sol:'28 × 18 = 504 (m²)'},
  {q:'밑변 12 cm, 높이 9 cm인 삼각형과 넓이가 같은 평행사변형의 밑변이 6 cm일 때 높이는?',fields:[{kind:'num',ans:9,unit:'cm'}],hints:['삼각형 넓이 = 54 cm²'],sol:'54 ÷ 6 = 9 (cm)'},
  {q:'넓이가 96 cm²인 사다리꼴의 높이가 8 cm, 윗변이 5 cm입니다. 아랫변은 몇 cm인가요?',fields:[{kind:'num',ans:19,unit:'cm'}],hints:['윗변 + 아랫변 = 96 × 2 ÷ 8'],sol:'24 − 5 = 19 (cm)'},
  {q:'사다리꼴 ㄱㄴㄷㄹ(윗변 ㄱㄹ = 8 m, 아랫변 ㄴㄷ = 14 m, 높이 10 m)을 대각선 ㄴㄹ로 잘라 삼각형 2개로 나누었습니다. 두 삼각형의 넓이의 차는?',fields:[{kind:'num',ans:30,unit:'m²'}],hints:['두 삼각형의 높이는 모두 10 m','(14 − 8) × 10 ÷ 2'],sol:'70 − 40 = 30 (m²)'},
  {q:'평행사변형 ㄱㄴㄷㄹ의 밑변 ㄴㄷ 위에 점 ㅁ이 있고, ㄴㅁ = 12 cm, ㅁㄷ = 6 cm입니다. 삼각형 ㄱㄴㅁ의 넓이가 72 cm²일 때 평행사변형 ㄱㄴㄷㄹ의 넓이는?',fields:[{kind:'num',ans:216,unit:'cm²'}],hints:['삼각형 ㄱㄴㅁ의 높이 = 평행사변형의 높이','12 × 높이 ÷ 2 = 72'],sol:'높이 12 cm ➜ 18 × 12 = 216 (cm²)'},
  {q:'사다리꼴(윗변 7 cm, 아랫변 13 cm, 높이 6 cm)과 넓이가 같은 마름모의 한 대각선이 10 cm일 때, 다른 대각선은?',fields:[{kind:'num',ans:12,unit:'cm'}],hints:['사다리꼴 넓이 = 60 cm²'],sol:'60 × 2 ÷ 10 = 12 (cm)'},
  {q:'한 변이 16 cm인 정사각형의 네 변의 가운데 점을 이어 정사각형을 그리고, 그 정사각형의 네 변의 가운데 점을 이어 또 정사각형을 그렸습니다. 가장 작은 정사각형의 넓이는?',fields:[{kind:'num',ans:64,unit:'cm²'}],hints:['가운데 점을 이은 도형은 넓이가 반이 돼요.','256 ➜ 128 ➜ ?'],sol:'256 ÷ 2 ÷ 2 = 64 (cm²)'},
  {q:'가로 14 cm, 세로 10 cm인 직사각형의 한 귀퉁이에서 가로 4 cm, 세로 3 cm인 직사각형을 잘라 냈습니다. 남은 도형의 둘레와 넓이를 차례로 구하세요.',fields:[{label:'둘레',kind:'num',ans:48,unit:'cm'},{label:'넓이',kind:'num',ans:128,unit:'cm²'}],hints:['귀퉁이를 잘라도 둘레는 그대로','넓이는 140 − 12'],sol:'둘레 (14 + 10) × 2 = 48 cm, 넓이 140 − 12 = 128 cm²'},
  {q:'둘레가 36 cm인 직사각형 중에서 가로와 세로가 자연수(cm)일 때, 넓이가 가장 넓은 직사각형의 넓이는?',fields:[{kind:'num',ans:81,unit:'cm²'}],hints:['가로 + 세로 = 18','가로와 세로가 같을수록 넓어요.'],sol:'9 × 9 = 81 (cm²)'},
  {q:'1.5 km²는 몇 m²인가요?',fields:[{kind:'num',ans:1500000,unit:'m²'}],hints:['1 km² = 1000000 m²'],sol:'1500000 m²'},
];

/* ============================================================
   서술형 (서술형·논술형 평가 유형, 숫자와 상황을 바꿈)
   ============================================================ */
const ESSAY=[
  {title:'둘레가 같은 두 정다각형',q:'정다각형 가(정오각형)와 나(정육각형)는 모두 둘레가 60 cm입니다. 가와 나의 한 변의 길이의 합을 구하려고 합니다.',
    steps:[{p:'가(정오각형)의 한 변은?',num:12,pt:2},{p:'나(정육각형)의 한 변은?',num:10,pt:2},{p:'두 한 변의 합은?',num:22,pt:1}],
    model:'정오각형은 변이 5개이므로 한 변은 60 ÷ 5 = 12(cm), 정육각형은 변이 6개이므로 60 ÷ 6 = 10(cm)입니다. 합은 12 + 10 = 22(cm)입니다.'},
  {title:'어느 직사각형이 더 넓을까',q:'직사각형 가는 가로 9 cm, 세로 7 cm이고, 직사각형 나는 가로 12 cm, 세로 5 cm입니다. 어느 것의 넓이가 몇 cm² 더 넓은지 구하려고 합니다.',
    steps:[{p:'가의 넓이는?',num:63,pt:2},{p:'나의 넓이는?',num:60,pt:2},{p:'더 넓은 것은?',choice:['가','나'],ans:0,pt:1},{p:'몇 cm² 더 넓은가요?',num:3,pt:1}],
    model:'가의 넓이는 9 × 7 = 63(cm²), 나의 넓이는 12 × 5 = 60(cm²)입니다. 따라서 가가 63 − 60 = 3(cm²) 더 넓습니다.'},
  {title:'네 삼각형의 넓이에서 알 수 있는 것',q:'두 평행선 사이에 밑변이 모두 6 cm인 삼각형 가, 나, 다, 라를 서로 다른 모양으로 그렸습니다. 평행선 사이의 거리는 4 cm입니다.',
    steps:[{p:'네 삼각형의 높이는 모두 몇 cm?',num:4,pt:1},{p:'삼각형 하나의 넓이는?',num:12,pt:2},{p:'알 수 있는 사실은?',choice:['밑변과 높이가 같으면 모양이 달라도 넓이가 같다','모양이 다르면 넓이도 다르다'],ans:0,pt:3}],
    model:'네 삼각형은 밑변이 6 cm, 높이가 4 cm로 같으므로 넓이가 모두 6 × 4 ÷ 2 = 12(cm²)입니다. 밑변의 길이와 높이가 같으면 모양이 달라도 삼각형의 넓이는 같습니다.'},
  {title:'넓이가 같은 평행사변형과 삼각형',q:'밑변 9 cm, 높이 8 cm인 평행사변형과 넓이가 같은 삼각형이 있습니다. 삼각형의 밑변이 12 cm일 때 높이를 구하려고 합니다.',
    steps:[{p:'평행사변형의 넓이는?',num:72,pt:2},{p:'삼각형의 높이를 □라 할 때 알맞은 식은?',choice:['12 × □ ÷ 2 = 72','12 × □ = 72','12 + □ = 72'],ans:0,pt:2},{p:'삼각형의 높이는?',num:12,pt:2}],
    model:'평행사변형의 넓이는 9 × 8 = 72(cm²)입니다. 12 × □ ÷ 2 = 72이므로 12 × □ = 144, □ = 12(cm)입니다.'},
  {title:'사다리꼴의 넓이',q:'사다리꼴 ㄱㄴㄷㄹ에서 윗변은 6 cm, 아랫변은 윗변의 2배이고, 높이는 7 cm입니다. 사다리꼴의 넓이를 구하려고 합니다.',
    steps:[{p:'아랫변은 몇 cm?',num:12,pt:2},{p:'윗변 + 아랫변은?',num:18,pt:1},{p:'사다리꼴의 넓이는?',num:63,pt:3}],
    model:'아랫변은 6 × 2 = 12(cm)입니다. 사다리꼴의 넓이는 (6 + 12) × 7 ÷ 2 = 63(cm²)입니다.'},
];

function renderChallenge(){
  app.append(h('section',{class:'lesson-head',style:'--c:var(--grape)'},h('div',{class:'kicker'},'심화 유형'),h('h1',{},'유형별로 생각하는 방법 익히기'),h('p',{},'대표 문제는 먼저 혼자 풀어 보고, 막히면 단계별로 풀고, 유사 문제는 스스로! 문제는 누를 때마다 숫자가 바뀌어요.')));
  const g=h('div',{class:'grid g2'});const detail=h('div',{style:'margin-top:20px'});
  TYPES.forEach(T=>{const done=solvedCount(`ch-${T.no}-`);const c=h('div',{class:'card type-card',onclick:()=>{showType(T);detail.scrollIntoView({behavior:'smooth'})}});
    c.innerHTML=`<span class="tn">유형 ${T.no}</span><h4>${T.title}</h4><div class="small" style="margin-top:6px">해결: ${done}문제</div>`;g.append(c)});
  app.append(g,detail);
  function showType(T){
    detail.innerHTML='';
    detail.append(h('div',{class:'section-title'},h('h2',{},`유형 ${T.no}. ${T.title}`)));
    // 대표 문제: 먼저 혼자 풀기 → 틀리면 '생각하기'와 '단계별로 풀기'가 열려요 (엄마 모드는 처음부터 열림)
    const tipBox=h('div',{class:'concept'},h('h4',{},'💭 생각하기'),h('div',{},T.tip));
    const c=h('div',{class:'card'});detail.append(c);
    c.append(h('div',{class:'jua',style:'color:var(--grape);font-size:19px'},'대표 문제 — 먼저 혼자 풀어 보기'),h('p',{html:T.main.q}));
    const stp=h('div',{class:'stepper'});
    const last=T.main.steps[T.main.steps.length-1];const solo=h('div',{class:'row'});
    const sInp=last.select?h('select',{class:'ans'},h('option',{value:''},'선택'),...last.select.map(o=>h('option',{value:o},o))):h('input',{class:'ans'+(last.set?' wide':''),placeholder:last.set?'예) 1, 2':''});
    const sFb=h('div',{class:'fb'});let sWrong=0;
    const openHelp=()=>{if(!stp.isConnected){c.append(h('div',{class:'small',style:'margin-top:10px'},'👣 단계별로 차근차근 풀어 봐요.'),stp);c.before(tipBox)}};
    const sBtn=h('button',{class:'btn small',onclick:()=>{let ok;if(last.select) ok=sInp.value===last.ans;else if(last.set) ok=sameSet(parseNums(sInp.value),last.ans);else{const v=parseNums(sInp.value);ok=v.length>=1&&v[v.length-1]===last.ans}
      if(!String(sInp.value).trim()){sFb.className='fb show info';sFb.innerHTML='답을 먼저 써 보세요. ✏️';return}
      sInp.classList.toggle('right',ok);sInp.classList.toggle('wrong',!ok);
      if(ok){sFb.className='fb show good';sFb.innerHTML=(sWrong?'해냈어요! 💪':'혼자 힘으로 한 번에 해결! 🎯')+' 어떻게 풀었는지 설명할 수 있나요?';markSolved(`ch-${T.no}-main`);logEvent('attempt',{tag:`심화 유형 ${T.no} 대표`,q:stripHtml(T.main.q),ok:'O',tries:sWrong+1,answer:sInp.value+(sWrong?'':' (혼자 해결)')})}
      else{sWrong++;sFb.className='fb show bad';sFb.innerHTML='아직이에요. 아래에 <b>생각하기</b>와 <b>단계별 풀기</b>가 열렸어요. 차근차근 해 봐요.';logEvent('attempt',{tag:`심화 유형 ${T.no} 대표`,q:stripHtml(T.main.q),ok:'X',tries:sWrong,answer:sInp.value});openHelp()}}},'채점');
    solo.append('답:',sInp,last.unit?h('span',{},last.unit):'',sBtn);c.append(solo,sFb);
    if(isMom()||S.solved[`ch-${T.no}-main`])openHelp();
    T.main.steps.forEach((s,i)=>{
      const st=h('div',{class:'st'+(i===0?' show':'')});
      let inp;
      if(s.select) inp=h('select',{class:'ans'},h('option',{value:''},'선택'),...s.select.map(o=>h('option',{value:o},o)));
      else inp=h('input',{class:'ans'+(s.set?' wide':''),placeholder:s.set?'예) 1, 2':''});
      const fb=h('span',{class:'small',style:'margin-left:8px'});
      const btn=h('button',{class:'btn small',onclick:()=>{
        let ok;if(s.select) ok=inp.value===s.ans;else if(s.set) ok=sameSet(parseNums(inp.value),s.ans);else{const v=parseNums(inp.value);ok=v.length===1&&v[0]===s.ans}
        inp.classList.toggle('right',ok);inp.classList.toggle('wrong',!ok);
        fb.textContent=ok?'✔ 좋아요!':'다시 계산해 보세요.';
        if(ok){if(stp.children[i+1])stp.children[i+1].classList.add('show');else{markSolved(`ch-${T.no}-main`);fb.textContent='🎉 대표 문제 해결!';logEvent('attempt',{tag:`심화 유형 ${T.no} 대표`,q:stripHtml(T.main.q),ok:'O'})}}
      }},'확인');
      inp.addEventListener('keydown',e=>{if(e.key==='Enter')btn.click()});
      st.append(h('div',{class:'sl'},`${i+1}단계`),h('div',{class:'row'},h('span',{html:s.p}),inp,s.unit?h('span',{},s.unit):'',btn,fb));
      stp.append(st);
    });
    // 유사 문제
    const sim=h('div',{style:'margin-top:16px'});detail.append(sim);
    function genSim(){sim.innerHTML='';sim.append(h('div',{class:'row',style:'justify-content:space-between;margin-bottom:10px'},h('h3',{style:'margin:0'},'유사 문제'),h('button',{class:'btn ghost small',onclick:genSim},'🔄 다른 숫자로')));
      const simH=q=>{if((window.MATHLAB_CONFIG||{}).challengeHints===false&&!isMom())q.hints=[];return q};[[T.gen,T.gen()],[T.gen2,T.gen2()]].forEach(([gf,p],i)=>{p.id=uid(`ch-${T.no}`);simH(p);sim.append(renderProblem(p,`${T.no}-${i+1}`,{color:'var(--grape)',regen:()=>{const q=gf();q.id=uid(`ch-${T.no}`);return simH(q)}}))})}
    genSim();
  }
  showType(TYPES[0]);
}

/* ============================================================
   최상위 도전
   ============================================================ */
function renderTop(){
  app.append(h('section',{class:'lesson-head',style:'--c:var(--ink)'},h('div',{class:'kicker'},'최상위 도전'),h('h1',{},'여러 개념을 엮어 생각하기'),h('p',{},'힌트를 한 단계씩 열어 보세요. 막히면 앞의 심화 유형으로 돌아가거나 📮 엄마에게 물어봐요.')));
  const tl=h('div');TOP.forEach((p,i)=>{p.id='top-'+(i+1);tl.append(renderProblem(p,i+1,{color:'var(--ink)'}))});
  app.append(tl,gradeAllBar(()=>[...tl.children],'최상위 도전'));
}

/* ============================================================
   서술형
   ============================================================ */
function renderEssay(){
  app.append(h('section',{class:'lesson-head',style:'--c:var(--mint)'},h('div',{class:'kicker'},'서술형·논술형'),h('h1',{},'생각을 글로 쓰기'),h('p',{},'단계를 해결하며 풀이의 뼈대를 세우고, 마지막에 내 풀이를 문장으로 써요. 모범 풀이와 비교해 스스로 점검해요.')));
  ESSAY.forEach((E,ei)=>{
    const c=h('div',{class:'prob',style:'--c:var(--mint)'});
    const total=M.sum(E.steps.map(s=>s.pt));let got=new Set();
    const score=h('span',{class:'tag'},`0 / ${total}점`);
    c.append(score,h('div',{html:`<span class="pn">${String(ei+1).padStart(2,'0')}</span><b class="jua">${E.title}</b><p>${E.q}</p>`}));
    E.steps.forEach((s,i)=>{
      const row=h('div',{class:'cond'});row.append(h('div',{html:`(${i+1}) ${s.p} <span class="small">[${s.pt}점]</span>`}));
      const fb=h('span',{class:'small',style:'margin-left:8px'});
      const done=()=>{got.add(i);const pts=M.sum([...got].map(j=>E.steps[j].pt));score.textContent=`${pts} / ${total}점`;fb.textContent='✔';if(got.size===E.steps.length){markSolved('essay-'+ei);toast('서술형 해결! 이제 풀이를 문장으로 써 보세요');logEvent('score',{tag:'서술형 단계',q:E.title,ok:'O',answer:`${total}/${total}점`})}};
      if(s.choice){const ch=h('div',{class:'choice'});s.choice.forEach((o,j)=>ch.append(h('button',{html:o,onclick:(e)=>{[...ch.children].forEach(x=>x.classList.remove('sel'));e.currentTarget.classList.add('sel');if(j===s.ans)done();else fb.textContent='다시 생각해 보세요.'}})));row.append(ch,fb)}
      else{const inp=h('input',{class:'ans'+(s.set?' wide':''),placeholder:s.set?'예) 1, 2, 3':''});const b=h('button',{class:'btn small',onclick:()=>{const v=parseNums(inp.value);const ok=s.set?sameSet(v,s.set):(v.length===1&&v[0]===s.num);inp.classList.toggle('right',ok);inp.classList.toggle('wrong',!ok);if(ok)done();else fb.textContent='다시 계산해 보세요.'}},'확인');row.append(h('div',{class:'row'},inp,b,fb))}
      c.append(row);
    });
    const ta=h('textarea',{class:'note',placeholder:'위의 단계를 이어서 하나의 풀이로 써 보세요. 왜 그렇게 했는지 이유도 함께!'});ta.value=S.notes['essay-'+ei]||'';ta.addEventListener('input',()=>{S.notes['essay-'+ei]=ta.value;save()});ta.addEventListener('change',()=>{if(ta.value.trim())logEvent('note',{tag:'서술형 풀이',q:E.title,answer:ta.value})});
    const model=h('div',{class:'solbox',html:`<b class="jua">모범 풀이</b><br>${E.model}<br><br><b class="jua">스스로 점검</b><br>☐ 어떤 넓이 공식을 썼는지, 밑변과 높이가 무엇인지 썼나요? 단위(cm, cm², m²)를 바르게 썼나요?<br>☐ 계산 과정이 보이나요?<br>☐ 답에 단위를 붙였나요?`});
    c.append(h('div',{class:'jua',style:'margin-top:10px'},'✏️ 나의 풀이 쓰기'),ta,h('div',{class:'acts'},h('button',{class:'btn ghost small',onclick:()=>{model.style.display='block'}},'모범 풀이와 비교하기')),model);
    app.append(c);
  });
}

/* ============================================================
   발견 노트
   ============================================================ */
function renderNotes(){
  app.append(h('section',{class:'lesson-head',style:'--c:var(--sun)'},h('div',{class:'kicker'},'발견 노트'),h('h1',{},'내가 찾은 규칙 모아 보기'),h('p',{},'탐구하며 쓴 글이 모여 있어요. 친구나 선생님께 보여 주고 이야기 나눠 보세요.')));
  const labels={"perim1-1": "1단계 직사각형 둘레", "perim2-1": "2단계 정다각형 둘레", "cm2-1": "3단계 cm²", "rect-1": "4단계 직사각형 넓이", "unit-1": "5단계 m²와 km²", "para-1": "6단계 평행사변형", "tri-1": "7단계 삼각형", "trap-1": "8단계 사다리꼴", "rhom-1": "9단계 마름모", "project-1": "10단계 해결 방법", "project-2": "10단계 내가 만든 문제"};
  ESSAY.forEach((E,i)=>labels['essay-'+i]='서술형 '+(i+1)+' · '+E.title);
  let any=false;const all=[];
  Object.entries(labels).forEach(([k,lab])=>{const v=(S.notes[k]||'').trim();if(v){any=true;all.push(`[${lab}]\n${v}`);app.append(h('div',{class:'q-box'},h('b',{},lab),h('div',{style:'white-space:pre-wrap'},v)))}});
  if(!any) app.append(h('div',{class:'card'},'아직 쓴 발견이 없어요. 탐구 활동의 ✏️ 칸에 생각을 써 보세요!'));
  else{const fb=h('span',{class:'small'});app.append(h('div',{class:'row',style:'margin-top:12px'},h('button',{class:'btn',onclick:()=>{navigator.clipboard.writeText(all.join('\n\n')).then(()=>fb.textContent='복사했어요! 학습지나 패들렛에 붙여 넣으세요.').catch(()=>fb.textContent='복사가 막혀 있어요. 직접 선택해서 복사해 주세요.')}},'📋 노트 전체 복사'),fb))}
  app.append(h('div',{class:'row',style:'margin-top:24px'},h('button',{class:'btn ghost small',onclick:(e)=>{if(e.target.dataset.c){S={explore:{},concept:{},solved:{},notes:{},__reset:Date.now()};save();route()}else{e.target.dataset.c=1;e.target.textContent='정말 지울까요? 한 번 더 누르세요'}}},'기록 모두 지우기')));
}

updateWho();ensureStudent(route);flushLog();
