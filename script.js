/******** CONFIG ********/
const NAME = "Mari 💖";
/************************/

const music = bgMusic;
musicBtn.onclick = () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "🔊";
  } else {
    music.pause();
    musicBtn.textContent = "🔇";
  }
};

/* INTRO TEXTO */
const msgs = [
  "[█] Conectando corazones...",
  "[█] Acceso emocional...",
  "[█] Sistema protegido."
];
let i = 0;

(function typeIntro(){
  if (i < msgs.length) {
    const p = document.createElement("p");
    p.textContent = msgs[i++];
    typing.appendChild(p);
    setTimeout(typeIntro, 900);
  } else {
    riddleSection.style.display = "block";
  }
})();

/* ACERTIJO 1 */
sendRiddle.onclick = () => {
  if (riddleInput.value.trim().toLowerCase() === "amor") {
    introScreen.style.display = "none";
    mainContent.style.display = "block";
    startMatrix();
  } else {
    errorMsg.textContent = "❌ Intenta otra vez";
  }
};

/* ACERTIJO CARTA */
secretButton.onclick = () => riddleModal.style.display = "flex";

unlockLetter.onclick = () => {
  const v = letterAnswer.value.toLowerCase();
  if (v === "corazon" || v === "corazón") {
    riddleModal.style.display = "none";
    letterModal.style.display = "flex";
    titleName.textContent = `💌 Para ${NAME}`;
    music.play();
    typeLetter();
  } else {
    riddleError.textContent = "❌ Incorrecto";
  }
};

closeLetter.onclick = () => letterModal.style.display = "none";

/* CARTA */
const LETTER = `
Mari:

No sé cuándo empezó exactamente,
pero desde que llegaste algo en mí cambió.

Me gusta cómo eres, cómo piensas
y cómo sin darte cuenta haces que mis días
se sientan más tranquilos.

No te escribo esto para impresionarte,
te lo escribo porque lo siento.
Porque cuando algo es real,
merece ser dicho.

Si alguna vez dudas,
recuerda que hay alguien que piensa en ti,
que te cuida incluso en la distancia
y que sonríe solo con imaginarte.

Con todo mi corazón,
Marco 💖
`;

function getTimeMessage() {
  const h = new Date().getHours();
  if (h < 12) return "\n\nBuenos días, Mari ☀️\nTe amo 💖";
  if (h < 19) return "\n\nEspero que tu día vaya bonito 💕\nTe amo 💖";
  return "\n\nAntes de dormir…\nTe amo 💖";
}

function typeLetter() {
  let i = 0;
  typedLetter.textContent = "";
  const t = setInterval(() => {
    typedLetter.textContent += LETTER[i++] || "";
    if (i > LETTER.length) {
      clearInterval(t);
      setTimeout(() => {
        typedLetter.textContent += getTimeMessage();
      }, 800);
    }
  }, 45);
}

/* MATRIX */
function startMatrix(){
  const c = matrixCanvas, ctx = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const chars = "TE AMO 💖";
  const size = 16;
  const cols = c.width / size;
  const drops = Array(Math.floor(cols)).fill(1);

  setInterval(() => {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle = "#ff69b4";
    ctx.font = size + "px monospace";

    drops.forEach((y,i) => {
      const t = chars[Math.random()*chars.length|0];
      ctx.fillText(t, i*size, y*size);
      drops[i] = y*size > c.height && Math.random() > 0.97 ? 0 : y+1;
    });
  }, 33);
}

/* EXPLOSIÓN DE FOTOS */
const fx = fxCanvas;
const fctx = fx.getContext("2d");
fx.width = innerWidth; fx.height = innerHeight;

window.onresize = () => {
  fx.width = innerWidth;
  fx.height = innerHeight;
};

const photos = ["ella1.jpg","ella2.jpg","ella3.jpg"].map(n => {
  const img = new Image();
  img.src = "assets/fotos/" + n;
  return img;
});

let particles = [];

function explode(x,y){
  for(let i=0;i<16;i++){
    particles.push({
      img: photos[Math.random()*photos.length|0],
      x,y,
      vx:(Math.random()-0.5)*10,
      vy:(Math.random()-0.5)*10,
      size:40+Math.random()*30,
      life:1
    });
  }
}

function animate(){
  fctx.clearRect(0,0,fx.width,fx.height);
  particles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy;
    p.vy+=0.15; p.life-=0.02;
    fctx.globalAlpha=Math.max(p.life,0);
    fctx.drawImage(p.img,p.x,p.y,p.size,p.size);
  });
  fctx.globalAlpha=1;
  particles=particles.filter(p=>p.life>0);
  requestAnimationFrame(animate);
}
animate();

window.addEventListener("click",e=>explode(e.clientX,e.clientY));
window.addEventListener("touchstart",e=>{
  const t=e.touches[0];
  explode(t.clientX,t.clientY);
});
