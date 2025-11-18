const CONFIG = {
  MAX_QUESTIONS: 5,   // số câu lấy ngẫu nhiên từ pool
  MAX_WRONG: 3,        // số sai tối đa cho phép
  questions: [
    {id:'q1', text:'HTML là viết tắt của…', choices:['Hyperlinks and Text Markup Language','Home Tool Markup Language','Hyper Text Markup Language','Hyper Transfer Markup Language'], correctIndex:2},
    {id:'q2', text:'Thẻ nào dùng để chèn JavaScript?', choices:['<javascript>','<script>','<js>','<code>'], correctIndex:1},
    {id:'q3', text:'CSS thuộc loại ngôn ngữ gì?', choices:['Ngôn ngữ lập trình','Ngôn ngữ kịch bản','Ngôn ngữ định kiểu','Ngôn ngữ máy'], correctIndex:2},
    {id:'q4', text:'Trong CSS, thuộc tính nào đổi màu chữ?', choices:['font-style','text-color','background-color','color'], correctIndex:3},
    {id:'q5', text:'Phương thức HTTP dùng để lấy dữ liệu?', choices:['POST','PUT','GET','PATCH'], correctIndex:2},
    {id:'q6', text:'[1,2,3] là kiểu gì trong JS?', choices:['Object','Array','Map','Set'], correctIndex:1},
    {id:'q7', text:'JSON hợp lệ là…', choices:['{a:1}','{"a":1}','{a=1}','(a:1)'], correctIndex:1},
    {id:'q8', text:'const x = 1; x = 2; sẽ…', choices:['OK','Cảnh báo','Lỗi','Tùy trình duyệt'], correctIndex:2},
    {id:'q9', text:'DOM viết tắt của…', choices:['Document Object Model','Data Object Mapping','Document Oriented Memory','Dynamic Object Manager'], correctIndex:0},
    {id:'q10', text:'Flexbox thuộc…', choices:['CSS','HTML','JS','HTTP'], correctIndex:0},
    {id:'q11', text:'Căn giữa theo trục chính trong flex?', choices:['align-items','justify-content','place-items','gap'], correctIndex:1},
    {id:'q12', text:'Phương thức mảng trả mảng đã lọc?', choices:['map','forEach','filter','reduce'], correctIndex:2},
    {id:'q13', text:'LocalStorage lưu trực tiếp kiểu…', choices:['Object','Number','String','Boolean'], correctIndex:2},
    {id:'q14', text:'Bo góc trong CSS?', choices:['border','border-style','border-radius','outline'], correctIndex:2}
  ]
};

/* ===================== STATE & DOM ===================== */
let i = 0;
let wrong = 0;
let status = 'playing'; // 'playing' | 'won' | 'lost'
let GAME_QUESTIONS = [];
let TOTAL = 0;

const scene    = document.getElementById('scene');
const bladeSVG = document.getElementById('bladeSprite');
const bladeHead= document.getElementById('bladeHead');
const rope     = document.getElementById('rope');
const heartsHost = document.getElementById('hearts');
const overlay  = document.getElementById('overlay');
const ovTitle  = document.getElementById('ov-title');
const ovDesc   = document.getElementById('ov-desc');
const retryBtn = document.getElementById('retryBtn');

const progressEl = document.getElementById('progress');
const wrongEl    = document.getElementById('wrong');

const qText      = document.getElementById('qText');
const answersEl  = document.getElementById('answers');

/* ===================== BLADE + ROPE PHYSICS ===================== */
/** offset Y (px) trong toạ độ SVG cho bladeHead
 *  0  = sát trên
 *  1  = chạm tới đỉnh đầu bulldog trong bg1
 */
const TOP_OFFSET      = 0;
const BOTTOM_OFFSET   = 220; // chỉnh nếu muốn dao xuống thấp hơn / cao hơn
const ROPE_BASE_LEN   = 50;  // chiều cao ban đầu của <rect id="rope">
let currentOffset     = 0;

/** Cập nhật lưỡi dao & dây theo tỉ lệ (0..1) */
function setBladeRatio(ratio){
  const t = Math.max(0, Math.min(1, ratio));
  currentOffset = TOP_OFFSET + (BOTTOM_OFFSET - TOP_OFFSET)*t;

  // hạ bladeHead
  bladeHead.style.transform = `translateY(${currentOffset}px)`;

  // kéo dây: scaleY từ đỉnh xuống dưới
  const scale = 1 + currentOffset / ROPE_BASE_LEN;
  rope.style.transform = `scaleY(${scale})`;
}

/* ===================== HELPERS ===================== */
function sampleQuestions(pool, n){
  const arr = pool.slice();
  for(let k=arr.length-1;k>0;k--){
    const j = Math.floor(Math.random()*(k+1));
    [arr[k],arr[j]] = [arr[j],arr[k]];
  }
  const take = Math.min(n, arr.length);
  return arr.slice(0,take);
}

function makeHearts(n=22){
  heartsHost.innerHTML = '';
  for(let k=0;k<n;k++){
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = '❤';
    h.style.left = `${Math.random()*100}%`;
    h.style.animationDelay = `${Math.random()*1.2}s`;
    h.style.animationDuration = `${1.6 + Math.random()*0.9}s`;
    heartsHost.appendChild(h);
  }
}

function freezeButtons(ms=600){
  [...answersEl.children].forEach(btn=>btn.disabled=true);
  setTimeout(()=>{ if(status==='playing'){[...answersEl.children].forEach(btn=>btn.disabled=false);} }, ms);
}

/* ===================== GAME FLOW ===================== */
function init(){
  i=0; wrong=0; status='playing';
  scene.className = 'scene state-play';
  overlay.classList.remove('show');
  bladeSVG.style.display = ''; // hiện lại dao
  setBladeRatio(0); // dao ở trên cùng
  makeHearts();

  GAME_QUESTIONS = sampleQuestions(CONFIG.questions, CONFIG.MAX_QUESTIONS);
  TOTAL = GAME_QUESTIONS.length;

  renderQuestion();
}

function renderQuestion(){
  progressEl.textContent = `${Math.min(i+1, TOTAL)}/${TOTAL}`;
  wrongEl.textContent    = `${wrong}/${CONFIG.MAX_WRONG}`;

  const q = GAME_QUESTIONS[i];
  qText.textContent = q.text;
  answersEl.innerHTML = '';

  q.choices.forEach((choice, idx)=>{
    const btn = document.createElement('button');
    btn.textContent = choice;
    btn.onclick = ()=> onAnswer(idx, btn);
    answersEl.appendChild(btn);
  });
}

function onAnswer(idx, btn){
  if(status !== 'playing') return;
  const q = GAME_QUESTIONS[i];
  const correct = idx === q.correctIndex;

  btn.classList.add(correct ? 'correct' : 'wrong');
  freezeButtons();

  if(!correct){
    wrong++;
    if(wrong <= CONFIG.MAX_WRONG && CONFIG.MAX_WRONG > 0){
      const ratio = wrong / CONFIG.MAX_WRONG;
      setBladeRatio(ratio);
    }
  }

  setTimeout(()=>{
    if(!correct && wrong > CONFIG.MAX_WRONG) return lose();
    i++;
    if(i >= TOTAL) return (wrong <= CONFIG.MAX_WRONG) ? win() : lose();
    renderQuestion();
  }, 500);
}

function win(){
  status = 'won';
  scene.className = 'scene state-win';
  bladeSVG.style.display = 'none';
  ovTitle.textContent = '🎉 You just saved me bro!';
  ovDesc.textContent  = 'Bulldog đã thoát máy chém 😎';
  overlay.classList.add('show');
}

function lose(){
  status = 'lost';
  // cho một nhát “chốt hạ”: hạ thêm chút nữa + kéo dây theo
  const extra = 25;
  currentOffset += extra;
  bladeHead.style.transition = 'transform .25s ease-out';
  rope.style.transition      = 'transform .25s ease-out';

  bladeHead.style.transform = `translateY(${currentOffset}px)`;
  const scale = 1 + currentOffset / ROPE_BASE_LEN;
  rope.style.transform = `scaleY(${scale})`;

  scene.classList.add('shake');

  setTimeout(()=>{
    scene.className = 'scene state-lose';
    bladeSVG.style.display = 'none';
    ovTitle.textContent = '💀 Game over';
    ovDesc.textContent  = `Bạn đã sai quá ${CONFIG.MAX_WRONG} câu.`;
    overlay.classList.add('show');

    // khôi phục transition mặc định cho lượt chơi kế
    bladeHead.style.transition = 'transform .45s cubic-bezier(.2,.8,.2,1)';
    rope.style.transition      = 'transform .45s cubic-bezier(.2,.8,.2,1)';
  }, 260);
}

/* ===================== EVENTS ===================== */
retryBtn.onclick = ()=> init();

window.addEventListener('keydown', e=>{
  if(status !== 'playing') return;
  const idx = ['1','2','3','4'].indexOf(e.key);
  if(idx>=0 && answersEl.children[idx]){
    answersEl.children[idx].click();
  }
});

/* preload backgrounds để đỡ giật */
['./bg1.png','./bg3.png','./bg4.png'].forEach(src=>{
  const img = new Image();
  img.src = src;
});

window.addEventListener('load', init);