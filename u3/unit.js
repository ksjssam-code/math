/* ============================================================
   5-1 3단원 대응 관계 — 단원 구성
   (교과서·익힘·지도서의 흐름을 따르고, 문제는 숫자와 상황을 바꾸어 새로 만들었어요)
   ============================================================ */
const LESSONS=[
  {key:'pair',no:1,title:'두 양 사이의 관계',sub:'세발자전거 가게에서 바퀴를 세어요',color:'var(--coral)',page:'교과서 74~76쪽 · 익힘 50~51쪽'},
  {key:'formula',no:2,title:'대응 관계를 식으로',sub:'마술 상자의 규칙을 알아맞혀요',color:'var(--sky)',page:'교과서 77~79쪽 · 익힘 52~53쪽'},
  {key:'life',no:3,title:'생활 속 대응 관계',sub:'우리 동네에서 대응 관계를 찾아 식으로',color:'var(--mint)',page:'교과서 80~81쪽 · 익힘 54~55쪽'},
  {key:'project',no:4,title:'생각을 모아 해결해요',sub:'여행 기념품을 사요 (필요한 정보 고르기)',color:'#2C8C5A',page:'교과서 82~85쪽'},
];
const CONCEPTS={
  pair:{text:'세발자전거 수와 바퀴 수처럼 한 양이 변함에 따라 다른 양이 변할 때, 두 양 사이의 관계를 [대응 관계]라고 합니다. 대응 관계를 찾을 때는 한 양만 보지 않고 [두 양]을 함께 봅니다.',
    extra:'“바퀴 수는 3씩 늘어나요”는 한 양만 본 거예요. “바퀴 수는 자전거 수에 3을 곱한 것과 같아요”처럼 <b>두 양을 함께</b> 말해야 대응 관계예요.'},
  formula:{text:'두 양 사이의 대응 관계를 식으로 간단히 나타낼 때는 각 양을 ○, □, △, ☆ 등과 같은 [기호]로 나타냅니다. △=○×4는 ○=△[÷]4로도 나타낼 수 있습니다.',
    extra:'식이 맞는지는 <b>표에 있는 수를 넣어</b> 확인해요. 그리고 대응 관계를 정하려면 짝 지어진 수가 <b>적어도 두 쌍</b> 필요해요. (1→2만 보면 +1인지 ×2인지 알 수 없어요!)'},
  life:{text:'대응 관계를 식으로 나타내면 한 양만 알아도 [다른 양]을 쉽게 구할 수 있습니다. 같은 대응 관계도 기호나 식의 모양은 [여러 가지]로 나타낼 수 있습니다.',
    extra:'♡=◇×2 는 앵무새 수(◇)와 다리 수(♡), 자전거 수(◇)와 바퀴 수(♡)처럼 여러 상황에 쓸 수 있어요. 식을 보면 <b>어떤 상황</b>인지 떠올려 봐요.'},
};
const MISCON={
  pair:[{who:'🐰 토토',q:'표를 보고 사탕 봉지 수와 사탕 수 사이의 대응 관계를 써 보세요.<table class="t"><tr><th>봉지 수</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>사탕 수</th><td>6</td><td>12</td><td>18</td><td>24</td></tr></table>',ans:'사탕 수는 6씩 늘어납니다.',
    opts:['맞아요','한 양만 봤어요. 두 양을 함께 말해야 해요','사탕 수는 봉지 수보다 5 많아요'],right:1,why:'“6씩 늘어난다”는 사탕 수 하나만 본 규칙이에요. 대응 관계는 <b>사탕 수는 봉지 수에 6을 곱한 것과 같습니다</b>처럼 두 양을 함께 말해요.'},
    {who:'🐻 곰곰',q:'강아지와 관계있는 두 양을 짝 지어 보세요.',ans:'강아지 나이와 강아지 다리 수는 대응 관계예요. 강아지가 자라면 다리 수도 변하니까요.',
    opts:['맞아요','나이가 변해도 다리 수는 그대로라서 대응 관계가 아니에요'],right:1,why:'강아지가 1살이든 5살이든 다리는 4개예요. 한 양이 변할 때 다른 양이 <b>따라 변하지 않으니</b> 대응 관계가 아니에요. <b>강아지 수와 다리 수</b>는 대응 관계예요.'}],
  formula:[{who:'🦊 여우',q:'한 상자에 공이 5개씩 들어 있어요. 상자 수를 ○, 공 수를 △라고 할 때 식으로 나타내 보세요.',ans:'○=△×5',
    opts:['맞아요','기호를 반대로 썼어요. △=○×5 예요','○=△+5 예요'],right:1,why:'수를 넣어 확인해요. 상자 2개(○=2)면 공은 10개(△=10)인데, ○=△×5에 넣으면 2=10×5 ✖. 바른 식은 <b>△=○×5</b> 또는 <b>○=△÷5</b>예요.'},
    {who:'🐰 토토',q:'○가 1일 때 □는 3이에요. ○와 □ 사이의 대응 관계를 식으로 나타내 보세요.',ans:'□=○×3 이에요. 한 쌍만 봐도 알 수 있어요.',
    opts:['맞아요','한 쌍만으로는 □=○+2인지 □=○×3인지 알 수 없어요'],right:1,why:'1→3은 +2도 되고 ×3도 돼요. 대응 관계를 정하려면 <b>적어도 두 쌍</b>을 봐야 해요. ○가 2일 때 □가 4면 +2, 6이면 ×3이에요.'}],
  life:[{who:'🐻 곰곰',q:'식 ☆=◇×5 를 보고 말해 보세요.',ans:'☆의 값은 ◇의 값과 관계없이 항상 5예요.',
    opts:['맞아요','☆는 ◇가 변하면 함께 변해요'],right:1,why:'◇가 1이면 ☆=5, ◇가 3이면 ☆=15처럼 ☆는 ◇를 따라 변해요. 이렇게 함께 변하는 게 대응 관계예요.'},
    {who:'🦊 여우',q:'긴 의자에 팔걸이가 칸 사이와 양 끝에 있어요. 칸 수를 ○, 팔걸이 수를 △라고 할 때 식으로 나타내 보세요.',ans:'칸이 1개면 팔걸이 2개, 2개면 4개라서 △=○×2예요.',
    opts:['맞아요','칸이 2개면 팔걸이는 3개예요. △=○+1이에요'],right:1,why:'칸 사이마다 하나, 양 끝에 하나씩이라 칸이 2개면 팔걸이는 3개, 3개면 4개예요. 그림을 그려 확인하면 <b>△=○+1</b>이에요.'}],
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
      h('span',{class:'pill'},'3단원 · 대응 관계'),
      h('h1',{html:'직접 <em>세어 보고, 넣어 보고, 찾아보며</em><br>두 양 사이의 대응 관계를 발견해요'}),
      STUDENT?h('div',{class:'small'},`🙂 ${studentLabel()}의 탐구실`):'',
      h('p',{},'개념을 먼저 외우지 않아요. 세발자전거 바퀴를 세고, 마술 상자에 수를 넣고, 동네에서 대응 관계를 찾아보며 규칙을 스스로 식으로 나타내요. 찾은 규칙으로 기본 문제부터 최상위 문제까지 해결해요.'),
      h('div',{class:'row'},
        S.last?h('a',{class:'btn coral',href:'#'+S.last.r,style:'text-decoration:none'},'▶ 이어서 하기: '+S.last.label):h('a',{class:'btn coral',href:'#lesson-pair',style:'text-decoration:none'},'1단계부터 탐구 시작'),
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
    h('div',{class:'card step-card',style:'--c:var(--grape)',onclick:()=>location.hash='challenge',html:`<span class="no">심화</span><h3>심화 유형 8가지</h3><p>도형의 배열, 처음 값이 있는 대응, 시차, 악수까지 유형별로 단계를 밟아 풀어요.</p>`}),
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

/* ---------- 탐구 1: 두 양 사이의 관계 (세발자전거 가게) ---------- */
const EXPLORE={};
EXPLORE.pair=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🛺'),h('div',{html:'세발자전거 가게예요. 자전거를 한 대씩 늘려 보면서 <b>자전거 수</b>가 변할 때 <b>바퀴 수</b>가 어떻게 변하는지 표에 기록해 보세요.'})));
  const card=h('div',{class:'card'});root.append(card);
  let n=1;const rec=new Map();
  const shop=h('div',{class:'bike-shop'});const cnt=h('span',{class:'jua',style:'font-size:20px'});
  const tbl=h('div');const fb=h('div',{class:'fb'});
  function draw(){
    shop.innerHTML='';cnt.textContent=`세발자전거 ${n}대`;
    for(let i=0;i<n;i++){const b=h('div',{class:'bike'},h('div',{class:'bike-body'},'🛺'),h('div',{class:'wheels'},...[0,1,2].map(()=>h('i'))));shop.append(b)}
    shop.append(h('div',{class:'small',style:'width:100%'},`바퀴를 세어 보세요 ➜ ${n}대일 때 바퀴는 몇 개?`));
  }
  const wIn=h('input',{class:'ans',inputmode:'numeric',placeholder:'바퀴 수'});
  function drawTbl(){const ks=[...rec.keys()].sort((a,b)=>a-b);
    tbl.innerHTML=`<table class="t"><tr><th>자전거 수(대)</th>${ks.map(k=>`<td>${k}</td>`).join('')}</tr><tr><th>바퀴 수(개)</th>${ks.map(k=>`<td>${rec.get(k)}</td>`).join('')}</tr></table>`;
    if(rec.size>=4&&!ask.isConnected) card.append(ask);}
  card.append(h('div',{class:'row'},h('button',{class:'btn ghost small',onclick:()=>{if(n>1){n--;draw()}}},'− 한 대'),cnt,h('button',{class:'btn ghost small',onclick:()=>{if(n<9){n++;draw()}}},'+ 한 대')),shop,
    h('div',{class:'row'},wIn,h('button',{class:'btn small',onclick:()=>{const v=parseNums(wIn.value)[0];if(v===n*3){rec.set(n,v);wIn.value='';wIn.className='ans';drawTbl();toast(`표에 기록했어요 (${rec.size}개)`)}else{wIn.className='ans wrong';toast('바퀴를 다시 세어 보세요')}}},'표에 기록')),
    h('div',{class:'small'},'자전거 수를 바꿔 가며 4번 이상 기록해 보세요. (순서대로 안 해도 돼요!)'),tbl);
  // 대응 관계 말하기
  const ask=h('div',{class:'q-box'});
  const op=h('select',{class:'ans'},h('option',{value:''},'선택'),...['더한','뺀','곱한','나눈'].map(o=>h('option',{value:o},o)));
  const num=h('input',{class:'ans',inputmode:'numeric'});
  ask.append(h('b',{},'🔎 표를 보고 두 양 사이의 관계를 말해요'),h('div',{class:'row',style:'margin-top:6px'},'바퀴 수는 자전거 수에',num,'을/를',op,'것과 같아요.',
    h('button',{class:'btn small',onclick:()=>{const ok=op.value==='곱한'&&parseNums(num.value)[0]===3;fb.className='fb show '+(ok?'good':'bad');
      fb.innerHTML=ok?'맞아요! 자전거 수가 변하면 바퀴 수도 따라 변해요. 이런 관계를 <b>대응 관계</b>라고 해요.':'표에서 자전거 수와 바퀴 수를 <b>같은 칸끼리</b> 비교해 보세요. 1대 ➜ 3개, 2대 ➜ 6개…';
      if(ok){doneExplore('pair',cb);if(!q2.isConnected)root.append(q2)}}},'확인')),fb);
  // 관계있는 양 고르기
  const q2=h('div',{class:'card',style:'margin-top:16px'});
  q2.append(h('h3',{style:'margin:0 0 6px'},'자전거 수와 대응 관계인 것을 모두 골라요'));
  const items=[['바퀴 수',true],['페달 수',true],['손잡이 수',true],['자전거 색깔',false],['가게 주인 나이',false],['안장 수',true]];
  const ch=h('div',{class:'choice'});const sel=new Set();const f2=h('div',{class:'fb'});
  items.forEach(([t],i)=>ch.append(h('button',{onclick:e=>{sel.has(i)?sel.delete(i):sel.add(i);e.target.classList.toggle('sel')}},t)));
  q2.append(ch,h('button',{class:'btn small',style:'margin-top:8px',onclick:()=>{const ok=items.every(([,v],i)=>v===sel.has(i));f2.className='fb show '+(ok?'good':'bad');
    f2.innerHTML=ok?'정확해요! 색깔과 주인 나이는 자전거가 늘어나도 따라 변하지 않아요.':'자전거가 한 대 늘어날 때 <b>따라서 늘어나는 것</b>만 골라요.'}},'확인'),f2);
  q2.append(noteBox('pair-1','내 주변에서 대응 관계인 두 양을 찾아 “○○는 △△에 ●을 곱한(더한) 것과 같아요”처럼 써 보세요.'));
  draw();
  if(S.explore.pair) root.append(q2);
  return root;
};

/* ---------- 탐구 2: 마술 상자 (대응 관계를 식으로) ---------- */
EXPLORE.formula=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🎩'),h('div',{html:'마술 상자에 ○를 넣으면 규칙에 따라 □가 나와요. 수를 넣어 보며 규칙을 찾고 <b>□와 ○를 사용한 식</b>으로 나타내 보세요.'})));
  const card=h('div',{class:'card'});root.append(card);
  const RULES=[['+',3],['+',7],['−',2],['×',4],['×',6],['×',3],['÷',2],['−',5],['+',11],['×',5]];
  let rule,tried;
  const f=x=>rule[0]==='+'?x+rule[1]:rule[0]==='−'?x-rule[1]:rule[0]==='×'?x*rule[1]:x/rule[1];
  const okIn=x=>rule[0]==='÷'?x%rule[1]===0:rule[0]==='−'?x>rule[1]:true;
  const inp=h('input',{class:'ans',inputmode:'numeric',placeholder:'○'});const out=h('div',{class:'magic'});const tbl=h('div');const msg=h('div',{class:'small',style:'min-height:20px'});
  const gOp=h('select',{class:'ans'},h('option',{value:''},'?'),...['+','−','×','÷'].map(o=>h('option',{value:o},o)));const gN=h('input',{class:'ans',inputmode:'numeric'});const fb=h('div',{class:'fb'});
  function reset(){rule=M.pick(RULES);tried=new Map();out.innerHTML='<div class="box">🎩</div>';tbl.innerHTML='';msg.textContent='';fb.className='fb';gOp.value='';gN.value=''}
  function put(){const x=parseNums(inp.value)[0];if(!(x>0)){return}
    if(!okIn(x)){msg.textContent=rule[0]==='÷'?`이 상자는 ${x}를 받을 수 없어요. 다른 수를 넣어 보세요. (힌트: 짝수만 받아요)`:`이 상자는 ${x}를 받을 수 없어요. 더 큰 수를 넣어 보세요.`;return}
    tried.set(x,f(x));out.innerHTML=`<div class="io">○ = ${x}</div><div class="box">🎩</div><div class="io">□ = ${f(x)}</div>`;inp.value='';
    const ks=[...tried.keys()].sort((a,b)=>a-b);tbl.innerHTML=`<table class="t"><tr><th>○</th>${ks.map(k=>`<td>${k}</td>`).join('')}</tr><tr><th>□</th>${ks.map(k=>`<td>${tried.get(k)}</td>`).join('')}</tr></table>`;
    msg.textContent=tried.size===1?'한 쌍만으로는 규칙을 확실히 알 수 없어요. 수를 하나 더 넣어 보세요!':'';}
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')put()});
  card.append(h('div',{class:'row'},'○에 넣을 수',inp,h('button',{class:'btn small',onclick:put},'넣기'),h('button',{class:'btn ghost small',onclick:reset},'🔄 다른 상자')),out,msg,tbl,
    h('div',{class:'q-box'},h('b',{},'규칙을 식으로 나타내요'),h('div',{class:'row',style:'margin-top:6px;font-size:22px'},'□ = ○',gOp,gN,
      h('button',{class:'btn small',onclick:()=>{
        if(tried.size<2){fb.className='fb show bad';fb.innerHTML='수를 <b>두 번 이상</b> 넣어 보고 식을 세워요. 한 쌍으로는 +인지 ×인지 알 수 없어요.';return}
        const ok=gOp.value===rule[0]&&parseNums(gN.value)[0]===rule[1];fb.className='fb show '+(ok?'good':'bad');
        const inv={'+':'−','−':'+','×':'÷','÷':'×'}[rule[0]];
        fb.innerHTML=ok?`정답! □=○${rule[0]}${rule[1]} 이에요. 같은 관계를 <b>○=□${inv}${rule[1]}</b>로도 나타낼 수 있어요. 다른 상자도 맞혀 볼까요?`:'표의 수를 식에 넣어 확인해 보세요. 모든 쌍에 맞아야 해요!';
        logEvent('attempt',{tag:'마술 상자',q:'규칙 찾기',ok:ok?'O':'X',answer:`□=○${gOp.value}${gN.value} (넣은 수 ${tried.size}개)`});
        if(ok){S.magic=(S.magic||0)+1;save();if(S.magic>=2)doneExplore('formula',cb);else toast('한 상자 더 맞히면 탐구 별 ★')}
      }},'확인'))),fb);
  reset();
  root.append(noteBox('formula-1','상자의 규칙을 찾을 때 왜 수를 <b>두 번 이상</b> 넣어 봐야 했나요? 내 말로 써 보세요.'));
  return root;
};

/* ---------- 탐구 3: 생활 속 대응 관계 ---------- */
EXPLORE.life=(L,cb)=>{
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🏘️'),h('div',{html:'우리 동네 곳곳에 대응 관계가 숨어 있어요. 상황마다 두 양을 기호로 나타낸 <b>알맞은 식</b>을 골라 보세요.'})));
  const SC=[
    ['🍿 영화관','팝콘 한 통 4000원','팝콘 통 수 ○, 팝콘 값 △','△=○×4000'],
    ['🪑 공연장','긴 의자: 칸 사이와 양 끝에 팔걸이','의자 칸 수 ○, 팔걸이 수 △','△=○+1'],
    ['🥚 마트','달걀 한 판에 30개','달걀판 수 ○, 달걀 수 △','△=○×30'],
    ['🎂 우리 집','형은 나보다 3살 많아요','내 나이 ○, 형 나이 △','△=○+3'],
    ['🧃 편의점','음료 한 병에 설탕 9 g','설탕의 양 ○, 음료 병 수 △','△=○÷9'],
    ['🚃 놀이공원','열차 칸 수는 연결 고리 수보다 1 많아요','열차 칸 수 ○, 연결 고리 수 △','△=○−1'],
  ];
  const bank=['△=○×4000','△=○+1','△=○×30','△=○+3','△=○÷9','△=○−1','△=○×9','△=○×2'];
  const g=h('div',{class:'grid g2'});const sels=[];const fb=h('div',{class:'fb'});
  SC.forEach(([place,info,qty,ans])=>{const s=h('select',{class:'ans'},h('option',{value:''},'식 고르기'),...M.shuffle(bank).map(o=>h('option',{value:o},o)));s.dataset.ans=ans;sels.push(s);
    g.append(h('div',{class:'card'},h('div',{class:'jua',style:'font-size:18px'},place),h('div',{},info),h('div',{class:'small',style:'margin:4px 0'},qty),s))});
  root.append(g,h('div',{class:'row',style:'margin-top:10px'},h('button',{class:'btn',onclick:()=>{let ok=0;sels.forEach(s=>{const r=s.value===s.dataset.ans;s.className='ans '+(r?'right':'wrong');if(r)ok++});
    fb.className='fb show '+(ok===sels.length?'good':'bad');fb.innerHTML=ok===sels.length?'모두 찾았어요! 식에 수를 넣어 보면 상황과 꼭 맞아요.':`${ok} / ${sels.length} 맞았어요. 빨간 칸은 수를 넣어 확인해 보세요. 예) 팝콘 2통이면 값은?`;
    if(ok===sels.length)doneExplore('life',cb)}},'확인')),fb);
  root.append(noteBox('life-1','식 <b>♡=◇×2</b>로 나타낼 수 있는 상황을 우리 집이나 학교에서 찾아 써 보세요.'));
  return root;
};

/* ---------- 4단계: 생각을 모아 해결해요 (여행 기념품) ---------- */
function exploreProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'✈️'),h('div',{html:'민서가 일본 여행에서 반 친구들에게 줄 선물을 샀어요.<br>① 우리 반 친구 24명에게 <b>열쇠고리 1개와 손수건 1장</b>씩 줄 거예요.<br>② 열쇠고리는 1개에 400엔이에요.<br>③ 100엔은 우리 돈으로 약 900원이에요.<br>④ 손수건은 1장에 300엔이에요.<br>⑤ 엽서는 1장에 120엔이에요.'})));
  const card=h('div',{class:'card'});root.append(card);
  card.append(h('h3',{style:'margin:0 0 6px'},'선물을 사는 데 쓴 돈은 모두 몇 엔일까요?'));
  card.append(renderProblem({id:'project-a',q:'①~⑤ 중에서 문제를 해결하는 데 <b>필요한 정보</b>를 모두 고르세요.',fields:[{kind:'multi',options:['①','②','③','④','⑤'],ans:[0,1,3]}],hints:['열쇠고리와 손수건을 몇 개씩, 얼마에 샀는지가 필요해요.','엔을 원으로 바꾸라는 문제가 아니에요. 엽서는 사지 않았어요.'],sol:'필요한 정보: ① 친구 수, ② 열쇠고리 값, ④ 손수건 값 (③, ⑤는 필요 없어요)'},'Q1',{color:'#2C8C5A'}));
  card.append(renderProblem({id:'project-b',q:'열쇠고리 수를 ○, 열쇠고리 값(엔)을 △라고 할 때 알맞은 식을 고르세요.',fields:[{kind:'choice',options:['△=○+400','△=○×400','○=△×400','△=○×300'],ans:1}],hints:['1개일 때 400엔, 2개일 때 800엔이에요.'],sol:'△=○×400 (또는 ○=△÷400)'},'Q2',{color:'#2C8C5A'}));
  card.append(renderProblem({id:'project-c',q:'선물을 사는 데 쓴 돈은 모두 몇 엔인가요?',fields:[{kind:'num',ans:16800,unit:'엔'}],hints:['열쇠고리 24개 값과 손수건 24장 값을 각각 구해요.','24×400 과 24×300 을 더해요.'],sol:'열쇠고리 24×400=9600(엔), 손수건 24×300=7200(엔) ➜ 9600+7200=16800(엔)'},'Q3',{color:'#2C8C5A',onSolve:()=>doneExplore('project',cb)}));
  root.append(noteBox('project-1','어떻게 해결했는지 친구에게 설명하듯 써 보세요. 필요 없는 정보는 무엇이었고, 왜 필요 없었나요?'));
  return root;
}
function conceptProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'concept'},h('h4',{},'문제 해결 순서'),h('div',{html:'① 무엇을 구하는지 확인 ➜ ② <b>필요한 정보</b>와 필요 없는 정보 가르기 ➜ ③ 표를 그려 두 양의 대응 관계 찾기 ➜ ④ 기호로 식 세우기 ➜ ⑤ 식에 수를 넣어 답 구하고 확인'})));
  const pr=[
    {id:'project-c1',q:'「한 봉지에 귤이 8개씩 들어 있고, 한 봉지는 3000원이에요. 귤 56개를 사려면 몇 봉지가 필요한가요?」<br>필요 없는 정보는?',fields:[{kind:'choice',options:['한 봉지에 귤 8개','한 봉지 3000원','귤 56개'],ans:1}],sol:'봉지 수만 구하므로 가격은 필요 없어요. 56÷8=7(봉지)'},
    {id:'project-c2',q:'위 문제에서 봉지 수를 ☆, 귤 수를 ♡라고 할 때 알맞은 식은?',fields:[{kind:'choice',options:['♡=☆×8','☆=♡×8','♡=☆+8'],ans:0}],sol:'귤 수는 봉지 수의 8배 ➜ ♡=☆×8 (☆=♡÷8)'},
    {id:'project-c3',q:'같은 대응 관계를 나타낸 식끼리 짝 지은 것은?',fields:[{kind:'choice',options:['△=○+6 과 ○=△−6','△=○×6 과 ○=△×6','△=○−6 과 ○=△−6'],ans:0}],sol:'△=○+6 이면 ○는 △보다 6 작아요 ➜ ○=△−6'},
    {id:'project-c4',q:'식 □=◎×12 에서 □가 96이면 ◎는?',fields:[{kind:'num',ans:8}],sol:'◎=□÷12 = 96÷12 = 8'},
  ];
  pr.forEach((p,i)=>root.append(renderProblem(p,'Q'+(i+1),{color:'#2C8C5A',onSolve:()=>{if(pr.every(x=>S.solved[x.id])&&!S.concept.project){S.concept.project=1;save();toast('정리 별 ★ 획득!');logEvent('star',{tag:'정리 별',q:'project'});cb()}}})));
  return root;
}
function ownProject(L,cb){
  const root=h('div');
  root.append(h('div',{class:'story'},h('div',{class:'who'},'🛠️'),h('div',{html:'친구 수와 선물 값을 바꾸어 <b>나만의 문제</b>를 만들고 답을 구해 보세요. 앱이 답을 확인해 줘요.'})));
  const c=h('div',{class:'card'});root.append(c);
  const n=h('input',{class:'ans',type:'number',value:20}),a=h('input',{class:'ans',type:'number',value:350}),b=h('input',{class:'ans',type:'number',value:250});
  const t=h('input',{class:'ans',type:'number'});const fb=h('div',{class:'fb'});const prob=h('div',{class:'q-box'});
  function upd(){prob.innerHTML=`<b>내가 만든 문제</b><br>친구 ${n.value}명에게 ${a.value}엔짜리 열쇠고리 1개와 ${b.value}엔짜리 손수건 1장씩을 선물하려고 합니다. 선물을 사는 데 드는 돈은 모두 몇 엔일까요?`}
  [n,a,b].forEach(x=>x.addEventListener('input',upd));upd();
  c.append(h('div',{class:'row'},'친구',n,'명 · 열쇠고리',a,'엔 · 손수건',b,'엔'),prob,h('div',{class:'row'},'답',t,'엔',h('button',{class:'btn',onclick:()=>{
    const N=+n.value,A=+a.value,B=+b.value;if(!(N>0&&A>0&&B>0))return;const ans=N*A+N*B;const ok=+t.value===ans;
    fb.className='fb show '+(ok?'good':'bad');fb.innerHTML=ok?'완벽해요! 문제를 만들고 해결까지 했어요. 🎉':`열쇠고리 값(${N}×${A})과 손수건 값(${N}×${B})을 각각 구해서 더해 보세요.`;
    logEvent('attempt',{tag:'내가 만든 문제',q:`친구 ${N}명, ${A}엔, ${B}엔`,ok:ok?'O':'X',answer:t.value});
    if(ok){markSolved('project-own');cb()}
  }},'확인')),fb);
  root.append(noteBox('project-2','친구 수를 ○, 쓴 돈을 △라고 할 때 △를 ○로 나타내는 식을 세워 보세요. 왜 그렇게 되나요?'));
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
/* ---------- 표 그리기 도우미 ---------- */
const T2=(a,b,A,B)=>`<table class="t"><tr><th>${a}</th>${A.map(x=>`<td>${x}</td>`).join('')}</tr><tr><th>${b}</th>${B.map(x=>`<td>${x}</td>`).join('')}</tr></table>`;
const SYM=[['○','△'],['□','○'],['◇','♡'],['☆','□'],['△','☆'],['◎','■']];
const MULT=[['세발자전거','바퀴',3,'대','개'],['오리','다리',2,'마리','개'],['거미','다리',8,'마리','개'],['오징어','다리',10,'마리','개'],['책상','다리',4,'개','개'],['꽃(꽃잎 5장)','꽃잎',5,'송이','장'],['상자(구슬 12개씩)','구슬',12,'상자','개'],['묶음(연필 6자루씩)','연필',6,'묶음','자루']];
const OPS=['+','−','×','÷'];

/* ---------- 기본 문제 (단계마다 5문제씩, 누를 때마다 숫자가 바뀌어요) ---------- */
const GEN={
  pair:[
    ()=>{const [a,b,k,u1,u2]=M.pick(MULT);const xs=M.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,5).sort((p,q)=>p-q);const hide=M.shuffle([1,2,3,4]).slice(0,2).sort();
      const ys=xs.map(x=>x*k);
      return {id:uid('pair'),tag:'표 완성하기',q:`${a} 수와 ${b} 수 사이의 대응 관계를 생각하며 표의 빈칸을 채우세요.`+T2(`${a} 수(${u1})`,`${b} 수(${u2})`,xs,ys.map((y,i)=>hide.includes(i)?'?':y)),
        fields:hide.map((i,j)=>({label:`${j===0?'첫째':'둘째'} 빈칸`,kind:'num',ans:ys[i]})),hints:[`${a} 1${u1}에 ${b}는 ${k}${u2}예요.`,`${b} 수 = ${a} 수 × ${k}`],sol:hide.map(i=>`${xs[i]}×${k}=${ys[i]}`).join(', ')}},
    ()=>{const d=M.ri(2,9);const start=M.ri(8,14);const xs=[start,start+1,start+2,start+4];const mode=M.pick([0,1]);
      const opts=mode?[`형 나이는 동생 나이보다 ${d}살 더 많습니다.`,`형 나이는 동생 나이보다 ${d}살 더 적습니다.`,`형 나이는 동생 나이의 ${d}배입니다.`]:[`동생 나이는 형 나이보다 ${d}살 더 적습니다.`,`동생 나이는 형 나이보다 ${d}살 더 많습니다.`,`동생 나이는 형 나이를 ${d}로 나눈 것입니다.`];
      const o=M.shuffle(opts);
      return {id:uid('pair'),tag:'관계 말하기',q:'형 나이와 동생 나이 사이의 대응 관계를 바르게 말한 것은?'+T2('동생 나이(살)','형 나이(살)',xs,xs.map(x=>x+d)),fields:[{kind:'choice',options:o,ans:o.indexOf(opts[0])}],
        hints:['같은 칸의 두 수를 비교해요.','둘은 몇 살 차이인가요?'],sol:`형 나이는 동생 나이보다 ${d}살 많아요 (동생 나이는 형 나이보다 ${d}살 적어요).`}},
    ()=>{const S0=M.pick([['강아지',['강아지 다리 수','강아지 귀 수','강아지 꼬리 수'],'강아지 나이'],['세발자전거',['바퀴 수','페달 수','안장 수'],'자전거 색깔'],['자동차',['바퀴 수','문 손잡이 수','헤드라이트 수'],'운전한 사람 나이'],['꿀벌',['날개 수','다리 수','더듬이 수'],'꿀벌이 난 높이']]);
      const rel=M.pick(S0[1]);const o=M.shuffle([rel,S0[2]]);
      return {id:uid('pair'),tag:'대응 관계 찾기',q:`${S0[0]} 수와 대응 관계가 <b>있는</b> 것을 고르세요.`,fields:[{kind:'choice',options:o,ans:o.indexOf(rel)}],hints:[`${S0[0]} 수가 늘어날 때 따라서 늘어나는 것은?`],sol:`${S0[0]} 수가 변하면 ${rel}도 따라 변해요. ${S0[2]}은(는) ${S0[0]} 수와 관계없어요.`}},
    ()=>{const d=M.ri(3,6);const big=M.pick([20,25,30,40]);
      return {id:uid('pair'),tag:'큰 수의 대응값',q:`지아는 오빠보다 ${d}살 어립니다. 지아가 ${big}살이 되면 오빠는 몇 살인가요?`,fields:[{kind:'num',ans:big+d,unit:'살'}],hints:['나이 차이는 해가 지나도 변하지 않아요.'],sol:`(오빠 나이) = (지아 나이) + ${d} ➜ ${big}+${d}=${big+d}(살)`}},
    ()=>{const n=M.ri(9,25);const m=M.pick([0,1]);
      return m?{id:uid('pair'),tag:'자른 횟수와 도막',q:`긴 끈을 한 번씩 잘라 여러 도막으로 만들려고 합니다. 끈을 ${n}번 자르면 몇 도막이 되나요?`,fields:[{kind:'num',ans:n+1,unit:'도막'}],hints:['1번 자르면 2도막, 2번 자르면 3도막…','(도막 수) = (자른 횟수) + 1'],sol:`도막 수는 자른 횟수보다 1 많아요 ➜ ${n}+1=${n+1}(도막)`}
       :{id:uid('pair'),tag:'자른 횟수와 도막',q:`통나무를 ${n+1}도막으로 자르려고 합니다. 몇 번 잘라야 하나요?`,fields:[{kind:'num',ans:n,unit:'번'}],hints:['1번 자르면 2도막이에요.'],sol:`(자른 횟수) = (도막 수) − 1 ➜ ${n+1}−1=${n}(번)`}},
  ],
  formula:[
    ()=>{const [p,q]=M.pick(SYM);const op=M.pick(['+','×','−']);const k=op==='×'?M.ri(2,9):M.ri(2,12);const xs=[1,2,3,5].map(x=>op==='−'?x+k+1:x);const f=x=>op==='+'?x+k:op==='×'?x*k:x-k;
      const right=`${q}=${p}${op}${k}`;const wrong=[`${p}=${q}${op}${k}`,`${q}=${p}${op==='×'?'+':'×'}${k}`,`${q}=${p}${op==='−'?'+':'−'}${k}`];const o=M.shuffle([right,...wrong]);
      return {id:uid('formula'),tag:'식 고르기',q:`표를 보고 ${p}와 ${q} 사이의 대응 관계를 바르게 나타낸 식을 고르세요.`+T2(p,q,xs,xs.map(f)),fields:[{kind:'choice',options:o,ans:o.indexOf(right)}],hints:['표의 수를 식에 넣어 확인해 보세요.','모든 칸에 맞는 식이어야 해요.'],sol:`${xs.map(x=>`${p}=${x}일 때 ${q}=${f(x)}`).slice(0,2).join(', ')} ➜ ${right}`}},
    ()=>{const [p,q]=M.pick(SYM);const k=M.ri(3,15);const xs=[2,4,5,8];
      return {id:uid('formula'),tag:'식 완성하기',q:`표를 보고 □ 안에 알맞은 수를 쓰세요.`+T2(p,q,xs,xs.map(x=>x*k))+`<div class="cond">식: ${q} = ${p} × ?</div>`,fields:[{kind:'num',ans:k}],hints:[`${q}를 ${p}로 나누어 보세요.`],sol:`${xs[0]*k}÷${xs[0]}=${k} ➜ ${q}=${p}×${k}`}},
    ()=>{const k=M.pick([600,700,800,900,1200,1500]);const n=M.ri(6,15);const thing=M.pick(['공책','지우개','과자','음료수']);
      return {id:uid('formula'),tag:'식으로 구하기',q:`${thing} 1개는 ${k}원입니다. ${thing} 수를 ○, 값을 △라고 하면 △=○×${k}입니다. 값이 ${k*n}원일 때 ${thing}은 몇 개인가요?`,fields:[{kind:'num',ans:n,unit:'개'}],hints:['○=△÷'+k+' 로 바꾸어 생각해요.'],sol:`○=△÷${k} = ${k*n}÷${k} = ${n}(개)`}},
    ()=>{const k=M.pick([2,4,6,8]);const an=M.pick([['개미',6],['거미',8],['오리',2],['고양이',4]]);const [nm,legs]=an;const x=M.ri(5,12);
      const opts=[`${nm}가 ${x}마리일 때 다리는 ${x*legs}개예요.`,`☆=◇×${legs}는 ◇×${legs}=☆로도 나타낼 수 있어요.`,`${nm} 수는 ☆, 다리 수는 ◇로 나타냈어요.`];
      return {id:uid('formula'),tag:'식의 의미',q:`${nm} 수와 ${nm}의 다리 수 사이의 대응 관계를 <b>☆=◇×${legs}</b>로 나타냈습니다. <b>잘못</b> 말한 것을 고르세요.`,fields:[{kind:'choice',options:opts,ans:2}],hints:['다리 수가 수 × '+legs+' 이에요. 곱해지는 쪽이 '+nm+' 수예요.'],sol:`☆=◇×${legs}에서 ◇가 ${nm} 수, ☆가 다리 수예요.`}},
    ()=>{const [p,q]=M.pick(SYM);const op=M.pick(['+','−','×','÷']);const k=M.ri(2,9);const inv={'+':'−','−':'+','×':'÷','÷':'×'}[op];
      const right=`${p}=${q}${inv}${k}`;const o=M.shuffle([right,`${p}=${q}${op}${k}`,`${q}=${p}${inv}${k}`]);
      return {id:uid('formula'),tag:'같은 관계의 다른 식',q:`<b>${q}=${p}${op}${k}</b>와 같은 대응 관계를 나타낸 식을 고르세요.`,fields:[{kind:'choice',options:o,ans:o.indexOf(right)}],hints:['수를 넣어 두 식이 모두 맞는지 확인해요.',`${op}의 반대 계산은 ${inv}예요.`],sol:`${q}=${p}${op}${k} ⇔ ${right}`}},
  ],
  life:[
    ()=>{const s=M.pick([['붕어빵 1개 700원','붕어빵 수','붕어빵 값','×',700],['한 판에 달걀 30개','달걀판 수','달걀 수','×',30],['칸 사이와 양 끝에 팔걸이가 있는 긴 의자','칸 수','팔걸이 수','+',1],['나보다 4살 많은 누나','내 나이','누나 나이','+',4],['한 대에 바퀴 4개인 자동차','자동차 수','바퀴 수','×',4],['열차 칸 수가 연결 고리보다 1 많은 열차','열차 칸 수','연결 고리 수','−',1]]);
      const [p,q]=M.pick(SYM);const right=`${q}=${p}${s[3]}${s[4]}`;const o=M.shuffle([right,`${q}=${p}${s[3]==='×'?'+':'×'}${s[4]}`,`${p}=${q}${s[3]}${s[4]}`]);
      return {id:uid('life'),tag:'상황 ➜ 식',q:`「${s[0]}」<br>${s[1]}를 ${p}, ${s[2]}를 ${q}라고 할 때 알맞은 식은?`,fields:[{kind:'choice',options:o,ans:o.indexOf(right)}],hints:['수를 넣어 확인해요. '+s[1]+'가 2일 때 '+s[2]+'는?'],sol:right}},
    ()=>{const k=M.pick([2,3,4,6,8]);const sit={2:['앵무새 수와 다리 수','양말 켤레 수와 양말 짝 수'],3:['세발자전거 수와 바퀴 수','삼각형 수와 꼭짓점 수'],4:['고양이 수와 다리 수','사각형 수와 변의 수'],6:['곤충 수와 다리 수','육각형 수와 변의 수'],8:['문어 수와 다리 수','거미 수와 다리 수']}[k];
      const others=Object.entries({2:'앵무새 수와 다리 수',3:'삼각형 수와 꼭짓점 수',4:'고양이 수와 다리 수',6:'곤충 수와 다리 수',8:'문어 수와 다리 수'}).filter(([kk])=>+kk!==k).map(x=>x[1]);const right=M.pick(sit);const o=M.shuffle([right,...M.shuffle(others).slice(0,2)]);
      return {id:uid('life'),tag:'식 ➜ 상황',q:`식 <b>♡=◇×${k}</b>로 나타낼 수 있는 상황을 고르세요. (◇는 앞의 양, ♡는 뒤의 양)`,fields:[{kind:'choice',options:o,ans:o.indexOf(right)}],hints:[`앞의 양이 1일 때 뒤의 양이 ${k}인 것을 찾아요.`],sol:right}},
    ()=>{const tot=M.pick([24,30,36,40,50]);const a=M.ri(5,tot-5);
      return {id:uid('life'),tag:'합이 일정한 대응',q:`민준이와 서아가 붙임딱지 ${tot}장을 나누어 가졌습니다. 민준이의 붙임딱지 수를 ◇, 서아의 붙임딱지 수를 ○라고 할 때 ◇+○=${tot}입니다. 민준이가 ${a}장을 가졌다면 서아는 몇 장인가요?`,fields:[{kind:'num',ans:tot-a,unit:'장'}],hints:['○=' + tot + '−◇ 로 바꾸어 생각해요.'],sol:`○=${tot}−◇=${tot}−${a}=${tot-a}(장)`}},
    ()=>{const per=M.pick([40,45,60,75]);const n=M.ri(4,12);const thing=M.pick(['쿠키','머핀','식빵']);
      return {id:uid('life'),tag:'양으로 개수 구하기',q:`${thing} 1개를 만드는 데 버터가 ${per} g 필요합니다. 버터 ${per*n} g으로 ${thing}을 몇 개 만들 수 있나요?`,fields:[{kind:'num',ans:n,unit:'개'}],hints:['(버터의 양) = (개수) × '+per],sol:`(개수) = (버터의 양) ÷ ${per} = ${per*n}÷${per} = ${n}(개)`}},
    ()=>{const d=M.pick([2,3,4]);const s=M.ri(6,13);
      return {id:uid('life'),tag:'출발과 도착',q:`고속버스는 출발하고 ${d}시간 뒤에 도착합니다. 출발 시각을 □시, 도착 시각을 △시라고 할 때 □가 ${s}이면 △는?`+T2('출발 시각(시)','도착 시각(시)',[7,8,10],[7+d,8+d,10+d]),fields:[{kind:'num',ans:s+d,unit:'시'}],hints:['△=□+'+d],sol:`△=□+${d}=${s}+${d}=${s+d}`}},
  ],
};
GEN.project=GEN.life;

/* ============================================================
   심화 유형 8가지
   ============================================================ */
const TYPES=[
  {no:1,title:'도형의 배열과 대응 관계',tip:'성냥개비로 정사각형을 한 줄로 이어 만들면 처음 1개에 4개, 그 뒤로는 3개씩! (성냥개비 수) = (정사각형 수) × 3 + 1. 그림에서 늘어나는 부분을 찾아요.',
    main:{q:'성냥개비로 정사각형을 한 줄로 이어 붙여 만들고 있습니다. 정사각형을 15개 만들려면 성냥개비는 몇 개 필요한가요?',
      steps:[{p:'정사각형 1개에 성냥개비는?',ans:4},{p:'정사각형 2개에는?',ans:7},{p:'정사각형이 1개 늘 때마다 성냥개비는 몇 개씩 늘어나나요?',ans:3},{p:'답: 정사각형 15개에는?',ans:46,unit:'개'}]},
    gen:()=>{const n=M.ri(12,40);return {q:`성냥개비로 정삼각형을 한 줄로 이어 붙여 만들고 있습니다(△▽△▽…). 정삼각형을 ${n}개 만들려면 성냥개비는 몇 개 필요한가요?`,fields:[{kind:'num',ans:2*n+1,unit:'개'}],hints:['1개에 3개, 2개에 5개, 3개에 7개…','(성냥개비 수) = (정삼각형 수) × 2 + 1'],sol:`${n}×2+1=${2*n+1}(개)`}},
    gen2:()=>{const n=M.ri(15,60);const s=3*n+1;return {q:`성냥개비 ${s}개를 모두 사용하여 정사각형을 한 줄로 이어 만들었습니다. 정사각형은 몇 개인가요?`,fields:[{kind:'num',ans:n,unit:'개'}],hints:['(성냥개비 수) = (정사각형 수) × 3 + 1','거꾸로: (정사각형 수) = ((성냥개비 수) − 1) ÷ 3'],sol:`(${s}−1)÷3=${n}(개)`}}},
  {no:2,title:'이어 붙인 도형의 둘레',tip:'크기가 같은 정다각형을 한 줄로 이어 붙이면 붙은 변은 둘레에서 빠져요. 정육각형: 1개 6, 2개 10, 3개 14 ➜ 4씩 늘어요.',
    main:{q:'크기가 같은 정육각형을 한 줄로 이어 붙여 도형을 만듭니다. 정육각형을 30개 이어 붙였을 때 둘레에 있는 변은 몇 개인가요?',
      steps:[{p:'정육각형 1개일 때 둘레의 변은?',ans:6},{p:'2개일 때는? (붙은 변 2개가 빠져요)',ans:10},{p:'1개 늘 때마다 몇 개씩 늘어나나요?',ans:4},{p:'답: 30개일 때는?',ans:122,unit:'개'}]},
    gen:()=>{const n=M.ri(20,60);return {q:`크기가 같은 정사각형 ${n}개를 한 줄로 이어 붙였습니다. 만들어진 도형의 둘레에 있는 변은 몇 개인가요?`,fields:[{kind:'num',ans:2*n+2,unit:'개'}],hints:['1개 4, 2개 6, 3개 8 …','(둘레의 변 수) = (정사각형 수) × 2 + 2'],sol:`${n}×2+2=${2*n+2}(개)`}},
    gen2:()=>{const n=M.ri(20,60);return {q:`크기가 같은 정오각형 ${n}개를 한 줄로 변끼리 이어 붙였습니다. 만들어진 도형의 둘레에 있는 변은 몇 개인가요?`,fields:[{kind:'num',ans:3*n+2,unit:'개'}],hints:['1개 5, 2개 8, 3개 11 …','(둘레의 변 수) = (정오각형 수) × 3 + 2'],sol:`${n}×3+2=${3*n+2}(개)`}}},
  {no:3,title:'처음 값이 있는 대응 관계',tip:'용수철의 처음 길이처럼 0일 때 이미 있는 양이 있으면 식은 (전체) = (처음 값) + (하나당 늘어나는 양) × (개수) 모양이에요.',
    main:{q:'길이가 6 cm인 용수철에 50 g짜리 추를 하나 매달 때마다 3 cm씩 늘어납니다. 추의 수를 ○, 용수철 전체 길이를 △라고 할 때, 전체 길이가 30 cm라면 추를 몇 개 매단 것인가요?',
      steps:[{p:'추를 1개 매달면 전체 길이는? (cm)',ans:9},{p:'추를 2개 매달면? (cm)',ans:12},{p:'식 △=6+○×□에서 □는?',ans:3},{p:'답: 30 cm일 때 추는?',ans:8,unit:'개'}]},
    gen:()=>{const L0=M.ri(4,10),d=M.ri(2,5),n=M.ri(5,12);return {q:`길이가 ${L0} cm인 용수철에 추를 하나 매달 때마다 ${d} cm씩 늘어납니다. 용수철 전체 길이가 ${L0+d*n} cm라면 추를 몇 개 매단 것인가요?`,fields:[{kind:'num',ans:n,unit:'개'}],hints:[`(전체 길이) = ${L0} + (추의 수) × ${d}`,`늘어난 길이만 먼저 구해요: ${L0+d*n}−${L0}`],sol:`(${L0+d*n}−${L0})÷${d}=${n}(개)`}},
    gen2:()=>{const V=M.pick([200,240,300,360]);const r=M.pick([3,4,5,6]);const t=M.ri(10,Math.floor(V/r)-5);return {q:`물탱크에 물이 ${V} L 들어 있습니다. 1분에 ${r} L씩 사용할 때 사용한 시간을 □, 남은 물의 양을 △라고 하면 △=${V}−□×${r}입니다. ${t}분 동안 사용하면 남은 물은 몇 L인가요?`,fields:[{kind:'num',ans:V-r*t,unit:'L'}],hints:['□에 '+t+'을(를) 넣어요.'],sol:`${V}−${t}×${r}=${V-r*t}(L)`}}},
  {no:4,title:'두 상자를 거치는 대응',tip:'가 상자에서 나온 수가 나 상자에 들어가요. 상자마다 따로 규칙을 찾고, 순서대로 계산해요.',
    main:{q:'가 상자는 넣은 수에 3을 곱하고 2를 더합니다. 나 상자는 100에서 넣은 수를 뺍니다. 가 상자에 15를 넣고, 나온 수를 나 상자에 넣으면 나 상자에서 나오는 수는?',
      steps:[{p:'가 상자에서 나오는 수는?',ans:47},{p:'나 상자에서 나오는 수는?',ans:53}]},
    gen:()=>{const a=M.ri(2,4),b=M.ri(1,6),c=M.pick([100,120,150]);const xs=[4,6,9];const x=M.ri(10,20);const mid=a*x+b;
      return {q:`가 상자와 나 상자에 수를 차례로 넣었습니다. 대응 관계를 찾아 가 상자에 ${x}을(를) 넣었을 때 나 상자에서 나오는 수를 구하세요.`+`<table class="t"><tr><th>가에 넣은 수</th>${xs.map(v=>`<td>${v}</td>`).join('')}</tr><tr><th>가에서 나온 수</th>${xs.map(v=>`<td>${a*v+b}</td>`).join('')}</tr><tr><th>나에서 나온 수</th>${xs.map(v=>`<td>${c-(a*v+b)}</td>`).join('')}</tr></table>`,
        fields:[{kind:'num',ans:c-mid}],hints:['가: 넣은 수에 몇을 곱하고 몇을 더할까요? (넣은 수가 1 커지면 나온 수는?)',`나: 두 수를 더해 보세요. 항상 ${c}!`],sol:`가: □×${a}+${b} ➜ ${x}×${a}+${b}=${mid}<br>나: ${c}−□ ➜ ${c}−${mid}=${c-mid}`}},
    gen2:()=>{const k=M.pick([48,60,72,96,120]);const ds=M.divs(k).filter(d=>d>1&&d<k);const xs=M.shuffle(ds).slice(0,4).sort((p,q)=>p-q);const ask=M.pick(ds.filter(d=>!xs.includes(d)).concat(xs))
      ;return {q:`○를 넣으면 ♡가 나오는 상자가 있습니다. 표를 보고 ○에 ${ask}을(를) 넣으면 ♡는 얼마가 나오는지 구하세요.`+T2('○','♡',xs,xs.map(x=>k/x)),fields:[{kind:'num',ans:k/ask}],hints:['○가 커지면 ♡는 작아져요. 더하기·곱하기 관계가 아니에요.','○와 ♡를 곱해 보세요!'],sol:`○×♡=${k} ➜ ♡=${k}÷○=${k}÷${ask}=${k/ask}`}}},
  {no:5,title:'시각과 시차',tip:'두 도시의 시각 차이는 항상 같아요 (대응 관계). (다른 도시 시각) = (서울 시각) − (시차). 날짜가 바뀌는지 꼭 확인!',
    main:{q:'서울이 오후 2시일 때 런던은 같은 날 오전 5시입니다. 서울에 사는 지호가 10월 3일 오후 11시부터 8시간 잤습니다. 지호가 깼을 때 런던은 몇 월 며칠 몇 시인가요?',
      steps:[{p:'서울과 런던의 시각 차이는 몇 시간?',ans:9},{p:'지호가 깬 서울 시각: 10월 며칠?',ans:4},{p:'깬 서울 시각은 오전 몇 시?',ans:7},{p:'그때 런던은 10월 며칠?',ans:3},{p:'런던은 오후 몇 시?',ans:10}]},
    gen:()=>{const d=M.pick([7,8,9]);const city={7:'파리(서머타임)',8:'파리',9:'런던'}[d];const s=M.ri(13,21);
      return {q:`서울과 ${city}의 시각 차이는 ${d}시간이고, ${city}가 더 늦습니다. 서울이 ${s}시(24시간제)일 때 ${city}는 몇 시인가요? (24시간제로)`,fields:[{kind:'num',ans:s-d,unit:'시'}],hints:['(그 도시 시각) = (서울 시각) − 시차'],sol:`${s}−${d}=${s-d}(시)`}},
    gen2:()=>{const d=M.pick([5,6]);const city=d===5?'두바이':'모스크바';const h0=M.ri(1,d-1);
      return {q:`서울이 오후 1시일 때 ${city}는 같은 날 오전 ${13-d-12<=0?13-d:13-d-12}시입니다. 서울이 오전 ${h0}시라면 ${city}는 전날 몇 시인가요? (24시간제로)`,fields:[{kind:'num',ans:24+h0-d,unit:'시'}],hints:[`시차는 ${d}시간이에요.`,'0시보다 앞으로 가면 전날로 넘어가요. 24를 더해 생각해요.'],sol:`${h0}−${d}가 0보다 작으므로 전날 ➜ ${h0}+24−${d}=${24+h0-d}(시)`}}},
  {no:6,title:'단위와 묶음이 있는 대응',tip:'단위를 먼저 맞춰요 (1 kg = 1000 g). 나누고 남은 양으로는 하나를 더 만들 수 없어요 (버림). 판매는 묶음 단위라면 묶음만 세요.',
    main:{q:'쿠키 6개를 만드는 데 밀가루가 300 g 필요합니다. 쿠키는 한 상자에 6개씩 담아 상자 단위로 팝니다. 밀가루 2.2 kg으로 만들어 팔 수 있는 쿠키는 몇 개인가요?',
      steps:[{p:'2.2 kg은 몇 g?',ans:2200},{p:'300 g씩 몇 번 쓸 수 있나요? (남는 것은 버려요)',ans:7},{p:'답: 팔 수 있는 쿠키는?',ans:42,unit:'개'}]},
    gen:()=>{const per=M.pick([250,300,400,450]);const kg=M.pick([1.8,2.5,3.2,3.7,4.1]);const g=Math.round(kg*1000);const b=Math.floor(g/per);
      return {q:`빵 4개를 만드는 데 밀가루가 ${per} g 필요하고, 빵은 4개씩 봉지에 담아 팝니다. 밀가루 ${kg} kg으로 만들어 팔 수 있는 빵은 몇 개인가요?`,fields:[{kind:'num',ans:b*4,unit:'개'}],hints:[`${kg} kg = ${g} g`,`${g}÷${per}의 몫만큼 봉지를 만들 수 있어요.`],sol:`${g}÷${per} ➜ 몫 ${b} ➜ ${b}×4=${b*4}(개)`}},
    gen2:()=>{const r=M.pick([1350,1400,1450]);const won=M.pick([30000,50000,70000]);
      return {q:`어느 날 1달러는 ${r}원입니다. 우리 돈 ${won}원을 달러로 바꾸면 최대 몇 달러까지 바꿀 수 있나요? (1달러 단위로 바꿔요)`,fields:[{kind:'num',ans:Math.floor(won/r),unit:'달러'}],hints:['(원) = (달러) × '+r,'나눗셈의 몫만큼만 바꿀 수 있어요.'],sol:`${won}÷${r} ➜ 몫 ${Math.floor(won/r)} (나머지는 바꿀 수 없어요)`}}},
  {no:7,title:'계속 나누기 (두 배, 네 배씩)',tip:'반으로 자르기를 반복하면 도막 수가 2배씩: 2, 4, 8, 16, … 정사각형의 각 변을 2등분하면 4배씩: 4, 16, 64, … 곱해지는 규칙을 찾아요.',
    main:{q:'긴 종이를 반으로 접어 자르고, 나온 종이를 모두 겹쳐서 다시 반으로 자르는 것을 반복합니다. 종이가 128장이 되려면 몇 번 잘라야 하나요?',
      steps:[{p:'1번 자르면 몇 장?',ans:2},{p:'3번 자르면 몇 장?',ans:8},{p:'답: 128장이 되려면 몇 번?',ans:7,unit:'번'}]},
    gen:()=>{const n=M.ri(5,10);return {q:`끈을 반으로 자르고, 모든 도막을 겹쳐 다시 반으로 자르는 것을 반복합니다. 도막이 ${2**n}개가 되려면 몇 번 잘라야 하나요?`,fields:[{kind:'num',ans:n,unit:'번'}],hints:['도막 수가 2배씩 늘어나요.','2를 몇 번 곱하면 '+2**n+'이 될까요?'],sol:`2를 ${n}번 곱하면 ${2**n} ➜ ${n}번`}},
    gen2:()=>{const n=M.ri(3,5);return {q:`정사각형 모양 밭의 각 변을 2등분하여 작은 정사각형 4개로 나누는 과정을 반복합니다. 이 과정을 ${n}번 하면 밭은 몇 구역으로 나누어지나요?`,fields:[{kind:'num',ans:4**n,unit:'구역'}],hints:['1번 4구역, 2번 16구역 …','4를 '+n+'번 곱해요.'],sol:`4를 ${n}번 곱하면 ${4**n}(구역)`}}},
  {no:8,title:'모두와 한 번씩 (악수와 교점)',tip:'사람이 한 명 늘면 그 사람이 이미 있던 사람 모두와 악수해요. 2명 1번, 3명 3번, 4명 6번 … 더해지는 수가 1씩 커져요. 합 = 사람 수 × (사람 수 − 1) ÷ 2',
    main:{q:'모둠 친구 8명이 서로 한 번씩 악수를 했습니다. 악수는 모두 몇 번 했나요?',
      steps:[{p:'2명이면 몇 번?',ans:1},{p:'3명이면 몇 번?',ans:3},{p:'4명이면 몇 번?',ans:6},{p:'답: 8명이면?',ans:28,unit:'번'}]},
    gen:()=>{const n=M.ri(7,15);return {q:`${n}명이 서로 한 번씩 악수를 하면 악수는 모두 몇 번인가요?`,fields:[{kind:'num',ans:n*(n-1)/2,unit:'번'}],hints:['한 사람은 자기를 뺀 '+(n-1)+'명과 악수해요.','두 사람이 한 번 악수하니 2로 나눠요.'],sol:`${n}×${n-1}÷2=${n*(n-1)/2}(번)`}},
    gen2:()=>{const n=M.ri(8,16);return {q:`평면에 직선 ${n}개를 그어 만나는 점이 가장 많게 하려고 합니다. 만나는 점은 최대 몇 개인가요? (세 직선이 한 점에서 만나지 않고, 평행한 직선도 없어요)`,fields:[{kind:'num',ans:n*(n-1)/2,unit:'개'}],hints:['직선 2개 1점, 3개 3점, 4개 6점 …','두 직선마다 한 번씩 만나요 ➜ 악수와 같아요!'],sol:`${n}×${n-1}÷2=${n*(n-1)/2}(개)`}}},
];

/* ============================================================
   최상위 도전 (최상위 수학 3단원 LEVEL UP·HIGH LEVEL 유형을 숫자와 상황을 바꾸어 새로 만듦)
   ============================================================ */
const TOP=[
  {q:'○를 넣으면 ♡가 나오는 상자가 있습니다. 표를 보고 ㉠+㉡+㉢+㉣을 구하세요.'+T2('○','♡',[1,2,'㉡',6,'㉢',24,72],[72,36,18,'㉠',4,'㉣',1]),fields:[{kind:'num',ans:12+4+18+3}],hints:['○와 ♡를 곱하면 항상 같아요.','○×♡=72'],sol:'○×♡=72 ➜ ㉠=72÷6=12, ㉡=72÷18=4, ㉢=72÷4=18, ㉣=72÷24=3 ➜ 12+4+18+3=37'},
  {q:'크기가 같은 정오각형을 한 줄로 변끼리 이어 붙여 도형을 만듭니다. 정오각형을 80개 이어 붙였을 때 도형의 둘레에 있는 변은 모두 몇 개인가요?',fields:[{kind:'num',ans:242,unit:'개'}],hints:['1개 5, 2개 8, 3개 11 …','(둘레의 변 수) = (정오각형 수) × 3 + 2'],sol:'정오각형이 1개 늘 때마다 둘레의 변은 3개씩 늘어요 ➜ 80×3+2=242(개)'},
  {q:'몸무게가 같은 사람이 운동했을 때 소모하는 열량입니다. 자전거를 32분 동안 타서 소모하는 열량만큼 걷기로 소모하려면 몇 분 동안 걸어야 할까요?'+T2('자전거 탄 시간(분)','열량(kcal)',[4,8,12,'…'],[36,72,108,'…'])+T2('걸은 시간(분)','열량(kcal)',[5,10,15,'…'],[20,40,60,'…']),fields:[{kind:'num',ans:72,unit:'분'}],hints:['자전거: 1분에 몇 kcal? 걷기: 1분에 몇 kcal?','자전거 32분의 열량을 먼저 구해요.'],sol:'자전거 1분 9 kcal ➜ 32분 288 kcal<br>걷기 1분 4 kcal ➜ 288÷4=72(분)'},
  {q:'쿠키 6개를 만드는 데 버터가 90 g 필요합니다. 쿠키를 한 상자에 6개씩 담아 상자 단위로 판다면, 버터 1.25 kg으로 만들어 팔 수 있는 쿠키는 몇 개인가요?',fields:[{kind:'num',ans:78,unit:'개'}],hints:['1.25 kg = 1250 g','1250÷90의 몫 = 만들 수 있는 상자 수'],sol:'1250÷90=13…80 ➜ 13상자 ➜ 13×6=78(개)'},
  {q:'서울이 오후 3시일 때 런던은 같은 날 오전 6시입니다. 런던에 사는 에밀리가 9월 3일 오후 9시부터 7시간 동안 잠을 잤습니다. 에밀리가 깼을 때 서울은 몇 월 며칠 몇 시인가요? (24시간제로)',fields:[{label:'월',kind:'num',ans:9},{label:'일',kind:'num',ans:4},{label:'시',kind:'num',ans:13}],hints:['서울이 런던보다 9시간 빨라요.','에밀리가 깬 런던 시각: 9월 4일 오전 4시'],sol:'런던 9월 3일 21시 + 7시간 = 9월 4일 4시 ➜ 서울은 9시간 더해 9월 4일 13시(오후 1시)'},
  {q:'긴 리본을 반으로 자르고, 나누어진 리본을 모두 겹쳐서 다시 반으로 자르는 것을 반복했습니다. 리본 도막이 1024개가 되게 하려면 몇 번 잘라야 하나요?',fields:[{kind:'num',ans:10,unit:'번'}],hints:['1번 2개, 2번 4개, 3번 8개 …','2를 몇 번 곱하면 1024?'],sol:'2를 10번 곱하면 1024 ➜ 10번'},
  {q:'길이가 8 cm인 용수철에 50 g짜리 추를 매달면 추 1개에 3 cm씩 늘어납니다. 추의 수를 ○, 늘어난 용수철 전체 길이를 △라고 할 때 알맞은 식을 고르고, 전체 길이가 35 cm일 때 매단 추의 수를 구하세요.',fields:[{label:'식',kind:'choice',options:['△=○×3','△=8+○×3','△=○+11','○=△×3+8'],ans:1},{label:'추의 수',kind:'num',ans:9,unit:'개'}],hints:['추를 하나도 안 매달아도 8 cm예요.','(35−8)÷3'],sol:'△=8+○×3 ➜ 35=8+○×3 ➜ ○×3=27 ➜ ○=9'},
  {q:'물탱크에 물이 300 L 들어 있습니다. 1분에 4 L씩 사용할 때 사용한 시간 □(분)와 남은 물의 양 △(L) 사이의 대응 관계를 식으로 나타내고, 남은 물이 112 L가 되는 것은 몇 분 뒤인지 구하세요.',fields:[{label:'식',kind:'choice',options:['△=300−□×4','△=□×4','□=300−△×4','△=300+□×4'],ans:0},{label:'시간',kind:'num',ans:47,unit:'분'}],hints:['쓴 물의 양 = □×4','300−112=188(L)를 썼어요.'],sol:'△=300−□×4 ➜ 쓴 물 188 L ➜ 188÷4=47(분)'},
  {q:'하은이는 모둠 활동에서 처음 만난 친구 9명과 함께 10명이 되었습니다. 모둠의 모든 사람이 서로 한 번씩 악수를 했다면 악수는 모두 몇 번 했나요?',fields:[{kind:'num',ans:45,unit:'번'}],hints:['사람 수가 1, 2, 3, 4 …일 때 악수 수는 0, 1, 3, 6 …','10×9÷2'],sol:'10명이 서로 한 번씩 ➜ 10×9÷2=45(번)'},
  {q:'가 상자와 나 상자에 수를 넣었습니다. 대응 관계를 찾아 가 상자에 30을 넣었을 때 나 상자에서 나오는 수를 구하세요.<table class="t"><tr><th>가에 넣은 수</th><td>5</td><td>8</td><td>11</td><td>14</td></tr><tr><th>가에서 나온 수 (나에 넣은 수)</th><td>13</td><td>19</td><td>25</td><td>31</td></tr><tr><th>나에서 나온 수</th><td>87</td><td>81</td><td>75</td><td>69</td></tr></table>',fields:[{kind:'num',ans:37}],hints:['가: 넣은 수가 3 커지면 나온 수는 6 커져요 ➜ ×2에 몇을 더할까요?','나: 두 수를 더하면 항상 100'],sol:'가: □×2+3 ➜ 30×2+3=63<br>나: 100−□ ➜ 100−63=37'},
  {q:'정사각형 모양의 염전을 각 변을 3등분하여 작은 정사각형 9개로 나누는 과정을 반복합니다. 이 과정을 3번 하면 염전은 모두 몇 구역으로 나누어지나요?',fields:[{kind:'num',ans:729,unit:'구역'}],hints:['1번 9구역, 2번 81구역 …'],sol:'9×9×9=729(구역)'},
  {q:'서준이와 하린이가 대응 관계 알아맞히기를 합니다. 서준이가 2라고 말하면 하린이는 7, 4라고 말하면 13, 7이라고 말하면 22라고 답합니다. 서준이가 5라고 말하면 하린이가 □라고 답할 때, 서준이가 다시 □라고 말하면 하린이는 얼마라고 답해야 할까요?',fields:[{kind:'num',ans:49}],hints:['서준이의 수가 2 커질 때 하린이의 수는 6 커져요 ➜ ×3','×3을 하고 몇을 더할까요?'],sol:'(하린) = (서준)×3+1 ➜ 5 ➜ 16 ➜ 16×3+1=49'},
  {q:'무게가 같은 초콜릿 8개의 무게는 400 g이고, 이 초콜릿은 100 g당 1500원입니다. 초콜릿의 가격을 △, 초콜릿 수를 ☆라고 할 때 알맞은 식을 고르고, 12000원으로는 초콜릿을 몇 개 살 수 있는지 구하세요.',fields:[{label:'식',kind:'choice',options:['△=☆×1500','△=☆×750','△=☆×50','☆=△×750'],ans:1},{label:'개수',kind:'num',ans:16,unit:'개'}],hints:['초콜릿 1개의 무게는 50 g','50 g은 100 g의 절반 ➜ 1개 750원'],sol:'1개 400÷8=50 g ➜ 1500÷2=750원 ➜ △=☆×750 ➜ 12000÷750=16(개)'},
  {q:'어느 주차장은 처음 30분까지 기본요금 2500원이고, 그 다음부터는 10분마다 400원씩 더 냅니다. 주차 시간은 올림하여 십의 자리까지 계산합니다 (예: 41분 ➜ 50분). 1시간 47분 동안 주차했다면 요금은 얼마인가요?'+T2('주차 시간(분)','요금(원)',[30,40,50,60,'…'],[2500,2900,3300,3700,'…']),fields:[{kind:'num',ans:5700,unit:'원'}],hints:['1시간 47분 = 107분 ➜ 110분으로 계산','30분을 넘은 시간은 80분 ➜ 10분이 몇 번?'],sol:'107분 ➜ 110분, 110−30=80분 ➜ 8번 ➜ 2500+8×400=5700(원)'},
  {q:'다음과 같은 규칙으로 정사각형을 놓습니다. 첫째 1개, 둘째 5개(십자 모양), 셋째 13개, 넷째 25개, … 정사각형 수와 1000의 차가 가장 작은 것은 몇째인가요?',fields:[{kind:'num',ans:23,unit:'째'}],hints:['넷째 25 = 4×4 + 3×3, 셋째 13 = 3×3 + 2×2','□째 = □×□ + (□−1)×(□−1)'],sol:'22째: 484+441=925 (차 75), 23째: 529+484=1013 (차 13) ➜ 23째'},
  {q:'바둑돌로 정사각형 모양을 만듭니다. □째에는 한 변에 (□+2)개씩 돌을 놓아 테두리는 흰 돌, 안쪽은 검은 돌로 채웁니다. 아홉째의 검은 돌 수와 열째의 흰 돌 수의 합을 구하세요.',fields:[{kind:'num',ans:125,unit:'개'}],hints:['□째 안쪽 검은 돌은 □×□개','□째 테두리 흰 돌은 (□+2)×4−4개'],sol:'아홉째 검은 돌 9×9=81, 열째 흰 돌 12×4−4=44 ➜ 81+44=125(개)'},
];

/* ============================================================
   서술형 (서술형·논술형 평가 유형, 숫자와 상황을 바꿈)
   ============================================================ */
const ESSAY=[
  {title:'배열 순서와 조각 수',q:'사각형 조각을 첫째 3개, 둘째 6개, 셋째 9개, … 와 같이 규칙적으로 놓았습니다. 배열 순서와 사각형 조각 수 사이의 대응 관계를 쓰고, 열째에 필요한 조각 수를 구하려고 합니다.',
    steps:[{p:'넷째에 필요한 조각은 몇 개?',num:12,pt:1},{p:'대응 관계를 바르게 쓴 것은?',choice:['조각 수는 배열 순서에 3을 곱한 것과 같습니다.','조각 수는 배열 순서에 3을 더한 것과 같습니다.'],ans:0,pt:2},{p:'열째에 필요한 조각은 몇 개?',num:30,pt:2}],
    model:'첫째 3개, 둘째 6개, 셋째 9개이므로 조각 수는 배열 순서에 3을 곱한 것과 같습니다. 따라서 열째에는 10×3=30(개)가 필요합니다.'},
  {title:'나이와 연도',q:'하준이는 2024년에 11살, 2025년에 12살, 2026년에 13살입니다. 하준이가 25살이 되는 해는 몇 년인지 구하려고 합니다.',
    steps:[{p:'(연도)−(하준이 나이)는 항상 얼마?',num:2013,pt:2},{p:'하준이 나이를 ○, 연도를 ◇라고 할 때 알맞은 식은?',choice:['◇=○+2013','◇=○×2013','○=◇+2013'],ans:0,pt:2},{p:'25살이 되는 해는 몇 년?',num:2038,pt:2}],
    model:'연도는 하준이 나이보다 2013 큽니다. 하준이 나이를 ○, 연도를 ◇라고 하면 ◇=○+2013입니다. ○에 25를 넣으면 ◇=25+2013=2038이므로 2038년입니다.'},
  {title:'탁자와 화분',q:'탁자 한 개에 화분이 4개씩 놓여 있습니다. 탁자 수를 ◎, 화분 수를 ■라고 할 때 두 양 사이의 대응 관계를 식으로 나타내려고 합니다.',
    steps:[{p:'탁자가 3개일 때 화분은 몇 개?',num:12,pt:2},{p:'대응 관계를 바르게 쓴 것은?',choice:['화분 수는 탁자 수의 4배입니다.','화분 수는 탁자 수보다 4 많습니다.'],ans:0,pt:2},{p:'알맞은 식은?',choice:['■=◎×4','◎=■×4','■=◎+4'],ans:0,pt:2}],
    model:'탁자가 1개, 2개, 3개일 때 화분은 4개, 8개, 12개로 화분 수는 탁자 수의 4배입니다. 따라서 ■=◎×4 (또는 ◎=■÷4)입니다.'},
  {title:'줄넘기와 열량',q:'줄넘기를 1분 할 때마다 11 kcal를 소모합니다. 줄넘기를 한 시간을 □(분), 소모한 열량을 △(kcal)라고 할 때 식으로 나타내고, 15분 동안 소모한 열량을 구하려고 합니다.',
    steps:[{p:'2분 동안 소모한 열량은?',num:22,pt:1},{p:'알맞은 식은?',choice:['△=□×11','△=□+11','□=△×11'],ans:0,pt:2},{p:'15분 동안 소모한 열량은? (kcal)',num:165,pt:2}],
    model:'1분에 11 kcal씩 소모하므로 소모한 열량은 시간에 11을 곱한 것과 같습니다. △=□×11이고, □가 15이면 △=15×11=165(kcal)입니다.'},
  {title:'사탕을 팔아 이익 남기기',q:'사탕 1개를 만드는 데 320원이 들고, 1개에 500원씩 팝니다. 사탕을 팔아서 2700원의 이익을 얻으려면 사탕을 최소한 몇 개 만들어야 하는지 구하려고 합니다. (만든 사탕은 모두 팔려요)',
    steps:[{p:'사탕 1개를 팔면 이익은 몇 원?',num:180,pt:2},{p:'팔린 사탕 수를 ◇, 이익을 ☆라고 할 때 알맞은 식은?',choice:['☆=◇×180','☆=◇×500','☆=◇+180'],ans:0,pt:3},{p:'최소한 몇 개를 만들어야 하나요?',num:15,pt:2}],
    model:'1개를 팔 때 이익은 500−320=180(원)입니다. 팔린 사탕 수를 ◇, 이익을 ☆라고 하면 ☆=◇×180입니다. ☆가 2700이면 ◇=2700÷180=15이므로 최소 15개를 만들어야 합니다.'},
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
      st.append(h('div',{class:'sl'},`${i+1}단계`),h('div',{class:'row'},h('span',{},s.p),inp,s.unit?h('span',{},s.unit):'',btn,fb));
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
      if(s.choice){const ch=h('div',{class:'choice'});s.choice.forEach((o,j)=>ch.append(h('button',{onclick:(e)=>{[...ch.children].forEach(x=>x.classList.remove('sel'));e.target.classList.add('sel');if(j===s.ans)done();else fb.textContent='다시 생각해 보세요.'}},o)));row.append(ch,fb)}
      else{const inp=h('input',{class:'ans'+(s.set?' wide':''),placeholder:s.set?'예) 1, 2, 3':''});const b=h('button',{class:'btn small',onclick:()=>{const v=parseNums(inp.value);const ok=s.set?sameSet(v,s.set):(v.length===1&&v[0]===s.num);inp.classList.toggle('right',ok);inp.classList.toggle('wrong',!ok);if(ok)done();else fb.textContent='다시 계산해 보세요.'}},'확인');row.append(h('div',{class:'row'},inp,b,fb))}
      c.append(row);
    });
    const ta=h('textarea',{class:'note',placeholder:'위의 단계를 이어서 하나의 풀이로 써 보세요. 왜 그렇게 했는지 이유도 함께!'});ta.value=S.notes['essay-'+ei]||'';ta.addEventListener('input',()=>{S.notes['essay-'+ei]=ta.value;save()});ta.addEventListener('change',()=>{if(ta.value.trim())logEvent('note',{tag:'서술형 풀이',q:E.title,answer:ta.value})});
    const model=h('div',{class:'solbox',html:`<b class="jua">모범 풀이</b><br>${E.model}<br><br><b class="jua">스스로 점검</b><br>☐ 두 양 사이의 대응 관계를 문장이나 식으로 썼나요?<br>☐ 계산 과정이 보이나요?<br>☐ 답에 단위를 붙였나요?`});
    c.append(h('div',{class:'jua',style:'margin-top:10px'},'✏️ 나의 풀이 쓰기'),ta,h('div',{class:'acts'},h('button',{class:'btn ghost small',onclick:()=>{model.style.display='block'}},'모범 풀이와 비교하기')),model);
    app.append(c);
  });
}

/* ============================================================
   발견 노트
   ============================================================ */
function renderNotes(){
  app.append(h('section',{class:'lesson-head',style:'--c:var(--sun)'},h('div',{class:'kicker'},'발견 노트'),h('h1',{},'내가 찾은 규칙 모아 보기'),h('p',{},'탐구하며 쓴 글이 모여 있어요. 친구나 선생님께 보여 주고 이야기 나눠 보세요.')));
  const labels={'pair-1':'1단계 두 양 사이의 관계','formula-1':'2단계 대응 관계를 식으로','life-1':'3단계 생활 속 대응 관계','project-1':'4단계 해결 과정','project-2':'4단계 더 생각하기'};
  ESSAY.forEach((E,i)=>labels['essay-'+i]='서술형 '+(i+1)+' · '+E.title);
  let any=false;const all=[];
  Object.entries(labels).forEach(([k,lab])=>{const v=(S.notes[k]||'').trim();if(v){any=true;all.push(`[${lab}]\n${v}`);app.append(h('div',{class:'q-box'},h('b',{},lab),h('div',{style:'white-space:pre-wrap'},v)))}});
  if(!any) app.append(h('div',{class:'card'},'아직 쓴 발견이 없어요. 탐구 활동의 ✏️ 칸에 생각을 써 보세요!'));
  else{const fb=h('span',{class:'small'});app.append(h('div',{class:'row',style:'margin-top:12px'},h('button',{class:'btn',onclick:()=>{navigator.clipboard.writeText(all.join('\n\n')).then(()=>fb.textContent='복사했어요! 학습지나 패들렛에 붙여 넣으세요.').catch(()=>fb.textContent='복사가 막혀 있어요. 직접 선택해서 복사해 주세요.')}},'📋 노트 전체 복사'),fb))}
  app.append(h('div',{class:'row',style:'margin-top:24px'},h('button',{class:'btn ghost small',onclick:(e)=>{if(e.target.dataset.c){S={explore:{},concept:{},solved:{},notes:{},__reset:Date.now()};save();route()}else{e.target.dataset.c=1;e.target.textContent='정말 지울까요? 한 번 더 누르세요'}}},'기록 모두 지우기')));
}

updateWho();ensureStudent(route);flushLog();
