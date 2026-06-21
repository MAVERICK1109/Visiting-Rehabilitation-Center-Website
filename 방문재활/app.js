// ===== 더미 데이터 =====
const THERAPISTS = [
  {id:1,name:'박지현',avatar:'박',field:['중추신경계'],region:'광주',exp:12,origin:'산재전문병원 출신',rating:4.9,reviews:127,areas:'광주 서구, 남구, 북구',price:65000,voucher:true,
    bio:'뇌졸중·척수손상 환자의 재활치료 12년 전문 경력. 환자 한 분 한 분의 삶의 질 회복을 목표로 합니다.',
    certs:['물리치료사 면허','중추신경계 발달치료(NDT)','보바스 국제공인'],
    userReviews:[{stars:5,text:'어머니의 보행이 4주 만에 눈에 띄게 좋아졌습니다. 매번 친절하게 설명해 주세요.',author:'보호자 김○○'},{stars:5,text:'전문적이면서도 따뜻한 치료사님입니다. 강력 추천!',author:'환자 이○○'},{stars:4,text:'시간 약속도 잘 지키시고 치료 효과가 확실해요.',author:'보호자 최○○'}]},
  {id:2,name:'김대호',avatar:'김',field:['근골격계'],region:'서울',exp:8,origin:'대학병원 정형외과 출신',rating:4.7,reviews:89,areas:'서울 강남, 서초, 송파',price:70000,voucher:true,
    bio:'근골격계 수술 후 재활과 통증 관리를 전문으로 합니다.',certs:['물리치료사 면허','정형도수치료(OMT)','스포츠재활 전문'],
    userReviews:[{stars:5,text:'무릎 수술 후 빠르게 회복할 수 있었어요.',author:'환자 박○○'},{stars:5,text:'운동 방법을 꼼꼼히 알려주셔서 따로 해볼 수 있어요.',author:'환자 정○○'}]},
  {id:3,name:'이수민',avatar:'이',field:['중추신경계','소아'],region:'경기',exp:10,origin:'어린이재활병원 출신',rating:4.8,reviews:156,areas:'경기 수원, 용인, 성남',price:75000,voucher:true,
    bio:'소아 발달재활과 중추신경계 재활 모두 전문적으로 수행합니다.',certs:['물리치료사 면허','소아보바스','감각통합치료'],
    userReviews:[{stars:5,text:'아이가 치료사 선생님만 기다려요. 정말 감사합니다.',author:'보호자 한○○'},{stars:5,text:'발달이 늦었던 아이가 이제 또래를 따라잡고 있어요.',author:'보호자 윤○○'}]},
  {id:4,name:'정하은',avatar:'정',field:['호흡기'],region:'대전',exp:7,origin:'재활전문병원 출신',rating:4.6,reviews:64,areas:'대전 서구, 유성구',price:60000,voucher:false,
    bio:'호흡기 재활 및 심폐기능 회복을 전문으로 합니다.',certs:['물리치료사 면허','심폐재활 전문','호흡치료 자격'],
    userReviews:[{stars:4,text:'만성폐쇄성폐질환으로 힘들었는데 호흡이 편해졌어요.',author:'환자 송○○'}]},
  {id:5,name:'최영수',avatar:'최',field:['중추신경계'],region:'광주',exp:15,origin:'국립재활원 출신',rating:4.9,reviews:203,areas:'광주 동구, 북구, 광산구',price:80000,voucher:true,
    bio:'15년간 중추신경계 손상 환자만 전담해 온 베테랑 치료사입니다.',certs:['물리치료사 면허','PNF국제공인','보바스 고급과정'],
    userReviews:[{stars:5,text:'아버지의 마비된 팔이 움직이기 시작했습니다. 기적 같아요.',author:'보호자 강○○'},{stars:5,text:'경력이 느껴지는 정확한 치료입니다.',author:'환자 임○○'}]},
  {id:6,name:'윤서영',avatar:'윤',field:['근골격계','소아'],region:'부산',exp:6,origin:'스포츠재활센터 출신',rating:4.5,reviews:42,areas:'부산 해운대, 수영구',price:60000,voucher:true,
    bio:'스포츠 손상 재활과 소아 근골격계 문제 해결에 전문성을 가지고 있습니다.',certs:['물리치료사 면허','스포츠재활','근막이완술'],
    userReviews:[{stars:4,text:'운동선수였는데 부상 후 빠르게 복귀했어요.',author:'환자 조○○'}]},
  {id:7,name:'한민준',avatar:'한',field:['중추신경계'],region:'전남',exp:9,origin:'보훈병원 출신',rating:4.7,reviews:78,areas:'전남 순천, 여수, 광양',price:65000,voucher:true,
    bio:'보훈병원에서 9년간 뇌손상·척수손상 재활을 전문으로 해왔습니다.',certs:['물리치료사 면허','NDT국제공인','매트·보행훈련 전문'],
    userReviews:[{stars:5,text:'순천에서 이런 전문가를 만나기 어려웠는데 감사합니다.',author:'보호자 배○○'}]},
  {id:8,name:'오지은',avatar:'오',field:['소아'],region:'서울',exp:11,origin:'소아전문병원 출신',rating:4.8,reviews:112,areas:'서울 마포, 은평, 서대문',price:75000,voucher:true,
    bio:'발달지연 아동의 대·소근육 발달과 일상생활 자립을 돕습니다.',certs:['물리치료사 면허','소아보바스 국제공인','감각통합치료 고급'],
    userReviews:[{stars:5,text:'선생님 덕분에 아이가 처음으로 혼자 걸었어요!',author:'보호자 신○○'}]},
  {id:9,name:'장호진',avatar:'장',field:['근골격계','호흡기'],region:'경기',exp:5,origin:'종합병원 재활의학과 출신',rating:4.4,reviews:35,areas:'경기 안양, 군포, 의왕',price:55000,voucher:false,
    bio:'근골격계 및 호흡기 재활을 복합적으로 수행하는 젊은 치료사입니다.',certs:['물리치료사 면허','도수치료','심폐재활'],
    userReviews:[{stars:4,text:'젊지만 실력이 좋아요. 설명도 친절합니다.',author:'환자 노○○'}]}
];

const JOURNALS = [
  {date:'2026.04.07 (월)',therapist:'박지현',exercises:['보행 훈련 20분','균형 잡기 연습','상지 스트레칭'],comment:'오늘 균형 잡기 연습에서 큰 진전이 있었습니다. 5초 → 12초로 늘었어요!',mood:'😀'},
  {date:'2026.04.04 (금)',therapist:'박지현',exercises:['계단 오르기 연습','악력 운동','앉았다 일어서기'],comment:'계단 3칸을 혼자 힘으로 올라갔습니다. 보호자님도 놀라셨어요.',mood:'😀'},
  {date:'2026.04.02 (수)',therapist:'박지현',exercises:['트레드밀 보행','코어 강화','관절 가동 범위 운동'],comment:'보행 속도가 조금 올라왔습니다. 꾸준히 하면 효과가 클 거예요.',mood:'😐'},
  {date:'2026.03.31 (월)',therapist:'박지현',exercises:['침대 위 운동','보행 보조기 사용 훈련'],comment:'컨디션이 좋지 않아 가벼운 운동 위주로 진행했습니다.',mood:'😢'},
  {date:'2026.03.28 (금)',therapist:'박지현',exercises:['보행 훈련','상지 근력 강화','일상생활 동작 훈련'],comment:'숟가락을 혼자 잡고 식사하는 연습을 시작했습니다.',mood:'😀'},
  {date:'2026.03.26 (수)',therapist:'박지현',exercises:['앉기 균형 연습','하지 스트레칭','호흡 운동'],comment:'앉은 자세에서 양손을 들어올릴 수 있게 되었습니다!',mood:'😀'}
];

// ===== 네비게이션 =====
function toggleMobile(){document.getElementById('navLinks').classList.toggle('open');}
function closeMobile(){document.getElementById('navLinks').classList.remove('open');}

// ===== 치료사 탐색 =====
function filterTherapists(){
  const r=document.getElementById('filter-region').value;
  const f=document.getElementById('filter-field').value;
  const v=document.getElementById('filter-voucher').checked;
  const s=document.getElementById('filter-sort').value;
  let list=THERAPISTS.filter(t=>{
    if(r&&t.region!==r) return false;
    if(f&&!t.field.includes(f)) return false;
    if(v&&!t.voucher) return false;
    return true;
  });
  if(s==='rating') list.sort((a,b)=>b.rating-a.rating);
  if(s==='reviews') list.sort((a,b)=>b.reviews-a.reviews);
  if(s==='experience') list.sort((a,b)=>b.exp-a.exp);
  renderTherapists(list);
}

function renderTherapists(list){
  const g=document.getElementById('therapist-grid');
  if(!list.length){g.innerHTML='<p style="text-align:center;color:var(--gray);grid-column:span 3;">조건에 맞는 치료사가 없습니다.</p>';return;}
  g.innerHTML=list.map(t=>`
    <div class="t-card fade-up visible" onclick="openModal(${t.id})">
      <div class="t-header">
        <div class="t-avatar">${t.avatar}</div>
        <div><span class="t-name">${t.name}</span><span class="t-badge">물리치료사</span></div>
      </div>
      <div class="t-tags">${t.field.map(f=>`<span class="t-tag">#${f}</span>`).join('')}</div>
      <div class="t-info">${t.exp}년 경력 · ${t.origin}</div>
      <div class="t-info">📍 ${t.areas}</div>
      ${t.voucher?'<div class="t-info" style="color:var(--good);font-weight:600;">✅ 바우처 사용 가능</div>':''}
      <div class="t-bottom">
        <span class="t-price">₩${t.price.toLocaleString()}~</span>
        <span class="t-rating">⭐ ${t.rating} (${t.reviews}건)</span>
      </div>
    </div>`).join('');
}

function openModal(id){
  const t=THERAPISTS.find(x=>x.id===id);if(!t)return;
  document.getElementById('modal-body').innerHTML=`
    <div class="modal-profile">
      <div class="modal-avatar">${t.avatar}</div>
      <div><div class="modal-name">${t.name} <span class="t-badge">물리치료사</span></div>
      <div style="color:var(--gray);font-size:14px;">${t.exp}년 경력 · ${t.origin}</div></div>
    </div>
    <div class="modal-section"><h4>자기소개</h4><p style="font-size:14px;color:var(--gray);">${t.bio}</p></div>
    <div class="modal-section"><h4>보유 자격증</h4><div style="display:flex;gap:8px;flex-wrap:wrap;">${t.certs.map(c=>`<span class="t-tag">${c}</span>`).join('')}</div></div>
    <div class="modal-section"><h4>이용자 후기</h4>${t.userReviews.map(r=>`
      <div class="review-item">
        <div class="review-stars">${'⭐'.repeat(r.stars)}</div>
        <div class="review-text">"${r.text}"</div>
        <div class="review-author">— ${r.author}</div>
      </div>`).join('')}</div>
    <a href="#booking" class="btn btn-primary btn-lg" style="width:100%;text-align:center;" onclick="closeModal()">이 치료사에게 예약하기</a>`;
  document.getElementById('therapist-modal').classList.add('open');
}
function closeModal(){document.getElementById('therapist-modal').classList.remove('open');}

// ===== 예약 시뮬레이터 =====
let curStep=1,selFreq=2;
function goStep(n){
  curStep=n;
  document.querySelectorAll('.bk-step').forEach(e=>e.classList.remove('active'));
  document.getElementById('bk-step'+n).classList.add('active');
  document.querySelectorAll('.step-dot').forEach((d,i)=>{
    d.classList.remove('active','done');
    if(i+1<n) d.classList.add('done');
    if(i+1===n) d.classList.add('active');
  });
  if(n===3) buildSummary();
}
function toggleVoucherType(){
  document.getElementById('bk-voucher-type').style.display=document.getElementById('bk-voucher').checked?'block':'none';
  updateCost();
}
function pickTime(el){document.querySelectorAll('.time-btn').forEach(e=>e.classList.remove('active'));el.classList.add('active');}
function pickFreq(el,f){selFreq=f;document.querySelectorAll('.freq-btn').forEach(e=>e.classList.remove('active'));el.classList.add('active');updateCost();}
function updateCost(){
  const total=selFreq*4*65000;
  const hasV=document.getElementById('bk-voucher').checked;
  document.getElementById('cost-preview').innerHTML=`<div>주 ${selFreq}회 × 4주 = ${selFreq*4}회 × ₩65,000 = <strong>₩${total.toLocaleString()}</strong></div>`+(hasV?`<div class="voucher-note">바우처 적용 시 본인부담금 예상: <strong class="highlight">₩${Math.round(total*0.1).toLocaleString()}</strong> (90% 지원)</div>`:'');
  document.getElementById('voucher-note').style.display=hasV?'block':'none';
}
function buildSummary(){
  const n=document.getElementById('bk-name').value||'홍길동';
  const a=document.getElementById('bk-age').value||'72';
  const d=document.getElementById('bk-disease').value;
  const addr=document.getElementById('bk-addr').value||'광주광역시 서구 치평동';
  const hasV=document.getElementById('bk-voucher').checked;
  const total=selFreq*4*65000;
  document.getElementById('bk-summary').innerHTML=`
    <strong>환자:</strong> ${n} (${a}세)<br>
    <strong>상병:</strong> ${d}<br>
    <strong>주소:</strong> ${addr}<br>
    <strong>바우처:</strong> ${hasV?'보유 ('+document.getElementById('bk-voucher-type').value+')':'미보유'}<br>
    <strong>방문:</strong> 주 ${selFreq}회 (${selFreq*4}회/월)<br>
    <strong>예상 비용:</strong> ₩${total.toLocaleString()} ${hasV?'(본인부담 ₩'+Math.round(total*0.1).toLocaleString()+')':''}`;
}
function confirmBooking(){
  document.querySelectorAll('.bk-step').forEach(e=>e.classList.remove('active'));
  document.getElementById('bk-success').classList.add('active');
  document.querySelectorAll('.step-dot').forEach(d=>d.classList.add('done'));
  launchConfetti();
}
function launchConfetti(){
  const c=document.getElementById('confetti-container');c.innerHTML='';
  const colors=['#F97316','#14B8A6','#3B82F6','#EF4444','#10B981','#F59E0B'];
  for(let i=0;i<50;i++){
    const p=document.createElement('div');
    p.style.cssText=`position:fixed;width:8px;height:8px;background:${colors[i%6]};border-radius:50%;top:50%;left:${Math.random()*100}%;opacity:1;z-index:999;pointer-events:none;animation:confettiDrop ${1+Math.random()*1.5}s ease-out forwards;animation-delay:${Math.random()*.3}s;`;
    c.appendChild(p);
  }
  const style=document.createElement('style');
  style.textContent=`@keyframes confettiDrop{0%{transform:translateY(0) rotate(0);opacity:1;}100%{transform:translateY(${window.innerHeight}px) rotate(720deg);opacity:0;}}`;
  document.head.appendChild(style);
  setTimeout(()=>c.innerHTML='',3000);
}

// Calendar
function buildCalendar(){
  const c=document.getElementById('bk-calendar');if(!c) return;
  const days=['일','월','화','수','목','금','토'];
  let html=days.map(d=>`<div class="cal-day cal-header">${d}</div>`).join('');
  const now=new Date();const start=new Date(now);start.setDate(start.getDate()-start.getDay());
  for(let i=0;i<14;i++){
    const d=new Date(start);d.setDate(start.getDate()+i);
    const past=d<new Date(now.getFullYear(),now.getMonth(),now.getDate());
    const isSun=d.getDay()===0;const isSat=d.getDay()===6;
    html+=`<div class="cal-day ${past||isSun?'disabled':''} ${i===1?'selected':''}" onclick="selectDay(this)" style="${isSat?'color:var(--trust);':''}${isSun?'color:var(--bad);':''}">${d.getDate()}</div>`;
  }
  c.innerHTML=html;
}
function selectDay(el){if(el.classList.contains('disabled'))return;document.querySelectorAll('.cal-day:not(.cal-header)').forEach(d=>d.classList.remove('selected'));el.classList.add('selected');}

// ===== 재활 여정 =====
let recoveryChart=null;
function initJourney(){
  // Progress ring
  const circle=document.getElementById('progress-circle');
  if(circle){
    const pct=68;const circ=2*Math.PI*60;
    setTimeout(()=>{circle.style.strokeDashoffset=circ-(circ*pct/100);},500);
    animateCount(document.getElementById('progress-pct'),0,pct,2000);
  }
  // Chart
  drawRecoveryChart('walk');
  // Journal
  const jl=document.getElementById('journal-list');
  if(jl) jl.innerHTML=JOURNALS.map(j=>`
    <div class="j-entry">
      <span class="j-mood">${j.mood}</span>
      <div class="j-date">${j.date}</div>
      <div class="j-therapist">담당: ${j.therapist} 치료사</div>
      <div class="j-exercises">📋 ${j.exercises.join(' · ')}</div>
      <div class="j-comment">💬 "${j.comment}"</div>
    </div>`).join('');
}
function drawRecoveryChart(type){
  const ctx=document.getElementById('recovery-chart');if(!ctx||!window.Chart)return;
  if(recoveryChart) recoveryChart.destroy();
  const data=type==='walk'
    ?{labels:['1주','2주','3주','4주','5주','6주','7주','8주'],d:[0.3,0.35,0.42,0.5,0.58,0.65,0.72,0.8],label:'보행 속도 (m/s)',color:'#0F766E'}
    :{labels:['1주','2주','3주','4주','5주','6주','7주','8주'],d:[8,9,10,11,12,13,14,15],label:'악력 (kg)',color:'#F97316'};
  recoveryChart=new Chart(ctx,{type:'line',data:{labels:data.labels,datasets:[{label:data.label,data:data.d,borderColor:data.color,backgroundColor:data.color+'20',fill:true,tension:.4,pointRadius:5,pointBackgroundColor:data.color}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:type!=='walk'}}}});
  document.getElementById('encourage-msg').textContent=type==='walk'?'🎉 보행 속도가 첫 주 대비 167% 향상되었어요!':'💪 악력이 첫 주 대비 88% 향상되었어요!';
}
function switchChart(el,type){document.querySelectorAll('.ctab').forEach(e=>e.classList.remove('active'));el.classList.add('active');drawRecoveryChart(type);}

// ===== 수익 계산기 =====
function updateCalc(){
  const p=parseInt(document.getElementById('calc-patients').value);
  const f=parseInt(document.getElementById('calc-fee').value);
  document.getElementById('calc-patients-val').textContent=p;
  document.getElementById('calc-fee-val').textContent='₩'+f.toLocaleString();
  const total=p*f;
  const oldFee=Math.round(total*0.45);const newFee=Math.round(total*0.08);
  document.getElementById('calc-old-total').textContent='₩'+total.toLocaleString();
  document.getElementById('calc-old-fee').textContent='-₩'+oldFee.toLocaleString();
  document.getElementById('calc-old-net').textContent='₩'+(total-oldFee).toLocaleString();
  document.getElementById('calc-new-total').textContent='₩'+total.toLocaleString();
  document.getElementById('calc-new-fee').textContent='-₩'+newFee.toLocaleString();
  document.getElementById('calc-new-net').textContent='₩'+(total-newFee).toLocaleString();
  const diff=(total-newFee)-(total-oldFee);
  document.getElementById('calc-diff-val').textContent='₩'+diff.toLocaleString();
}

// ===== 기타 =====
function submitReg(){showToast('✅ 등록 신청이 접수되었습니다! 24시간 내 자격 확인 후 안내드립니다.');}
function toggleFaq(el){el.classList.toggle('open');}
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3500);}

function animateCount(el,from,to,dur){
  const start=performance.now();const isFloat=String(to).includes('.');
  function tick(now){
    const p=Math.min((now-start)/dur,1);const v=from+(to-from)*p;
    el.textContent=isFloat?v.toFixed(1):Math.round(v);
    if(p<1)requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ===== Scroll observer =====
function initObserver(){
  const allFade = document.querySelectorAll('.fade-up');
  // Mark elements for animation first, then observe
  allFade.forEach(el => el.classList.add('will-animate'));
  
  const obs=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});
  },{threshold:0.05, rootMargin:'50px'});
  allFade.forEach(el=>obs.observe(el));

  // Count-up for value cards
  const cobs=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting&&!e.target.dataset.counted){
        e.target.dataset.counted='1';
        const target=parseFloat(e.target.dataset.target);
        animateCount(e.target,0,target,2000);
      }
    });
  },{threshold:0.3});
  document.querySelectorAll('.vcard-num').forEach(el=>cobs.observe(el));

  // Fallback: make everything visible after 2 seconds regardless
  setTimeout(()=>{ allFade.forEach(el=>el.classList.add('visible')); }, 2500);
}

// ===== Init =====
document.addEventListener('DOMContentLoaded',()=>{
  filterTherapists();
  buildCalendar();
  updateCost();
  initJourney();
  updateCalc();
  initObserver();
});
