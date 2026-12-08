/* ============================================================
   5-1 4단원 약분과 통분 — 단원 구성
   (2022 개정 교과서 「3. 약분과 통분」 51~70쪽 · 익힘 35~48쪽의 흐름을 따르고,
    문제는 숫자와 상황을 바꾸어 새로 만들었어요)
   ============================================================ */
const LESSONS=[
  {key:'same',no:1,title:'크기가 같은 분수',sub:'분수 막대를 색칠해 크기가 같은 분수를 만들어요',color:'var(--coral)',page:'교과서 54~55쪽 · 익힘 36~37쪽'},
  {key:'reduce',no:2,title:'약분과 기약분수',sub:'빗물 저금통의 분수를 더 간단하게',color:'var(--sky)',page:'교과서 56~57쪽 · 익힘 38~39쪽'},
  {key:'common',no:3,title:'통분',sub:'꽃밭을 나누려면 분모를 같게!',color:'var(--mint)',page:'교과서 58~59쪽 · 익힘 40~41쪽'},
  {key:'compare',no:4,title:'분수의 크기 비교',sub:'누구의 드론이 더 멀리 날았을까?',color:'var(--grape)',page:'교과서 60~61쪽 · 익힘 42~43쪽'},
  {key:'decimal',no:5,title:'분수와 소수의 크기 비교',sub:'천연 세제를 언제 더 많이 만들었을까?',color:'#E08A2E',page:'교과서 62~63쪽 · 익힘 44~45쪽'},
  {key:'project',no:6,title:'생각을 모아 해결해요',sub:'전기 자동차 충전량 비교하기',color:'#2C8C5A',page:'교과서 64~67쪽'},
];
/* 분수 계산 도우미 */
const RD=(n,d)=>{const g=M.gcd(n,d);return [n/g,d/g]};
const CP=(dmin,dmax)=>{let n,d;do{d=M.ri(dmin,dmax);n=M.ri(1,d-1)}while(M.gcd(n,d)!==1);return [n,d]};
const FS=(n,d)=>`${n}/${d}`;
const CONCEPTS={
  same:{text:'분모와 분자에 각각 0이 아닌 [같은 수를 곱하면] 크기가 같은 분수가 됩니다. 분모와 분자를 각각 0이 아닌 [같은 수로 나누면] 크기가 같은 분수가 됩니다.',
    extra:`${fr(1,3)} = ${fr(2,6)} = ${fr(3,9)} = ${fr(4,12)} 처럼 분수 막대의 칸을 더 잘게 나누어도 색칠한 부분의 크기는 그대로예요. 분모와 분자에 같은 수를 <b>더하거나 빼면</b> 크기가 달라져요!`},
  reduce:{text:'분모와 분자를 1이 아닌 [공약수]로 나누는 것을 약분한다고 합니다. 분모와 분자의 공약수가 1뿐이어서 약분할 수 없는 분수를 [기약분수]라고 합니다.',
    extra:`분모와 분자를 <b>최대공약수</b>로 나누면 한 번에 기약분수가 돼요. ${fr(30,50)} ➜ 30과 50의 최대공약수 10으로 나누면 ${fr(3,5)}`},
  common:{text:'분모가 서로 다른 분수의 분모를 같게 하는 것을 [통분]한다고 하고, 통분한 분모를 [공통분모]라고 합니다. 공통분모는 두 분모의 공배수이고, 두 분모의 곱이나 [최소공배수]를 공통분모로 하여 통분할 수 있습니다.',
    extra:'두 분모의 곱은 구하기 쉽지만 수가 커요. 최소공배수를 공통분모로 하면 <b>수가 작아서</b> 계산이 편해요.'},
  compare:{text:'분모가 다른 두 분수의 크기를 비교할 때는 [통분]하여 분자의 크기를 비교합니다. 세 분수는 [두 분수씩] 차례로 비교합니다.',
    extra:'대분수는 먼저 <b>자연수 부분</b>을 비교하고, 자연수 부분이 같으면 진분수 부분을 통분하여 비교해요. 분자가 같은 분수는 <b>분모가 작을수록</b> 큰 분수예요.'},
  decimal:{text:'분수와 소수의 크기를 비교할 때는 소수를 [분수]로 나타내어 비교하거나, 분수를 [소수]로 나타내어 비교합니다. 분수를 소수로 나타내려면 분모가 10, 100, 1000인 분수로 고칩니다.',
    extra:`${fr(3,4)} = ${fr(75,100)} = 0.75 처럼 분모를 10, 100으로 만들면 소수로 바꿀 수 있어요. 0.6 = ${fr(6,10)} = ${fr(3,5)}`},
};
const MISCON={
  same:[{who:'🐰 토토',q:`${fr(2,5)}와 크기가 같은 분수를 만들었어요.`,ans:`분모와 분자에 똑같이 3을 더했어요. ${fr(2,5)} = ${fr(5,8)}`,
    opts:['맞아요','같은 수를 더하면 크기가 달라져요. 곱하거나 나누어야 해요'],right:1,why:`${fr(2,5)}는 0.4이고 ${fr(5,8)}은 0.625예요. 분모와 분자에 같은 수를 <b>곱해야</b> 해요 ➜ ${fr(2,5)} = ${fr(6,15)}`},
   {who:'🦊 여우',q:`${fr(12,18)}과 크기가 같은 분수를 만들었어요.`,ans:`분자는 2로, 분모는 3으로 나누었어요. ${fr(12,18)} = ${fr(6,6)}`,
    opts:['맞아요','분모와 분자를 같은 수로 나누어야 해요'],right:1,why:`분모와 분자를 <b>같은 수</b>로 나누어야 해요. 12와 18을 모두 2로 나누면 ${fr(6,9)}, 3으로 나누면 ${fr(4,6)}, 6으로 나누면 ${fr(2,3)}이에요.`}],
  reduce:[{who:'🐻 곰곰',q:`${fr(24,36)}을 기약분수로 나타내 보세요.`,ans:`24와 36을 공약수 2로 나누었어요. ${fr(12,18)}`,
    opts:['맞아요, 기약분수예요','아직 더 약분할 수 있어요'],right:1,why:`${fr(12,18)}은 12와 18의 공약수가 6이 있어서 더 약분돼요. 최대공약수 12로 한 번에 나누면 기약분수 <b>${fr(2,3)}</b>이에요.`},
   {who:'🐰 토토',q:`${fr(15,27)}을 약분해 보세요.`,ans:`15와 27은 홀수라서 약분할 수 없어요.`,
    opts:['맞아요','홀수끼리도 공약수가 있을 수 있어요'],right:1,why:`15와 27은 모두 3의 배수예요. 3으로 나누면 <b>${fr(5,9)}</b>로 약분돼요. 2로 나누어지지 않는다고 약분이 안 되는 건 아니에요.`}],
  common:[{who:'🦊 여우',q:`(${fr(5,12)}, ${fr(2,3)})를 통분해 보세요.`,ans:`분모를 12로 맞추려고 2+9, 3+9를 했어요 ➜ (${fr(5,12)}, ${fr(11,12)})`,
    opts:['맞아요','분모와 분자에 같은 수를 곱해야 해요'],right:1,why:`통분할 때도 크기가 같은 분수를 만들어야 해요. 3에 4를 곱해 12로 만들었으니 분자 2에도 4를 곱해요 ➜ (${fr(5,12)}, ${fr(8,12)})`},
   {who:'🐻 곰곰',q:`(${fr(3,4)}, ${fr(5,6)})의 공통분모가 될 수 있는 수를 찾아요.`,ans:'두 분모를 곱한 24만 공통분모가 될 수 있어요.',
    opts:['맞아요','4와 6의 공배수면 모두 공통분모가 될 수 있어요'],right:1,why:'공통분모는 두 분모의 <b>공배수</b>라면 무엇이든 돼요. 12, 24, 36, 48 … 모두 가능하고, 그중 가장 작은 수는 최소공배수 12예요.'}],
  compare:[{who:'🐰 토토',q:`${fr(5,9)}와 ${fr(5,7)} 중 더 큰 분수는?`,ans:`분모가 큰 ${fr(5,9)}가 더 커요.`,
    opts:['맞아요','분자가 같으면 분모가 작을수록 커요'],right:1,why:`분자가 같으면 똑같이 5조각인데, 7로 나눈 조각이 9로 나눈 조각보다 커요. 그래서 <b>${fr(5,7)}</b>이 더 커요.`},
   {who:'🦊 여우',q:`${fr(1,6,3)}과 ${fr(5,6,2)} 중 더 큰 수는?`,ans:`진분수 부분을 비교하면 ${fr(5,6)}이 더 크니까 ${fr(5,6,2)}가 더 커요.`,
    opts:['맞아요','자연수 부분을 먼저 비교해야 해요'],right:1,why:`대분수는 <b>자연수 부분</b>을 먼저 비교해요. 3 > 2이므로 ${fr(1,6,3)}이 더 커요.`}],
  decimal:[{who:'🐻 곰곰',q:`0.3과 ${fr(1,4)} 중 더 큰 수는?`,ans:`${fr(1,4)}은 분모가 4니까 0.4예요. 그래서 ${fr(1,4)}이 더 커요.`,
    opts:['맞아요','분모를 그대로 소수로 바꾸면 안 돼요'],right:1,why:`${fr(1,4)} = ${fr(25,100)} = 0.25예요. 0.3 > 0.25이므로 <b>0.3</b>이 더 커요.`},
   {who:'🐰 토토',q:`${fr(7,20)}을 소수로 나타내 보세요.`,ans:`분자 7, 분모 20이니까 0.720이에요.`,
    opts:['맞아요','분모를 100으로 만들어야 해요'],right:1,why:`분모와 분자에 5를 곱하면 ${fr(35,100)} ➜ <b>0.35</b>예요. 분모가 10, 100, 1000인 분수만 바로 소수로 바꿀 수 있어요.`}],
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
      h('span',{class:'pill'},'4단원 · 약분과 통분'),
      h('h1',{html:'직접 <em>색칠하고, 나누고, 맞춰 보며</em><br>약분과 통분을 발견해요'}),
      STUDENT?h('div',{class:'small'},`🙂 ${studentLabel()}의 탐구실`):'',
      h('p',{},'개념을 먼저 외우지 않아요. 분수 막대를 색칠하고, 빗물 저금통의 분수를 간단히 하고, 꽃밭을 나누어 보면서 규칙을 스스로 찾아요. 찾은 규칙으로 기본 문제부터 최상위 문제까지 해결해요.'),
      h('div',{class:'row'},
        S.last?h('a',{class:'btn coral',href:'#'+S.last.r,style:'text-decoration:none'},'▶ 이어서 하기: '+S.last.label):h('a',{class:'btn coral',href:'#lesson-same',style:'text-decoration:none'},'1단계부터 탐구 시작'),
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
    h('div',{class:'card step-card',style:'--c:var(--grape)',onclick:()=>location.hash='challenge',html:`<span class="no">심화</span><h3>심화 유형 8가지</h3><p>조건에 맞는 분수, 사이에 있는 분수, 기약분수의 개수, 통분 거꾸로 찾기까지 유형별로 단계를 밟아 풀어요.</p>`}),
    h('div',{class:'card step-card',style:'--c:var(--ink)',onclick:()=>location.hash='top-level',html:`<span class="no">최상위</span><h3>최상위 도전 18문제</h3><p>여러 개념을 엮어야 풀리는 문제. 힌트는 아껴 쓰기!</p>`}),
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
function fbar(den,shade,clickable,onChange){
  const b=h('div',{class:'fbar'+(clickable?' click':'')});let k=shade||0;
  const draw=()=>{[...b.children].forEach((c,i)=>c.classList.toggle('on',i<k))};
  for(let i=0;i<den;i++)b.append(h('i',{onclick:()=>{if(!clickable)return;k=(k===i+1)?i:i+1;draw();onChange&&onChange(k)}}));
  draw();b.get=()=>k;return b;
}
const EXPLORE={};
/* ---------- 탐구 1: 크기가 같은 분수 (분수 막대) ---------- */
EXPLORE.same=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🍵'),h('div',{html:`전통문화 체험장에서 ${fr(1,3)}과 크기가 같은 분수를 만들면 약과를 준대요! 맨 위 막대는 ${fr(1,3)}만큼 색칠되어 있어요. 아래 막대를 눌러서 <b>같은 크기만큼</b> 색칠해 보세요.`})));
  const card=h('div',{class:'card'});root.append(card);
  card.append(h('div',{class:'row'},h('div',{style:'flex:1'},fbar(3,1)),h('span',{class:'fbl',html:fr(1,3)})));
  const got={};const f1=h('div',{class:'fb'});
  [6,9,12].forEach(d=>{
    const lab=h('span',{class:'fbl',html:fr('?',d)});
    const bar=fbar(d,0,true,k=>{const ok=k*3===d;lab.innerHTML=fr(k||'?',d);lab.style.color=ok?'var(--mint)':'';if(ok&&!got[d]){got[d]=k;toast(`${fr(1,3)} = ${k}/${d} 발견!`.replace(/<[^>]+>/g,''));check1()}});
    card.append(h('div',{class:'row'},h('div',{style:'flex:1'},bar),lab));
  });
  card.append(h('div',{class:'small'},'칸을 누르면 그 칸까지 색칠돼요. 같은 칸을 한 번 더 누르면 하나 줄어요.'),f1);
  const q1=h('div',{class:'q-box'});
  function check1(){if(Object.keys(got).length===3&&!q1.isConnected){f1.className='fb show good';f1.innerHTML=`${fr(1,3)} = ${fr(2,6)} = ${fr(3,9)} = ${fr(4,12)} 막대의 칸이 잘게 나뉘어도 색칠한 크기는 같아요!`;card.append(q1)}}
  q1.append(h('b',{},'🔎 분모와 분자를 보며 규칙을 찾아요'));
  q1.append(renderProblem({id:'same-ex1',q:`${fr(1,3)} = ${fr('?',6)} = ${fr('?',9)} = ${fr('?',12)} 에서 분모가 3 ➜ 6 ➜ 9 ➜ 12가 될 때 분자는 1에 각각 몇을 곱했나요? (차례로 쓰세요)`,fields:[{kind:'set',ans:[2,3,4]}],hints:['분모 3에 2를 곱하면 6, 3을 곱하면 9 …'],sol:'분모와 분자에 각각 2, 3, 4를 곱했어요.'},'①',{color:L.color}));
  q1.append(renderProblem({id:'same-ex2',q:'크기가 같은 분수를 만드는 방법으로 알맞은 것은?',fields:[{kind:'choice',options:['분모와 분자에 같은 수를 더한다','분모와 분자에 0이 아닌 같은 수를 곱한다','분모에만 같은 수를 곱한다'],ans:1}],hints:['막대에서 칸이 2배가 되면 색칠한 칸도 2배가 돼요.'],sol:'분모와 분자에 0이 아닌 같은 수를 곱해요.'},'②',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  // 나누기
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px',html:`이번에는 ${fr(6,12)}을 더 굵은 막대로 나타내 봐요`}),h('div',{class:'row'},h('div',{style:'flex:1'},fbar(12,6)),h('span',{class:'fbl',html:fr(6,12)})));
  const got2={};
  [6,4,2].forEach(d=>{const lab=h('span',{class:'fbl',html:fr('?',d)});
    q2.append(h('div',{class:'row'},h('div',{style:'flex:1'},fbar(d,0,true,k=>{const ok=k*2===d;lab.innerHTML=fr(k||'?',d);lab.style.color=ok?'var(--mint)':'';if(ok&&!got2[d]){got2[d]=1;if(Object.keys(got2).length===3){f2.className='fb show good';f2.innerHTML=`${fr(6,12)} = ${fr(3,6)} = ${fr(2,4)} = ${fr(1,2)} — 분모와 분자를 각각 2, 3, 6으로 <b>나누어도</b> 크기가 같은 분수가 돼요!`;doneExplore('same',cb)}}})),lab))});
  const f2=h('div',{class:'fb'});q2.append(f2);
  q2.append(noteBox('same-1','크기가 같은 분수를 만드는 두 가지 방법을 내 말로 써 보세요. 분모와 분자에 0을 곱하거나 0으로 나누면 왜 안 될까요?'));
  if(S.explore.same){card.append(q1);root.append(q2)}
  return root;
};

/* ---------- 탐구 2: 약분 (빗물 저금통) ---------- */
EXPLORE.reduce=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🌧️'),h('div',{html:`빗물 저금통에 빗물이 ${fr(30,50)}만큼 모였어요. 분모와 분자를 <b>똑같은 수로 나누어</b> 더 간단한 분수로 만들어 보세요. 아래 수 중에서 나누어 볼 수를 골라요.`})));
  const card=h('div',{class:'card'});root.append(card);
  const tank=h('div',{class:'tank'},h('div',{class:'water',style:'height:60%'}),h('span',{html:fr(30,50)}));
  const found=new Map();const list=h('div');const fb=h('div',{class:'fb'});
  const btns=h('div',{class:'choice'});
  [2,3,4,5,6,10,15,25].forEach(k=>btns.append(h('button',{onclick:e=>{
    if(30%k===0&&50%k===0){found.set(k,1);e.target.classList.add('sel');list.innerHTML=[...found.keys()].sort((a,b)=>a-b).map(x=>`<div class="cond">${fr(30,50)} = ${fr(`30÷${x}`,`50÷${x}`)} = ${fr(30/x,50/x)}</div>`).join('');
      fb.className='fb show good';fb.innerHTML=`${k}(으)로 나누어떨어져요!`+(found.size>=3?' 세 가지를 모두 찾았어요.':'');if(found.size>=3&&!ask.isConnected)card.append(ask)}
    else{fb.className='fb show bad';fb.innerHTML=`30÷${k} 또는 50÷${k}가 나누어떨어지지 않아요. 분모와 분자를 <b>모두</b> 나눌 수 있는 수여야 해요.`}}},String(k))));
  card.append(h('div',{class:'row'},tank,h('div',{style:'flex:1'},h('b',{},'나누어 볼 수:'),btns,list,fb)));
  const ask=h('div',{class:'q-box'});
  ask.append(renderProblem({id:'reduce-ex1',q:'2, 5, 10은 30과 50의 어떤 수인가요?',fields:[{kind:'choice',options:['공배수','공약수 (1 제외)','최소공배수'],ans:1}],hints:['30과 50을 모두 나누어떨어지게 하는 수예요.'],sol:'30과 50의 1이 아닌 공약수예요. 분모와 분자를 1이 아닌 공약수로 나누는 것을 <b>약분</b>이라고 해요.'},'①',{color:L.color}));
  ask.append(renderProblem({id:'reduce-ex2',q:`${fr(3,5)}는 더 약분할 수 있나요?`,fields:[{kind:'choice',options:['네, 더 약분할 수 있어요','아니요, 3과 5의 공약수는 1뿐이에요'],ans:1}],hints:['3과 5를 모두 나누는 수가 1 말고 있나요?'],sol:`3과 5의 공약수는 1뿐이라 더 약분할 수 없어요. 이런 분수를 <b>기약분수</b>라고 해요.`},'②',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px'},'기약분수를 찾아라!'));
  q2.append(renderProblem({id:'reduce-ex3',q:'약분할 수 없는 분수(기약분수)를 모두 고르세요.',fields:[{kind:'multi',options:[fr(7,10),fr(6,18),fr(4,15),fr(5,13),fr(9,21)],ans:[0,2,3]}],hints:['분모와 분자의 공약수가 1뿐인지 확인해요.','6과 18, 9와 21은 3으로 나누어떨어져요.'],sol:`${fr(6,18)} = ${fr(1,3)}, ${fr(9,21)} = ${fr(3,7)}로 약분돼요. 나머지는 기약분수예요.`},'③',{color:L.color,onSolve:()=>doneExplore('reduce',cb)}));
  q2.append(noteBox('reduce-1','분수를 한 번에 기약분수로 만들려면 분모와 분자를 어떤 수로 나누면 될까요? 그 이유도 써 보세요.'));
  if(S.explore.reduce){card.append(ask);root.append(q2)}
  return root;
};

/* ---------- 탐구 3: 통분 (꽃밭 나누기) ---------- */
EXPLORE.common=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🌷'),h('div',{html:`꽃밭의 ${fr(2,3)}에는 수국을, ${fr(1,4)}에는 나리꽃을 심으려고 해요. 분모가 달라서 꽃밭을 어떻게 나눌지 고민이에요. 두 분수와 크기가 같은 분수를 <b>분모가 작은 것부터</b> 차례로 늘어놓아 보세요.`})));
  const card=h('div',{class:'card'});root.append(card);
  let na=1,nb=1;const ra=h('div',{class:'flist'}),rb=h('div',{class:'flist'});
  const draw=()=>{ra.innerHTML=[...Array(na)].map((_,i)=>`<span data-d="${3*(i+1)}">${fr(2*(i+1),3*(i+1))}</span>`).join('');rb.innerHTML=[...Array(nb)].map((_,i)=>`<span data-d="${4*(i+1)}">${fr(i+1,4*(i+1))}</span>`).join('');
    const da=new Set([...Array(na)].map((_,i)=>3*(i+1)));[...rb.children].forEach(s=>s.classList.toggle('match',da.has(+s.dataset.d)));const db=new Set([...Array(nb)].map((_,i)=>4*(i+1)));[...ra.children].forEach(s=>s.classList.toggle('match',db.has(+s.dataset.d)))};
  card.append(h('div',{class:'row'},h('b',{html:fr(2,3)+' ➜'}),ra,h('button',{class:'btn ghost small',onclick:()=>{if(na<8){na++;draw()}}},'＋ 다음')),
    h('div',{class:'row'},h('b',{html:fr(1,4)+' ➜'}),rb,h('button',{class:'btn ghost small',onclick:()=>{if(nb<8){nb++;draw()}}},'＋ 다음')),
    h('div',{class:'small'},'분모가 같은 분수가 생기면 노란색으로 표시돼요. 8개씩 늘어놓아 보세요.'));
  draw();
  const ask=h('div',{class:'q-box'});card.append(ask);
  ask.append(renderProblem({id:'common-ex1',q:'두 줄에서 분모가 같아지는 분모를 작은 것부터 2개 쓰세요.',fields:[{kind:'set',ans:[12,24]}],hints:['노란색으로 표시된 분수의 분모를 보세요.'],sol:`(${fr(8,12)}, ${fr(3,12)}), (${fr(16,24)}, ${fr(6,24)}) ➜ 12, 24`},'①',{color:L.color}));
  ask.append(renderProblem({id:'common-ex2',q:'12, 24는 3과 4의 어떤 수인가요?',fields:[{kind:'choice',options:['공약수','공배수','약수'],ans:1}],hints:['3으로도 4로도 나누어떨어져요.'],sol:'3과 4의 공배수예요. 분모를 같게 하는 것을 <b>통분</b>, 같게 한 분모를 <b>공통분모</b>라고 해요.'},'②',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px',html:`(${fr(5,6)}, ${fr(7,10)})을 두 가지 방법으로 통분해요`}));
  q2.append(renderProblem({id:'common-ex3',q:`<b>방법 1</b> 두 분모의 곱 6×10=60을 공통분모로 하여 통분하세요.`,fields:[{label:'첫째',kind:'frac',ans:{n:50,d:60}},{label:'둘째',kind:'frac',ans:{n:42,d:60}}],hints:['5/6의 분모와 분자에 10을, 7/10의 분모와 분자에 6을 곱해요.'],sol:`(${fr('5×10','6×10')}, ${fr('7×6','10×6')}) = (${fr(50,60)}, ${fr(42,60)})`},'③',{color:L.color}));
  q2.append(renderProblem({id:'common-ex4',q:`<b>방법 2</b> 6과 10의 최소공배수를 공통분모로 하여 통분하세요.`,fields:[{label:'첫째',kind:'frac',ans:{n:25,d:30}},{label:'둘째',kind:'frac',ans:{n:21,d:30}}],hints:['6과 10의 최소공배수는 30이에요.','5/6에는 5를, 7/10에는 3을 곱해요.'],sol:`(${fr('5×5','6×5')}, ${fr('7×3','10×3')}) = (${fr(25,30)}, ${fr(21,30)})`},'④',{color:L.color,onSolve:()=>doneExplore('common',cb)}));
  q2.append(noteBox('common-1','두 분모의 곱으로 통분할 때와 최소공배수로 통분할 때, 각각 좋은 점은 무엇인가요?'));
  if(S.explore.common){na=nb=8;draw();root.append(q2)}
  return root;
};

/* ---------- 탐구 4: 분수의 크기 비교 (드론) ---------- */
EXPLORE.compare=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🚁'),h('div',{html:`수현이의 드론은 ${fr(5,8)} km, 헨리의 드론은 ${fr(2,3)} km를 날았어요. 막대를 똑같은 크기의 칸으로 나누면 비교하기 쉬워요. <b>몇 칸으로 나눌지</b> 골라 보세요.`})));
  const card=h('div',{class:'card'});root.append(card);
  const view=h('div');const fb=h('div',{class:'fb'});const btns=h('div',{class:'choice'});
  [6,8,12,16,24,32,48].forEach(k=>btns.append(h('button',{onclick:()=>{
    if(k%8||k%3){fb.className='fb show bad';fb.innerHTML=`${k}칸으로는 ${k%8?fr(5,8):fr(2,3)}을(를) 칸에 꼭 맞게 나타낼 수 없어요. 8과 3으로 모두 나누어떨어지는 수를 골라요.`;return}
    const a=5*k/8,b=2*k/3;view.innerHTML='';view.append(h('div',{class:'row'},h('span',{style:'width:60px'},'수현'),h('div',{style:'flex:1'},fbar(k,a)),h('span',{class:'fbl',html:fr(a,k)})),h('div',{class:'row'},h('span',{style:'width:60px'},'헨리'),h('div',{style:'flex:1'},fbar(k,b)),h('span',{class:'fbl',html:fr(b,k)})));
    fb.className='fb show good';fb.innerHTML=`${k}칸으로 나누니 ${fr(5,8)} = ${fr(a,k)}, ${fr(2,3)} = ${fr(b,k)}! 이제 분자만 비교하면 돼요.`;if(!ask.isConnected)card.append(ask)}},k+'칸')));
  card.append(h('b',{},'막대를 몇 칸으로 나눌까요?'),btns,view,fb);
  const ask=h('div',{class:'q-box'});
  ask.append(renderProblem({id:'compare-ex1',q:`더 멀리 난 드론은 누구의 드론인가요?`,fields:[{kind:'choice',options:['수현','헨리','같아요'],ans:1}],hints:['통분하면 15/24와 16/24예요.'],sol:`(${fr(5,8)}, ${fr(2,3)}) ➜ (${fr(15,24)}, ${fr(16,24)}) ➜ 15 < 16이므로 헨리의 드론이 더 멀리 날았어요.`},'①',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px'},'대분수는 어떻게 비교할까?'));
  q2.append(renderProblem({id:'compare-ex2',q:`${fr(3,7,4)}과 ${fr(2,5,4)}의 크기를 비교하세요.`,fields:[{kind:'select',options:['>','=','<'],ans:'>'}],hints:['자연수 부분이 4로 같아요. 진분수 부분을 통분해요.','3/7 = 15/35, 2/5 = 14/35'],sol:`자연수가 같으니 진분수를 비교 ➜ (${fr(15,35)}, ${fr(14,35)}) ➜ ${fr(3,7,4)} > ${fr(2,5,4)}`},'②',{color:L.color}));
  q2.append(renderProblem({id:'compare-ex3',q:`${fr(1,2,2)}와 ${fr(9,10,1)} 중 더 큰 수는?`,fields:[{kind:'choice',options:[fr(1,2,2),fr(9,10,1)],ans:0}],hints:['자연수 부분부터 비교해요.'],sol:'자연수 부분 2 > 1 이므로 진분수를 볼 필요도 없어요.'},'③',{color:L.color,onSolve:()=>doneExplore('compare',cb)}));
  q2.append(noteBox('compare-1','분모가 다른 분수(또는 대분수)의 크기를 비교하는 방법을 순서대로 설명해 보세요.'));
  if(S.explore.compare){card.append(ask);root.append(q2)}
  return root;
};

/* ---------- 탐구 5: 분수와 소수 (천연 세제) ---------- */
EXPLORE.decimal=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🧴'),h('div',{html:`지난주에는 천연 세제를 0.9 L, 이번 주에는 ${fr(4,5)} L 만들었어요. 수직선에서 두 수의 자리를 찾아 비교해 보세요.`})));
  const card=h('div',{class:'card'});root.append(card);
  let target=0;const goals=[{t:`${fr(4,5)}`,ans:8,label:'4/5'},{t:'0.9',ans:9,label:'0.9'}];const marks={};
  const line=h('div',{class:'nline'});const say=h('div',{class:'q-box'});const fb=h('div',{class:'fb'});
  const drawLine=()=>{line.innerHTML='';for(let i=0;i<=10;i++){const t=h('button',{class:'tick'+(marks[i]?' on':''),style:`left:${i*10}%`,onclick:()=>{const g=goals[target];if(!g)return;if(i===g.ans){marks[i]=g.label;target++;fb.className='fb show good';fb.innerHTML=i===8?`맞아요! ${fr(4,5)} = ${fr(8,10)} = 0.8 이라서 8번째 눈금이에요.`:'0.9는 9번째 눈금이에요.';drawLine();ask()}else{fb.className='fb show bad';fb.innerHTML=target===0?`${fr(4,5)}를 분모가 10인 분수로 바꾸어 보세요.`:'0.9는 0.1이 9개예요.'}}},marks[i]||'');line.append(t)}
    line.append(h('span',{class:'nl0'},'0'),h('span',{class:'nl1'},'1'));say.innerHTML=goals[target]?`<b>${goals[target].t}</b>의 자리를 눈금에서 눌러 보세요.`:'두 수를 모두 찾았어요!'};
  card.append(say,line,fb);drawLine();
  const q=h('div',{class:'q-box'});
  function ask(){if(target<2||q.isConnected)return;card.append(q)}
  q.append(renderProblem({id:'decimal-ex1',q:`0.9와 ${fr(4,5)} 중 더 큰 수는? 언제 세제를 더 많이 만들었나요?`,fields:[{kind:'choice',options:['지난주 (0.9 L)','이번 주 (4/5 L)'],ans:0}],hints:['수직선에서 오른쪽에 있을수록 커요.'],sol:`0.9 = ${fr(9,10)}, ${fr(4,5)} = ${fr(8,10)} ➜ 0.9 > ${fr(4,5)} ➜ 지난주`},'①',{color:L.color,onSolve:()=>{if(!q2.isConnected)root.append(q2)}}));
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px',html:`${fr(3,4)}과 0.6을 두 가지 방법으로 비교해요`}));
  q2.append(renderProblem({id:'decimal-ex2',q:`<b>방법 1</b> 0.6을 기약분수로 나타내세요.`,fields:[{kind:'frac',ans:{n:3,d:5}}],hints:['0.6 = 6/10','6/10을 약분해요.'],sol:`0.6 = ${fr(6,10)} = ${fr(3,5)} ➜ (${fr(3,4)}, ${fr(3,5)}) ➜ (${fr(15,20)}, ${fr(12,20)}) ➜ ${fr(3,4)}이 더 커요.`},'②',{color:L.color}));
  q2.append(renderProblem({id:'decimal-ex3',q:`<b>방법 2</b> ${fr(3,4)}을 소수로 나타내세요.`,fields:[{kind:'dec',ans:0.75}],hints:['분모를 100으로 만들어요. 4×25=100'],sol:`${fr(3,4)} = ${fr(75,100)} = 0.75 ➜ 0.75 > 0.6`},'③',{color:L.color,onSolve:()=>doneExplore('decimal',cb)}));
  q2.append(noteBox('decimal-1','분수와 소수를 비교하는 두 가지 방법 중 나는 어떤 방법이 더 편한가요? 어떤 수일 때 그 방법이 편한지 써 보세요.'));
  if(S.explore.decimal){target=2;marks[8]='4/5';marks[9]='0.9';drawLine();card.append(q);root.append(q2)}
  return root;
};

/* ---------- 6단계: 생각을 모아 해결해요 (충전량 비교) ---------- */
function exploreProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🚗'),h('div',{html:`배터리 용량이 같은 전기 자동차 3대가 있어요. 가 자동차는 전체 배터리의 ${fr(2,5)}, 나 자동차는 ${fr(4,7)}, 다 자동차는 ${fr(4,9)}만큼 충전되어 있어요. <b>통분하지 않고</b> 가장 많이 충전된 자동차를 찾아볼까요?`})));
  const card=h('div',{class:'card'});root.append(card);
  const items=[['가',2,5],['나',4,7],['다',4,9]];const pick={};const fb=h('div',{class:'fb'});
  const tbl=h('div',{class:'grid g2'});
  items.forEach(([n,a,b])=>{const c=h('div',{class:'cond'},h('div',{html:`<b>${n} 자동차</b> ${fr(a,b)}`}));const sel=h('div',{class:'choice'});
    ['1/2보다 작아요','1/2보다 커요'].forEach((t,j)=>sel.append(h('button',{onclick:e=>{pick[n]=j;[...sel.children].forEach(x=>x.classList.remove('sel'));e.target.classList.add('sel')}},t)));c.append(sel);tbl.append(c)});
  card.append(h('b',{html:`1단계: ${fr(1,2)}을 기준으로 나누어 보세요. (분자의 2배와 분모를 비교하면 쉬워요!)`}),tbl,h('button',{class:'btn small',onclick:()=>{
    const ok=items.every(([n,a,b])=>pick[n]===(2*a>b?1:0));fb.className='fb show '+(ok?'good':'bad');
    fb.innerHTML=ok?`맞아요! ${fr(4,7)}만 ${fr(1,2)}보다 커요 (4×2=8 > 7). 그러니까 <b>나 자동차</b>가 가장 많이 충전됐어요.`:`분자를 2배 해서 분모보다 크면 ${fr(1,2)}보다 커요. 예) ${fr(2,5)}: 2×2=4 < 5 ➜ 작아요`;
    if(ok&&!q2.isConnected)root.append(q2)}},'확인'),fb);
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px',html:`2단계: 남은 두 분수 ${fr(2,5)}, ${fr(4,9)}를 비교해요`}));
  q2.append(renderProblem({id:'project-a',q:`${fr(2,5)} = ${fr(4,'?')} 처럼 <b>분자를 4로 같게</b> 만들어 보세요. ? 에 알맞은 수는?`,fields:[{kind:'num',ans:10}],hints:['분모와 분자에 2를 곱해요.'],sol:`${fr(2,5)} = ${fr(4,10)}`},'Q1',{color:'#2C8C5A'}));
  q2.append(renderProblem({id:'project-b',q:`${fr(4,10)}과 ${fr(4,9)} 중 더 작은 분수는? (분자가 같으면 분모가 클수록 작아요)`,fields:[{kind:'choice',options:[fr(4,10)+' (가 자동차)',fr(4,9)+' (다 자동차)'],ans:0}],hints:['4조각씩인데 10으로 나눈 조각이 더 작아요.'],sol:`${fr(4,10)} < ${fr(4,9)} ➜ 가 자동차가 가장 적게 충전됐어요.`},'Q2',{color:'#2C8C5A'}));
  q2.append(renderProblem({id:'project-c',q:'확인해 봐요: 세 분수를 통분해서 크기가 큰 것부터 차례로 바르게 쓴 것은?',fields:[{kind:'choice',options:['나 ➜ 다 ➜ 가','나 ➜ 가 ➜ 다','다 ➜ 나 ➜ 가'],ans:0}],hints:['2/5, 4/7, 4/9를 두 개씩 통분해서 비교해도 돼요.'],sol:`${fr(4,7)} > ${fr(4,9)} > ${fr(2,5)} ➜ 나 ➜ 다 ➜ 가`},'Q3',{color:'#2C8C5A',onSolve:()=>doneExplore('project',cb)}));
  root.append(noteBox('project-1','통분하지 않고도 분수의 크기를 비교할 수 있는 방법을 2가지 써 보세요. (기준 1/2, 분자 같게 만들기 …)'));
  if(S.explore.project) root.append(q2);
  return root;
}
function conceptProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'concept'},h('h4',{},'분수의 크기를 비교하는 여러 방법'),h('div',{html:`① <b>통분</b>하여 분자 비교 ② 분자가 같으면 <b>분모가 작을수록</b> 큼 ③ <b>${fr(1,2)}</b>처럼 기준이 되는 수와 비교 ④ <b>소수</b>로 바꾸어 비교 — 문제에 맞는 방법을 골라 써요.`})));
  const pr=[
    {id:'project-c1',q:`${fr(3,8)}, ${fr(5,9)}, ${fr(6,13)} 중 ${fr(1,2)}보다 큰 분수는?`,fields:[{kind:'choice',options:[fr(3,8),fr(5,9),fr(6,13)],ans:1}],sol:`분자의 2배와 분모 비교: 6<8, 10>9, 12<13 ➜ ${fr(5,9)}`},
    {id:'project-c2',q:`${fr(7,11)}과 ${fr(7,12)} 중 더 큰 분수는?`,fields:[{kind:'choice',options:[fr(7,11),fr(7,12)],ans:0}],sol:'분자가 같으면 분모가 작을수록 커요.'},
    {id:'project-c3',q:`${fr(3,5)}와 ${fr(6,11)} 중 더 큰 분수는? (분자를 같게 만들어 보세요)`,fields:[{kind:'choice',options:[fr(3,5),fr(6,11)],ans:0}],sol:`${fr(3,5)} = ${fr(6,10)} > ${fr(6,11)}`},
    {id:'project-c4',q:`가장 큰 수를 고르세요: 0.7, ${fr(3,4)}, ${fr(2,3)}`,fields:[{kind:'choice',options:['0.7',fr(3,4),fr(2,3)],ans:1}],sol:`${fr(3,4)} = 0.75, ${fr(2,3)}는 0.7보다 작아요(0.666…) ➜ ${fr(3,4)}`},
  ];
  pr.forEach((p,i)=>root.append(renderProblem(p,'Q'+(i+1),{color:'#2C8C5A',onSolve:()=>{if(pr.every(x=>S.solved[x.id])&&!S.concept.project){S.concept.project=1;save();toast('정리 별 ★ 획득!');logEvent('star',{tag:'정리 별',q:'project'});cb()}}})));
  return root;
}
function ownProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🛠️'),h('div',{html:'자동차 3대의 충전량을 <b>내가 정해서</b> 문제를 만들고, 가장 많이 충전된 자동차를 찾아보세요. 앱이 맞는지 확인해 줘요.'})));
  const c=h('div',{class:'card'});root.append(c);
  const ins=[[3,8],[5,6],[2,3]].map(([a,b])=>[h('input',{class:'ans fin',type:'number',value:a}),h('input',{class:'ans fin',type:'number',value:b})]);
  const sel=h('select',{class:'ans'},h('option',{value:''},'선택'),...['가','나','다'].map(x=>h('option',{value:x},x)));const fb=h('div',{class:'fb'});
  c.append(h('div',{class:'row'},...['가','나','다'].map((n,i)=>h('span',{class:'fin-wrap'},n+' ',h('span',{class:'fin-st'},ins[i][0],h('i'),ins[i][1])))));
  c.append(h('div',{class:'row'},'가장 많이 충전된 자동차:',sel,h('button',{class:'btn',onclick:()=>{
    const v=ins.map(([a,b])=>[+a.value,+b.value]);if(v.some(([a,b])=>!(a>0&&b>0&&a<b))){fb.className='fb show bad';fb.innerHTML='충전량은 진분수(분자 < 분모)로 써 주세요.';return}
    const val=v.map(([a,b])=>a/b);const mx=Math.max(...val);if(val.filter(x=>Math.abs(x-mx)<1e-12).length>1){fb.className='fb show info';fb.innerHTML='가장 큰 분수가 두 개 이상이에요. 크기가 같은 분수가 있나 봐요! 다른 수로 바꿔 보세요.';return}
    const ans=['가','나','다'][val.indexOf(mx)];const ok=sel.value===ans;fb.className='fb show '+(ok?'good':'bad');
    fb.innerHTML=ok?'완벽해요! 문제를 만들고 해결까지 했어요. 🎉':'두 분수씩 통분하거나 1/2과 비교해서 다시 생각해 보세요.';
    logEvent('attempt',{tag:'내가 만든 문제',q:v.map(x=>x.join('/')).join(', '),ok:ok?'O':'X',answer:sel.value});if(ok){markSolved('project-own');cb()}}},'확인')),fb);
  root.append(noteBox('project-2','내가 만든 세 분수를 비교할 때 어떤 방법을 썼나요? 왜 그 방법을 골랐나요?'));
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
const CMP=(a,b)=>a>b?'>':a<b?'<':'=';
const DEN10=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,20],[3,20],[7,20],[9,20],[11,20],[13,20],[17,20],[1,25],[3,25],[6,25],[8,25],[12,25],[1,50],[7,50],[3,10],[7,10],[9,10]];
const toDec=(n,d)=>Math.round(n/d*1000)/1000;
const GEN={
  same:[
    ()=>{const [a,b]=CP(3,9);const k=M.ri(2,7);return {id:uid('same'),tag:'곱해서 만들기',q:`크기가 같은 분수를 만드세요. ${fr(a,b)} = ${fr('?',b*k)}`,fields:[{kind:'num',ans:a*k}],hints:[`분모 ${b}에 몇을 곱하면 ${b*k}가 될까요?`,'분자에도 같은 수를 곱해요.'],sol:`${b}×${k}=${b*k} ➜ 분자도 ${a}×${k}=${a*k} ➜ ${fr(a*k,b*k)}`}},
    ()=>{const [a,b]=CP(3,9);const k=M.ri(3,8);const j=M.pick(M.divs(k).filter(x=>x>1&&x<k).concat([k]));return {id:uid('same'),tag:'나누어서 만들기',q:`크기가 같은 분수를 만드세요. ${fr(a*k,b*k)} = ${fr('?',b*k/j)}`,fields:[{kind:'num',ans:a*k/j}],hints:[`분모 ${b*k}를 몇으로 나누면 ${b*k/j}가 될까요?`],sol:`${b*k}÷${j}=${b*k/j} ➜ ${a*k}÷${j}=${a*k/j} ➜ ${fr(a*k/j,b*k/j)}`}},
    ()=>{const [a,b]=CP(3,7);const ks=M.shuffle([2,3,4,5,6]).slice(0,3);const good=ks.map(k=>[a*k,b*k]);const bad=[[a+2,b+2],[a*2,b*3],[a+1,b*2]].filter(([x,y])=>x*b!==a*y);const all=M.shuffle([...good,...bad.slice(0,2)]);
      return {id:uid('same'),tag:'같은 크기 찾기',q:`${fr(a,b)}과(와) 크기가 같은 분수를 <b>모두</b> 고르세요.`,fields:[{kind:'multi',options:all.map(([x,y])=>fr(x,y)),ans:all.map((p,i)=>good.includes(p)?i:-1).filter(i=>i>=0)}],hints:['분모와 분자를 같은 수로 나누어 보세요(약분).',`${a}/${b}이(가) 되는지 확인해요.`],sol:good.map(([x,y])=>`${fr(x,y)} = ${fr(`${x}÷${x/a}`,`${y}÷${y/b}`)}`).join(', ')}},
    ()=>{const [a,b]=CP(2,9);const k=M.ri(3,9);const s=(a+b)*k;return {id:uid('same'),tag:'조건에 맞는 분수',q:`${fr(a,b)}과(와) 크기가 같은 분수 중에서 분모와 분자의 합이 ${s}인 분수를 구하세요.`,fields:[{kind:'frac',ans:{n:a*k,d:b*k}}],hints:[`${fr(a,b)}의 분모와 분자의 합은 ${a+b}이에요.`,`${s}는 ${a+b}의 몇 배인가요?`],sol:`${s}÷${a+b}=${k} ➜ 분모와 분자에 ${k}를 곱해요 ➜ ${fr(a*k,b*k)}`}},
    ()=>{const [a,b]=CP(2,7);const k=M.ri(2,5);const o=M.shuffle([[1,`${fr(a,b)} = ${fr(`${a}×${k}`,`${b}×${k}`)} = ${fr(a*k,b*k)}`],[0,`${fr(a,b)} = ${fr(`${a}+${k}`,`${b}+${k}`)} = ${fr(a+k,b+k)}`],[0,`${fr(a,b)} = ${fr(`${a}×${k}`,`${b}×${k+1}`)} = ${fr(a*k,b*(k+1))}`]]);
      return {id:uid('same'),tag:'바른 방법',q:`${fr(a,b)}과(와) 크기가 같은 분수를 <b>바르게</b> 만든 것을 고르세요.`,fields:[{kind:'choice',options:o.map(x=>x[1]),ans:o.findIndex(x=>x[0])}],hints:['분모와 분자에 같은 수를 곱해야 해요.'],sol:`분모와 분자에 똑같이 ${k}를 곱한 것이 맞아요.`}},
  ],
  reduce:[
    ()=>{const [a,b]=CP(2,11);const k=M.pick([2,3,4,5,6,7,8,9,12]);return {id:uid('reduce'),tag:'기약분수로',q:`${fr(a*k,b*k)}을(를) 기약분수로 나타내세요.`,fields:[{kind:'frac',ans:{n:a,d:b}}],hints:[`${a*k}와 ${b*k}의 최대공약수를 구해요.`],sol:`최대공약수 ${k}로 나누어요 ➜ ${fr(`${a*k}÷${k}`,`${b*k}÷${k}`)} = ${fr(a,b)}`}},
    ()=>{const fs=[];while(fs.length<5){const d=M.ri(8,40),n=M.ri(2,d-1);if(!fs.some(f=>f[0]===n&&f[1]===d))fs.push([n,d])}
      if(!fs.some(([n,d])=>M.gcd(n,d)===1)){const [n,d]=CP(8,30);fs[0]=[n,d]}if(fs.every(([n,d])=>M.gcd(n,d)===1)){fs[1]=[6,M.pick([9,15,21,27])]}
      return {id:uid('reduce'),tag:'기약분수 찾기',q:'기약분수를 <b>모두</b> 고르세요.',fields:[{kind:'multi',options:fs.map(([n,d])=>fr(n,d)),ans:fs.map(([n,d],i)=>M.gcd(n,d)===1?i:-1).filter(i=>i>=0)}],hints:['분모와 분자의 공약수가 1뿐인 분수를 찾아요.'],sol:fs.map(([n,d])=>M.gcd(n,d)===1?`${fr(n,d)} 기약분수`:`${fr(n,d)} = ${fr(...RD(n,d))}`).join(', ')}},
    ()=>{let n,d,c;do{d=M.pick([24,30,36,40,42,48,60,72]);n=M.ri(2,d-1);c=M.divs(M.gcd(n,d)).filter(x=>x>1)}while(c.length<2);
      return {id:uid('reduce'),tag:'약분한 분수의 개수',q:`${fr(n,d)}을(를) 약분하여 만들 수 있는 분수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:c.length,unit:'개'}],hints:[`${n}과 ${d}의 공약수를 모두 구해요.`,'공약수 중에서 1은 빼요.'],sol:`공약수 ${fmt(M.divs(M.gcd(n,d)))} 중 1을 뺀 ${fmt(c)}로 나눌 수 있어요 ➜ ${c.map(k=>fr(n/k,d/k)).join(', ')} ➜ ${c.length}개`}},
    ()=>{const S0=M.pick([['하루 24시간','시간',24],['한 시간 60분','분',60],['1 m(100 cm)','cm',100],['1년 12개월','개월',12]]);const tot=S0[2];let p;do{p=M.ri(2,tot-1)}while(M.gcd(p,tot)===1);const [a,b]=RD(p,tot);
      return {id:uid('reduce'),tag:'생활 속 약분',q:`${S0[0]} 중 ${p}${S0[1]}은(는) 전체의 몇 분의 몇인지 기약분수로 나타내세요.`,fields:[{kind:'frac',ans:{n:a,d:b}}],hints:[`${fr(p,tot)}을(를) 약분해요.`],sol:`${fr(p,tot)} = ${fr(a,b)}`}},
    ()=>{const [a,b]=CP(3,9);const k=M.ri(4,9);const d=b*k;return {id:uid('reduce'),tag:'원래 분수 찾기',q:`분모가 ${d}인 분수를 약분하였더니 ${fr(a,b)}이(가) 되었습니다. 약분하기 전의 분자를 구하세요.`,fields:[{kind:'num',ans:a*k}],hints:[`${b}에 몇을 곱하면 ${d}?`],sol:`${d}÷${b}=${k} ➜ ${a}×${k}=${a*k} ➜ ${fr(a*k,d)}`}},
    ()=>{const w=M.ri(1,5);const [a,b]=CP(3,9);const k=M.ri(2,9);return {id:uid('reduce'),tag:'대분수 약분',q:`${fr(a*k,b*k,w)}을(를) 기약분수로 나타내세요.`,fields:[{kind:'frac',ans:{w,n:a,d:b}}],hints:['자연수 부분은 그대로 두고 진분수 부분만 약분해요.'],sol:`${fr(a*k,b*k,w)} = ${fr(a,b,w)}`}},
  ],
  common:[
    ()=>{let b1,b2;do{b1=M.ri(3,12);b2=M.ri(3,15)}while(b1===b2||M.gcd(b1,b2)===1||b1%b2===0||b2%b1===0);let a1=M.ri(1,b1-1),a2=M.ri(1,b2-1);const l=M.lcm(b1,b2);
      return {id:uid('common'),tag:'최소공배수로 통분',q:`두 분모의 최소공배수를 공통분모로 하여 (${fr(a1,b1)}, ${fr(a2,b2)})을(를) 통분하세요.`,fields:[{label:'첫째',kind:'frac',ans:{n:a1*l/b1,d:l}},{label:'둘째',kind:'frac',ans:{n:a2*l/b2,d:l}}],hints:[`${b1}과 ${b2}의 최소공배수는?`],sol:`최소공배수 ${l} ➜ (${fr(`${a1}×${l/b1}`,`${b1}×${l/b1}`)}, ${fr(`${a2}×${l/b2}`,`${b2}×${l/b2}`)}) = (${fr(a1*l/b1,l)}, ${fr(a2*l/b2,l)})`}},
    ()=>{let b1,b2;do{b1=M.ri(2,9);b2=M.ri(2,9)}while(b1===b2);const [a1]=[M.ri(1,b1-1)],a2=M.ri(1,b2-1);const p=b1*b2;
      return {id:uid('common'),tag:'두 분모의 곱으로 통분',q:`두 분모의 곱을 공통분모로 하여 (${fr(a1,b1)}, ${fr(a2,b2)})을(를) 통분하세요.`,fields:[{label:'첫째',kind:'frac',ans:{n:a1*b2,d:p}},{label:'둘째',kind:'frac',ans:{n:a2*b1,d:p}}],hints:[`공통분모는 ${b1}×${b2}=${p}`],sol:`(${fr(`${a1}×${b2}`,`${b1}×${b2}`)}, ${fr(`${a2}×${b1}`,`${b2}×${b1}`)}) = (${fr(a1*b2,p)}, ${fr(a2*b1,p)})`}},
    ()=>{let b1,b2;do{b1=M.ri(3,12);b2=M.ri(3,12)}while(b1===b2||M.lcm(b1,b2)>48);const l=M.lcm(b1,b2);const good=[l,2*l,3*l];const bad=[b1*b2+1,l+b1,l*2+1].filter(x=>x%b1||x%b2);const o=M.shuffle([...good,...bad.slice(0,2)]);
      return {id:uid('common'),tag:'공통분모 찾기',q:`${fr(1,b1)}과(와) ${fr(1,b2)}을(를) 통분할 때 공통분모가 될 수 있는 수를 <b>모두</b> 고르세요.`,fields:[{kind:'multi',options:o.map(String),ans:o.map((x,i)=>x%b1===0&&x%b2===0?i:-1).filter(i=>i>=0)}],hints:['공통분모는 두 분모의 공배수예요.'],sol:`${b1}과 ${b2}의 공배수 = 최소공배수 ${l}의 배수 ➜ ${good.join(', ')}`}},
    ()=>{let b1,b2;do{b1=M.ri(4,18);b2=M.ri(4,18)}while(b1===b2||M.gcd(b1,b2)===1);return {id:uid('common'),tag:'가장 작은 공통분모',q:`${fr(1,b1)}과(와) ${fr(1,b2)}을(를) 통분할 때 공통분모가 될 수 있는 수 중에서 가장 작은 수를 구하세요.`,fields:[{kind:'num',ans:M.lcm(b1,b2)}],hints:['가장 작은 공통분모 = 두 분모의 최소공배수'],sol:`${b1}과 ${b2}의 최소공배수: ${M.lcm(b1,b2)}`}},
    ()=>{let b1,b2;do{b1=M.ri(3,9);b2=M.ri(3,12)}while(b1===b2);const a1=M.ri(1,b1-1),a2=M.ri(1,b2-1);const l=M.lcm(b1,b2)*M.ri(1,2);
      return {id:uid('common'),tag:'통분 거꾸로',q:`두 분수를 통분했습니다. ㉠, ㉡, ㉢에 알맞은 수를 구하세요.<div class="cond">(${fr(a1,'㉠')}, ${fr('㉡',b2)}) ➜ (${fr(a1*l/b1,l)}, ${fr(a2*l/b2,'㉢')})</div>`,fields:[{label:'㉠',kind:'num',ans:b1},{label:'㉡',kind:'num',ans:a2},{label:'㉢',kind:'num',ans:l}],hints:['통분한 두 분수의 분모는 같아요 ➜ ㉢',`${a1}에 몇을 곱해서 ${a1*l/b1}이 되었나요?`],sol:`㉢=${l}. ${a1}×${l/b1}=${a1*l/b1}이므로 ㉠=${l}÷${l/b1}=${b1}. ${b2}×${l/b2}=${l}이므로 ㉡=${a2*l/b2}÷${l/b2}=${a2}`}},
  ],
  compare:[
    ()=>{let a1,b1,a2,b2;do{[a1,b1]=CP(3,12);[a2,b2]=CP(3,12)}while(b1===b2||a1*b2===a2*b1);return {id:uid('compare'),tag:'크기 비교',q:`○ 안에 >, =, < 중 알맞은 것을 고르세요. ${fr(a1,b1)} ○ ${fr(a2,b2)}`,fields:[{kind:'select',options:['>','=','<'],ans:CMP(a1*b2,a2*b1)}],hints:['통분하여 분자를 비교해요.'],sol:(()=>{const l=M.lcm(b1,b2);return `(${fr(a1*l/b1,l)}, ${fr(a2*l/b2,l)}) ➜ ${fr(a1,b1)} ${CMP(a1*b2,a2*b1)} ${fr(a2,b2)}`})()}},
    ()=>{const w=M.ri(1,6);let a1,b1,a2,b2;do{[a1,b1]=CP(3,12);[a2,b2]=CP(3,12)}while(b1===b2||a1*b2===a2*b1);const w2=M.pick([w,w,w+1,w-1].filter(x=>x>0));const v1=w+a1/b1,v2=w2+a2/b2;
      return {id:uid('compare'),tag:'대분수 비교',q:`○ 안에 >, =, < 중 알맞은 것을 고르세요. ${fr(a1,b1,w)} ○ ${fr(a2,b2,w2)}`,fields:[{kind:'select',options:['>','=','<'],ans:CMP(v1,v2)}],hints:['자연수 부분을 먼저 비교해요.','자연수가 같으면 진분수 부분을 통분해요.'],sol:w!==w2?`자연수 부분 ${w} ${CMP(w,w2)} ${w2}`:`자연수 같음 ➜ ${fr(a1,b1)} ${CMP(a1*b2,a2*b1)} ${fr(a2,b2)}`}},
    ()=>{const T=M.pick([['복숭아','포도','kg'],['우리 반','옆 반','kg'],['빨간 리본','파란 리본','m'],['소담','민재','L']]);let a1,b1,a2,b2;do{[a1,b1]=CP(4,15);[a2,b2]=CP(4,15)}while(b1===b2||a1*b2===a2*b1);
      const big=a1*b2>a2*b1?0:1;const what=T[2]==='kg'?'더 무거운':T[2]==='m'?'더 긴':'더 많이 마신';
      return {id:uid('compare'),tag:'생활 속 비교',q:`${T[0]}은(는) ${fr(a1,b1)} ${T[2]}, ${T[1]}은(는) ${fr(a2,b2)} ${T[2]}입니다. ${what} 쪽은?`,fields:[{kind:'choice',options:[T[0],T[1]],ans:big}],hints:['두 분수를 통분해 보세요.'],sol:(()=>{const l=M.lcm(b1,b2);return `(${fr(a1*l/b1,l)}, ${fr(a2*l/b2,l)}) ➜ ${T[big]}`})()}},
    ()=>{let fs;do{fs=[CP(3,10),CP(3,10),CP(3,10)]}while(new Set(fs.map(([a,b])=>a/b)).size<3);const v=fs.map(([a,b])=>a/b);const mx=v.indexOf(Math.max(...v));const mode=M.pick([0,1]);const idx=mode?mx:v.indexOf(Math.min(...v));
      return {id:uid('compare'),tag:'세 분수 비교',q:`가장 ${mode?'큰':'작은'} 분수를 고르세요.`,fields:[{kind:'choice',options:fs.map(([a,b])=>fr(a,b)),ans:idx}],hints:['두 분수씩 차례로 통분하여 비교해요.'],sol:`가장 ${mode?'큰':'작은'} 분수는 ${fr(...fs[idx])}`}},
    ()=>{const pairs=[[1,4,1,3,24],[1,3,1,2,12],[2,5,1,2,20],[1,2,3,4,12],[1,3,3,5,15],[2,3,5,6,18]];const [a1,b1,a2,b2,d]=M.pick(pairs);const lo=a1*d/b1,hi=a2*d/b2;const ans=[];for(let x=Math.floor(lo)+1;x<hi;x++)if(x*b1>a1*d&&x*b2<a2*d)ans.push(x);
      return {id:uid('compare'),tag:'사이에 있는 분수',q:`${fr(a1,b1)}보다 크고 ${fr(a2,b2)}보다 작은 분수 중에서 분모가 ${d}인 분수의 분자를 모두 쓰세요.`,fields:[{kind:'set',ans}],hints:[`두 분수를 분모가 ${d}인 분수로 통분해요.`],sol:`${fr(a1,b1)} = ${fr(lo,d)}, ${fr(a2,b2)} = ${fr(hi,d)} ➜ 분자는 ${fmt(ans)}`}},
  ],
  decimal:[
    ()=>{const [a,b]=M.pick(DEN10);const v=a/b;let dv;do{dv=Math.round((v+M.pick([-0.15,-0.1,-0.05,0,0.05,0.1,0.15,-0.01,0.01]))*100)/100}while(dv<=0||dv>=1);
      return {id:uid('decimal'),tag:'분수와 소수 비교',q:`○ 안에 >, =, < 중 알맞은 것을 고르세요. ${dv} ○ ${fr(a,b)}`,fields:[{kind:'select',options:['>','=','<'],ans:CMP(Math.round(dv*1000),Math.round(v*1000))}],hints:['분수를 소수로 바꾸어 비교해요.','분모를 10이나 100으로 만들어 보세요.'],sol:`${fr(a,b)} = ${toDec(a,b)} ➜ ${dv} ${CMP(Math.round(dv*1000),Math.round(v*1000))} ${fr(a,b)}`}},
    ()=>{const [a,b]=M.pick(DEN10);const k=b<=10?10/b:100/b;return {id:uid('decimal'),tag:'분수를 소수로',q:`${fr(a,b)}을(를) 소수로 나타내세요.`,fields:[{kind:'dec',ans:toDec(a,b)}],hints:['분모가 10 또는 100인 분수로 바꾸어요.'],sol:`${fr(a,b)} = ${fr(a*k,b*k)} = ${toDec(a,b)}`}},
    ()=>{let n;do{n=M.ri(2,98)}while(n%10===0||M.gcd(n,100)===1);const [a,b]=RD(n,100);return {id:uid('decimal'),tag:'소수를 기약분수로',q:`${(n/100).toFixed(2)}을(를) 기약분수로 나타내세요.`,fields:[{kind:'frac',ans:{n:a,d:b}}],hints:[`${(n/100).toFixed(2)} = ${n}/100`,'약분해요.'],sol:`${(n/100).toFixed(2)} = ${fr(n,100)} = ${fr(a,b)}`}},
    ()=>{const w=M.ri(1,4);const [a,b]=M.pick(DEN10.filter(([x,y])=>y>=20));const v=w+a/b;let dv;do{dv=Math.round((v+M.pick([-0.08,-0.03,-0.02,0.02,0.03,0.08]))*100)/100}while(Math.floor(dv)!==w);const P=M.pick([['과학관','미술관'],['도서관','수영장'],['우체국','공원']]);
      return {id:uid('decimal'),tag:'생활 속 비교',q:`학교에서 ${P[0]}까지는 ${dv} km, ${P[1]}까지는 ${fr(a,b,w)} km입니다. 학교에서 더 가까운 곳은?`,fields:[{kind:'choice',options:P,ans:dv<v?0:1}],hints:[`${fr(a,b,w)}을(를) 소수로 바꾸어요.`],sol:`${fr(a,b,w)} = ${toDec(w*b+a,b)} ➜ ${dv<v?`${dv} < ${toDec(w*b+a,b)}`:`${dv} > ${toDec(w*b+a,b)}`} ➜ ${P[dv<v?0:1]}`}},
    ()=>{const pool=M.shuffle(DEN10).slice(0,2);const vals=pool.map(([a,b])=>a/b);let dv;do{dv=Math.round((M.ri(1,9)/10+M.pick([0,0.05]))*100)/100}while(vals.some(v=>Math.abs(v-dv)<1e-9));const items=[...pool.map(([a,b])=>({h:fr(a,b),v:a/b})),{h:String(dv),v:dv}];const sh=M.shuffle(items);const mx=Math.max(...sh.map(x=>x.v));
      return {id:uid('decimal'),tag:'가장 큰 수',q:'가장 큰 수를 고르세요.',fields:[{kind:'choice',options:sh.map(x=>x.h),ans:sh.findIndex(x=>x.v===mx)}],hints:['모두 소수로 바꾸어 비교해 보세요.'],sol:sh.map(x=>`${x.h} = ${Math.round(x.v*1000)/1000}`).join(', ')}},
  ],
};
GEN.project=GEN.compare;

/* ============================================================
   심화 유형 8가지
   ============================================================ */
const TYPES=[
  {no:1,title:'조건에 맞는 크기가 같은 분수',tip:'분모와 분자의 합(또는 차)이 주어지면, 기약분수의 분모와 분자의 합(차)이 몇 배가 되었는지 생각해요. 그 수를 분모와 분자에 곱해요.',
    main:{q:`${fr(3,8)}과 크기가 같은 분수 중에서 분모와 분자의 차가 35인 분수를 구하세요.`,
      steps:[{p:'3/8의 분모와 분자의 차는?',ans:5},{p:'35는 5의 몇 배?',ans:7},{p:'구하는 분수의 분자는?',ans:21},{p:'구하는 분수의 분모는?',ans:56}]},
    gen:()=>{const [a,b]=CP(3,9);const k=M.ri(4,12);return {q:`${fr(a,b)}과(와) 크기가 같은 분수 중에서 분모와 분자의 차가 ${(b-a)*k}인 분수를 구하세요.`,fields:[{kind:'frac',ans:{n:a*k,d:b*k}}],hints:[`${fr(a,b)}의 분모와 분자의 차는 ${b-a}`,`${(b-a)*k}÷${b-a}=?`],sol:`${(b-a)*k}÷${b-a}=${k} ➜ ${fr(a*k,b*k)}`}},
    gen2:()=>{const [a,b]=CP(3,9);const k=M.ri(4,12);return {q:`${fr(a,b)}과(와) 크기가 같은 분수 중에서 분모와 분자의 합이 ${(a+b)*k}인 분수를 구하세요.`,fields:[{kind:'frac',ans:{n:a*k,d:b*k}}],hints:[`분모와 분자의 합 ${a+b}이(가) 몇 배가 되었나요?`],sol:`${(a+b)*k}÷${a+b}=${k} ➜ ${fr(a*k,b*k)}`}}},
  {no:2,title:'분모·분자에 수를 더하거나 빼기',tip:'분자에 수를 더한 뒤 크기가 그대로이려면, 새 분자에 맞는 크기가 같은 분수를 찾아 분모를 정해요. 그 분모와 원래 분모의 차가 더할 수예요.',
    main:{q:`${fr(2,5)}의 분자에 8을 더했을 때 분수의 크기가 변하지 않으려면 분모에 얼마를 더해야 하나요?`,
      steps:[{p:'새 분자는?',ans:10},{p:'2/5와 크기가 같고 분자가 10인 분수의 분모는?',ans:25},{p:'분모에 더해야 하는 수는?',ans:20}]},
    gen:()=>{const [a,b]=CP(2,9);const k=M.ri(2,6);const add=a*k-a;return {q:`${fr(a,b)}의 분자에 ${add}을(를) 더했을 때 분수의 크기가 변하지 않으려면 분모에 얼마를 더해야 하나요?`,fields:[{kind:'num',ans:b*k-b}],hints:[`새 분자는 ${a*k}`,`${fr(a,b)} = ${fr(a*k,'?')}`],sol:`${fr(a,b)} = ${fr(a*k,b*k)} ➜ ${b*k}−${b}=${b*k-b}`}},
    gen2:()=>{const [a,b]=CP(2,7);const k=M.ri(2,5);const x=M.ri(1,9);const D=b*k+x;return {q:`분수 ${fr(a*k,D)}의 분모에서 어떤 수를 빼고 약분하였더니 ${fr(a,b)}이(가) 되었습니다. 어떤 수를 구하세요.`,fields:[{kind:'num',ans:x}],hints:[`분자 ${a*k}는 그대로예요. ${fr(a,b)} = ${fr(a*k,'?')}`],sol:`${fr(a,b)} = ${fr(a*k,b*k)} ➜ ${D}−${b*k}=${x}`}}},
  {no:3,title:'두 분수 사이에 있는 분수',tip:'두 분수를 구하려는 분모로 통분하면 그 사이의 분자를 셀 수 있어요. "기약분수"라는 조건이 있으면 약분되는 것은 빼요.',
    main:{q:`${fr(1,4)}보다 크고 ${fr(2,3)}보다 작은 분수 중에서 분모가 12인 기약분수는 몇 개인가요?`,
      steps:[{p:'1/4을 분모 12로 바꾸면 분자는?',ans:3},{p:'2/3을 분모 12로 바꾸면 분자는?',ans:8},{p:'사이에 있는 분자를 모두 쓰세요',set:true,ans:[4,5,6,7]},{p:'그중 기약분수의 개수는?',ans:2,unit:'개'}]},
    gen:()=>{const d=M.pick([12,18,20,24,30,36]);const ds=M.divs(d).filter(x=>x>1&&x<d);let a1,b1,a2,b2;do{b1=M.pick(ds);b2=M.pick(ds);a1=M.ri(1,b1-1);a2=M.ri(1,b2-1)}while(a1/b1>=a2/b2-0.15);
      const lo=a1*d/b1,hi=a2*d/b2;const xs=[];for(let x=lo+1;x<hi;x++)if(M.gcd(x,d)===1)xs.push(x);
      return {q:`${fr(a1,b1)}보다 크고 ${fr(a2,b2)}보다 작은 분수 중에서 분모가 ${d}인 기약분수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:xs.length,unit:'개'}],hints:[`분모 ${d}로 통분: ${fr(lo,d)}, ${fr(hi,d)}`,`분자가 ${d}와 공약수가 1뿐인 것만 세요.`],sol:`${lo+1}~${hi-1} 중 ${d}와 서로 공약수가 1뿐인 수: ${xs.length?fmt(xs):'없음'} ➜ ${xs.length}개`}},
    gen2:()=>{let a1,b1,a2,b2;do{[a1,b1]=CP(3,7);[a2,b2]=CP(3,9)}while(a2/b2<=a1/b1+0.12);const d=M.pick([24,30,36,40,42,45,48,60]);const xs=[];for(let x=1;x<d;x++)if(x*b1>a1*d&&x*b2<a2*d)xs.push(x);
      return {q:`${fr(a1,b1)}보다 크고 ${fr(a2,b2)}보다 작은 분수 중에서 분모가 ${d}인 분수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:xs.length,unit:'개'}],hints:[`두 분수를 분모 ${d}인 분수와 비교해요. 분자 × ${b1}을(를) ${a1}×${d}와 비교해 봐도 돼요.`],sol:`분자가 ${xs.length?xs[0]+'부터 '+xs[xs.length-1]+'까지':'없음'} ➜ ${xs.length}개`}}},
  {no:4,title:'기약분수의 개수',tip:'분모가 ■인 진분수 중 기약분수는 분자가 ■와 공약수가 1뿐인 수예요. ■의 약수(1 제외)의 배수를 지우고 남은 수를 세요.',
    main:{q:'분모가 18인 진분수 중에서 기약분수는 모두 몇 개인가요?',
      steps:[{p:'분모가 18인 진분수는 모두 몇 개?',ans:17},{p:'분자가 2의 배수인 것은 몇 개?',ans:8},{p:'분자가 3의 배수이면서 2의 배수가 아닌 것은 몇 개? (3, 9, 15)',ans:3},{p:'기약분수는 몇 개?',ans:6,unit:'개'}]},
    gen:()=>{const d=M.pick([10,12,14,15,16,20,21,22,24,25,27,28,30]);const c=[...Array(d-1).keys()].map(x=>x+1).filter(x=>M.gcd(x,d)===1);return {q:`분모가 ${d}인 진분수 중에서 기약분수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:c.length,unit:'개'}],hints:[`${d}의 약수 중 1이 아닌 수의 배수를 분자에서 빼요.`],sol:`분자: ${fmt(c)} ➜ ${c.length}개`}},
    gen2:()=>{const d=M.pick([32,64,81,27,125,49]);const c=M.divs(d).filter(x=>x<d);return {q:`분모가 ${d}인 진분수 ${fr(1,d)}, ${fr(2,d)}, …, ${fr(d-1,d)}을(를) 기약분수로 나타냈을 때 분자가 1인 분수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:c.length,unit:'개'}],hints:[`분자가 ${d}의 약수이면 약분해서 분자가 1이 돼요.`],sol:`분자가 ${d}의 약수 ${fmt(c)}일 때 ➜ ${c.length}개`}}},
  {no:5,title:'통분한 결과에서 거꾸로 찾기',tip:'통분한 분수와 원래 분수는 크기가 같아요. 분모가 몇 배 되었는지 보고 분자도 같은 배수만큼 거꾸로 나누어요.',
    main:{q:`두 분수를 통분하였습니다. ㉠+㉡+㉢을 구하세요. (${fr(5,'㉠')}, ${fr('㉡',8)}) ➜ (${fr(20,36)}, ${fr(27,'㉢')})`,
      steps:[{p:'㉢은?',ans:72},{p:'5에 몇을 곱해 20이 되었나요?',ans:4},{p:'㉠은? (36÷4)',ans:9},{p:'㉡은? (72÷8=9, 27÷9)',ans:3},{p:'답: ㉠+㉡+㉢',ans:84}]},
    gen:()=>{let b1,b2;do{b1=M.ri(3,9);b2=M.ri(3,12)}while(b1===b2);const [a1]=[M.ri(1,b1-1)],a2=M.ri(1,b2-1);const l=M.lcm(b1,b2)*M.ri(1,3);
      return {q:`두 분수를 통분하였습니다. ㉠+㉡+㉢을 구하세요.<div class="cond">(${fr(a1,'㉠')}, ${fr('㉡',b2)}) ➜ (${fr(a1*l/b1,l)}, ${fr(a2*l/b2,'㉢')})</div>`,fields:[{kind:'num',ans:b1+a2+l}],hints:['통분한 분모는 같아요.',`${a1}에서 ${a1*l/b1}이 되려면 몇을 곱했을까요?`],sol:`㉢=${l}, ㉠=${b1}, ㉡=${a2} ➜ ${b1+a2+l}`}},
    gen2:()=>{let b1,b2;do{b1=M.ri(3,9);b2=M.ri(4,12)}while(b1===b2||M.gcd(b1,b2)===1);const a1=M.ri(1,b1-1),a2=M.ri(1,b2-1);const p=b1*b2,l=M.lcm(b1,b2);
      return {q:`두 분수를 두 분모의 곱을 공통분모로 하여 통분했더니 (${fr(a1*b2,p)}, ${fr(a2*b1,p)})이(가) 되었습니다. 두 분모의 최소공배수를 공통분모로 하여 다시 통분하세요.`,fields:[{label:'첫째',kind:'frac',ans:{n:a1*l/b1,d:l}},{label:'둘째',kind:'frac',ans:{n:a2*l/b2,d:l}}],hints:[`먼저 원래 두 분수를 찾아요. 하나의 분모는 ${b1}이에요.`],sol:`원래 분수 (${fr(a1,b1)}, ${fr(a2,b2)}) ➜ 최소공배수 ${l} ➜ (${fr(a1*l/b1,l)}, ${fr(a2*l/b2,l)})`}}},
  {no:6,title:'□ 안에 들어갈 수 있는 수',tip:'세 분수를 통분하거나 분자를 같게 만들어서 □의 범위를 정해요. 분자가 같으면 분모가 작을수록 큰 수라는 점을 이용해요.',
    main:{q:`${fr(1,3)} < ${fr('□',18)} < ${fr(5,6)} 에서 □ 안에 들어갈 수 있는 자연수는 몇 개인가요?`,
      steps:[{p:'1/3을 분모 18로 바꾸면 분자는?',ans:6},{p:'5/6을 분모 18로 바꾸면 분자는?',ans:15},{p:'□에 들어갈 수 있는 수의 개수는?',ans:8,unit:'개'}]},
    gen:()=>{const d=M.pick([12,15,18,20,24,30]);const ds=M.divs(d).filter(x=>x>1&&x<d);let a1,b1,a2,b2;do{b1=M.pick(ds);b2=M.pick(ds);a1=M.ri(1,b1-1);a2=M.ri(1,b2-1)}while(a1/b1>=a2/b2-0.2);const lo=a1*d/b1,hi=a2*d/b2;
      return {q:`${fr(a1,b1)} < ${fr('□',d)} < ${fr(a2,b2)} 에서 □ 안에 들어갈 수 있는 자연수를 모두 쓰세요.`,fields:[{kind:'set',ans:[...Array(hi-lo-1).keys()].map(x=>x+lo+1)}],hints:[`분모를 ${d}로 통분해요.`],sol:`${fr(lo,d)} < ${fr('□',d)} < ${fr(hi,d)} ➜ ${lo+1}~${hi-1}`}},
    gen2:()=>{const c=[[2,7,1,3,3],[3,8,3,7,4],[4,9,1,2,5],[1,4,1,2,2],[2,5,4,7,3],[1,2,3,4,4],[1,4,2,7,3]];const [a1,b1,a2,b2,n]=M.pick(c);const ys=[];for(let x=1;x<60;x++){if(a1*x<n*b1&&n*b2<a2*x)ys.push(x)}
      return {q:`${fr(a1,b1)} < ${fr(n,'□')} < ${fr(a2,b2)} 에서 □ 안에 들어갈 수 있는 자연수를 모두 쓰세요.`,fields:[{kind:'set',ans:ys}],hints:['세 분수의 분자를 같게 만들어 보세요.','분자가 같으면 분모가 작을수록 커요.'],sol:`분자를 ${M.lcm(M.lcm(a1,a2),n)}(으)로 같게 만들어 비교 ➜ □ = ${fmt(ys)}`}}},
  {no:7,title:'수 카드로 분수 만들기',tip:'만들 수 있는 진분수를 빠짐없이 쓰고, 기준 분수와 하나씩 비교해요. 가장 큰(작은) 것을 찾을 때는 기준에 가까운 것부터 확인해요.',
    main:{q:'수 카드 3, 5, 8 중에서 2장을 골라 진분수를 만들 때, 1/2보다 큰 분수는 몇 개인가요?',
      steps:[{p:'만들 수 있는 진분수는 몇 개? (3/5, 3/8, 5/8)',ans:3},{p:'1/2보다 큰 분수는 몇 개?',ans:2,unit:'개'}]},
    gen:()=>{let cs;do{cs=M.shuffle([2,3,4,5,6,7,8,9]).slice(0,3).sort((a,b)=>a-b)}while(false);const fs=[];for(const a of cs)for(const b of cs)if(a<b)fs.push([a,b]);const [ra,rb]=M.pick([[1,2],[2,3],[3,4],[2,5]]);const big=fs.filter(([a,b])=>a*rb>ra*b);
      return {q:`수 카드 ${cs.join(', ')} 중에서 2장을 골라 진분수를 만들려고 합니다. ${fr(ra,rb)}보다 큰 분수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:big.length,unit:'개'}],hints:['만들 수 있는 진분수를 모두 써 보세요.'],sol:`${fs.map(([a,b])=>FS(a,b)).join(', ')} 중 ${fr(ra,rb)}보다 큰 것: ${big.length?big.map(([a,b])=>FS(a,b)).join(', '):'없음'}`}},
    gen2:()=>{const cs=M.shuffle([2,3,4,5,6,7,8,9]).slice(0,4).sort((a,b)=>a-b);const fs=[];for(const a of cs)for(const b of cs)if(a<b)fs.push([a,b]);const [ra,rb]=M.pick([[1,2],[2,3],[3,5]]);const c=fs.filter(([a,b])=>a*rb<ra*b);
      if(!c.length)return TYPES[6].gen();const best=c.reduce((m,f)=>f[0]*m[1]>m[0]*f[1]?f:m);const [x,y]=RD(...best);
      return {q:`수 카드 ${cs.join(', ')} 중에서 2장을 골라 진분수를 만들려고 합니다. ${fr(ra,rb)}보다 작은 분수 중에서 가장 큰 분수를 기약분수로 쓰세요.`,fields:[{kind:'frac',ans:{n:x,d:y}}],hints:[`${fr(ra,rb)}보다 작은 분수를 모두 찾은 다음 비교해요.`],sol:`${fr(ra,rb)}보다 작은 분수: ${c.map(([a,b])=>FS(a,b)).join(', ')} ➜ 가장 큰 것 ${FS(...best)} = ${fr(x,y)}`}}},
  {no:8,title:'분수와 소수 섞어 비교하기',tip:'분수와 소수가 섞여 있으면 모두 소수(또는 모두 분수)로 바꾸어 한 줄로 세워요. 분모가 2, 4, 5, 20, 25인 분수는 소수로 바꾸기 쉬워요.',
    main:{q:`세 사람이 같은 양의 사탕 접시에서 사탕을 먹었어요. 수연 ${fr(9,12)}, 준호 0.7, 예지 ${fr(5,8)}. 가장 적게 먹은 사람은?`,
      steps:[{p:'9/12를 기약분수로 하면 분모는?',ans:4},{p:'5/8 = □/1000 에서 □는?',ans:625},{p:'가장 적게 먹은 사람은?',select:['수연','준호','예지'],ans:'예지'}]},
    gen:()=>{const pool=M.shuffle(DEN10).slice(0,2);let dv;do{dv=M.ri(10,95)/100}while(pool.some(([a,b])=>Math.abs(a/b-dv)<1e-9));const it=[{h:fr(...pool[0]),v:pool[0][0]/pool[0][1]},{h:fr(...pool[1]),v:pool[1][0]/pool[1][1]},{h:String(dv),v:dv}];const o=[...it].sort((p,q)=>q.v-p.v);const opts=M.shuffle([o.map(x=>x.h).join(' > '),[o[1],o[0],o[2]].map(x=>x.h).join(' > '),[o[0],o[2],o[1]].map(x=>x.h).join(' > ')]);
      return {q:'큰 수부터 차례로 바르게 쓴 것을 고르세요.',fields:[{kind:'choice',options:opts,ans:opts.indexOf(o.map(x=>x.h).join(' > '))}],hints:['분수를 소수로 바꾸어요.'],sol:it.map(x=>`${x.h}=${Math.round(x.v*1000)/1000}`).join(', ')}},
    gen2:()=>{const [a,b]=M.pick([[2,5],[3,4],[1,4],[3,5],[7,20],[9,25],[4,5]]);const V=Math.round(a/b*100);const lo=V-M.ri(6,14);const c=V-lo-1;
      return {q:`${(lo/100).toFixed(2)}보다 크고 ${fr(a,b)}보다 작은 소수 두 자리 수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:c,unit:'개'}],hints:[`${fr(a,b)} = ${toDec(a,b)}`],sol:`${((lo+1)/100).toFixed(2)}부터 ${((V-1)/100).toFixed(2)}까지 ➜ ${c}개`}}},
];

/* ============================================================
   최상위 도전 (최상위 수학 4단원 LEVEL UP TEST·HIGH LEVEL 유형을 숫자와 상황을 바꾸어 새로 만듦)
   ============================================================ */
const TOP=[
  {q:`${fr(4,7)}과 크기가 같은 분수 중에서 분모가 두 자리 수인 분수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:13,unit:'개'}],hints:['분모는 7의 배수가 돼요.','7×2=14부터 7×14=98까지'],sol:'분모 7×□가 10 이상 99 이하 ➜ □=2, 3, …, 14 ➜ 13개'},
  {q:`${fr(1,6)}보다 크고 ${fr(5,18)}보다 작은 분수 중에서 분모가 72인 분수 중에서 ${fr(1,3)}에 가장 가까운 분수를 기약분수로 쓰세요.`,fields:[{kind:'frac',ans:{n:19,d:72}}],hints:['1/6=12/72, 5/18=20/72','1/3=24/72'],sol:'분자는 13~19, 1/3=24/72에 가장 가까운 것은 19/72 (기약분수)'},
  {q:`아이스크림 가게의 가격표입니다. 1파인트=2컵, 1쿼터=4컵, 1하프갤런=8컵, 1갤런=16컵일 때 ${fr(5,8)}갤런만큼의 아이스크림을 가장 싸게 사려면 얼마가 필요할까요?<div class="cond">컵 4000원 · 파인트 7500원 · 쿼터 14000원 · 하프갤런 26000원 · 갤런 48000원</div>`,fields:[{kind:'num',ans:33500,unit:'원'}],hints:['5/8갤런 = 16컵의 5/8 = 10컵','큰 통이 컵 하나당 더 싸요.'],sol:'10컵 = 하프갤런(8컵)+파인트(2컵) ➜ 26000+7500=33500(원)<br>(쿼터 2개+파인트 35500원, 하프갤런+컵 2개 34000원보다 쌈)'},
  {q:`${fr(3,4)}보다 크고 ${fr(21,25)}보다 작은 소수 두 자리 수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:8,unit:'개'}],hints:['3/4=0.75, 21/25=0.84'],sol:'0.76, 0.77, …, 0.83 ➜ 8개'},
  {q:`상자에 든 구슬을 세 사람이 나누어 가졌습니다. 민수는 전체의 ${fr(3,10)}, 은서는 전체의 ${fr(5,12)}, 도윤이는 나머지를 모두 가졌습니다. 구슬을 가장 많이 가진 사람은?`,fields:[{kind:'choice',options:['민수','은서','도윤'],ans:1}],hints:['전체를 60/60으로 생각해요.','도윤 = 60 − 18 − 25'],sol:'통분: 민수 18/60, 은서 25/60, 도윤 17/60 ➜ 은서'},
  {q:`${fr(1,3)}보다 크고 ${fr(5,6)}보다 작은 분수 중에서 분모가 14인 기약분수는 모두 몇 개인가요?`,fields:[{kind:'num',ans:3,unit:'개'}],hints:['1/3=4.66…/14, 5/6=11.66…/14','분자는 5~11, 그중 2나 7의 배수는 빼요.'],sol:'5/14, 9/14, 11/14 ➜ 3개'},
  {q:`${fr(4,9)} < ${fr(5,'□')} < ${fr(1,2)} 에서 □ 안에 들어갈 수 있는 자연수를 구하세요.`,fields:[{kind:'num',ans:11}],hints:['분자를 20으로 같게 만들어요.','20/45 < 20/(4×□) < 20/40'],sol:'40 < 4×□ < 45 ➜ 4×□=44 ➜ □=11'},
  {q:'어떤 진분수의 분모와 분자의 최대공약수는 12이고, 최소공배수는 360입니다. 분모와 분자의 차가 가장 작을 때의 분수를 기약분수로 나타내세요.',fields:[{kind:'frac',ans:{n:5,d:6}}],hints:['분자=12×㉮, 분모=12×㉯ (㉮, ㉯는 공약수가 1뿐)','㉮×㉯=360÷12=30'],sol:'㉮×㉯=30 ➜ (1,30), (2,15), (3,10), (5,6) ➜ 차가 가장 작은 것: 60/72 = 5/6'},
  {q:`${fr(12,'㉠')}은 1.5보다 크고 2.5보다 작습니다. 분모 ㉠이 될 수 있는 모든 자연수의 합을 구하세요.`,fields:[{kind:'num',ans:18}],hints:['12÷㉠이 1.5와 2.5 사이','㉠=5이면 2.4, ㉠=8이면 1.5'],sol:'12÷2.5=4.8 < ㉠ < 12÷1.5=8 ➜ ㉠=5, 6, 7 ➜ 18'},
  {q:'1부터 7까지의 수 중 서로 다른 두 수를 골라 진분수를 만들려고 합니다. 만들 수 있는 진분수 중 기약분수는 기약분수가 아닌 분수보다 몇 개 더 많은가요?',fields:[{kind:'num',ans:13,unit:'개'}],hints:['진분수는 모두 21개','기약분수가 아닌 것: 2/4, 2/6, 3/6, 4/6'],sol:'21개 중 기약분수가 아닌 것 4개, 기약분수 17개 ➜ 17−4=13(개)'},
  {q:`수 카드 3, 5, 7, 8, 9 중에서 2장을 골라 진분수를 만들려고 합니다. ${fr(1,2)}보다 큰 진분수 중에서 가장 작은 분수를 구하세요.`,fields:[{kind:'frac',ans:{n:5,d:9}}],hints:['분자의 2배가 분모보다 조금만 큰 것을 찾아요.','5/9=0.55…, 3/5=0.6, 5/8=0.625'],sol:'1/2보다 큰 것 중 5/9가 가장 작아요.'},
  {q:`다음 중에서 ${fr(3,4)}보다 큰 수를 <b>모두</b> 고르세요.`,fields:[{kind:'multi',options:[`㉠ ${fr('3+1','4+1')}`,`㉡ ${fr('3−1','4−1')}`,`㉢ ${fr('3+2','4+2')}`,`㉣ ${fr('3×2','4×2')}`,'㉤ 0.8',`㉥ ${fr(31,41)}`],ans:[0,2,4,5]}],hints:['각각 계산해서 3/4=0.75와 비교해요.','31/41과 3/4을 통분하면? 124/164 vs 123/164'],sol:'㉠ 4/5=0.8 ㉡ 2/3 ㉢ 5/6 ㉣ 6/8=3/4(같음) ㉤ 0.8 ㉥ 31/41 > 3/4 ➜ ㉠, ㉢, ㉤, ㉥'},
  {q:'분모와 분자의 합이 90이고, 6으로 약분하면 분모가 분자보다 3만큼 더 큰 분수가 됩니다. 이 분수를 기약분수로 나타내세요.',fields:[{kind:'frac',ans:{n:2,d:3}}],hints:['6으로 약분한 분수의 분모와 분자의 합은 90÷6=15','합 15, 차 3인 두 수'],sol:'약분한 분수: 분자 6, 분모 9 ➜ 원래 분수 36/54 ➜ 기약분수 2/3'},
  {q:`어떤 분수의 분모에서 1을 뺀 후 약분하면 ${fr(1,2)}이 되고, 분모에 4를 더한 후 약분하면 ${fr(1,3)}이 됩니다. 어떤 분수를 구하세요.`,fields:[{kind:'frac',ans:{n:5,d:11}}],hints:['분자를 ▲라고 하면 분모−1=▲×2, 분모+4=▲×3','▲×3 − ▲×2 = 5'],sol:'▲=5 ➜ 분모=11 ➜ 5/11'},
  {q:`다음과 같은 규칙으로 분수를 늘어놓았습니다. ${fr(2,3)}과 크기가 같은 분수는 몇째에 놓이나요?<div class="cond">${fr(3,16)}, ${fr(4,17)}, ${fr(5,18)}, ${fr(6,19)}, …</div>`,fields:[{kind:'num',ans:24,unit:'째'}],hints:['□째 분수는 (2+□)/(15+□)','분모와 분자의 차는 항상 13'],sol:'차가 13이고 2/3과 크기가 같은 분수: 26/39 ➜ 2+□=26 ➜ 24째'},
  {q:`다음 두 식을 모두 만족하는 ㉠과 ㉡의 합을 구하세요.<div class="cond">${fr('㉠','㉡+3')} = ${fr(1,3)}, &nbsp; ${fr('㉠','㉡+10')} = ${fr(1,4)}</div>`,fields:[{kind:'num',ans:25}],hints:['㉡+3 = ㉠×3, ㉡+10 = ㉠×4','두 식을 비교하면 ㉠×4 − ㉠×3 = 7'],sol:'㉠=7, ㉡=18 ➜ 25'},
  {q:`${fr(1,4)}과 ${fr(1,3)} 사이를 똑같이 6칸으로 나눈 수직선이 있습니다. ${fr(1,4)}에서 오른쪽으로 2칸 간 곳의 수를 기약분수로 나타내세요.`,fields:[{kind:'frac',ans:{n:5,d:18}}],hints:['1/4=18/72, 1/3=24/72','한 칸은 1/72'],sol:'18/72 + 2/72 = 20/72 = 5/18'},
  {q:`다음과 같은 규칙으로 분수를 늘어놓았습니다. 40째에 놓이는 분수를 기약분수로 나타내세요.<div class="cond">${fr(1,2)}, ${fr(1,3)}, ${fr(2,3)}, ${fr(1,4)}, ${fr(2,4)}, ${fr(3,4)}, ${fr(1,5)}, …</div>`,fields:[{kind:'frac',ans:{n:2,d:5}}],hints:['분모가 2인 것 1개, 3인 것 2개, 4인 것 3개 …','1+2+…+8=36'],sol:'36째까지 분모 9 끝 ➜ 37째부터 분모 10: 1/10, 2/10, 3/10, 4/10 ➜ 40째 4/10 = 2/5'},
];

/* ============================================================
   서술형 (서술형·논술형 평가 유형, 숫자와 상황을 바꿈)
   ============================================================ */
const ESSAY=[
  {title:'분자에 더한 만큼 분모에는?',q:`${fr(2,7)}의 분자에 6을 더했을 때 분수의 크기가 변하지 않으려면 분모에 얼마를 더해야 하는지 풀이 과정을 쓰고 답을 구하려고 합니다.`,
    steps:[{p:'분자에 6을 더하면 분자는?',num:8,pt:1},{p:'2/7과 크기가 같고 분자가 8인 분수의 분모는?',num:28,pt:2},{p:'분모에 더해야 하는 수는?',num:21,pt:2}],
    model:'분자는 2+6=8이 됩니다. 2/7=8/28이므로 분모가 28이 되어야 합니다. 따라서 분모에 28−7=21을 더해야 합니다.'},
  {title:'좋아하는 음식 조사',q:'반 친구들이 좋아하는 음식을 조사했더니 피자를 좋아하는 학생은 36명, 떡볶이를 좋아하는 학생은 24명이었습니다. 피자를 좋아하는 학생 수를 분모로, 떡볶이를 좋아하는 학생 수를 분자로 하는 분수를 기약분수로 나타내려고 합니다.',
    steps:[{p:'분수로 나타내면? (분자, 분모 순서로)',set:[24,36],pt:2},{p:'36과 24의 최대공약수는?',num:12,pt:2},{p:'기약분수는?',choice:['2/3','4/6','12/18','3/2'],ans:0,pt:2}],
    model:'떡볶이 24명을 분자, 피자 36명을 분모로 하면 24/36입니다. 24와 36의 최대공약수 12로 나누면 기약분수 2/3이 됩니다.'},
  {title:'곱으로 통분한 결과에서 다시 통분하기',q:`두 분수 (□/6, □/8)을 두 분모의 곱을 공통분모로 하여 통분하였더니 (${fr(30,48)}, ${fr(18,48)})이 되었습니다. 두 분수를 두 분모의 최소공배수를 공통분모로 하여 다시 통분하려고 합니다.`,
    steps:[{p:'30/48에서 분모 48을 몇으로 나누면 6이 되나요?',num:8,pt:2},{p:'처음 두 분수는?',choice:['5/6, 3/8','5/6, 2/8','3/6, 3/8'],ans:0,pt:2},{p:'6과 8의 최소공배수로 통분한 두 분수의 분자를 차례로 쓰세요 (공통분모 24)',set:[20,9],pt:2}],
    model:'30/48을 8로 약분하면 5/6, 18/48을 6으로 약분하면 3/8입니다. 6과 8의 최소공배수 24로 통분하면 (20/24, 9/24)입니다.'},
  {title:'수 카드로 만든 진분수',q:`수 카드 3, 5, 8 중에서 2장을 뽑아 한 번씩만 사용하여 만들 수 있는 진분수 중에서 ${fr(1,2)}보다 큰 분수를 모두 구하려고 합니다.`,
    steps:[{p:'만들 수 있는 진분수는 모두 몇 개?',num:3,pt:2},{p:'1/2보다 큰 분수를 고르세요',choice:['3/5, 5/8','3/8, 5/8','3/5, 3/8'],ans:0,pt:3},{p:'1/2보다 큰 분수는 몇 개?',num:2,pt:2}],
    model:'만들 수 있는 진분수는 3/5, 3/8, 5/8입니다. 1/2=0.5와 비교하면 3/5=0.6, 5/8=0.625는 크고 3/8=0.375는 작습니다. 따라서 3/5, 5/8입니다.'},
  {title:'사탕을 가장 적게 먹은 사람',q:`세 접시에 사탕이 같은 수만큼 담겨 있습니다. 수연이는 한 접시의 ${fr(9,12)}, 준호는 0.7, 예지는 ${fr(5,8)}만큼 먹었습니다. 가장 적은 수의 사탕을 먹은 사람을 구하려고 합니다.`,
    steps:[{p:'9/12를 기약분수로 나타내면?',choice:['3/4','9/12','1/4'],ans:0,pt:1},{p:'세 수를 큰 순서로 바르게 쓴 것은?',choice:['3/4 > 0.7 > 5/8','0.7 > 3/4 > 5/8','5/8 > 0.7 > 3/4'],ans:0,pt:3},{p:'가장 적게 먹은 사람은?',choice:['수연','준호','예지'],ans:2,pt:2}],
    model:'9/12=3/4=0.75이고 5/8=0.625입니다. 0.75 > 0.7 > 0.625이므로 가장 적게 먹은 사람은 예지입니다.'},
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
    const model=h('div',{class:'solbox',html:`<b class="jua">모범 풀이</b><br>${E.model}<br><br><b class="jua">스스로 점검</b><br>☐ 약분·통분을 할 때 분모와 분자에 같은 수를 곱하거나 나누었다고 썼나요?<br>☐ 계산 과정이 보이나요?<br>☐ 답에 단위를 붙였나요?`});
    c.append(h('div',{class:'jua',style:'margin-top:10px'},'✏️ 나의 풀이 쓰기'),ta,h('div',{class:'acts'},h('button',{class:'btn ghost small',onclick:()=>{model.style.display='block'}},'모범 풀이와 비교하기')),model);
    app.append(c);
  });
}

/* ============================================================
   발견 노트
   ============================================================ */
function renderNotes(){
  app.append(h('section',{class:'lesson-head',style:'--c:var(--sun)'},h('div',{class:'kicker'},'발견 노트'),h('h1',{},'내가 찾은 규칙 모아 보기'),h('p',{},'탐구하며 쓴 글이 모여 있어요. 친구나 선생님께 보여 주고 이야기 나눠 보세요.')));
  const labels={"same-1": "1단계 크기가 같은 분수", "reduce-1": "2단계 약분", "common-1": "3단계 통분", "compare-1": "4단계 크기 비교", "decimal-1": "5단계 분수와 소수", "project-1": "6단계 해결 방법", "project-2": "6단계 내가 만든 문제"};
  ESSAY.forEach((E,i)=>labels['essay-'+i]='서술형 '+(i+1)+' · '+E.title);
  let any=false;const all=[];
  Object.entries(labels).forEach(([k,lab])=>{const v=(S.notes[k]||'').trim();if(v){any=true;all.push(`[${lab}]\n${v}`);app.append(h('div',{class:'q-box'},h('b',{},lab),h('div',{style:'white-space:pre-wrap'},v)))}});
  if(!any) app.append(h('div',{class:'card'},'아직 쓴 발견이 없어요. 탐구 활동의 ✏️ 칸에 생각을 써 보세요!'));
  else{const fb=h('span',{class:'small'});app.append(h('div',{class:'row',style:'margin-top:12px'},h('button',{class:'btn',onclick:()=>{navigator.clipboard.writeText(all.join('\n\n')).then(()=>fb.textContent='복사했어요! 학습지나 패들렛에 붙여 넣으세요.').catch(()=>fb.textContent='복사가 막혀 있어요. 직접 선택해서 복사해 주세요.')}},'📋 노트 전체 복사'),fb))}
  app.append(h('div',{class:'row',style:'margin-top:24px'},h('button',{class:'btn ghost small',onclick:(e)=>{if(e.target.dataset.c){S={explore:{},concept:{},solved:{},notes:{},__reset:Date.now()};save();route()}else{e.target.dataset.c=1;e.target.textContent='정말 지울까요? 한 번 더 누르세요'}}},'기록 모두 지우기')));
}

updateWho();ensureStudent(route);flushLog();
