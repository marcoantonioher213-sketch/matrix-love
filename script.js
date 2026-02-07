/************ CONFIG ************/
const NAME = "Valita 💖"; // ← CAMBIA SOLO AQUÍ
const PAGE_URL = location.href; // QR apunta a esta página
/********************************/

// Música
const music = bgMusic;
musicBtn.onclick=()=>{music.paused?(music.play(),musicBtn.textContent="🔊"):(music.pause(),musicBtn.textContent="🔇")};

// Intro typing
const msgs=["[█] Conectando corazones...","[█] Descifrando amor...","[█] Sistema protegido."];
let ti=0;
(function type(){ if(ti<msgs.length){typing.append(Object.assign(document.createElement("p"),{textContent:msgs[ti++]}));setTimeout(type,900)} else riddleSection.style.display="block"})();

// Acertijos
sendRiddle.onclick=()=>{
  if(riddleInput.value.trim().toLowerCase()==="amor"){
    introScreen.style.display="none"; mainContent.style.display="block";
    startMatrix(); buildQR();
  } else errorMsg.textContent="❌ Incorrecto";
};

secretButton.onclick=()=>riddleModal.style.display="flex";
unlockLetter.onclick=()=>{
  if(letterAnswer.value.trim().toLowerCase()==="carta"){
    riddleModal.style.display="none";
    countdownAndOpen();
  } else riddleError.textContent="❌ Incorrecto";
};

// Cuenta regresiva + apertura
function countdownAndOpen(){
  countdownModal.style.display="flex";
  let c=3; countdown.textContent=c;
  const t=setInterval(()=>{
    c--; countdown.textContent=c;
    if(c===0){ clearInterval(t);
      countdownModal.style.display="none";
      openLetter();
    }
  },700);
}

function openLetter(){
  letterModal.style.display="flex";
  titleName.textContent=`💌 Para ${NAME}`;
  music.play();
  startHearts(); typeLetter(); fireworks();
}

closeLetter.onclick=()=>letterModal.style.display="none";

// Carta tipeada
const LETTER = `
Mi amor:

Desde que llegaste, todo cambió.
Tu risa ilumina mis días
y tu cariño es mi lugar seguro.

Siempre tú.
Marco 💖
`;
function typeLetter(){
  let i=0; typedLetter.textContent="";
  const t=setInterval(()=>{typedLetter.textContent+=LETTER[i++]||""; if(i>LETTER.length)clearInterval(t)},45);
}

// Corazones
function startHearts(){
  setInterval(()=>{
    const h=document.createElement("div");
    h.className="heart"; h.textContent="💖";
    h.style.left=Math.random()*100+"vw";
    document.body.appendChild(h);
    setTimeout(()=>h.remove(),4000);
  },350);
}

// Matrix
function startMatrix(){
  const c=matrixCanvas,ctx=c.getContext("2d");
  c.width=innerWidth;c.height=innerHeight;
  const chars="TE AMO 💖",sz=16,cols=c.width/sz,d=Array(Math.floor(cols)).fill(1);
  setInterval(()=>{
    ctx.fillStyle="rgba(0,0,0,.05)";ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle="#ff69b4";ctx.font=sz+"px monospace";
    d.forEach((y,i)=>{const t=chars[Math.random()*chars.length|0];
      ctx.fillText(t,i*sz,y*sz);
      d[i]=(y*sz>c.height&&Math.random()>.97)?0:y+1;
    });
  },33);
}

// Fuegos artificiales
function fireworks(){
  const c=fxCanvas,ctx=c.getContext("2d");
  c.width=innerWidth;c.height=innerHeight;
  const parts=[];
  for(let i=0;i<120;i++)parts.push({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-0.5)*6,vy:(Math.random()-0.8)*6,a:1});
  const t=setInterval(()=>{
    ctx.clearRect(0,0,c.width,c.height);
    parts.forEach(p=>{
      p.x+=p.vx;p.y+=p.vy;p.a-=.01;
      ctx.fillStyle=`rgba(255,105,180,${p.a})`;
      ctx.fillRect(p.x,p.y,3,3);
    });
    if(parts.every(p=>p.a<=0))clearInterval(t);
  },16);
}

// QR sin librerías (Google Charts)
function buildQR(){
  qrImg.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(PAGE_URL)}`;
}
