/* ============================================================
   5-1 5단원 분수의 덧셈과 뺄셈 — 단원 구성
   (2022 개정 교과서 「5. 분수의 덧셈과 뺄셈」 89~110쪽 · 익힘 59~74쪽의 흐름을 따르고,
    문제는 숫자와 상황을 바꾸어 새로 만들었어요)
   ============================================================ */
const LESSONS=[
  {key:'add1',no:1,title:'진분수의 덧셈 (1)',sub:'합이 1보다 작은 덧셈 — 간식에 쓴 치즈',color:'var(--coral)',page:'교과서 92~93쪽 · 익힘 60~61쪽'},
  {key:'add2',no:2,title:'진분수의 덧셈 (2)',sub:'합이 1보다 큰 덧셈 — 강아지와 산책',color:'var(--sky)',page:'교과서 94~95쪽 · 익힘 62~63쪽'},
  {key:'add3',no:3,title:'대분수의 덧셈',sub:'텃밭에 뿌린 비료',color:'var(--mint)',page:'교과서 96~97쪽 · 익힘 64~65쪽'},
  {key:'sub1',no:4,title:'진분수의 뺄셈',sub:'수정과와 식혜',color:'var(--grape)',page:'교과서 98~99쪽 · 익힘 66~67쪽'},
  {key:'sub2',no:5,title:'대분수의 뺄셈 (1)',sub:'분수끼리 뺄 수 있을 때 — 포스터 색종이',color:'#E08A2E',page:'교과서 100~101쪽 · 익힘 68~69쪽'},
  {key:'sub3',no:6,title:'대분수의 뺄셈 (2)',sub:'분수끼리 뺄 수 없을 때 — 받아내림',color:'#C2508A',page:'교과서 102~103쪽 · 익힘 70~71쪽'},
  {key:'project',no:7,title:'생각을 모아 해결해요',sub:'도자기 축제에서 이동할 거리 비교하기',color:'#2C8C5A',page:'교과서 104~107쪽'},
];
/* ---------- 분수 계산 도우미 (가분수 [분자, 분모]로 계산) ---------- */
const FR={
  red(n,d){const g=M.gcd(n,d)||1;return [n/g,d/g]},
  add(a,b){return FR.red(a[0]*b[1]+b[0]*a[1],a[1]*b[1])},
  sub(a,b){return FR.red(a[0]*b[1]-b[0]*a[1],a[1]*b[1])},
  imp(w,n,d){return [w*d+n,d]},            // 대분수 ➜ 가분수
  mix(f){const [n,d]=FR.red(f[0],f[1]);return {w:Math.floor(n/d),n:n%d,d}}, // ➜ {w,n,d}
  h(f){const m=FR.mix(f);return m.n===0?String(m.w):fr(m.n,m.d,m.w||'')},   // 화면용
  t(f){const m=FR.mix(f);return m.n===0?String(m.w):(m.w?m.w+' ':'')+m.n+'/'+m.d}, // 글자용
  cmp(a,b){return a[0]*b[1]-b[0]*a[1]},
  val(f){return f[0]/f[1]},
};
const PF=(dmin,dmax)=>{let n,d;do{d=M.ri(dmin,dmax);n=M.ri(1,d-1)}while(M.gcd(n,d)!==1);return [n,d]};      // 기약 진분수
const MX=(wmin,wmax,dmin,dmax)=>{const [n,d]=PF(dmin,dmax);return FR.imp(M.ri(wmin,wmax),n,d)};             // 대분수(가분수 꼴)
const ANS=(f)=>({kind:'frac',mixed:true,ans:FR.mix(f)});  // 답칸: 기약분수, 가분수는 대분수로
const CONCEPTS={
  add1:{text:'분모가 다른 진분수의 덧셈은 [통분]하여 분모를 같게 한 다음, [분자]끼리 더합니다. 계산 결과는 약분하여 [기약분수]로 나타냅니다.',
    extra:`${fr(1,2)} + ${fr(1,3)} = ${fr(3,6)} + ${fr(2,6)} = ${fr(5,6)}. 분모끼리 더하면 안 돼요! (${fr(1,2)}+${fr(1,3)} ≠ ${fr(2,5)})`},
  add2:{text:'두 진분수의 합이 1보다 크면 계산 결과가 [가분수]가 됩니다. 가분수는 [대분수]로 나타냅니다.',
    extra:`${fr(2,3)} + ${fr(3,4)} = ${fr(8,12)} + ${fr(9,12)} = ${fr(17,12)} = ${fr(5,12,1)}. ${fr(12,12)}가 1이에요.`},
  add3:{text:'대분수의 덧셈은 [자연수]는 자연수끼리, 분수는 분수끼리 더하거나, 대분수를 [가분수]로 나타내어 더합니다. 분수끼리의 합이 가분수이면 자연수 부분으로 [받아올림]합니다.',
    extra:`${fr(1,3,2)} + ${fr(4,5,1)} = (2+1) + (${fr(5,15)}+${fr(12,15)}) = 3 + ${fr(17,15)} = ${fr(2,15,4)}`},
  sub1:{text:'분모가 다른 진분수의 뺄셈은 [통분]한 다음 분자끼리 뺍니다. 계산 결과는 [기약분수]로 나타냅니다.',
    extra:`${fr(5,8)} − ${fr(1,6)} = ${fr(15,24)} − ${fr(4,24)} = ${fr(11,24)}`},
  sub2:{text:'대분수의 뺄셈은 [자연수]는 자연수끼리, 분수는 분수끼리 빼거나, 대분수를 [가분수]로 나타내어 뺍니다.',
    extra:`${fr(4,5,2)} − ${fr(1,6,1)} = (2−1) + (${fr(24,30)}−${fr(5,30)}) = ${fr(19,30,1)}`},
  sub3:{text:'분수끼리 뺄 수 없을 때에는 자연수 부분에서 [1]을 받아내림하여 분수에 더한 다음 계산합니다. 대분수를 [가분수]로 나타내어 계산해도 됩니다.',
    extra:`${fr(1,2,2)} − ${fr(5,6,1)} = ${fr(3,6,2)} − ${fr(5,6,1)} = ${fr(9,6,1)} − ${fr(5,6,1)} = ${fr(4,6)} = ${fr(2,3)}. 1 = ${fr(6,6)}로 바꾸었어요.`},
};
const MISCON={
  add1:[{who:'🐰 토토',q:`${fr(1,4)} + ${fr(2,3)}을 계산해 보세요.`,ans:`분자는 분자끼리, 분모는 분모끼리 더해서 ${fr(3,7)}이에요.`,
    opts:['맞아요','통분한 다음 분자끼리만 더해야 해요'],right:1,why:`${fr(3,7)}은 ${fr(2,3)}보다도 작아요! 더했는데 작아질 수 없지요. 통분하면 ${fr(3,12)} + ${fr(8,12)} = <b>${fr(11,12)}</b>`},
   {who:'🦊 여우',q:`${fr(1,6)} + ${fr(1,3)}을 계산해 보세요.`,ans:`${fr(1,6)} + ${fr(2,6)} = ${fr(3,6)}이에요. 끝!`,
    opts:['맞아요, 다 했어요','약분해서 기약분수로 나타내야 해요'],right:1,why:`${fr(3,6)}은 약분할 수 있어요 ➜ <b>${fr(1,2)}</b>. 계산 결과는 기약분수로 나타내요.`}],
  add2:[{who:'🐻 곰곰',q:`${fr(5,6)} + ${fr(3,4)}을 계산해 보세요.`,ans:`${fr(10,12)} + ${fr(9,12)} = ${fr(19,12)}이에요.`,
    opts:['그대로 두어도 돼요','가분수는 대분수로 나타내요'],right:1,why:`${fr(19,12)}은 ${fr(12,12)}=1과 ${fr(7,12)}이니까 <b>${fr(7,12,1)}</b>로 나타내요.`},
   {who:'🐰 토토',q:`${fr(7,9)} + ${fr(5,6)}의 답이 1보다 클까요?`,ans:'두 수 모두 1보다 작으니까 합도 1보다 작아요.',
    opts:['맞아요','둘 다 1/2보다 크면 합은 1보다 커요'],right:1,why:`${fr(7,9)}도 ${fr(5,6)}도 ${fr(1,2)}보다 커요. 그래서 합은 1보다 커요 ➜ ${fr(14,18)}+${fr(15,18)} = <b>${fr(11,18,1)}</b>`}],
  add3:[{who:'🦊 여우',q:`${fr(1,2,1)} + ${fr(2,3,1)}을 계산해 보세요.`,ans:`${fr(3,6,1)} + ${fr(4,6,1)} = 1 + ${fr(7,6)} = ${fr(1,6,2)}`,
    opts:['맞아요','자연수 부분 1+1을 빠뜨렸어요'],right:1,why:`자연수끼리 1+1=2를 먼저 더해야 해요. (1+1) + (${fr(3,6)}+${fr(4,6)}) = 2 + ${fr(1,6,1)} = <b>${fr(1,6,3)}</b>`},
   {who:'🐻 곰곰',q:`${fr(3,4,2)} + ${fr(1,2,1)}을 계산해 보세요.`,ans:`자연수 3, 분수는 ${fr(3,4)}+${fr(2,4)}=${fr(5,4)} ➜ ${fr(5,4,3)}이에요.`,
    opts:['맞아요','분수 부분이 가분수면 받아올림해야 해요'],right:1,why:`${fr(5,4)} = ${fr(1,4,1)}이니까 자연수로 1을 받아올려요 ➜ <b>${fr(1,4,4)}</b>`}],
  sub1:[{who:'🐰 토토',q:`${fr(3,4)} − ${fr(1,3)}을 계산해 보세요.`,ans:`분자끼리 3−1=2, 분모끼리 4−3=1 ➜ 2예요.`,
    opts:['맞아요','통분한 다음 분자끼리만 빼요'],right:1,why:`${fr(3,4)}보다 큰 2가 나올 수 없어요. ${fr(9,12)} − ${fr(4,12)} = <b>${fr(5,12)}</b>`},
   {who:'🦊 여우',q:`${fr(5,6)} − ${fr(1,2)}을 계산해 보세요.`,ans:`${fr(5,6)} − ${fr(3,6)} = ${fr(2,6)}이에요.`,
    opts:['다 했어요','약분하면 1/3이에요'],right:1,why:`${fr(2,6)}은 약분하여 기약분수 <b>${fr(1,3)}</b>으로 나타내요.`}],
  sub2:[{who:'🐻 곰곰',q:`${fr(5,6,3)} − ${fr(1,4,1)}을 계산해 보세요.`,ans:`자연수 3−1=2, 분수 ${fr(5,6)}−${fr(1,4)}=${fr(4,2)} ➜ 4예요.`,
    opts:['맞아요','분수끼리도 통분해서 빼야 해요'],right:1,why:`${fr(10,12)} − ${fr(3,12)} = ${fr(7,12)} ➜ <b>${fr(7,12,2)}</b>. 분모끼리 빼면 안 돼요.`}],
  sub3:[{who:'🐰 토토',q:`${fr(1,2,3)} − ${fr(2,3,1)}을 계산해 보세요.`,ans:`${fr(3,6,3)} − ${fr(4,6,1)} ➜ 분수는 큰 수에서 작은 수를 빼서 ${fr(4,6)}−${fr(3,6)}=${fr(1,6)} ➜ ${fr(1,6,2)}`,
    opts:['맞아요','분수끼리 뺄 수 없으면 1을 받아내림해야 해요'],right:1,why:`빼는 순서를 바꾸면 안 돼요! 3에서 1을 받아내려 ${fr(9,6,2)} − ${fr(4,6,1)} = <b>${fr(5,6,1)}</b>`},
   {who:'🦊 여우',q:`${fr(1,5,4)} − ${fr(3,5,2)}에서 받아내림을 했어요.`,ans:`${fr(1,5,4)} = ${fr(11,5,4)}로 바꾸었어요.`,
    opts:['맞아요','1을 받아내리면 자연수도 1 작아져요'],right:1,why:`4에서 1을 가져왔으니 자연수는 3이 돼요 ➜ ${fr(6,5,3)}. 그래서 ${fr(6,5,3)} − ${fr(3,5,2)} = <b>${fr(3,5,1)}</b>`}],
};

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
      h('span',{class:'pill'},'5단원 · 분수의 덧셈과 뺄셈'),
      h('h1',{html:'직접 <em>칸을 나누고, 색칠하고, 뜯어 보며</em><br>분수의 덧셈과 뺄셈을 발견해요'}),
      STUDENT?h('div',{class:'small'},`🙂 ${studentLabel()}의 탐구실`):'',
      h('p',{},'개념을 먼저 외우지 않아요. 치즈와 산책길을 막대로 나누어 보고, 꽉 찬 상자를 뜯어 받아내림을 해 보면서 계산 방법을 스스로 찾아요. 찾은 방법으로 기본 문제부터 최상위 문제까지 해결해요.'),
      h('div',{class:'row'},
        S.last?h('a',{class:'btn coral',href:'#'+S.last.r,style:'text-decoration:none'},'▶ 이어서 하기: '+S.last.label):h('a',{class:'btn coral',href:'#lesson-add1',style:'text-decoration:none'},'1단계부터 탐구 시작'),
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
    h('div',{class:'card step-card',style:'--c:var(--grape)',onclick:()=>location.hash='challenge',html:`<span class="no">심화</span><h3>심화 유형 8가지</h3><p>잘못 계산한 식 바로잡기, □ 안의 수, 수 카드 대분수, 겹친 길이, 전체를 1로 보기까지 유형별로 단계를 밟아 풀어요.</p>`}),
    h('div',{class:'card step-card',style:'--c:var(--ink)',onclick:()=>location.hash='top-level',html:`<span class="no">최상위</span><h3>최상위 도전 17문제</h3><p>여러 개념을 엮어야 풀리는 문제. 힌트는 아껴 쓰기!</p>`}),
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

/* ---------- 분수 막대 도우미 ---------- */
function fbar(den,shade,clickable,onChange,cls){
  const b=h('div',{class:'fbar'+(clickable?' click':'')+(cls?' '+cls:'')});let k=shade||0;
  const draw=()=>{[...b.children].forEach((c,i)=>c.classList.toggle('on',i<k))};
  for(let i=0;i<den;i++)b.append(h('i',{onclick:()=>{if(!clickable)return;k=(k===i+1)?i:i+1;draw();onChange&&onChange(k)}}));
  draw();b.get=()=>k;return b;
}
/* 통분 막대 탐구: 두 분수를 같은 칸 수(L)의 막대에 색칠해 보고, 더하거나 빼요 */
function barOp(o,L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},o.who),h('div',{html:o.story})));
  const card=h('div',{class:'card'});root.append(card);
  card.append(h('div',{class:'small',html:`두 막대는 모두 <b>${o.L}칸</b>으로 나뉘어 있어요. 칸을 눌러 ${fr(o.a[0],o.a[1])}과 ${fr(o.b[0],o.b[1])}만큼 색칠해 보세요.`}));
  const need=[o.a[0]*o.L/o.a[1],o.b[0]*o.L/o.b[1]];const ok=[false,false];const fb=h('div',{class:'fb'});
  [o.a,o.b].forEach((f,i)=>{const lab=h('span',{class:'fbl',html:fr('?',o.L)});
    card.append(h('div',{class:'row'},h('span',{style:'width:64px;flex:none',html:`${o.names[i]}<br>${fr(f[0],f[1])}`}),h('div',{style:'flex:1'},fbar(o.L,0,true,k=>{lab.innerHTML=fr(k||'?',o.L);ok[i]=k===need[i];lab.style.color=ok[i]?'var(--mint)':'';if(ok.every(Boolean))done()},i?'b2':'')),lab))});
  card.append(fb);
  const q=h('div',{class:'q-box'});
  function done(){fb.className='fb show good';fb.innerHTML=`${fr(o.a[0],o.a[1])} = ${fr(need[0],o.L)}, ${fr(o.b[0],o.b[1])} = ${fr(need[1],o.L)} — 같은 크기의 칸으로 나누니 ${o.op==='+'?'더하기':'빼기'} 쉬워졌어요!`;if(!q.isConnected)card.append(q)}
  const res=o.op==='+'?FR.add(o.a,o.b):FR.sub(o.a,o.b);const raw=o.op==='+'?need[0]+need[1]:need[0]-need[1];
  q.append(renderProblem({id:L.key+'-ex1',q:`${fr(o.a[0],o.a[1])} ${o.op} ${fr(o.b[0],o.b[1])} = ${fr(need[0],o.L)} ${o.op} ${fr(need[1],o.L)} = ${fr('?',o.L)} 에서 ? 는?`,fields:[{kind:'num',ans:raw}],hints:[`분자끼리 ${o.op==='+'?'더해요':'빼요'}.`],sol:`${need[0]} ${o.op} ${need[1]} = ${raw}`},'①',{color:L.color}));
  q.append(renderProblem({id:L.key+'-ex2',q:o.ask+' (기약분수로, 가분수이면 대분수로 쓰세요)',fields:[ANS(res)],hints:o.hints,sol:`${fr(raw,o.L)} = ${FR.h(res)}`},'②',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px',html:o.t2}));
  o.more.forEach((p,i)=>q2.append(renderProblem(Object.assign({id:L.key+'-ex'+(i+3)},p),['③','④','⑤'][i],{color:L.color,onSolve:i===o.more.length-1?()=>doneExplore(L.key,cb):null})));
  q2.append(noteBox(L.key+'-1',o.note));
  if(S.explore[L.key]){card.append(q);root.append(q2)}
  return root;
}
/* 대분수 그림: 자연수는 꽉 찬 네모, 분수는 막대 */
function mixPic(w,n,d,col){const b=h('div',{class:'mixpic'});for(let i=0;i<w;i++)b.append(h('div',{class:'whole',style:col?`background:${col}`:''}));const fb=fbar(d,n);fb.classList.add('part');if(col)fb.style.setProperty('--on',col);b.append(fb);return b}
const EXPLORE={};
EXPLORE.add1=(L,cb)=>barOp({who:'🧀',names:['노란 치즈','하얀 치즈'],a:[1,2],b:[1,3],L:6,op:'+',
  story:`요리사가 크기가 같은 치즈로 간식을 만들어요. 노란 치즈 ${fr(1,2)}장과 하얀 치즈 ${fr(1,3)}장을 썼어요. 모두 몇 장일까요? 분모가 달라서 바로 더할 수 없으니 <b>같은 크기의 칸</b>으로 나누어 봐요.`,
  ask:'간식 1개를 만드는 데 쓴 치즈는 모두 몇 장인가요?',hints:['5/6은 더 약분할 수 있나요?'],
  t2:`${fr(3,4)} + ${fr(1,6)}을 두 가지 방법으로 계산해요`,
  more:[{q:`<b>방법 1</b> 두 분모의 곱 24로 통분하면 ${fr(3,4)} + ${fr(1,6)} = ${fr(18,24)} + ${fr(4,24)} = ${fr('?',24)} 에서 ? 는?`,fields:[{kind:'num',ans:22}],hints:['18+4'],sol:`${fr(22,24)} = ${fr(11,12)} (약분)`},
        {q:`<b>방법 2</b> 4와 6의 최소공배수 12로 통분하여 계산하세요.`,fields:[ANS([11,12])],hints:['3/4 = 9/12, 1/6 = 2/12'],sol:`${fr(9,12)} + ${fr(2,12)} = ${fr(11,12)}`}],
  note:'분모가 다른 분수를 더하는 방법을 순서대로 써 보세요. 두 방법 중 어느 쪽이 더 편했나요?'},L,cb);
EXPLORE.add2=(L,cb)=>barOp({who:'🐶',names:['아침','저녁'],a:[2,3],b:[3,4],L:12,op:'+',
  story:`강아지 호두와 아침에는 공원 ${fr(2,3)}바퀴, 저녁에는 ${fr(3,4)}바퀴를 산책했어요. 모두 몇 바퀴일까요?`,
  ask:'아침과 저녁에 산책한 거리는 모두 몇 바퀴인가요?',hints:['17/12는 12/12(=1)와 5/12예요.'],
  t2:`${fr(5,6)} + ${fr(2,9)}를 계산해요`,
  more:[{q:`6과 9의 최소공배수는?`,fields:[{kind:'num',ans:18}],hints:['6의 배수 중 9의 배수인 가장 작은 수'],sol:'18'},
        {q:`${fr(5,6)} + ${fr(2,9)}를 계산하세요.`,fields:[ANS([19,18])],hints:['15/18 + 4/18 = 19/18'],sol:`${fr(15,18)} + ${fr(4,18)} = ${fr(19,18)} = ${fr(1,18,1)}`}],
  note:'두 진분수를 더했는데 1보다 커지는 때는 언제일까요? 계산하기 전에 미리 알 수 있는 방법을 생각해 써 보세요.'},L,cb);
EXPLORE.sub1=(L,cb)=>barOp({who:'🍵',names:['수정과','식혜'],a:[2,3],b:[1,4],L:12,op:'−',
  story:`전통 음료 소개! 수정과 ${fr(2,3)} L, 식혜 ${fr(1,4)} L를 준비했어요. 수정과가 식혜보다 몇 L 더 많을까요?`,
  ask:'수정과는 식혜보다 몇 L 더 많은가요?',hints:['8/12 − 3/12'],
  t2:`${fr(5,8)} − ${fr(1,6)}을 계산해요`,
  more:[{q:`8과 6의 최소공배수로 통분하면 ${fr(5,8)} = ${fr('?',24)} 에서 ? 는?`,fields:[{kind:'num',ans:15}],hints:['8×3=24'],sol:'5×3=15'},
        {q:`${fr(5,8)} − ${fr(1,6)}을 계산하세요.`,fields:[ANS([11,24])],hints:['15/24 − 4/24'],sol:`${fr(15,24)} − ${fr(4,24)} = ${fr(11,24)}`}],
  note:'분수의 덧셈과 뺄셈에서 같은 점과 다른 점을 써 보세요.'},L,cb);

/* ---------- 대분수의 덧셈 (비료) ---------- */
EXPLORE.add3=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🍅'),h('div',{html:`토마토밭에는 비료 ${fr(1,6,1)}통, 오이밭에는 ${fr(2,3,1)}통을 뿌렸어요. 모두 몇 통일까요? 그림으로 보면 <b>꽉 찬 통</b>과 <b>남은 조각</b>이 따로 보여요.`})));
  const card=h('div',{class:'card'});root.append(card);
  card.append(h('div',{class:'row'},h('b',{style:'width:70px',html:'토마토밭'}),mixPic(1,1,6)),h('div',{class:'row'},h('b',{style:'width:70px',html:'오이밭'}),mixPic(1,4,6,'#BDE6C8')),
    h('div',{class:'small',html:`${fr(2,3)} = ${fr(4,6)}이라서 오이밭 막대도 6칸으로 나누었어요.`}));
  card.append(renderProblem({id:'add3-ex1',q:'꽉 찬 통(자연수 부분)은 모두 몇 개인가요?',fields:[{kind:'num',ans:2}],hints:['1+1'],sol:'1+1=2'},'①',{color:L.color}));
  card.append(renderProblem({id:'add3-ex2',q:`조각(분수 부분)을 더하면? ${fr(1,6)} + ${fr(4,6)} = ${fr('?',6)}`,fields:[{kind:'num',ans:5}],hints:['1+4'],sol:'5/6'},'②',{color:L.color}));
  card.append(renderProblem({id:'add3-ex3',q:'뿌린 비료는 모두 몇 통인가요?',fields:[ANS([17,6])],hints:['자연수 2와 분수 5/6을 합쳐요.'],sol:`${fr(1,6,1)} + ${fr(4,6,1)} = ${fr(5,6,2)}`},'③',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px',html:`${fr(1,3,2)} + ${fr(4,5,1)}을 두 가지 방법으로`}));
  q2.append(renderProblem({id:'add3-ex4',q:`<b>방법 1</b> 자연수끼리 2+1=3, 분수끼리 ${fr(5,15)}+${fr(12,15)}=${fr(17,15)}. 받아올림하면 답은?`,fields:[ANS([62,15])],hints:['17/15 = 1과 2/15','3 + 1 2/15'],sol:`3 + ${fr(2,15,1)} = ${fr(2,15,4)}`},'④',{color:L.color}));
  q2.append(renderProblem({id:'add3-ex5',q:`<b>방법 2</b> 가분수로 나타내면 ${fr(1,3,2)} = ${fr('?',3)} 에서 ? 는?`,fields:[{kind:'num',ans:7}],hints:['2 = 6/3'],sol:`${fr(7,3)} + ${fr(9,5)} = ${fr(35,15)} + ${fr(27,15)} = ${fr(62,15)} = ${fr(2,15,4)}`},'⑤',{color:L.color,onSolve:()=>doneExplore('add3',cb)}));
  q2.append(noteBox('add3-1','대분수의 덧셈을 하는 두 가지 방법을 비교해 보세요. 어떤 수일 때 어떤 방법이 편할까요?'));
  if(S.explore.add3) root.append(q2);
  return root;
};
/* ---------- 대분수의 뺄셈 (1) ---------- */
EXPLORE.sub2=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🚸'),h('div',{html:`교통안전 포스터를 꾸미는 데 색종이 ${fr(2,3,1)}장 중에서 ${fr(1,5,1)}장을 썼어요. 남은 색종이는 몇 장일까요? 15칸으로 나눈 막대에서 <b>쓴 만큼 칸을 눌러</b> 지워 보세요.`})));
  const card=h('div',{class:'card'});root.append(card);
  const fb=h('div',{class:'fb'});
  const bar=fbar(15,10,false);bar.classList.add('click');let used=new Set();
  [...bar.children].forEach((c,i)=>c.addEventListener('click',()=>{if(i>=10)return;used.has(i)?used.delete(i):used.add(i);c.classList.toggle('x',used.has(i));
    if(used.size===3){fb.className='fb show good';fb.innerHTML=`${fr(10,15)}에서 ${fr(3,15)}를 지우니 ${fr(7,15)}가 남았어요. 꽉 찬 한 장도 하나 썼으니 남은 건 ${fr(7,15)}장!`;if(!q.isConnected)card.append(q)}else{fb.className='fb'}}));
  card.append(h('div',{class:'row'},h('div',{class:'whole x'}),h('div',{style:'flex:1'},bar)),h('div',{class:'small',html:`${fr(2,3,1)} = ${fr(10,15,1)}, 쓴 색종이 ${fr(1,5,1)} = ${fr(3,15,1)}. 꽉 찬 한 장은 이미 썼다고 표시했어요. 색칠된 칸 중 3칸을 눌러 지워요.`}),fb);
  const q=h('div',{class:'q-box'});
  q.append(renderProblem({id:'sub2-ex1',q:`${fr(2,3,1)} − ${fr(1,5,1)}을 계산하세요.`,fields:[ANS([7,15])],hints:['자연수 1−1=0, 분수 10/15−3/15'],sol:`(1−1) + (${fr(10,15)} − ${fr(3,15)}) = ${fr(7,15)}`},'①',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px',html:`${fr(4,5,2)} − ${fr(1,6,1)}을 두 가지 방법으로`}));
  q2.append(renderProblem({id:'sub2-ex2',q:`<b>방법 1</b> 자연수끼리, 분수끼리 계산하세요.`,fields:[ANS([49,30])],hints:['2−1=1, 24/30−5/30'],sol:`1 + ${fr(19,30)} = ${fr(19,30,1)}`},'②',{color:L.color}));
  q2.append(renderProblem({id:'sub2-ex3',q:`<b>방법 2</b> 가분수로 나타내면 ${fr(4,5,2)} − ${fr(1,6,1)} = ${fr(14,5)} − ${fr(7,6)} = ${fr('?',30)} − ${fr(35,30)} 에서 ? 는?`,fields:[{kind:'num',ans:84}],hints:['14×6'],sol:`${fr(84,30)} − ${fr(35,30)} = ${fr(49,30)} = ${fr(19,30,1)}`},'③',{color:L.color,onSolve:()=>doneExplore('sub2',cb)}));
  q2.append(noteBox('sub2-1','가분수로 바꾸어 계산하는 방법은 어떤 점이 좋고, 어떤 점이 불편한가요?'));
  if(S.explore.sub2){card.append(q);root.append(q2)}
  return root;
};
/* ---------- 대분수의 뺄셈 (2) 받아내림 ---------- */
EXPLORE.sub3=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'👕'),h('div',{html:`여름옷이 ${fr(1,2,2)}상자(= ${fr(3,6,2)}상자) 있는데 ${fr(5,6,1)}상자를 기부했어요. 그런데 ${fr(3,6)}에서 ${fr(5,6)}을 뺄 수 없어요! 꽉 찬 상자 하나를 <b>뜯어서</b> 조각으로 바꿔 볼까요?`})));
  const card=h('div',{class:'card'});root.append(card);
  let w=2,n=3;const pic=h('div');const lab=h('div',{class:'jua',style:'font-size:20px'});const fb=h('div',{class:'fb'});
  const draw=()=>{pic.innerHTML='';const b=h('div',{class:'mixpic'});for(let i=0;i<w;i++)b.append(h('div',{class:'whole'}));const parts=h('div',{class:'parts'});const rows=Math.ceil(n/6)||1;for(let r=0;r<rows;r++){const k=Math.min(6,n-r*6);parts.append(fbar(6,k))}b.append(parts);pic.append(b);lab.innerHTML=`지금: ${fr(n,6,w)} 상자`};
  const btn=h('button',{class:'btn',onclick:()=>{if(w===2){w=1;n=9;draw();fb.className='fb show good';fb.innerHTML=`꽉 찬 상자 1개 = ${fr(6,6)}! 그래서 ${fr(3,6,2)} = ${fr(9,6,1)} 이 되었어요. 이제 분수끼리 뺄 수 있어요.`;btn.disabled=true;if(!q.isConnected)card.append(q)}}},'📦 상자 하나 뜯기 (1 = 6/6)');
  card.append(lab,pic,btn,fb);draw();
  const q=h('div',{class:'q-box'});
  q.append(renderProblem({id:'sub3-ex1',q:`${fr(9,6,1)} − ${fr(5,6,1)} 을 계산하면? 기부하고 남은 옷은 몇 상자인가요?`,fields:[ANS([2,3])],hints:['자연수 1−1=0, 분수 9/6−5/6=4/6','약분해요'],sol:`${fr(4,6)} = ${fr(2,3)}`},'①',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px',html:`${fr(1,4,4)} − ${fr(3,5,2)}을 계산해요`}));
  q2.append(renderProblem({id:'sub3-ex2',q:`20으로 통분한 다음 1을 받아내림하면 ${fr(5,20,4)} = ${fr('?',20,3)} 에서 ? 는?`,fields:[{kind:'num',ans:25}],hints:['1 = 20/20','20+5'],sol:`${fr(25,20,3)}`},'②',{color:L.color}));
  q2.append(renderProblem({id:'sub3-ex3',q:`${fr(1,4,4)} − ${fr(3,5,2)}을 계산하세요.`,fields:[ANS([33,20])],hints:['25/20 − 12/20','3 − 2 = 1'],sol:`${fr(25,20,3)} − ${fr(12,20,2)} = ${fr(13,20,1)}`},'③',{color:L.color,onSolve:()=>doneExplore('sub3',cb)}));
  q2.append(noteBox('sub3-1','받아내림이 필요한 때는 언제인가요? 받아내림을 할 때 자연수 부분과 분수 부분이 어떻게 바뀌는지 써 보세요.'));
  if(S.explore.sub3){w=1;n=9;draw();btn.disabled=true;card.append(q);root.append(q2)}
  return root;
};

/* ---------- 7단계: 도자기 축제 (이동할 거리 비교) ---------- */
const ROUTE={A:[7,4],B:[7,6],C:[7,3],D:[5,6],E:[2,5]}; // A 안내소→체험장 1 3/4, B 체험장→먹거리 1 1/6, C 안내소→판매소 2 1/3, D 판매소→먹거리 5/6, E 먹거리→공연장 2/5
function exploreProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🏺'),h('div',{html:`도자기 축제 안내도예요.<br>• 안내소 → 도자기 만들기 체험장: ${fr(3,4,1)} km<br>• 체험장 → 먹거리 장터: ${fr(1,6,1)} km<br>• 안내소 → 도자기 판매소: ${fr(1,3,2)} km<br>• 판매소 → 먹거리 장터: ${fr(5,6)} km<br>• 먹거리 장터 → 공연장: ${fr(2,5)} km<br><b>지호</b>: 안내소 → 체험장 → 먹거리 장터 → 공연장<br><b>현아</b>: 안내소 → 판매소 → 먹거리 장터 → 공연장`})));
  const card=h('div',{class:'card'});root.append(card);
  card.append(h('h3',{style:'margin:0 0 6px'},'누가 몇 km 더 많이 이동할까요?'));
  card.append(renderProblem({id:'project-a',q:'두 친구가 <b>똑같이</b> 걷는 길은 어디인가요?',fields:[{kind:'choice',options:['안내소 → 체험장','먹거리 장터 → 공연장','판매소 → 먹거리 장터'],ans:1}],hints:['두 길의 마지막 부분을 보세요.'],sol:'먹거리 장터 → 공연장은 둘 다 걸어요. 그래서 이 부분은 비교할 때 빼도 돼요!'},'Q1',{color:'#2C8C5A'}));
  card.append(renderProblem({id:'project-b',q:'지호가 먹거리 장터까지 걷는 거리는? (km)',fields:[ANS([35,12])],hints:['1 3/4 + 1 1/6','9/12 + 2/12'],sol:`${fr(3,4,1)} + ${fr(1,6,1)} = ${fr(9,12,1)} + ${fr(2,12,1)} = ${fr(11,12,2)}`},'Q2',{color:'#2C8C5A'}));
  card.append(renderProblem({id:'project-c',q:'현아가 먹거리 장터까지 걷는 거리는? (km)',fields:[ANS([19,6])],hints:['2 1/3 + 5/6 = 2 2/6 + 5/6'],sol:`${fr(2,6,2)} + ${fr(5,6)} = ${fr(7,6,2)} = ${fr(1,6,3)}`},'Q3',{color:'#2C8C5A'}));
  card.append(renderProblem({id:'project-d',q:'누가 몇 km 더 많이 이동하나요?',fields:[{kind:'choice',options:['지호','현아'],ans:1},ANS([1,4])],hints:['3 1/6 − 2 11/12 (받아내림!)','3 2/12 = 2 14/12'],sol:`${fr(2,12,3)} − ${fr(11,12,2)} = ${fr(14,12,2)} − ${fr(11,12,2)} = ${fr(3,12)} = ${fr(1,4)} ➜ 현아가 ${fr(1,4)} km 더 많이`},'Q4',{color:'#2C8C5A',onSolve:()=>doneExplore('project',cb)}));
  root.append(noteBox('project-1','공연장까지의 전체 거리를 다 구하지 않고도 비교할 수 있었던 까닭을 설명해 보세요.'));
  return root;
}
function conceptProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'concept'},h('h4',{},'분수 계산 문제를 해결하는 순서'),h('div',{html:'① 알고 있는 것과 구하는 것 찾기 ➜ ② <b>덧셈</b>인지 <b>뺄셈</b>인지 정하고 식 세우기 ➜ ③ 통분하여 계산 (받아올림·받아내림 주의) ➜ ④ 기약분수·대분수로 답하기 ➜ ⑤ 어림하여 답이 알맞은지 확인'})));
  const pr=[
    {id:'project-c1',q:`수조에 물을 ${fr(3,10,1)} L 부었더니 물이 ${fr(5,6,2)} L가 되었어요. 처음 수조의 물을 구하는 식은?`,fields:[{kind:'choice',options:['2 5/6 + 1 3/10','2 5/6 − 1 3/10','1 3/10 − 2 5/6'],ans:1}],sol:'처음 양 = 나중 양 − 부은 양'},
    {id:'project-c2',q:`위 문제의 답은 몇 L인가요?`,fields:[ANS([23,15])],sol:`${fr(25,30,2)} − ${fr(9,30,1)} = ${fr(16,30,1)} = ${fr(8,15,1)}`},
    {id:'project-c3',q:`${fr(5,9)} + ${fr(1,3)} ○ ${fr(7,9)}`,fields:[{kind:'select',options:['>','=','<'],ans:'>'}],sol:`${fr(5,9)}+${fr(3,9)} = ${fr(8,9)} > ${fr(7,9)}`},
    {id:'project-c4',q:`어림해 봐요: ${fr(9,10,3)} − ${fr(1,8,1)}은 약 얼마일까요?`,fields:[{kind:'choice',options:['약 2','약 3','약 4'],ans:1}],sol:`약 4 − 약 1 = 약 3 (정확히는 ${fr(31,40,2)})`},
  ];
  pr.forEach((p,i)=>root.append(renderProblem(p,'Q'+(i+1),{color:'#2C8C5A',onSolve:()=>{if(pr.every(x=>S.solved[x.id])&&!S.concept.project){S.concept.project=1;save();toast('정리 별 ★ 획득!');logEvent('star',{tag:'정리 별',q:'project'});cb()}}})));
  return root;
}
function ownProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🛠️'),h('div',{html:'지호와 현아가 들를 <b>장소를 바꾸어</b> 나만의 문제를 만들어 보세요. 두 친구 모두 안내소에서 출발해 공연장에 도착해요. 앱이 계산해서 확인해 줘요.'})));
  const c=h('div',{class:'card'});root.append(c);
  const P={'체험장':[[7,4],[7,6]],'판매소':[[7,3],[5,6]]};
  const s1=h('select',{class:'ans'},...Object.keys(P).map(k=>h('option',{value:k},k))),s2=h('select',{class:'ans'},...Object.keys(P).map(k=>h('option',{value:k},k)));s2.value='판매소';
  const who=h('select',{class:'ans'},h('option',{value:''},'선택'),h('option',{value:'지호'},'지호'),h('option',{value:'현아'},'현아'),h('option',{value:'같아요'},'같아요'));
  const fb=h('div',{class:'fb'});
  const ainp=h('input',{class:'ans wide',placeholder:'예) 1/4 또는 1 3/4 또는 0'});
  c.append(h('div',{class:'row'},'지호: 안내소 →',s1,'→ 먹거리 장터 → 공연장'),h('div',{class:'row'},'현아: 안내소 →',s2,'→ 먹거리 장터 → 공연장'),
    h('div',{class:'row'},'더 많이 가는 친구:',who,'차이(km):',ainp,h('button',{class:'btn',onclick:()=>{
      const d=k=>FR.add(P[k][0],P[k][1]);const a=d(s1.value),b=d(s2.value);const c0=FR.cmp(a,b);const right=c0===0?'같아요':c0>0?'지호':'현아';const diff=c0===0?[0,1]:c0>0?FR.sub(a,b):FR.sub(b,a);
      const nums=parseNums(ainp.value);let v=null;if(nums.length===1)v=[nums[0],1];else if(nums.length===2)v=[nums[0],nums[1]];else if(nums.length===3)v=[nums[0]*nums[2]+nums[1],nums[2]];
      const ok=who.value===right&&v&&v[1]&&FR.cmp(v,diff)===0;fb.className='fb show '+(ok?'good':'bad');
      fb.innerHTML=ok?`완벽해요! (지호 ${FR.h(a)} km, 현아 ${FR.h(b)} km) 🎉`:'두 친구가 먹거리 장터까지 가는 거리를 각각 구해서 비교해 보세요. 같은 길(먹거리 장터 → 공연장)은 빼도 돼요.';
      logEvent('attempt',{tag:'내가 만든 문제',q:`지호 ${s1.value}, 현아 ${s2.value}`,ok:ok?'O':'X',answer:who.value+' '+ainp.value});if(ok){markSolved('project-own');cb()}}},'확인')),fb);
  root.append(noteBox('project-2','내가 바꾼 길로 계산해 보니 어떤 점을 알게 되었나요? 같은 장소에 들르면 차이는 얼마가 될까요?'));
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
const NI=f=>f[0]%f[1]!==0;                       // 자연수가 아닌 결과
const LCMs=(a,b)=>M.lcm(a[1],b[1]);
const until=(make,cond)=>{let x;let t=0;do{x=make();t++}while(!cond(x)&&t<500);return x};
const CMPs=(a,b)=>{const c=FR.cmp(a,b);return c>0?'>':c<0?'<':'='};
const ADDSOL=(a,b,op)=>{const l=LCMs(a,b);const A=[a[0]*l/a[1],l],B=[b[0]*l/b[1],l];const r=op==='+'?FR.add(a,b):FR.sub(a,b);
  return `${FR.h(a)} ${op} ${FR.h(b)} = ${fr(A[0],l)} ${op} ${fr(B[0],l)} = ${fr(op==='+'?A[0]+B[0]:A[0]-B[0],l)} = ${FR.h(r)}`};
const MIXSOL=(a,b,op)=>{const ma=FR.mix(a),mb=FR.mix(b);const l=M.lcm(ma.d,mb.d);const na=ma.n*l/ma.d,nb=mb.n*l/mb.d;const r=op==='+'?FR.add(a,b):FR.sub(a,b);
  if(op==='+')return `(${ma.w}+${mb.w}) + (${fr(na,l)}+${fr(nb,l)}) = ${ma.w+mb.w} + ${fr(na+nb,l)} = ${FR.h(r)}`;
  if(na>=nb)return `(${ma.w}−${mb.w}) + (${fr(na,l)}−${fr(nb,l)}) = ${FR.h(r)}`;
  return `${fr(na,l,ma.w)} − ${fr(nb,l,mb.w)} = ${fr(na+l,l,ma.w-1)} − ${fr(nb,l,mb.w)} = ${FR.h(r)} (1을 받아내림)`};
const P2=(cond,dmin=2,dmax=12)=>until(()=>[PF(dmin,dmax),PF(dmin,dmax)],([a,b])=>a[1]!==b[1]&&cond(a,b));
const M2=(cond,w1=[1,5],w2=[1,4],dmin=2,dmax=12)=>until(()=>[MX(w1[0],w1[1],dmin,dmax),MX(w2[0],w2[1],dmin,dmax)],([a,b])=>FR.mix(a).d!==FR.mix(b).d&&cond(a,b));
const WORD=[['리본','m'],['주스','L'],['밀가루','kg'],['페인트','L'],['철사','m'],['쌀','kg']];
const NAMES=['서윤','민재','하린','도윤','지아','은우'];
const fA=(a,b)=>FR.add(a,b),fS=(a,b)=>FR.sub(a,b);
const small=(a,b)=>FR.val(fA(a,b))<1,big=(a,b)=>FR.val(fA(a,b))>1&&NI(fA(a,b));
const borrow=(a,b)=>{const ma=FR.mix(a),mb=FR.mix(b);return ma.n*mb.d<mb.n*ma.d&&ma.w>mb.w};
const noborrow=(a,b)=>{const ma=FR.mix(a),mb=FR.mix(b);return ma.n*mb.d>mb.n*ma.d&&ma.w>=mb.w};
const GEN={
  add1:[
    ()=>{const [a,b]=P2(small);return {id:uid('add1'),tag:'계산하기',q:`계산하세요. ${FR.h(a)} + ${FR.h(b)}`,fields:[ANS(fA(a,b))],hints:['두 분모의 최소공배수로 통분해요.','분자끼리 더하고 약분해요.'],sol:ADDSOL(a,b,'+')}},
    ()=>{const [a,b]=P2(small,2,10);const l=LCMs(a,b);return {id:uid('add1'),tag:'통분해서 더하기',q:`빈칸에 알맞은 수를 쓰세요. ${FR.h(a)} + ${FR.h(b)} = ${fr('㉠',l)} + ${fr('㉡',l)} = ${fr('㉢',l)}`,fields:[{label:'㉠',kind:'num',ans:a[0]*l/a[1]},{label:'㉡',kind:'num',ans:b[0]*l/b[1]},{label:'㉢',kind:'num',ans:(a[0]*l/a[1])+(b[0]*l/b[1])}],hints:[`분모를 ${l}로 만들려면 몇을 곱해야 할까요?`],sol:ADDSOL(a,b,'+')}},
    ()=>{const [a,b]=P2(small);const [t,u]=M.pick(WORD);const [p1,p2]=M.shuffle(NAMES);return {id:uid('add1'),tag:'생활 속 덧셈',q:`${p1}는 ${t} ${FR.h(a)} ${u}, ${p2}는 ${FR.h(b)} ${u}를 사용했습니다. 두 사람이 사용한 ${t}는 모두 몇 ${u}인가요?`,fields:[ANS(fA(a,b))],hints:['두 양을 더해요.'],sol:ADDSOL(a,b,'+')}},
    ()=>{const [a,b]=P2(small,2,9);const s=fA(a,b);let c;do{c=PF(2,12)}while(FR.cmp(c,s)===0&&Math.random()<0.7);return {id:uid('add1'),tag:'계산하고 비교',q:`○ 안에 >, =, < 중 알맞은 것을 고르세요. ${FR.h(a)} + ${FR.h(b)} ○ ${FR.h(c)}`,fields:[{kind:'select',options:['>','=','<'],ans:CMPs(s,c)}],hints:['먼저 덧셈을 계산해요.'],sol:`${FR.h(a)} + ${FR.h(b)} = ${FR.h(s)} ➜ ${CMPs(s,c)}`}},
    ()=>{const [a,b]=P2(small);const s=fA(a,b);return {id:uid('add1'),tag:'어떤 수 구하기',q:`□ 안에 알맞은 수를 기약분수로 쓰세요. □ + ${FR.h(b)} = ${FR.h(s)}`,fields:[ANS(a)],hints:['□ = (합) − (아는 수)'],sol:`□ = ${FR.h(s)} − ${FR.h(b)} = ${FR.h(a)}`}},
  ],
  add2:[
    ()=>{const [a,b]=P2(big);return {id:uid('add2'),tag:'계산하기',q:`계산하세요. ${FR.h(a)} + ${FR.h(b)}`,fields:[ANS(fA(a,b))],hints:['통분하여 분자끼리 더해요.','가분수는 대분수로 바꾸어요.'],sol:ADDSOL(a,b,'+')}},
    ()=>{const [a,b]=P2(big);const [t,u]=M.pick(WORD);return {id:uid('add2'),tag:'생활 속 덧셈',q:`${t}를 어제는 ${FR.h(a)} ${u}, 오늘은 ${FR.h(b)} ${u} 썼습니다. 이틀 동안 쓴 ${t}는 모두 몇 ${u}인가요?`,fields:[ANS(fA(a,b))],hints:['두 양을 더해요.'],sol:ADDSOL(a,b,'+')}},
    ()=>{const ps=[P2(big),P2(big),P2(small),P2(small)].map(x=>M.shuffle(x));const o=M.shuffle(ps.map((p,i)=>({p,big:i<2})));return {id:uid('add2'),tag:'1보다 큰 합',q:'계산 결과가 1보다 큰 것을 <b>모두</b> 고르세요.',fields:[{kind:'multi',options:o.map(x=>`${FR.h(x.p[0])} + ${FR.h(x.p[1])}`),ans:o.map((x,i)=>x.big?i:-1).filter(i=>i>=0)}],hints:['두 분수가 모두 1/2보다 크면 합은 1보다 커요.','계산해서 확인해 봐요.'],sol:o.map(x=>`${FR.h(x.p[0])}+${FR.h(x.p[1])} = ${FR.h(fA(x.p[0],x.p[1]))}`).join('<br>')}},
    ()=>{const [a,b]=P2(big,2,10);const s=fA(a,b);const m=FR.mix(s);return {id:uid('add2'),tag:'대분수로 나타내기',q:`${FR.h(a)} + ${FR.h(b)} = ${fr('㉡',m.d,'㉠')} 에서 ㉠, ㉡에 알맞은 수는?`,fields:[{label:'㉠',kind:'num',ans:m.w},{label:'㉡',kind:'num',ans:m.n}],hints:['계산 결과를 기약분수로 만든 다음 대분수로 바꾸어요.'],sol:ADDSOL(a,b,'+')}},
    ()=>{let fs;do{fs=[PF(3,12),PF(3,12),PF(3,12)]}while(new Set(fs.map(FR.val)).size<3||new Set(fs.map(f=>f[1])).size<2||(()=>{const q=[...fs].sort((x,y)=>FR.cmp(x,y));return !NI(fA(q[2],q[1]))})());const s=[...fs].sort((x,y)=>FR.cmp(x,y));const r=fA(s[2],s[1]);
      return {id:uid('add2'),tag:'가장 큰 두 수의 합',q:`세 분수 ${fs.map(FR.h).join(', ')} 중에서 가장 큰 수와 두 번째로 큰 수의 합을 구하세요.`,fields:[ANS(r)],hints:['먼저 크기를 비교해요.'],sol:`가장 큰 수 ${FR.h(s[2])}, 두 번째 ${FR.h(s[1])} ➜ ${FR.h(r)}`}},
  ],
  add3:[
    ()=>{const [a,b]=M2((a,b)=>{const ma=FR.mix(a),mb=FR.mix(b);return ma.n*mb.d+mb.n*ma.d<ma.d*mb.d&&NI(fA(a,b))});return {id:uid('add3'),tag:'대분수의 덧셈',q:`계산하세요. ${FR.h(a)} + ${FR.h(b)}`,fields:[ANS(fA(a,b))],hints:['자연수는 자연수끼리, 분수는 분수끼리 더해요.'],sol:MIXSOL(a,b,'+')}},
    ()=>{const [a,b]=M2((a,b)=>{const ma=FR.mix(a),mb=FR.mix(b);return ma.n*mb.d+mb.n*ma.d>ma.d*mb.d&&NI(fA(a,b))});return {id:uid('add3'),tag:'받아올림이 있는 덧셈',q:`계산하세요. ${FR.h(a)} + ${FR.h(b)}`,fields:[ANS(fA(a,b))],hints:['분수끼리의 합이 가분수면 1을 자연수로 받아올려요.'],sol:MIXSOL(a,b,'+')}},
    ()=>{const [a,b]=M2((a,b)=>NI(fA(a,b)),[2,8],[1,3]);const [t,u]=M.pick([['페인트','L'],['물','L'],['쌀','kg'],['리본','m']]);return {id:uid('add3'),tag:'생활 속 덧셈',q:`${t}가 ${FR.h(a)} ${u} 있었는데 ${FR.h(b)} ${u}를 더 채웠습니다. ${t}는 모두 몇 ${u}인가요?`,fields:[ANS(fA(a,b))],hints:['두 대분수를 더해요.'],sol:MIXSOL(a,b,'+')}},
    ()=>{const [n,d]=PF(2,9);const w=M.ri(1,5);return {id:uid('add3'),tag:'가분수로 바꾸기',q:`대분수를 가분수로 나타내세요. ${fr(n,d,w)} = ${fr('?',d)}`,fields:[{kind:'num',ans:w*d+n}],hints:[`자연수 ${w}는 ${fr(w*d,d)}예요.`],sol:`${w}×${d}+${n} = ${w*d+n}`}},
    ()=>{const a=MX(1,6,2,10);const b=until(()=>PF(2,12),b=>b[1]!==FR.mix(a).d&&NI(fA(a,b)));return {id:uid('add3'),tag:'대분수 + 진분수',q:`계산하세요. ${FR.h(a)} + ${FR.h(b)}`,fields:[ANS(fA(a,b))],hints:['자연수 부분은 그대로, 분수끼리 더해요.'],sol:`${FR.h(a)} + ${FR.h(b)} = ${FR.h(fA(a,b))}`}},
  ],
  sub1:[
    ()=>{const [a,b]=P2((a,b)=>FR.cmp(a,b)>0);return {id:uid('sub1'),tag:'계산하기',q:`계산하세요. ${FR.h(a)} − ${FR.h(b)}`,fields:[ANS(fS(a,b))],hints:['통분하여 분자끼리 빼요.'],sol:ADDSOL(a,b,'−')}},
    ()=>{const [a,b]=P2((a,b)=>FR.cmp(a,b)>0);const [t,u]=M.pick(WORD);return {id:uid('sub1'),tag:'생활 속 뺄셈',q:`${t} ${FR.h(a)} ${u} 중에서 ${FR.h(b)} ${u}를 사용했습니다. 남은 ${t}는 몇 ${u}인가요?`,fields:[ANS(fS(a,b))],hints:['처음 양에서 사용한 양을 빼요.'],sol:ADDSOL(a,b,'−')}},
    ()=>{const [a,b]=P2((a,b)=>FR.cmp(a,b)!==0);const [x,y]=FR.cmp(a,b)>0?[a,b]:[b,a];return {id:uid('sub1'),tag:'두 수의 차',q:`두 수의 차를 구하세요. ${FR.h(a)}, ${FR.h(b)}`,fields:[ANS(fS(x,y))],hints:['큰 수에서 작은 수를 빼요. 먼저 크기를 비교해요.'],sol:ADDSOL(x,y,'−')}},
    ()=>{const a=PF(2,15);const w=M.ri(1,3);return {id:uid('sub1'),tag:'자연수에서 빼기',q:`계산하세요. ${w} − ${FR.h(a)}`,fields:[ANS(fS([w,1],a))],hints:[`${w} = ${fr(w*a[1],a[1])}로 바꾸어요.`],sol:`${fr(w*a[1],a[1])} − ${FR.h(a)} = ${FR.h(fS([w,1],a))}`}},
    ()=>{const [a,b]=P2((a,b)=>FR.cmp(a,b)>0);const r=fS(a,b);return {id:uid('sub1'),tag:'어떤 수 구하기',q:`□ 안에 알맞은 수를 기약분수로 쓰세요. ${FR.h(a)} − □ = ${FR.h(r)}`,fields:[ANS(b)],hints:['□ = (처음 수) − (결과)'],sol:`□ = ${FR.h(a)} − ${FR.h(r)} = ${FR.h(b)}`}},
  ],
  sub2:[
    ()=>{const [a,b]=M2((a,b)=>noborrow(a,b)&&NI(fS(a,b)),[2,7],[1,4]);return {id:uid('sub2'),tag:'대분수의 뺄셈',q:`계산하세요. ${FR.h(a)} − ${FR.h(b)}`,fields:[ANS(fS(a,b))],hints:['자연수끼리, 분수끼리 빼요.'],sol:MIXSOL(a,b,'−')}},
    ()=>{const [a,b]=M2((a,b)=>noborrow(a,b)&&NI(fS(a,b)),[3,8],[1,3]);const [t,u]=M.pick(WORD);return {id:uid('sub2'),tag:'생활 속 뺄셈',q:`${t}가 ${FR.h(a)} ${u} 있습니다. 그중 ${FR.h(b)} ${u}를 썼다면 남은 ${t}는 몇 ${u}인가요?`,fields:[ANS(fS(a,b))],hints:['처음 양 − 쓴 양'],sol:MIXSOL(a,b,'−')}},
    ()=>{const [a,b]=M2((a,b)=>noborrow(a,b)&&NI(fS(a,b)),[2,6],[1,4]);const l=M.lcm(FR.mix(a).d,FR.mix(b).d);return {id:uid('sub2'),tag:'가분수로 계산',q:`${FR.h(a)} − ${FR.h(b)}을(를) 가분수로 나타내어 계산할 때 ${fr(a[0],a[1])} − ${fr(b[0],b[1])} = ${fr('㉠',l)} − ${fr('㉡',l)} 에서 ㉠, ㉡은?`,fields:[{label:'㉠',kind:'num',ans:a[0]*l/a[1]},{label:'㉡',kind:'num',ans:b[0]*l/b[1]}],hints:[`분모를 ${l}로 통분해요.`],sol:`${fr(a[0]*l/a[1],l)} − ${fr(b[0]*l/b[1],l)} = ${FR.h(fS(a,b))}`}},
    ()=>{const a=MX(2,7,2,10);const b=until(()=>PF(2,12),b=>b[1]!==FR.mix(a).d&&noborrow(a,b)&&NI(fS(a,b)));return {id:uid('sub2'),tag:'대분수 − 진분수',q:`계산하세요. ${FR.h(a)} − ${FR.h(b)}`,fields:[ANS(fS(a,b))],hints:['자연수 부분은 그대로, 분수끼리 빼요.'],sol:`${FR.h(a)} − ${FR.h(b)} = ${FR.h(fS(a,b))}`}},
    ()=>{const [a,b]=M2((a,b)=>noborrow(a,b)&&NI(fS(a,b)),[3,7],[1,3]);const r=fS(a,b);return {id:uid('sub2'),tag:'어떤 수 구하기',q:`어떤 수에 ${FR.h(b)}을(를) 더했더니 ${FR.h(a)}이(가) 되었습니다. 어떤 수를 구하세요.`,fields:[ANS(r)],hints:['어떤 수 = 결과 − 더한 수'],sol:MIXSOL(a,b,'−')}},
  ],
  sub3:[
    ()=>{const [a,b]=M2((a,b)=>borrow(a,b)&&NI(fS(a,b)),[2,7],[1,4]);return {id:uid('sub3'),tag:'받아내림이 있는 뺄셈',q:`계산하세요. ${FR.h(a)} − ${FR.h(b)}`,fields:[ANS(fS(a,b))],hints:['분수끼리 뺄 수 없으면 자연수에서 1을 받아내려요.'],sol:MIXSOL(a,b,'−')}},
    ()=>{const [a,b]=M2((a,b)=>borrow(a,b)&&NI(fS(a,b)),[3,8],[1,4]);const [t,u]=M.pick(WORD);return {id:uid('sub3'),tag:'생활 속 뺄셈',q:`${t}가 ${FR.h(a)} ${u} 있었는데 ${FR.h(b)} ${u}를 썼습니다. 남은 ${t}는 몇 ${u}인가요?`,fields:[ANS(fS(a,b))],hints:['받아내림에 주의해요.'],sol:MIXSOL(a,b,'−')}},
    ()=>{const w=M.ri(3,8);const b=MX(1,w-1,2,12);return {id:uid('sub3'),tag:'자연수 − 대분수',q:`계산하세요. ${w} − ${FR.h(b)}`,fields:[ANS(fS([w,1],b))],hints:[`${w} = ${w-1}과 ${fr(FR.mix(b).d,FR.mix(b).d)}`],sol:`${fr(FR.mix(b).d,FR.mix(b).d,w-1)} − ${FR.h(b)} = ${FR.h(fS([w,1],b))}`}},
    ()=>{const [a,b]=M2((a,b)=>borrow(a,b)&&NI(fS(a,b)),[2,7],[1,4],2,9);const ma=FR.mix(a),mb=FR.mix(b);const l=M.lcm(ma.d,mb.d);return {id:uid('sub3'),tag:'받아내림 해 보기',q:`${FR.h(a)} − ${FR.h(b)} = ${fr(ma.n*l/ma.d,l,ma.w)} − ${fr(mb.n*l/mb.d,l,mb.w)} = ${fr('㉡',l,'㉠')} − ${fr(mb.n*l/mb.d,l,mb.w)} 에서 ㉠, ㉡은?`,fields:[{label:'㉠',kind:'num',ans:ma.w-1},{label:'㉡',kind:'num',ans:ma.n*l/ma.d+l}],hints:[`1 = ${fr(l,l)}`],sol:`${fr(ma.n*l/ma.d+l,l,ma.w-1)} − ${fr(mb.n*l/mb.d,l,mb.w)} = ${FR.h(fS(a,b))}`}},
    ()=>{const a=MX(2,7,2,10);const b=until(()=>PF(2,12),b=>b[1]!==FR.mix(a).d&&FR.cmp([FR.mix(a).n,FR.mix(a).d],b)<0&&NI(fS(a,b)));return {id:uid('sub3'),tag:'대분수 − 진분수',q:`계산하세요. ${FR.h(a)} − ${FR.h(b)}`,fields:[ANS(fS(a,b))],hints:['분수끼리 뺄 수 없으면 1을 받아내려요.'],sol:`${FR.h(a)} − ${FR.h(b)} = ${FR.h(fS(a,b))}`}},
  ],
};
GEN.project=[GEN.add3[2],GEN.sub3[1],GEN.add2[1],GEN.sub2[1],GEN.sub1[1]];

/* ============================================================
   심화 유형 8가지
   ============================================================ */
const TYPES=[
  {no:1,title:'바르게 계산한 값 (잘못 계산)',tip:'잘못 계산한 식을 거꾸로 풀어 어떤 수를 먼저 구해요. 더해야 할 것을 뺐다면: 어떤 수 = (잘못 계산한 값) + (뺀 수). 그다음 바르게 계산해요.',
    main:{q:`어떤 수에 ${fr(1,4,2)}을 더해야 할 것을 잘못하여 뺐더니 ${fr(5,6,4)}가 되었습니다. 바르게 계산한 값을 구하세요.`,
      steps:[{p:`어떤 수 = 4 5/6 + 2 1/4. 어떤 수의 자연수 부분은?`,ans:7},{p:'어떤 수 = 7 □/12 에서 □는?',ans:1},{p:'바르게 계산한 값 = 7 1/12 + 2 1/4 = 9 □/3 에서 □는?',ans:1}]},
    gen:()=>{const [k,w]=M2((a,b)=>FR.cmp(a,b)>0&&NI(fA(a,b))&&NI(fS(a,b)),[1,3],[2,5]);const x=fA(w,k);const r=fA(x,k);if(!NI(r)||!NI(x))return TYPES[0].gen();return {q:`어떤 수에 ${FR.h(k)}을(를) 더해야 할 것을 잘못하여 뺐더니 ${FR.h(w)}이(가) 되었습니다. 바르게 계산한 값을 구하세요.`,fields:[ANS(r)],hints:['어떤 수 = (잘못 계산한 값) + (뺀 수)','그 수에 다시 더해요.'],sol:`어떤 수 = ${FR.h(w)} + ${FR.h(k)} = ${FR.h(x)} ➜ ${FR.h(x)} + ${FR.h(k)} = ${FR.h(r)}`}},
    gen2:()=>{const [w,k]=M2((a,b)=>FR.cmp(a,b)>0&&NI(fS(a,b))&&NI(fS(fS(a,b),b))&&FR.cmp(fS(a,b),b)>0,[4,8],[1,2]);const x=fS(w,k);const r=fS(x,k);return {q:`어떤 수에서 ${FR.h(k)}을(를) 빼야 할 것을 잘못하여 더했더니 ${FR.h(w)}이(가) 되었습니다. 바르게 계산한 값을 구하세요.`,fields:[ANS(r)],hints:['어떤 수 = (잘못 계산한 값) − (더한 수)'],sol:`어떤 수 = ${FR.h(w)} − ${FR.h(k)} = ${FR.h(x)} ➜ ${FR.h(x)} − ${FR.h(k)} = ${FR.h(r)}`}}},
  {no:2,title:'□ 안에 들어갈 수 있는 자연수',tip:'식의 알 수 있는 부분을 먼저 계산해서 □가 있는 분수의 범위를 구해요. 그다음 분모를 같게 하여 분자의 범위를 찾아요.',
    main:{q:`${fr(1,3,1)} < ${fr(3,4,1)} − ${fr('□',12)} < ${fr(2,3,1)} 에서 □ 안에 들어갈 수 있는 자연수는 몇 개인가요?`,
      steps:[{p:'1 3/4 = 1 □/12 에서 □는?',ans:9},{p:'1 1/3 = 1 □/12 에서 □는?',ans:4},{p:'1 2/3 = 1 □/12 에서 □는?',ans:8},{p:'9 − □ 가 4보다 크고 8보다 작아요. □가 될 수 있는 자연수의 개수는?',ans:3,unit:'개'}]},
    gen:()=>{const d=M.pick([6,8,10,12]);const lo=M.ri(1,Math.floor(d/2)),hi=lo+M.ri(3,Math.min(6,d-lo-1));const base=M.ri(0,lo-1);const xs=[];for(let x=1;x<d;x++){if(base+x>lo&&base+x<hi)xs.push(x)}
      const [L1,H1]=[FR.red(lo,d),FR.red(hi,d)];const B=FR.red(base,d);return {q:`${base?FR.h(B)+' + ':''}${fr('□',d)} 가 ${FR.h(L1)}보다 크고 ${FR.h(H1)}보다 작을 때 □ 안에 들어갈 수 있는 자연수를 모두 쓰세요.`,fields:[{kind:'set',ans:xs}],hints:[`모두 분모가 ${d}인 분수로 바꾸어요.`],sol:`분모 ${d}: ${base?base+' + □':'□'}가 ${lo}보다 크고 ${hi}보다 작아요 ➜ □ = ${fmt(xs)}`}},
    gen2:()=>{const d=M.pick([6,8,9,10,12]);const w=M.ri(1,3);const a=M.ri(1,d-2);const lo=M.ri(a+1,d-1);const hi=lo+M.ri(2,4);const xs=[];for(let x=1;x<d;x++){if(a+x>lo&&a+x<hi)xs.push(x)}if(!xs.length)return TYPES[1].gen();
      return {q:`${fr(a,d,w)} + ${fr('□',d)} 가 ${FR.h(FR.red(w*d+lo,d))}보다 크고 ${FR.h(FR.red(w*d+hi,d))}보다 작을 때, □ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:xs.length,unit:'개'}],hints:['자연수 부분이 같도록 분모를 '+d+'로 맞춰요.'],sol:`${a}+□ 가 ${lo}보다 크고 ${hi}보다 작아요 ➜ □ = ${fmt(xs)} ➜ ${xs.length}개`}}},
  {no:3,title:'수 카드로 만든 대분수의 합과 차',tip:'가장 큰 대분수: 가장 큰 수를 자연수로, 나머지 두 수로 진분수를 만들어요. 가장 작은 대분수: 가장 작은 수를 자연수로!',
    main:{q:'수 카드 2, 5, 7 중 3장을 모두 한 번씩 사용하여 만들 수 있는 가장 큰 대분수와 가장 작은 대분수의 합을 구하세요.',
      steps:[{p:'가장 큰 대분수 7 □/5 에서 □는?',ans:2},{p:'가장 작은 대분수 2 □/7 에서 □는?',ans:5},{p:'7 2/5 + 2 5/7 = 10 □/35 에서 □는?',ans:4}]},
    gen:()=>{const cs=M.shuffle([2,3,4,5,6,7,8,9]).slice(0,3).sort((a,b)=>a-b);const [x,y,z]=cs;const B=FR.imp(z,x,y),S0=FR.imp(x,y,z);const r=fA(B,S0);if(!NI(r))return TYPES[2].gen();
      return {q:`수 카드 ${M.shuffle(cs).join(', ')}를 모두 한 번씩 사용하여 대분수를 만들려고 합니다. 만들 수 있는 가장 큰 대분수와 가장 작은 대분수의 합을 구하세요.`,fields:[ANS(r)],hints:['가장 큰 수를 자연수 자리에!','진분수 부분은 분자 < 분모'],sol:`가장 큰 대분수 ${fr(x,y,z)}, 가장 작은 대분수 ${fr(y,z,x)} ➜ ${FR.h(r)}`}},
    gen2:()=>{const cs=M.shuffle([2,3,4,5,6,7,8,9]).slice(0,3).sort((a,b)=>a-b);const [x,y,z]=cs;const B=FR.imp(z,x,y),S0=FR.imp(x,y,z);const r=fS(B,S0);if(!NI(r))return TYPES[2].gen2();
      return {q:`수 카드 ${M.shuffle(cs).join(', ')}를 모두 한 번씩 사용하여 대분수를 만들려고 합니다. 만들 수 있는 가장 큰 대분수와 가장 작은 대분수의 차를 구하세요.`,fields:[ANS(r)],hints:['가장 큰 대분수 − 가장 작은 대분수'],sol:`${fr(x,y,z)} − ${fr(y,z,x)} = ${FR.h(r)}`}}},
  {no:4,title:'겹치게 이어 붙인 길이',tip:'겹치게 이어 붙인 전체 길이 = (각 길이의 합) − (겹친 길이의 합). 겹친 곳은 (장수 − 1)군데예요.',
    main:{q:`길이가 ${fr(3,4,2)} m인 색 테이프 3장을 ${fr(1,6)} m씩 겹치게 이어 붙였습니다. 전체 길이는 몇 m인가요?`,
      steps:[{p:'겹친 곳은 몇 군데?',ans:2},{p:'세 장 길이의 합 2 3/4 × 3 = 8 □/4 에서 □는?',ans:1},{p:'답: 8 1/4 − 2/6 = 7 □/12 에서 □는?',ans:11}]},
    gen:()=>{const [a,b]=M2((a,b)=>NI(fS(fA(a,b),[1,1]))&&true,[2,5],[1,4]);const o=until(()=>PF(3,10),o=>FR.cmp(o,[1,1])<0&&o[1]!==FR.mix(a).d);const r=fS(fA(a,b),o);if(!NI(r))return TYPES[3].gen();
      return {q:`길이가 ${FR.h(a)} m인 끈과 ${FR.h(b)} m인 끈을 ${FR.h(o)} m 겹치게 묶었습니다. 묶은 끈의 전체 길이는 몇 m인가요?`,fields:[ANS(r)],hints:['두 길이를 더한 다음 겹친 만큼 빼요.'],sol:`${FR.h(a)} + ${FR.h(b)} − ${FR.h(o)} = ${FR.h(r)}`}},
    gen2:()=>{const a=MX(1,3,2,6);const n=M.ri(3,4);const o=until(()=>PF(3,8),o=>FR.cmp(o,[1,2])<0);let tot=[0,1];for(let i=0;i<n;i++)tot=fA(tot,a);for(let i=0;i<n-1;i++)tot=fS(tot,o);if(!NI(tot))return TYPES[3].gen2();
      return {q:`길이가 ${FR.h(a)} m인 색 테이프 ${n}장을 ${FR.h(o)} m씩 겹치게 한 줄로 이어 붙였습니다. 전체 길이는 몇 m인가요?`,fields:[ANS(tot)],hints:[`겹친 곳은 ${n-1}군데예요.`],sol:`${FR.h(a)}×${n} − ${FR.h(o)}×${n-1} = ${FR.h(tot)}`}}},
  {no:5,title:'계산 결과가 가장 크게(작게)',tip:'□ − □ + □ 가 가장 크려면 빼는 수는 가장 작게, 나머지는 크게! 가장 작게 만들 때는 반대로 해요.',
    main:{q:`세 분수 ${fr(7,12,2)}, ${fr(7,10,1)}, ${fr(5,9,1)} 중 서로 다른 두 수의 차가 가장 크게 되도록 할 때 그 차를 구하세요.`,
      steps:[{p:'가장 큰 수의 자연수 부분은?',ans:2},{p:'가장 작은 수는 1 5/9와 1 7/10 중 1 5/9 예요. 2 7/12 − 1 5/9 = 1 □/36 에서 □는?',ans:1}]},
    gen:()=>{let fs;do{fs=[MX(1,3,3,12),MX(1,3,3,12),MX(1,3,3,12)]}while(new Set(fs.map(FR.val)).size<3);const s=[...fs].sort((x,y)=>FR.cmp(x,y));const r=fA(fS(s[2],s[0]),s[1]);if(!NI(r))return TYPES[4].gen();
      return {q:`세 분수 ${fs.map(FR.h).join(', ')}를 □ − □ + □ 의 □ 안에 한 번씩 써넣어 계산 결과가 가장 크게 되도록 할 때, 그 결과를 구하세요.`,fields:[ANS(r)],hints:['빼는 수가 가장 작아야 해요.'],sol:`빼는 수는 가장 작은 ${FR.h(s[0])} ➜ ${FR.h(s[2])} − ${FR.h(s[0])} + ${FR.h(s[1])} = ${FR.h(r)}`}},
    gen2:()=>{let fs;do{fs=[MX(1,4,3,12),MX(1,4,3,12),MX(1,4,3,12)]}while(new Set(fs.map(FR.val)).size<3);const s=[...fs].sort((x,y)=>FR.cmp(x,y));const r=fS(s[2],s[0]);if(!NI(r))return TYPES[4].gen2();
      return {q:`세 분수 ${fs.map(FR.h).join(', ')} 중 두 수를 골라 차가 가장 크게 되도록 할 때 그 차를 구하세요.`,fields:[ANS(r)],hints:['가장 큰 수 − 가장 작은 수'],sol:`${FR.h(s[2])} − ${FR.h(s[0])} = ${FR.h(r)}`}}},
  {no:6,title:'전체를 1로 보기',tip:'전체 일의 양이나 전체 양을 1로 생각해요. 여러 부분을 더한 나머지는 1에서 빼요.',
    main:{q:`케이크를 지아는 전체의 ${fr(1,4)}, 민재는 전체의 ${fr(1,3)}만큼 먹었습니다. 남은 케이크는 전체의 몇 분의 몇인가요?`,
      steps:[{p:'두 사람이 먹은 양 1/4 + 1/3 = □/12 에서 □는?',ans:7},{p:'남은 양 1 − 7/12 = □/12 에서 □는?',ans:5}]},
    gen:()=>{const [a,b]=P2(small,3,10);const r=fS([1,1],fA(a,b));if(!NI(r))return TYPES[5].gen();const [p1,p2]=M.shuffle(NAMES);
      return {q:`책 한 권을 첫째 날에는 전체의 ${FR.h(a)}, 둘째 날에는 전체의 ${FR.h(b)}만큼 읽었습니다. 남은 부분은 전체의 몇 분의 몇인가요?`,fields:[ANS(r)],hints:['전체를 1로 생각해요.'],sol:`1 − (${FR.h(a)} + ${FR.h(b)}) = 1 − ${FR.h(fA(a,b))} = ${FR.h(r)}`}},
    gen2:()=>{let a,b,c;do{a=PF(3,8);b=PF(3,8);c=PF(3,8)}while(!(FR.val(fA(fA(a,b),c))<1)||!NI(fS([1,1],fA(fA(a,b),c)))||new Set([a[1],b[1],c[1]]).size<2);const r=fS([1,1],fA(fA(a,b),c));
      return {q:`어떤 밭의 ${FR.h(a)}에는 상추를, ${FR.h(b)}에는 고추를, ${FR.h(c)}에는 오이를 심었습니다. 아무것도 심지 않은 부분은 밭 전체의 몇 분의 몇인가요?`,fields:[ANS(r)],hints:['세 분수의 합을 1에서 빼요.'],sol:`1 − ${FR.h(fA(fA(a,b),c))} = ${FR.h(r)}`}}},
  {no:7,title:'합과 차로 두 수 구하기',tip:'(합 + 차) ÷ 2 = 큰 수 라는 걸 분수로는 이렇게 생각해요: 큰 수 = 작은 수 + 차, 그래서 작은 수 두 개 = 합 − 차. 작은 수 두 개가 같으니 반으로 나누어요.',
    main:{q:`합이 ${fr(5,8,3)}이고 차가 ${fr(3,8,1)}인 두 분수가 있습니다. 큰 분수를 구하려고 합니다.`,
      steps:[{p:'합 − 차 = 3 5/8 − 1 3/8 = 2 □/4 에서 □는? (기약분수로)',ans:1},{p:'작은 수는 2 1/4의 반: 9/4의 반 = □/8 에서 □는?',ans:9},{p:'큰 수 = 9/8 + 1 3/8 = 2 □/2 에서 □는?',ans:1}]},
    gen:()=>{const a=MX(1,3,2,9),b=until(()=>PF(2,9),b=>b[1]!==FR.mix(a).d);const big0=fA(a,b);const s=fA(big0,a);const d=fS(big0,a);if(!NI(s)||!NI(d)||!NI(big0))return TYPES[6].gen();
      return {q:`합이 ${FR.h(s)}이고 차가 ${FR.h(d)}인 두 분수가 있습니다. 두 분수 중 큰 분수를 구하세요.`,fields:[ANS(big0)],hints:['작은 수 두 개 = 합 − 차','작은 수를 구해 차를 더해요.'],sol:`작은 수 = (${FR.h(s)} − ${FR.h(d)})의 반 = ${FR.h(a)}, 큰 수 = ${FR.h(a)} + ${FR.h(d)} = ${FR.h(big0)}`}},
    gen2:()=>{const a=MX(1,3,2,9),b=until(()=>PF(2,9),b=>b[1]!==FR.mix(a).d);const big0=fA(a,b);const s=fA(big0,a);const d=fS(big0,a);if(!NI(s)||!NI(d)||!NI(a))return TYPES[6].gen2();
      return {q:`합이 ${FR.h(s)}이고 차가 ${FR.h(d)}인 두 분수가 있습니다. 두 분수 중 작은 분수를 구하세요.`,fields:[ANS(a)],hints:['작은 수 두 개 = 합 − 차'],sol:`${FR.h(s)} − ${FR.h(d)} = ${FR.h(fS(s,d))} ➜ 반은 ${FR.h(a)}`}}},
  {no:8,title:'분과 시간, 단위분수',tip:'1시간 = 60분이니까 20분 = 20/60시간 = 1/3시간. 분을 시간으로 바꿀 때는 분모를 60으로 놓고 약분해요.',
    main:{q:`예린이는 45분 동안 피아노를 치고 ${fr(5,6)}시간 동안 책을 읽었습니다. 모두 몇 시간인지 분수로 나타내세요.`,
      steps:[{p:'45분 = 45/60시간 = □/4시간 에서 □는?',ans:3},{p:'3/4 + 5/6 = 1 □/12 에서 □는?',ans:7}]},
    gen:()=>{const m=M.pick([10,12,15,20,24,25,30,35,36,40,45,48,50]);const b=PF(2,6);const t=FR.red(m,60);const r=fA(t,b);if(!NI(r)||t[1]===b[1])return TYPES[7].gen();
      return {q:`${m}분 동안 운동을 하고 ${FR.h(b)}시간 동안 숙제를 했습니다. 모두 몇 시간인지 기약분수로 나타내세요.`,fields:[ANS(r)],hints:[`${m}분 = ${fr(m,60)}시간`],sol:`${fr(m,60)} = ${FR.h(t)} ➜ ${FR.h(t)} + ${FR.h(b)} = ${FR.h(r)}`}},
    gen2:()=>{const c=M.pick([[1,2,3],[1,3,4],[1,4,5],[1,2,5],[1,3,5],[1,2,7],[1,4,6]]);const r=c.reduce((s,x)=>fA(s,[1,x]),[0,1]);
      return {q:`${FR.h(r)}을(를) 분모가 서로 다른 단위분수 3개의 합으로 나타냈습니다. ${fr(1,'㉠')} + ${fr(1,'㉡')} + ${fr(1,'㉢')} (㉠ < ㉡ < ㉢) 에서 ㉠, ㉡, ㉢은?`,fields:[{label:'㉠',kind:'num',ans:c[0]},{label:'㉡',kind:'num',ans:c[1]},{label:'㉢',kind:'num',ans:c[2]}],hints:['가장 큰 단위분수부터 빼 보세요.',`${FR.h(r)}보다 작은 단위분수 중 가장 큰 것은?`],sol:c.map(x=>FR.h([1,x])).join(' + ')+` = ${FR.h(r)}`}}},
];

/* ============================================================
   최상위 도전 (최상위 수학 5단원 LEVEL UP TEST·HIGH LEVEL 유형을 숫자와 상황을 바꾸어 새로 만듦)
   ============================================================ */
const TOP=[
  {q:`어떤 수에 ${fr(2,3,1)}을 더해야 할 것을 잘못하여 뺐더니 ${fr(3,4,5)}가 되었습니다. 바르게 계산한 값을 구하세요.`,fields:[ANS([109,12])],hints:['어떤 수 = 5 3/4 + 1 2/3','다시 1 2/3을 더해요.'],sol:`어떤 수 = ${fr(5,12,7)} ➜ ${fr(5,12,7)} + ${fr(2,3,1)} = ${fr(1,12,9)}`},
  {q:`전기 자동차를 오전에 1시간 24분 동안 충전하고, 오후에는 오전보다 ${fr(3,4,1)}시간 더 오래 충전했습니다. 오늘 충전한 시간은 모두 몇 시간인가요?`,fields:[ANS([91,20])],hints:['1시간 24분 = 1 24/60시간 = 1 2/5시간','오후 = 1 2/5 + 1 3/4'],sol:`오전 ${fr(2,5,1)}, 오후 ${fr(2,5,1)} + ${fr(3,4,1)} = ${fr(3,20,3)} ➜ 합 ${fr(2,5,1)} + ${fr(3,20,3)} = ${fr(11,20,4)}`},
  {q:`길이가 ${fr(1,6,7)} cm, ${fr(5,12,8)} cm인 직사각형 2개를 겹치게 이어 붙였더니 전체 길이가 ${fr(3,4,14)} cm가 되었습니다. 겹친 부분의 길이는 몇 cm인가요?`,fields:[ANS([5,6])],hints:['겹친 길이 = (두 길이의 합) − (전체 길이)'],sol:`${fr(1,6,7)} + ${fr(5,12,8)} = ${fr(7,12,15)} ➜ ${fr(7,12,15)} − ${fr(9,12,14)} = ${fr(19,12,14)} − ${fr(9,12,14)} = ${fr(10,12)} = ${fr(5,6)}`},
  {q:`□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?<div class="cond">${fr(1,3,1)} &lt; ${fr(1,4,1)} + ${fr('□',12)} &lt; ${fr(5,6,1)}</div>`,fields:[{kind:'num',ans:5,unit:'개'}],hints:['모두 분모 12로: 1 4/12 < 1 (3+□)/12 < 1 10/12'],sol:'4 < 3+□ < 10 ➜ □ = 2, 3, 4, 5, 6 ➜ 5개'},
  {q:`세 분수 ${fr(5,8,3)}, ${fr(4,9,1)}, ${fr(2,3,2)} 중 세 수를 □ − □ + □ 에 한 번씩 써넣어 계산 결과가 가장 크게 되도록 할 때, 그 값을 구하세요.`,fields:[ANS([349,72])],hints:['빼는 수가 가장 작아야 해요 ➜ 1 4/9','3 5/8 + 2 2/3 − 1 4/9'],sol:`${fr(5,8,3)} − ${fr(4,9,1)} + ${fr(2,3,2)} = ${fr(61,72,4)}`},
  {q:`가로에 있는 세 수의 합과 세로에 있는 세 수의 합이 같습니다. 가운데 칸은 두 줄이 함께 써요. ㉠에 알맞은 기약분수를 구하세요.<div class="cond">가로: ${fr(1,4,2)}, ㉠, (가운데) &nbsp;&nbsp; 세로: ${fr(2,3,1)}, (가운데), ${fr(5,6,1)}</div>`,fields:[ANS([5,4])],hints:['가운데 칸은 양쪽 합에 똑같이 들어가니 비교할 때 빼요.','2 1/4 + ㉠ = 1 2/3 + 1 5/6'],sol:`㉠ = ${fr(2,3,1)} + ${fr(5,6,1)} − ${fr(1,4,2)} = ${fr(1,2,3)} − ${fr(1,4,2)} = ${fr(1,4,1)}`},
  {q:`가◆나 = (가 + 나) − (가 − 나) 라고 약속할 때, ${fr(7,10,4)} ◆ ${fr(3,4,1)}을 구하세요.`,fields:[ANS([7,2])],hints:['(가+나) − (가−나) = 나 + 나'],sol:`= ${fr(3,4,1)} + ${fr(3,4,1)} = ${fr(1,2,3)}`},
  {q:`합이 ${fr(1,6,4)}이고 차가 ${fr(1,2,1)}인 두 기약분수 중 큰 수를 구하세요.`,fields:[ANS([17,6])],hints:['작은 수 두 개 = 4 1/6 − 1 1/2 = 2 2/3','작은 수 = 1 1/3'],sol:`작은 수 ${fr(1,3,1)}, 큰 수 ${fr(1,3,1)} + ${fr(1,2,1)} = ${fr(5,6,2)}`},
  {q:`㉮ 병에는 꿀이 ${fr(1,4,6)} kg 들어 있습니다. ㉮ 병에서 ㉯ 병으로 꿀을 ${fr(2,3,1)} kg 옮겼더니 두 병의 꿀의 양이 같아졌습니다. 처음 ㉯ 병에 들어 있던 꿀은 몇 kg인가요?`,fields:[ANS([35,12])],hints:['옮긴 뒤 ㉮ 병 = 6 1/4 − 1 2/3','㉯ 병도 그만큼이 되었어요.'],sol:`옮긴 뒤 ㉮ = ${fr(7,12,4)} ➜ 처음 ㉯ = ${fr(7,12,4)} − ${fr(2,3,1)} = ${fr(11,12,2)}`},
  {q:`${fr(7,24)}을(를) 분모가 서로 다른 단위분수 2개의 합으로 나타내려고 합니다. ${fr(1,'㉠')} + ${fr(1,'㉡')} (㉠ &lt; ㉡) 에서 ㉠과 ㉡은? (㉠이 가장 작은 경우)`,fields:[{label:'㉠',kind:'num',ans:4},{label:'㉡',kind:'num',ans:24}],hints:['7/24보다 작은 단위분수 중 가장 큰 것은 1/4','7/24 − 1/4 = ?'],sol:`${fr(7,24)} − ${fr(1,4)} = ${fr(1,24)} ➜ ㉠=4, ㉡=24`},
  {q:'빈 물통을 가득 채우는 데 ㉮ 수도로만 하면 12시간, ㉯ 수도로만 하면 6시간이 걸리고, 가득 찬 물을 ㉰ 배수구로 모두 빼는 데 20시간이 걸립니다. 배수구를 연 채 두 수도로 함께 채운다면 몇 시간이 걸릴까요?',fields:[{kind:'num',ans:5,unit:'시간'}],hints:['1시간에: ㉮ 1/12, ㉯ 1/6, ㉰ 1/20만큼','1/12 + 1/6 − 1/20 = ?'],sol:`1시간에 ${fr(5,60)} + ${fr(10,60)} − ${fr(3,60)} = ${fr(12,60)} = ${fr(1,5)} ➜ 5시간`},
  {q:`큰 직사각형 모양 종이(가로 ${fr(5,12,8)} cm, 세로 ${fr(7,10,6)} cm)의 오른쪽 변 가운데에서 직사각형 조각을 잘라 냈습니다. 남은 도형의 둘레가 ${fr(1,6,34)} cm일 때 잘라 낸 조각의 가로(안쪽으로 들어간 깊이)는 몇 cm인가요?`,fields:[ANS([59,30])],hints:['잘라 내도 위아래로 옮긴 변은 그대로, 안쪽 깊이만큼 2번 더 생겨요.','처음 직사각형 둘레 = (8 5/12 + 6 7/10) × 2'],sol:`처음 둘레 = ${fr(7,60,15)}×2 = ${fr(7,30,30)} ➜ 늘어난 길이 ${fr(1,6,34)} − ${fr(7,30,30)} = ${fr(14,15,3)} ➜ 깊이는 그 반 ${fr(29,30,1)}`},
  {q:`창고의 콩을 4일 동안 팔았습니다. 첫째 날 전체의 ${fr(1,4)}, 둘째 날 ${fr(1,6)}, 셋째 날 ${fr(1,8)}, 넷째 날 ${fr(1,12)}를 팔았더니 남은 콩이 90 kg이었습니다. 처음 창고에 있던 콩은 몇 kg인가요?`,fields:[{kind:'num',ans:240,unit:'kg'}],hints:['판 양 = 6/24 + 4/24 + 3/24 + 2/24 = 15/24','남은 양은 전체의 9/24 = 3/8'],sol:`남은 부분 ${fr(3,8)}이 90 kg ➜ ${fr(1,8)}은 30 kg ➜ 전체 240 kg`},
  {q:`보기와 같은 방법으로 계산하세요.<div class="cond">보기: ${fr(1,6)} = ${fr(1,'2×3')} = ${fr(1,2)} − ${fr(1,3)}</div>${fr(1,6)} + ${fr(1,12)} + ${fr(1,20)} + ${fr(1,30)} + ${fr(1,42)}`,fields:[ANS([5,14])],hints:['1/12 = 1/3 − 1/4, 1/20 = 1/4 − 1/5 …','중간이 모두 지워져요.'],sol:`${fr(1,2)} − ${fr(1,7)} = ${fr(5,14)}`},
  {q:`긴 나무 막대를 똑같이 5도막으로 자르려고 합니다. 한 번 자르는 데 ${fr(1,3,1)}분이 걸리고, 한 번 자른 뒤에는 ${fr(1,2)}분씩 쉽니다. 모두 자르는 데 걸리는 시간은 몇 분 몇 초인가요? (마지막에 자른 뒤에는 쉬지 않아요)`,fields:[{label:'분',kind:'num',ans:6},{label:'초',kind:'num',ans:50}],hints:['자르는 횟수 4번, 쉬는 횟수 3번','4×1 1/3 + 3×1/2'],sol:`${fr(1,3,5)} + ${fr(1,2,1)} = ${fr(5,6,6)}분 = 6분 50초`},
  {q:`다음을 만족하는 세 단위분수 ㉠, ㉡, ㉢의 합을 구하세요.<div class="cond">㉠ + ㉡ = ${fr(3,4)}, &nbsp; ㉡ + ㉢ = ${fr(7,12)}, &nbsp; ㉢ + ㉠ = ${fr(5,6)}</div>`,fields:[ANS([13,12])],hints:['세 식을 모두 더하면 (㉠+㉡+㉢)의 2배','3/4 + 7/12 + 5/6 = 2 1/6'],sol:`(${fr(9,12)} + ${fr(7,12)} + ${fr(10,12)}) 의 반 = ${fr(26,12)}의 반 = ${fr(13,12)} = ${fr(1,12,1)} (㉠=1/2, ㉡=1/4, ㉢=1/3)`},
  {q:`규칙에 따라 늘어놓은 분수의 합을 구하세요.<div class="cond">${fr(1,2)} + ${fr(1,3)} + ${fr(2,3)} + ${fr(1,4)} + ${fr(2,4)} + ${fr(3,4)} + … + ${fr(1,7)} + … + ${fr(6,7)}</div>`,fields:[ANS([21,2])],hints:['분모가 같은 것끼리 묶어 보세요.','분모 n인 것의 합 = (n−1)/2'],sol:'1/2 + 1 + 3/2 + 2 + 5/2 + 3 = 10 1/2'},
];

/* ============================================================
   서술형 (서술형·논술형 평가 유형, 숫자와 상황을 바꿈)
   ============================================================ */
const ESSAY=[
  {title:'분을 시간으로 바꾸어 더하기',q:`예린이는 20분 동안 점심을 먹고 ${fr(3,4)}시간 동안 책을 읽었습니다. 점심을 먹고 책을 읽은 시간은 모두 몇 시간인지 분수로 나타내려고 합니다.`,
    steps:[{p:'20분은 1시간(60분)의 몇 분의 몇? 분모를 쓰세요 (기약분수)',num:3,pt:2},{p:'알맞은 식은?',choice:['1/3 + 3/4','1/3 − 3/4','20 + 3/4'],ans:0,pt:1},{p:'모두 1 □/12 시간 에서 □는?',num:1,pt:2}],
    model:'20분 = 20/60시간 = 1/3시간입니다. 1/3 + 3/4 = 4/12 + 9/12 = 13/12 = 1 1/12(시간)입니다.'},
  {title:'수 카드로 만든 대분수의 합',q:'수 카드 3, 4, 7 중 3장을 모두 한 번씩 사용하여 만들 수 있는 가장 큰 대분수와 가장 작은 대분수의 합을 구하려고 합니다.',
    steps:[{p:'가장 큰 대분수는?',choice:['7 3/4','7 4/3','4 3/7'],ans:0,pt:2},{p:'가장 작은 대분수는?',choice:['3 4/7','3 7/4','4 3/7'],ans:0,pt:2},{p:'합 11 □/28 에서 □는?',num:9,pt:2}],
    model:'가장 큰 대분수는 7 3/4, 가장 작은 대분수는 3 4/7입니다. 7 3/4 + 3 4/7 = 7 21/28 + 3 16/28 = 10 37/28 = 11 9/28입니다.'},
  {title:'누가 얼마나 더 작은 분수를 만들었나',q:'주사위를 두 번 던져 나온 수로 진분수를 만들었습니다. 지훈이는 2와 5가 나왔고, 예은이는 3과 4가 나왔습니다. 누가 얼마나 더 작은 분수를 만들었는지 구하려고 합니다.',
    steps:[{p:'두 사람이 만든 진분수는?',choice:['2/5, 3/4','5/2, 4/3','2/5, 4/3'],ans:0,pt:2},{p:'더 작은 분수를 만든 사람은?',choice:['지훈','예은'],ans:0,pt:2},{p:'차 3/4 − 2/5 = □/20 에서 □는?',num:7,pt:2}],
    model:'지훈이는 2/5, 예은이는 3/4를 만들었습니다. 2/5 = 8/20, 3/4 = 15/20이므로 지훈이가 15/20 − 8/20 = 7/20만큼 더 작은 분수를 만들었습니다.'},
  {title:'잘못 더한 계산 바로잡기',q:`${fr(5,6,3)}에서 어떤 수를 빼야 하는데 잘못하여 더하였더니 ${fr(1,4,5)}가 되었습니다. 바르게 계산한 값을 구하려고 합니다.`,
    steps:[{p:'어떤 수 = 5 1/4 − 3 5/6 = 1 □/12 에서 □는?',num:5,pt:2},{p:'바르게 계산한 식은?',choice:['3 5/6 − 1 5/12','3 5/6 + 1 5/12','5 1/4 − 1 5/12'],ans:0,pt:2},{p:'바르게 계산한 값 2 □/12 에서 □는?',num:5,pt:2}],
    model:'어떤 수 = 5 1/4 − 3 5/6 = 5 3/12 − 3 10/12 = 4 15/12 − 3 10/12 = 1 5/12입니다. 바르게 계산하면 3 5/6 − 1 5/12 = 3 10/12 − 1 5/12 = 2 5/12입니다.'},
  {title:'물감을 누가 더 많이 만들었나',q:`준우는 노란색 물감 ${fr(3,4,1)} g과 파란색 물감 ${fr(2,5,1)} g을 섞어 초록색 물감을 만들었고, 태리는 초록색 물감 ${fr(9,10,2)} g을 만들었습니다. 누가 몇 g 더 많이 만들었는지 구하려고 합니다.`,
    steps:[{p:'준우가 만든 물감 3 □/20 g 에서 □는?',num:3,pt:2},{p:'더 많이 만든 사람은?',choice:['준우','태리'],ans:0,pt:2},{p:'차 3 3/20 − 2 9/10 = □/20 에서 □는?',num:5,pt:2}],
    model:'준우: 1 3/4 + 1 2/5 = 1 15/20 + 1 8/20 = 3 3/20(g)입니다. 3 3/20 > 2 18/20이므로 준우가 3 3/20 − 2 18/20 = 2 23/20 − 2 18/20 = 5/20 = 1/4(g) 더 많이 만들었습니다.'},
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
    const model=h('div',{class:'solbox',html:`<b class="jua">모범 풀이</b><br>${E.model}<br><br><b class="jua">스스로 점검</b><br>☐ 통분한 과정과 받아올림·받아내림을 식으로 썼나요? 답을 기약분수(대분수)로 썼나요?<br>☐ 계산 과정이 보이나요?<br>☐ 답에 단위를 붙였나요?`});
    c.append(h('div',{class:'jua',style:'margin-top:10px'},'✏️ 나의 풀이 쓰기'),ta,h('div',{class:'acts'},h('button',{class:'btn ghost small',onclick:()=>{model.style.display='block'}},'모범 풀이와 비교하기')),model);
    app.append(c);
  });
}

/* ============================================================
   발견 노트
   ============================================================ */
function renderNotes(){
  app.append(h('section',{class:'lesson-head',style:'--c:var(--sun)'},h('div',{class:'kicker'},'발견 노트'),h('h1',{},'내가 찾은 규칙 모아 보기'),h('p',{},'탐구하며 쓴 글이 모여 있어요. 친구나 선생님께 보여 주고 이야기 나눠 보세요.')));
  const labels={"add1-1": "1단계 진분수의 덧셈", "add2-1": "2단계 합이 1보다 큰 덧셈", "add3-1": "3단계 대분수의 덧셈", "sub1-1": "4단계 진분수의 뺄셈", "sub2-1": "5단계 대분수의 뺄셈", "sub3-1": "6단계 받아내림", "project-1": "7단계 해결 방법", "project-2": "7단계 내가 만든 문제"};
  ESSAY.forEach((E,i)=>labels['essay-'+i]='서술형 '+(i+1)+' · '+E.title);
  let any=false;const all=[];
  Object.entries(labels).forEach(([k,lab])=>{const v=(S.notes[k]||'').trim();if(v){any=true;all.push(`[${lab}]\n${v}`);app.append(h('div',{class:'q-box'},h('b',{},lab),h('div',{style:'white-space:pre-wrap'},v)))}});
  if(!any) app.append(h('div',{class:'card'},'아직 쓴 발견이 없어요. 탐구 활동의 ✏️ 칸에 생각을 써 보세요!'));
  else{const fb=h('span',{class:'small'});app.append(h('div',{class:'row',style:'margin-top:12px'},h('button',{class:'btn',onclick:()=>{navigator.clipboard.writeText(all.join('\n\n')).then(()=>fb.textContent='복사했어요! 학습지나 패들렛에 붙여 넣으세요.').catch(()=>fb.textContent='복사가 막혀 있어요. 직접 선택해서 복사해 주세요.')}},'📋 노트 전체 복사'),fb))}
  app.append(h('div',{class:'row',style:'margin-top:24px'},h('button',{class:'btn ghost small',onclick:(e)=>{if(e.target.dataset.c){S={explore:{},concept:{},solved:{},notes:{},__reset:Date.now()};save();route()}else{e.target.dataset.c=1;e.target.textContent='정말 지울까요? 한 번 더 누르세요'}}},'기록 모두 지우기')));
}

updateWho();ensureStudent(route);flushLog();
