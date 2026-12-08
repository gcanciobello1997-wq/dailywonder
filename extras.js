{
const D=window.DW;if(!D){throw new Error("no DW")}
const S=D.S,$=id=>document.getElementById(id),esc=D.esc;
S.read=S.read||{};S.wowd=S.wowd||{};S.quiz=S.quiz||{};S.letters=S.letters||{};S.lettersTxt=S.lettersTxt||{};
const now=new Date(),TODAY=D.today,tk=D.key(TODAY);
const pal=$("pal"),bub=$("bub");
const NIGHT=now.getHours()>=22||now.getHours()<6;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const name=()=>(S.pal&&S.pal.name)||"Lotl",you=()=>(S.pal&&S.pal.you)||"friend";

/* ---------- sound ---------- */
let AC=null;
function tone(f,d,type,vol,slide){if(S.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(vol||.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
const SND={ding:()=>{tone(880,.18,"triangle");setTimeout(()=>tone(1320,.3,"triangle"),110)},boop:()=>tone(300,.3,"sine",.12,180),pop:()=>tone(600,.12,"sine",.12,900),flip:()=>tone(220,.12,"triangle",.06,420),chime:()=>{[660,880,990,1320].forEach((f,i)=>setTimeout(()=>tone(f,.4,"sine",.09),i*90))}};
function sndBtn(){const b=$("sndB");b.textContent=S.mute?"Sound off":"Sound on";b.setAttribute("aria-pressed",String(!S.mute))}
$("sndB").onclick=()=>{S.mute=!S.mute;D.save();sndBtn();SND.pop()};sndBtn();

/* ---------- confetti ---------- */
let cv=null;
function confetti(n){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){}
  if(!cv){cv=document.createElement("canvas");cv.id="confetti";document.body.appendChild(cv)}
  const c=cv.getContext("2d"),W=cv.width=innerWidth,H=cv.height=innerHeight,cols=["#ffc933","#ff6f9c","#4d4dff","#1f9d55","#0b8fa6","#c22a45"];
  const P=Array.from({length:n||90},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*12-4,r:Math.random()*6+4,c:pick(cols),a:Math.random()*6,s:(Math.random()-.5)*.3}));
  let t=0;(function step(){c.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.a+=p.s;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=p.c;c.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);c.restore()});if(++t<110)requestAnimationFrame(step);else c.clearRect(0,0,W,H)})()}

/* ---------- seasons ---------- */
function season(){const m=TODAY.getMonth(),d=TODAY.getDate();
  if((m===11&&d>=31)||(m===0&&d===1))return{k:"newyear",fx:"confetti",msg:"Happy New Year! 365 new wonders begin.",hat:"party"};
  if(m===11&&d>=18&&d<=26)return{k:"xmas",fx:"snow",msg:d===25?"Merry Christmas! Want to hear something wonderful?":"It's nearly Christmas! I'm wearing my festive hat.",hat:"santa"};
  if(m===1&&d>=12&&d<=14)return{k:"love",fx:"hearts",msg:d===14?"Happy Valentine's Day! Sending you a heart.":"Valentine's week, I'm feeling extra pink.",hat:null};
  if(m===9&&d>=28)return{k:"spooky",fx:"spooky",msg:"Boo! It's spooky season (I'm a very friendly ghost).",hat:"witch"};
  if(m===11||m<=1)return{k:"winter",fx:"snow"};if(m<=4)return{k:"spring",fx:"petals"};if(m<=7)return{k:"summer",fx:"sun"};return{k:"autumn",fx:"leaves"}}
const SEA=season();
(function fx(){const box=$("fx");let h="";const n=SEA.fx==="sun"?14:26;
  for(let i=0;i<n;i++){const l=Math.random()*100,dur=(6+Math.random()*8).toFixed(1),del=(-Math.random()*12).toFixed(1),sz=(4+Math.random()*7).toFixed(0);let st=`left:${l}%;width:${sz}px;height:${sz}px;animation-duration:${dur}s;animation-delay:${del}s;`;
    if(SEA.fx==="snow")st+="background:#fff;opacity:.8";
    else if(SEA.fx==="petals")st+=`background:${pick(["#ffc0d9","#ffd9e8","#fff"])};border-radius:60% 0;opacity:.85`;
    else if(SEA.fx==="sun")st+="background:#ffc933;opacity:.55;border-radius:2px;transform:rotate(45deg)";
    else if(SEA.fx==="leaves")st+=`background:${pick(["#ff9f43","#e8590c","#ffc933","#c0392b"])};border-radius:0 60%;opacity:.85`;
    else if(SEA.fx==="hearts")st+=`background:#ff6f9c;border-radius:50% 50% 0 50%;opacity:.85`;
    else if(SEA.fx==="spooky")st+=`background:${pick(["#ff8c1a","#7b3fe4","#1a1a1a"])};opacity:.85`;
    else st+=`background:${pick(["#ffc933","#ff6f9c","#5bc0eb","#fff"])};border-radius:2px`;
    h+=`<i style="${st}"></i>`}
  box.innerHTML=h})();
if(NIGHT)document.documentElement.classList.add("night");

/* ---------- the axolotl ---------- */
const TOPIC_LINE={space:"Space day! I put my bubble helmet on.",evo:"Nature day! I brought my magnifying... no wait, my leaf.",sci:"Science day! Magnifying glass: ready.",hist:"History day! Explorer hat on, let's dig in.",ppl:"A story about wonderful people today. I'm holding a heart for them.",veg:"Plant-power day! I grew a little sprout.",screen:"Movie day! I brought popcorn.",lang:"Word day! I've got my favourite book."};
const TOPIC_LINE2={evo:"Nature day! I've got my explorer leaf on."};
function eye(x,y,o){
  if(o.mood==="sleep")return `<path d="M${x-11} ${y} Q${x} ${y+9} ${x+11} ${y}" stroke="#2a1430" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x+9} ${y-1} l5 -4 M${x+6} ${y+3} l6 -2" stroke="#2a1430" stroke-width="2" stroke-linecap="round"/>`;
  const r=o.mood==="wow"?15:13;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a1430"/><circle cx="${x}" cy="${y+1}" r="${r-3.5}" fill="#6a3fa8"/><circle cx="${x}" cy="${y+2}" r="${r-7}" fill="#8f63d8"/><circle cx="${x}" cy="${y+1}" r="${r-8.5}" fill="#160a24"/><path d="M${x-r+4} ${y+5} Q${x} ${y+r-1} ${x+r-4} ${y+5}" stroke="#c7a6ff" stroke-width="2" fill="none" opacity=".8"/><circle cx="${x+4}" cy="${y-4}" r="${r>13?5:4.2}" fill="#fff"/><circle cx="${x-4.5}" cy="${y+4}" r="2" fill="#fff"/><circle cx="${x+5}" cy="${y+5}" r="1" fill="#fff" opacity=".8"/><path d="M${x+(x<120?-10:10)} ${y-11} l${x<120?-5:5} -5 M${x+(x<120?-6:6)} ${y-13} l${x<120?-3:3} -6" stroke="#2a1430" stroke-width="2.4" stroke-linecap="round"/>`}
function mouth(o){if(o.mood==="wow")return `<ellipse cx="120" cy="170" rx="9" ry="11" fill="#7a1f45"/><ellipse cx="120" cy="175" rx="5" ry="4" fill="#ff7aa3"/>`;
  if(o.mood==="oops")return `<path d="M104 172 q5 -6 10 0 q5 6 10 0 q5 -6 10 0" stroke="#2a1430" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  if(o.mood==="sleep")return `<ellipse cx="120" cy="170" rx="5" ry="4" fill="#7a1f45"/>`;
  return `<path d="M104 166 Q120 180 136 166" stroke="#2a1430" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M114 172 Q120 177 126 172" fill="#ff7aa3"/>`}
function outfit(t){switch(t){
  case "space":return `<circle cx="120" cy="158" r="84" fill="rgba(190,230,255,.16)" stroke="#bfe6ff" stroke-width="4"/><path d="M62 110 Q80 84 110 78" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
  case "screen":return `<g transform="translate(26 196)"><circle cx="8" cy="4" r="8" fill="#fff6d6"/><circle cx="22" cy="0" r="9" fill="#fff"/><circle cx="36" cy="5" r="8" fill="#fff6d6"/><path d="M0 8 L44 8 L38 52 L6 52Z" fill="#fff"/><path d="M7 8 L12 52 M18 8 L20 52 M29 8 L27 52 M40 8 L34 52" stroke="#e23b4e" stroke-width="5"/></g>`;
  case "sci":return `<g transform="translate(180 192)"><line x1="14" y1="16" x2="34" y2="40" stroke="#6b4a2b" stroke-width="7" stroke-linecap="round"/><circle cx="4" cy="4" r="17" fill="rgba(200,240,255,.55)" stroke="#5a5f73" stroke-width="5"/><path d="M-6 -2 Q-2 -9 6 -9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  case "hist":return `<g><path d="M78 104 Q84 66 120 64 Q156 66 162 104Z" fill="#d6b27a"/><rect x="80" y="94" width="80" height="11" fill="#7a5530"/><ellipse cx="120" cy="106" rx="70" ry="11" fill="#c8a26a"/></g>`;
  case "ppl":return `<path d="M200 196 c-8 -12 -26 -6 -20 10 l20 18 20 -18 c6 -16 -12 -22 -20 -10z" fill="#ff4d7a" stroke="#c2185b" stroke-width="2"/>`;
  case "veg":return `<g><path d="M120 104 Q118 84 122 70" stroke="#3f8f1f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M121 78 Q96 58 84 74 Q100 90 121 78Z" fill="#7ccf3f"/><path d="M122 74 Q146 54 160 68 Q144 86 122 74Z" fill="#9bdc62"/></g>`;
  case "lang":return `<g transform="translate(20 200)"><path d="M0 6 L26 0 L52 6 L52 40 L26 34 L0 40Z" fill="#5bc0eb"/><path d="M26 0 L26 34" stroke="#2a8fbd" stroke-width="2"/><path d="M6 12 l14 -3 M6 19 l14 -3 M32 9 l14 3 M32 16 l14 3" stroke="#fff" stroke-width="2"/></g>`;
  case "evo":return `<g><path d="M118 100 Q112 76 92 70 Q100 92 118 100Z" fill="#3f8f1f"/><path d="M122 100 Q130 76 150 72 Q142 94 122 100Z" fill="#62aa2f"/></g>`;
  default:return ""}}
function hat(h){switch(h){
  case "santa":return `<g transform="rotate(-12 120 100)"><path d="M78 108 Q96 48 150 56 Q168 64 176 92 L162 102 Q140 70 120 76 Q104 82 92 110Z" fill="#e23b4e"/><circle cx="176" cy="94" r="10" fill="#fff"/><path d="M72 110 Q120 92 166 104 L162 118 Q120 106 78 124Z" fill="#fff"/></g>`;
  case "night":return `<g transform="rotate(14 120 100)"><path d="M80 110 Q92 52 140 50 Q170 54 182 96 Q160 70 140 74 Q112 82 96 112Z" fill="#3b4cc0"/><circle cx="184" cy="98" r="9" fill="#ffc933"/><path d="M76 112 Q120 94 160 104 L158 116 Q120 106 80 124Z" fill="#6f7fe8"/><path d="M118 64 l2 4 4 .5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -.5z" fill="#ffc933"/></g>`;
  case "witch":return `<g><path d="M120 22 L92 100 L150 100Z" fill="#2b1d4f"/><ellipse cx="120" cy="102" rx="64" ry="11" fill="#3d2a70"/><rect x="96" y="88" width="48" height="9" fill="#ff8c1a"/></g>`;
  case "party":return `<g transform="rotate(-10 120 100)"><path d="M120 34 L96 104 L146 104Z" fill="#5bc0eb"/><path d="M110 64 l20 6 M104 82 l32 8" stroke="#ffc933" stroke-width="5"/><circle cx="120" cy="34" r="8" fill="#ff6f9c"/></g>`;
  default:return ""}}
function axo(o){o=o||{};const blush=o.mood==="wow"?.95:.65,body="#ffb3c9",gillc="#ff6f9c";
  const hatK=o.hat||null,showOutfitHat=!hatK||!["hist","veg","evo"].includes(o.outfit);
  return `<svg viewBox="0 0 240 260" role="img" aria-label="${esc(name())} the axolotl">
  <ellipse cx="120" cy="250" rx="62" ry="8" fill="rgba(0,0,0,.18)"/>
  <path class="tailw" d="M152 214 Q198 218 206 190 Q192 226 152 230Z" fill="#ff9ec0"/>
  <ellipse cx="116" cy="210" rx="46" ry="36" fill="${body}"/>
  <ellipse cx="116" cy="218" rx="28" ry="22" fill="#ffd3e0"/>
  <path d="M78 240 q-6 8 -2 12 M92 244 q-2 8 2 11 M140 244 q2 8 -2 11 M154 240 q6 8 2 12" stroke="#ff8fb2" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g class="gill" style="transform-origin:66px 146px"><path d="M64 128 Q38 108 34 120 Q48 128 62 138 Q32 134 32 146 Q50 146 64 150 Q40 158 44 168 Q58 160 68 158" fill="none" stroke="${gillc}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g class="gill r" style="transform-origin:174px 146px"><path d="M176 128 Q202 108 206 120 Q192 128 178 138 Q208 134 208 146 Q190 146 176 150 Q200 158 196 168 Q182 160 172 158" fill="none" stroke="${gillc}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
  <ellipse cx="120" cy="152" rx="60" ry="46" fill="${body}"/>
  <ellipse cx="104" cy="118" rx="18" ry="7" fill="#ffd3e0" opacity=".7"/>
  ${eye(96,146,o)}${eye(144,146,o)}${mouth(o)}
  <ellipse cx="78" cy="168" rx="10" ry="5.5" fill="#ff6f9c" opacity="${blush}"/><ellipse cx="162" cy="168" rx="10" ry="5.5" fill="#ff6f9c" opacity="${blush}"/>
  ${o.mood==="wow"?`<path d="M40 86 l4 9 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#ffc933"/><path d="M196 74 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1z" fill="#ffc933"/>`:""}
  ${o.mood==="sleep"?`<text x="176" y="96" font-family="Young Serif,serif" font-size="26" fill="#fff">z</text><text x="196" y="74" font-family="Young Serif,serif" font-size="18" fill="#fff" opacity=".8">z</text>`:""}
  ${showOutfitHat?outfit(o.outfit):outfit(["hist","veg","evo"].includes(o.outfit)?"":o.outfit)}${hat(hatK)}
  </svg>`}
let state={mood:NIGHT?"sleep":"happy",outfit:null,hat:NIGHT?"night":SEA.hat||null};
function draw(){pal.innerHTML=axo(state)}
let bt=null;function say(t,keep){bub.textContent=t;clearTimeout(bt);if(!keep)bt=setTimeout(()=>{},0)}
function act(cls){pal.classList.remove("bounce","shake","spin","dance");void pal.offsetWidth;pal.classList.add(cls);setTimeout(()=>pal.classList.remove(cls),1300)}
let moodT=null;function mood(m,ms){state.mood=m;draw();clearTimeout(moodT);if(ms)moodT=setTimeout(()=>{state.mood=NIGHT?"sleep":"happy";draw()},ms)}
function streak(){let s=0,d=new Date(TODAY);while(S.seen[D.key(d)]){s++;d=new Date(d.getFullYear(),d.getMonth(),d.getDate()-1)}return s}
function greet(){const h=now.getHours();
  if(NIGHT)return `Cosy night mode, ${you()}... one little story before bed?`;
  if(SEA.msg)return SEA.msg;
  const g=h<12?"Good morning":h<18?"Good afternoon":"Good evening";
  const f=D.factFor(D.dayIdx);return `${g}, ${you()}! ${TOPIC_LINE[f.t]||""}`}
const TAPS=[["bounce","Wheee!"],["spin","Did you see my spin?"],["shake","Hehe, that tickles!"]];
const TAPS_MORE=[[3,"bounce","Achoo! Sorry, axolotl sneeze."],[7,"dance","Streak dance! You've kept me company all week."],[14,"spin","Two weeks of wonders! I'm so proud of us."],[30,"dance","A whole month together! Best friends forever."]];
pal.onclick=()=>{SND.pop();const st=streak();const opts=TAPS.concat(TAPS_MORE.filter(x=>st>=x[0]).map(x=>[x[1],x[2]]));const p=pick(opts);act(p[0]);say(p[1]);if(!NIGHT)mood("wow",1400)};
addEventListener("dw:render",e=>{const d=e.detail;state.outfit=d.f.t;draw();if(d.anim)SND.flip();if(!d.today)say(`An older page about ${D.T[d.f.t][0].toLowerCase()}. Good choice!`);else if(started)say(greet())});
addEventListener("dw:answer",e=>{const d=e.detail;
  if(d.today&&!S.read[tk]){S.read[tk]=d.t;D.save();stickers();checkBadges()}
  if(d.right===true){SND.ding();confetti(80);act("bounce");mood("wow",1800);say(pick(["Yes! You got it!","Smarty pants! That's right!","Correct! My gills are wiggling with joy.","Nailed it! High five (I have tiny hands)."]))}
  else if(d.right===false){SND.boop();const pg=$("page");pg.classList.remove("wob");void pg.offsetWidth;pg.classList.add("wob");act("shake");mood("oops",1600);say(pick(["Ooh, so close! Read on, it's a good one.","Not quite, but now you'll never forget it!","Hmm, tricky one. Let's find out together."]))}
  else say("Let's just read it together.")});
addEventListener("dw:wow",e=>{if(e.detail.on){S.wowd[tk]=(S.wowd[tk]||0)+1;D.save();SND.chime();confetti(40);act("bounce");mood("wow",2000);say("MIND. BLOWN. My face is pinker than usual.")}wowMeter()});
addEventListener("dw:data",()=>{quiz();stickers()});
let started=false;

/* ---------- onboarding + letters ---------- */
function modal(html){const m=document.createElement("div");m.className="modal";m.innerHTML=`<div class="mbox" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(m);m.addEventListener("click",e=>{if(e.target===m&&!m.dataset.lock)m.remove()});return m}
function onboard(){const m=modal(`<div style="width:140px;margin:0 auto">${axo({mood:"wow",outfit:null,hat:SEA.hat||null})}</div><h2>Hi! I'm your new axolotl friend.</h2><p>Every day I'll bring you a true story about something wonderful. First, let's get to know each other!</p>
  <label for="oYou">What should I call you?</label><input id="oYou" maxlength="24" autocomplete="off" placeholder="Your name">
  <label for="oPal">And what's my name?</label><input id="oPal" maxlength="20" autocomplete="off" placeholder="Lotl">
  <p class="err" id="oErr" style="color:#c2185b;font-size:14px;margin:8px 0 0" aria-live="polite"></p>
  <div class="row"><button class="btn main" id="oGo">Let's go!</button></div>`);m.dataset.lock=1;
  setTimeout(()=>{try{$("oYou").focus()}catch(e){}},50);
  $("oGo").onclick=()=>{const y=$("oYou").value.trim();if(!y){$("oErr").textContent="Tell me your name first!";return}
    S.pal={you:y,name:$("oPal").value.trim()||"Lotl"};D.save();m.remove();SND.chime();started=true;draw();say(`Nice to meet you, ${you()}! I'm ${name()}.`);act("dance");setTimeout(()=>letter("welcome"),900)}}
function letterText(id){if(S.lettersTxt[id])return S.lettersTxt[id];let t;
  if(id==="welcome")t=`Dear ${you()},\n\nThank you for giving me a name! I'm ${name()}, and I'll be here every single day with a new wonder for you: stars, animals, inventions, kind people, words and movie secrets.\n\nIf you read a page each day, you'll earn stickers for your sticker book. On Sundays I'll make you a little quiz. And if a story blows your mind, press the button so I know!\n\nSee you tomorrow,\n${name()} (your axolotl)`;
  else{const [y,mo]=id.split("-").map(Number),days=Object.keys(S.read).filter(k=>k.startsWith(id)),cnt={};days.forEach(k=>cnt[S.read[k]]=(cnt[S.read[k]]||0)+1);
    const fav=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0],wows=Object.entries(S.wowd).filter(([k])=>k.startsWith(id)).reduce((a,[,v])=>a+v,0),mn=new Date(y,mo-1,1).toLocaleDateString("en-GB",{month:"long"});
    t=`Dear ${you()},\n\nWhat a ${mn} we had! You read ${days.length} ${days.length===1?"story":"stories"} with me${fav?`, and your favourite topic seems to be ${D.T[fav[0]][0].toLowerCase()}`:""}.${wows?` Your mind was blown ${wows} ${wows===1?"time":"times"}! I counted.`:""}\n\n${days.length>=20?"You filled almost your whole sticker page. I'm doing a happy wiggle.":days.length>=10?"That's a lovely pile of stickers. I'm so proud of you.":"Every story counts, and I loved reading them with you."}\n\nA new month means new wonders. Ready?\n\nLove,\n${name()}`}
  S.lettersTxt[id]=t;D.save();return t}
function letter(id){const txt=letterText(id);S.letters[id]=1;D.save();
  const m=modal(`<p style="text-align:center;margin:0 0 4px;color:var(--soft)">A letter from ${esc(name())}</p><button class="env" id="envB" aria-label="Open the letter"><svg viewBox="0 0 300 190"><rect x="10" y="30" width="280" height="150" rx="12" fill="#ffd3e0"/><path d="M10 42 L150 128 L290 42" fill="#ffb3c9"/><path d="M10 180 L120 100 M290 180 L180 100" stroke="#ff9ec0" stroke-width="3"/><path id="flap" d="M10 42 Q150 -30 290 42 L150 128Z" fill="#ff9ec0" style="transition:transform .5s;transform-origin:150px 42px"/><circle cx="150" cy="110" r="16" fill="#e23b4e"/><path d="M150 104 c-3 -5 -11 -2 -8 4 l8 7 8 -7 c3 -6 -5 -9 -8 -4z" fill="#fff"/></svg></button><p style="text-align:center;margin:8px 0 0">Tap to open</p>`);
  $("envB").onclick=()=>{SND.chime();const f=document.getElementById("flap");if(f)f.style.transform="scaleY(-1)";setTimeout(()=>{m.querySelector(".mbox").innerHTML=`<div class="letter" style="white-space:pre-wrap"></div><div class="row"><button class="btn main" id="lClose">Close</button></div>`;m.querySelector(".letter").textContent=txt;$("lClose").onclick=()=>m.remove()},450)};
  stickers()}

/* ---------- wow meter ---------- */
function weekStart(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());const wd=(x.getDay()+6)%7;return new Date(x.getFullYear(),x.getMonth(),x.getDate()-wd)}
function wowMeter(){const ws=weekStart(TODAY);let n=0;for(let i=0;i<7;i++){const d=new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+i);n+=Math.min(S.wowd[D.key(d)]||0,1)}
  const lvl=n===0?"Quiet week so far":n<=2?"Curious":n<=4?"Amazed":n<=6?"Mind-blown machine":"Legendary week!";
  const c=$("wowCard");c.style.setProperty("--c","#ff6f9c");
  c.innerHTML=`<h2>Wow meter</h2><p class="sub">Days this week a story blew your mind</p><div style="display:flex;align-items:center;gap:14px"><div class="big">${n}<span style="font-size:22px;color:var(--soft)">/7</span></div><div style="width:70px">${axo({mood:n>=3?"wow":"happy",outfit:null,hat:null})}</div><b style="font-size:18px">${lvl}</b></div><div class="meter">${Array.from({length:7},(_,i)=>`<span class="${i<n?"on":""}"></span>`).join("")}</div><p class="sub" style="margin:0">Tap "Mind blown" on a story to fill it up.</p>`}

/* ---------- sticker book ---------- */
const GLYPH={space:'<circle cx="20" cy="20" r="8" fill="#ffc933"/><ellipse cx="20" cy="20" rx="15" ry="4.5" fill="none" stroke="#fff" stroke-width="2.4" transform="rotate(-20 20 20)"/>',evo:'<path d="M20 31 Q8 22 12 10 Q26 10 28 22 Q26 30 20 31Z" fill="#9bdc62"/><path d="M20 31 Q18 20 13 12" stroke="#fff" stroke-width="2" fill="none"/>',sci:'<ellipse cx="20" cy="20" rx="13" ry="5" fill="none" stroke="#ffc933" stroke-width="2.2"/><ellipse cx="20" cy="20" rx="13" ry="5" fill="none" stroke="#ffc933" stroke-width="2.2" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="13" ry="5" fill="none" stroke="#ffc933" stroke-width="2.2" transform="rotate(120 20 20)"/><circle cx="20" cy="20" r="3" fill="#fff"/>',hist:'<path d="M9 14 L20 8 L31 14Z" fill="#ffc933"/><rect x="11" y="15" width="4" height="13" fill="#fff"/><rect x="18" y="15" width="4" height="13" fill="#fff"/><rect x="25" y="15" width="4" height="13" fill="#fff"/><rect x="9" y="28" width="22" height="3" fill="#fff"/>',ppl:'<path d="M20 30 l-9 -8 c-5 -6 2 -13 9 -7 c7 -6 14 1 9 7z" fill="#fff"/>',veg:'<path d="M20 31 L20 18" stroke="#fff" stroke-width="2.5"/><path d="M20 20 Q10 10 8 16 Q12 24 20 20Z" fill="#b7e36a"/><path d="M20 18 Q28 8 32 13 Q29 21 20 18Z" fill="#d7f59a"/>',screen:'<rect x="9" y="15" width="22" height="15" rx="2" fill="#fff"/><path d="M9 11 L31 8 L32 13 L10 16Z" fill="#ffc933"/><path d="M14 10 l3 4 M21 9 l3 4" stroke="#7a1426" stroke-width="2"/>',lang:'<text x="20" y="27" text-anchor="middle" font-family="Young Serif,serif" font-size="20" fill="#fff">Aa</text>'};
const TC={space:"#4d4dff",evo:"#1f9d55",sci:"#0b8fa6",hist:"#c46d12",ppl:"#e0417a",veg:"#4f9a22",screen:"#c22a45",lang:"#6a4bc4"};
const sticker=(t,rot)=>`<svg viewBox="0 0 40 40"><g transform="rotate(${rot||0} 20 20)"><circle cx="20" cy="20" r="19" fill="#fff"/><circle cx="20" cy="20" r="16.5" fill="${TC[t]||"#888"}"/>${GLYPH[t]||""}</g></svg>`;
const BADGE_N={space:"Space Cadet",evo:"Nature Nerd",sci:"Lab Legend",hist:"Time Traveller",ppl:"Kind Heart",veg:"Green Sprout",screen:"Movie Buff",lang:"Word Wizard"};
let vm=new Date(TODAY.getFullYear(),TODAY.getMonth(),1);
function counts(){const c={};Object.values(S.read).forEach(t=>c[t]=(c[t]||0)+1);return c}
function badgesList(){const c=counts(),out=[];
  Object.keys(BADGE_N).forEach(t=>{const n=c[t]||0;out.push({id:"t-"+t,html:sticker(t),name:BADGE_N[t],got:n>=5,prog:`${Math.min(n,5)}/5 ${D.T[t][0].toLowerCase()}`})});
  const months={};Object.keys(S.read).forEach(k=>{const m=k.slice(0,7);months[m]=(months[m]||0)+1});
  const best=Math.max(0,...Object.values(months));
  out.push({id:"m-gold",html:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#ffc933"/><path d="M20 9 l3.2 6.6 7.2 1 -5.2 5 1.3 7.2 -6.5 -3.4 -6.5 3.4 1.3 -7.2 -5.2 -5 7.2 -1z" fill="#fff"/></svg>`,name:"Golden month",got:best>=20,prog:`${Math.min(best,20)}/20 in one month`});
  const st=streak();out.push({id:"s-7",html:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#ff6f9c"/><text x="20" y="27" text-anchor="middle" font-family="Young Serif,serif" font-size="18" fill="#fff">7</text></svg>`,name:"Week streak",got:st>=7||!!S.bgot&&!!S.bgot["s-7"],prog:`${Math.min(st,7)}/7 days in a row`});
  out.push({id:"s-30",html:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#4d4dff"/><text x="20" y="27" text-anchor="middle" font-family="Young Serif,serif" font-size="16" fill="#fff">30</text></svg>`,name:"Month streak",got:st>=30||!!S.bgot&&!!S.bgot["s-30"],prog:`${Math.min(st,30)}/30 days in a row`});
  return out}
function checkBadges(){S.bgot=S.bgot||{};let fresh=null;badgesList().forEach(b=>{if(b.got&&!S.bgot[b.id]){S.bgot[b.id]=1;fresh=b}});D.save();
  if(fresh){setTimeout(()=>{SND.chime();confetti(120);act("dance");say(`New badge: ${fresh.name}! Check your sticker book.`)},900)}}
function stickers(){const c=$("stickCard"),y=vm.getFullYear(),m=vm.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();
  let cells="";["M","T","W","T","F","S","S"].forEach(x=>cells+=`<b>${x}</b>`);for(let i=0;i<first;i++)cells+=`<div class="no"></div>`;
  let got=0;for(let d=1;d<=dim;d++){const dt=new Date(y,m,d),k=D.key(dt),t=S.read[k];if(t){got++;cells+=`<div class="st" title="${D.T[t][0]}">${sticker(t,(d*37)%30-15)}</div>`}
    else if(+dt===+TODAY)cells+=`<div class="td">${d}</div>`;else if(dt<D.START||dt>TODAY)cells+=`<div class="no" style="opacity:.5">${d}</div>`;else cells+=`<div>${d}</div>`}
  const bl=badgesList(),lets=Object.keys(S.letters).sort();
  c.innerHTML=`<h2>${esc(you()==="friend"?"Your":you()+"'s")} sticker book</h2><p class="sub">Read today's page to earn its sticker. Collect 5 of a topic for a badge.</p>
  <div class="mnav"><button id="mPrev" aria-label="Previous month">‹</button><b>${vm.toLocaleDateString("en-GB",{month:"long",year:"numeric"})} · ${got} ${got===1?"sticker":"stickers"}</b><button id="mNext" aria-label="Next month">›</button></div>
  <div class="cal">${cells}</div>
  <div class="badges">${bl.map(b=>`<div class="badge ${b.got?"":"lock"}">${b.html}<b>${b.name}</b><small>${b.got?"Earned!":b.prog}</small></div>`).join("")}</div>
  ${lets.length?`<p class="sub" style="margin:18px 0 6px">Letters from ${esc(name())}</p><div class="letters">${lets.map(l=>`<button class="chip" data-l="${l}">${l==="welcome"?"Welcome letter":new Date(+l.slice(0,4),+l.slice(5,7)-1,1).toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</button>`).join("")}</div>`:""}`;
  $("mPrev").onclick=()=>{vm=new Date(y,m-1,1);stickers()};$("mNext").onclick=()=>{vm=new Date(y,m+1,1);stickers()};
  c.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>letter(b.dataset.l))}

/* ---------- Sunday quiz ---------- */
let qs=null;
function quiz(){const c=$("quizCard"),ws=D.key(weekStart(TODAY)),done=S.quiz[ws],isSun=TODAY.getDay()===0;c.style.setProperty("--c","#4d4dff");
  if(!isSun){const n=7-TODAY.getDay();const last=Object.entries(S.quiz).sort().pop();
    c.innerHTML=`<h2>Sunday quiz</h2><p class="sub">Every Sunday, 5 questions about the week's stories.</p><div style="display:flex;align-items:center;gap:14px"><div style="width:84px">${axo({mood:"happy",outfit:"sci",hat:null})}</div><div><div class="big">${n}</div><b>${n===1?"day":"days"} to go</b></div></div>${last?`<p class="sub" style="margin-top:12px">Last quiz: ${last[1].score}/${last[1].total}</p>`:""}`;return}
  if(done){c.innerHTML=`<h2>Sunday quiz</h2><p class="sub">This week's quiz is done!</p><div class="big">${done.score}/${done.total}</div><p>${done.score===done.total?"Perfect score! Legend.":"Great job. See you next Sunday!"}</p>`;return}
  const pool=[];for(let i=Math.max(0,D.dayIdx-6);i<=D.dayIdx;i++){pool.push(D.factFor(i))}
  if(pool.length<3){c.innerHTML=`<h2>Sunday quiz</h2><p class="sub">Not enough stories yet this week. Next Sunday it's on!</p>`;return}
  if(!qs){qs={list:pool.slice().sort(()=>Math.random()-.5).slice(0,5),i:0,score:0}}
  const q=qs.list[qs.i];
  if(!q){S.quiz[ws]={score:qs.score,total:qs.list.length};D.save();if(qs.score>=Math.ceil(qs.list.length*.8)){confetti(140);SND.chime();act("dance");say(`${qs.score}/${qs.list.length} in the Sunday quiz! You're brilliant.`)}else say("Quiz done! Every story sticks a little better now.");quiz();return}
  c.innerHTML=`<h2>Sunday quiz</h2><p class="sub">Question ${qs.i+1} of ${qs.list.length} · score ${qs.score}</p><p style="font-weight:600;margin:0 0 6px">${q.g.q}</p><div class="opts">${q.g.o.map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join("")}</div><p class="verdict" id="qv"></p>`;
  c.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const j=+b.dataset.j,ok=j===q.g.a;c.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.j===q.g.a)x.classList.add("right");else if(+x.dataset.j===j)x.classList.add("wrong")});
    if(ok){qs.score++;SND.ding();act("bounce")}else{SND.boop();act("shake")}
    $("qv").textContent=(ok?"Yes! ":"Not this time. ")+"From: "+q.title.replace(/&#39;/g,"'").replace(/&amp;/g,"&");
    const nb=document.createElement("button");nb.className="btn main";nb.style.marginTop="12px";nb.textContent=qs.i+1<qs.list.length?"Next question":"See my score";nb.onclick=()=>{qs.i++;quiz()};c.appendChild(nb)})}

/* ---------- share card ---------- */
let dl=null;(async()=>{try{dl=await window.claude?.use?.("downloads")}catch(e){}})();
const unesc=s=>String(s).replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/<[^>]+>/g,"");
function loadImg(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
function svgUrl(svg){if(!/xmlns=/.test(svg))svg=svg.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"');return URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}))}
function wrap(c,t,x,y,w,lh,max){const ws=t.split(" ");let line="",n=0;for(const wd of ws){const test=line?line+" "+wd:wd;if(c.measureText(test).width>w&&line){c.fillText(line,x,y);y+=lh;line=wd;if(++n>=max-1){let rest=ws.slice(ws.indexOf(wd)).join(" ");while(c.measureText(rest+"…").width>w&&rest.length)rest=rest.slice(0,-1);c.fillText(rest+(rest.length<ws.slice(ws.indexOf(wd)).join(" ").length?"…":""),x,y);return y+lh}}else line=test}c.fillText(line,x,y);return y+lh}
async function makeCard(f){try{await document.fonts.ready}catch(e){}
  const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d"),col=TC[f.t];
  c.fillStyle=col;c.fillRect(0,0,W,H);
  try{let img;if(f.img)img=await loadImg(`img/${f.img}.webp`);else{const tmp=document.createElement("div");tmp.innerHTML=D.pic(f);img=await loadImg(svgUrl(tmp.querySelector("svg").outerHTML))}
    const bw=W-120,bh=560,r=Math.max(bw/img.width,bh/img.height);c.save();c.beginPath();c.roundRect?c.roundRect(60,60,bw,bh,36):c.rect(60,60,bw,bh);c.clip();c.drawImage(img,60+(bw-img.width*r)/2,60+(bh-img.height*r)/2,img.width*r,img.height*r);c.restore()}catch(e){}
  c.fillStyle="#fff";c.beginPath();c.roundRect?c.roundRect(60,580,W-120,700,36):c.rect(60,580,W-120,700);c.fill();
  c.fillStyle=col;c.font="800 30px Figtree, sans-serif";c.fillText(unesc(D.T[f.t][0]).toUpperCase().split("").join(""),110,650);
  c.fillStyle="#141832";c.font="58px 'Young Serif', Georgia, serif";let y=wrap(c,unesc(f.title),110,730,W-220,68,3);
  c.fillStyle=col;c.font="96px 'Young Serif', Georgia, serif";c.fillText(unesc(f.wow[0]),110,y+80);
  c.fillStyle="#555c7a";c.font="30px Figtree, sans-serif";wrap(c,unesc(f.wow[1]),110,y+130,W-440,38,2);
  c.fillStyle="#555c7a";c.font="34px Figtree, sans-serif";wrap(c,unesc(f.hook),110,y+220,W-420,44,3);
  try{const a=await loadImg(svgUrl(axo({mood:"wow",outfit:f.t,hat:null})));c.drawImage(a,W-330,H-330,240,260)}catch(e){}
  c.fillStyle="#fff";c.font="700 30px Figtree, sans-serif";c.fillText(`Daily Wonder · from ${you()} & ${name()}`,60,H-20);
  return new Promise(ok=>cv.toBlob(ok,"image/png"))}
addEventListener("click",async e=>{if(!e.target||e.target.id!=="shareB")return;const f=D.factFor(D.cur);SND.pop();
  const m=modal(`<h2>Share this wonder</h2><p class="sub" style="margin:0 0 12px;color:var(--soft)">Making your card…</p>`);
  const blob=await makeCard(f);if(!blob){m.remove();return}const url=URL.createObjectURL(blob);
  const txt=`${unesc(f.title)}\n${unesc(f.hook)}\n${unesc(f.wow[0])}: ${unesc(f.wow[1])}\n(from Daily Wonder)`;
  let file=null,canShare=false;try{file=new File([blob],"daily-wonder.png",{type:"image/png"});canShare=!dl&&!!navigator.canShare&&navigator.canShare({files:[file]})}catch(err){}
  m.querySelector(".mbox").innerHTML=`<h2>Share this wonder</h2><img src="${url}" alt="Story card for ${esc(unesc(f.title))}"><div class="row">${canShare?`<button class="btn main" id="sShare">Share</button>`:""}${dl?`<button class="btn main" id="sSave">Save image</button>`:`<a class="btn" id="sDl" href="${url}" download="daily-wonder.png" style="text-decoration:none;display:inline-flex;align-items:center">Save image</a>`}<button class="btn" id="sCopy">Copy text</button><button class="btn" id="sClose">Close</button></div><p class="sub" id="sMsg" style="margin:10px 0 0;color:var(--soft)">${canShare?"Tap Share to send it straight to WhatsApp, Messages and more.":dl?"Save the picture, then send it from your photos.":"Save the picture, or press and hold it to share."}</p>`;
  $("sShare")&&($("sShare").onclick=async()=>{try{await navigator.share({files:[file],title:unesc(f.title),text:txt})}catch(err){}});
  $("sClose").onclick=()=>m.remove();
  $("sCopy").onclick=async()=>{try{await navigator.clipboard.writeText(txt);$("sMsg").textContent="Copied! Paste it in a message."}catch(err){$("sMsg").textContent="Couldn't copy here. Press and hold the picture instead."}};
  $("sSave")&&($("sSave").onclick=async()=>{try{await dl.save({filename:"daily-wonder.png",data:blob});$("sMsg").textContent="Saved! Now send it from your photos or downloads."}catch(err){$("sMsg").textContent=err&&err.code==="declined"?"No problem, not saved.":"Saving isn't available here. Press and hold the picture instead."}})});

D.axo=axo;
/* ---------- start ---------- */
draw();wowMeter();quiz();stickers();
const f0=D.factFor(D.cur);state.outfit=f0.t;draw();
if(!S.pal){say("Hi! Who are you?");setTimeout(onboard,600)}
else{started=true;say(greet());
  if(!S.letters.welcome)setTimeout(()=>letter("welcome"),800);
  else{const pm=new Date(TODAY.getFullYear(),TODAY.getMonth()-1,1),pk=D.key(pm).slice(0,7);if(!S.letters[pk]&&Object.keys(S.read).some(k=>k.startsWith(pk)))setTimeout(()=>letter(pk),1000)}
  if(SEA.k==="newyear")setTimeout(()=>confetti(160),500)}
}
