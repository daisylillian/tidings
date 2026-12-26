/* ================= WHAT YOU WOULD HEAR =================
   Fifteen short sounds, one for each place (SOUNDS, content/sounds.js), made in the browser from noise and notes, so there is nothing to download. sndPlay(id, done) and sndStop(). Nothing plays until it is asked for.
   #places: a strip under each stop. games.shut (Eyes shut): listen, say where you are, then see the words that made the sound. Kept: U.notes.shut, the best score out of five. */
const SNDS=typeof SOUNDS!=="undefined"?SOUNDS:{};
/* each maker is given (k, t): k draws on the audio context, t is when to start; it returns how long the sound lasts */
function sndKit(c,out){let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const nb0=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb0.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd()*2-1;
  const env=(t,pts)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);pts.forEach(([at,v])=>g.gain.linearRampToValueAtTime(v,t+at));g.connect(out);return g};
  const noise=(t,len,type,f,q,to)=>{const s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=nb0;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(to);s.start(t,rnd()*1.8);s.stop(t+len+.1);return b.frequency};
  const osc=(t,len,type,f,to)=>{const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(to);o.start(t);o.stop(t+len+.1);return o};
  const K={rnd,
   hit:(t,f,len,v,q,type)=>{noise(t,len,type||"bandpass",f,q||1,env(t,[[.004,v],[len*.35,v*.3],[len,0]]))},
   wind:(t,len,f,v)=>{const pts=[[len*.12,v*.5]];for(let i=1;i<6;i++)pts.push([len*(.12+i*.14),v*(.35+rnd()*.65)]);pts.push([len,0]);[[1,9,1],[1.52,16,.6]].forEach(([m,q,a])=>{const F=noise(t,len,"bandpass",f*m,q,env(t,pts.map(([x,y])=>[x,y*a*8])));for(let i=1;i<=7;i++)F.linearRampToValueAtTime(f*m*(.75+rnd()*.7),t+len*i/7)});noise(t,len,"lowpass",260,.5,env(t,pts.map(([x,y])=>[x,y*.3])))},
   bell:(t,f,v,len,shiver)=>{const m=c.createGain();m.connect(out);if(shiver){const l=osc(t+.35,len,"sine",9,(()=>{const g=c.createGain();g.gain.value=.45;g.connect(m.gain);return g})());l.frequency.linearRampToValueAtTime(12,t+len)}
     [[.5,.5,1],[1,1,.8],[1.19,.55,.6],[1.5,.4,.5],[2,.6,.4],[2.74,.3,.25],[3.76,.18,.16]].forEach(([r,a,l])=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a*.4,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len*l);g.connect(m);osc(t,len*l,"sine",f*r,g)})},
   pluck:(t,f,v,len)=>{[[1,1],[2,.35],[3,.12]].forEach(([r,a])=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len/r);g.connect(out);osc(t,len/r,"triangle",f*r,g)})},
   bow:(t,f,len,v,from)=>{const g=env(t,[[.05,v],[len*.8,v*.85],[len,0]]),b=c.createBiquadFilter();b.type="lowpass";b.frequency.value=2300;b.Q.value=2;b.connect(g);const o=osc(t,len,"sawtooth",from||f,b);if(from)o.frequency.linearRampToValueAtTime(f,t+len*.75);const l=osc(t,len,"sine",5.6,(()=>{const x=c.createGain();x.gain.value=f*.007;x.connect(o.frequency);return x})())},
   hum:(t,f,len,v)=>{const g=env(t,[[.09,v],[len*.75,v*.8],[len,0]]),b=c.createBiquadFilter();b.type="lowpass";b.frequency.value=520;b.connect(g);osc(t,len,"sawtooth",f,b);osc(t,len,"triangle",f*1.004,b)},
   blip:(t,a,b,len,v)=>{const o=osc(t,len,"sine",a,env(t,[[.006,v],[len,0]]));o.frequency.exponentialRampToValueAtTime(b,t+len)},
   creak:(t,len,a,b,v)=>{const g=env(t,[[.06,v],[len*.7,v*.8],[len,0]]),p=c.createBiquadFilter();p.type="bandpass";p.frequency.value=(a+b)*1.4;p.Q.value=1.6;p.connect(g);const o=osc(t,len,"sawtooth",a,p);for(let i=1;i<=9;i++)o.frequency.linearRampToValueAtTime(a+(b-a)*i/9*(.8+rnd()*.4),t+len*i/9);osc(t,len,"square",31,(()=>{const x=c.createGain();x.gain.value=a*.13;x.connect(o.frequency);return x})())},
   sea:(t,len,v,gap)=>{for(let x=0;x<len-1.5;x+=gap){const L=Math.min(gap*1.12,len-x);const F=noise(t+x,L,"lowpass",240,.3,env(t+x,[[L*.42,v],[L*.55,v*.75],[L,0]]));F.linearRampToValueAtTime(900,t+x+L*.45);F.linearRampToValueAtTime(260,t+x+L);noise(t+x+L*.36,L*.6,"highpass",2200,.3,env(t+x+L*.36,[[L*.1,v*.16],[L*.6,0]]))}},
   tune:(t,beat,notes,fn)=>{let x=t;notes.forEach(([n,b])=>{if(n!==null)fn(x,n,b*beat);x+=b*beat});return x-t}};return K}
const sndHz=(n,base)=>base*Math.pow(2,n/12);
/* two old carols, in semitones from the first note's key, with their beats */
const SND_NOEL=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,2]],SND_REST=[[0,1],[0,1],[7,1],[7,1],[5,1],[3,1],[2,1],[0,1],[-2,1],[0,1],[2,1],[3,1],[5,1],[7,3]];
const SND_MAKE={
 office:(k,t)=>{k.wind(t,9,330,.05);[0,2.6,5.2].forEach(x=>k.bell(t+.3+x,147,.42,3.4,true));[1.7,2.05,2.4,4.4,4.75,5.1,7.2,7.55].forEach(x=>k.hit(t+x,130,.16,1.1,.7,"lowpass"));return 9},
 rooms:(k,t)=>{for(let i=0;i<8;i++){const x=t+i*1.02,v=.12+i*.06;k.hit(x,420,.7,v*.8,.8);for(let j=0;j<7;j++)k.hit(x+.05+j*.085+k.rnd()*.05,1500+k.rnd()*2400,.16,v*5,16)}k.hit(t+8.3,90,1.1,1.8,.5,"lowpass");return 9.6},
 school:(k,t)=>{k.wind(t,9,420,.025);[.6,3.4,5.1,8].forEach(x=>{k.blip(t+x,820,1700,.07,.3);k.blip(t+x+.09,1250,2100,.05,.1)});[2.1,2.32,6.5].forEach(x=>k.blip(t+x,3100,4100,.07,.045));k.hit(t+4.3,2600,.03,.3,3);return 9},
 warehouse:(k,t)=>{const G=196,D=293.7,A=440;k.bow(t,G,1,.1,G*.93);k.bow(t,D,1,.09,D*1.05);k.bow(t+1.05,D,.9,.1,D*1.04);k.bow(t+1.05,A,.9,.08,A*.94);k.bow(t+2,A,.8,.09,A*1.05);k.bow(t+2,659,.8,.06,659*.95);
  const J=[7,11,14,11,14,19,16,14,11,14,12,11,9,12,16,12,16,19,18,16,14,12,9,6,7,11,14,11,14,19,16,14,11,12,9,6];const b=.155;J.forEach((n,i)=>{k.bow(t+3.3+i*b,sndHz(n,196),b*.95,i%3?.085:.13)});k.bow(t+3.3+36*b,392,.6,.13);for(let i=0;i<12;i++)k.hit(t+3.3+i*b*3,110,.13,1.1,.7,"lowpass");return 9.8},
 belle:(k,t)=>{[.2,.5,.8,2.4,2.65,2.9].forEach(x=>k.hit(t+x,240,.12,4,2.2));for(let i=0;i<95;i++){const x=1+k.rnd()*6.2;k.hit(t+x,300+k.rnd()*420,.055,.35+1.3*Math.min(1,x/4)*k.rnd(),1.6)}k.creak(t+7.1,.5,330,520,.08);k.hit(t+7.7,130,.4,1.5,.6,"lowpass");return 8.6},
 streets:(k,t)=>{for(let i=0;i<8;i++){k.hit(t+.2+i*1.02,2700,.42,.36,.8);k.hit(t+.71+i*1.02,2000,.3,.22,.8)}for(let i=0;i<17;i++)k.bell(t+.5+i*.48,sndHz([12,11,9,7,5,4,2,0][i%8],392),.055,1.6);return 9},
 cratchits:(k,t)=>{k.hit(t,5200,.1,.01);for(let i=0;i<90;i++){const x=k.rnd()*8,f=170+k.rnd()*380;k.blip(t+x,f,f*1.9,.06+k.rnd()*.05,.1+k.rnd()*.12)}for(let i=0;i<4;i++)k.wind(t+i*2,2.6,2900,.012);k.tune(t+.8,.55,[[0,2],[2,1],[4,2],[2,1],[0,2],[4,1],[5,2],[4,1]],(x,n,b)=>k.blip(x,sndHz(n,784),sndHz(n,784)*1.012,b,.035));return 8.6},
 moor:(k,t)=>{k.wind(t,11,430,.16);k.wind(t,11,690,.07);k.tune(t+1.4,.62,SND_NOEL,(x,n,b)=>k.hum(x,sndHz(n,147),b*.96,.13));return 11},
 lighthouse:(k,t)=>{k.sea(t,10.4,1,3.4);k.sea(t+1.3,9,.4,3.4);k.wind(t,10,520,.04);return 10},
 ship:(k,t)=>{k.sea(t,10.5,.4,3.5);[1.2,4.4,7.7].forEach(x=>k.creak(t+x,.9,95,150,.12));k.tune(t+1,.52,SND_REST,(x,n,b)=>k.hum(x,sndHz(n,165),b*.94,.12));return 10.5},
 fred:(k,t)=>{const T=[[0,1],[4,1],[7,1],[12,2],[11,1],[9,1],[7,1],[4,1],[5,2],[2,1],[4,1],[2,1],[-1,1],[0,3]];const n=k.tune(t+.2,.42,T,(x,s,b)=>k.pluck(x,sndHz(s,392),.2,1.6));[0,-5,-3,0,-7,-5,0].forEach((s,i)=>{k.pluck(t+.2+i*1.26,sndHz(s,196),.13,2);k.pluck(t+.62+i*1.26,sndHz(s+7,196),.07,1.6)});return n+1.4},
 joe:(k,t)=>{k.creak(t+.2,1.5,300,720,.2);k.hit(t+1.8,170,.3,1.3,.7,"lowpass");k.creak(t+2.6,1.7,690,260,.2);[4.9,5.2,5.5,6.2,6.5,6.8,7.1].forEach(x=>k.hit(t+x,3300,.11,1.1,2.2));return 7.8},
 bed:(k,t)=>{[.3,3.6,6.6].forEach(x=>{for(let i=0;i<4;i++)k.hit(t+x+i*.17,2300,.15,.4,1.4)});[1.7,2.4,5,5.6,8].forEach(x=>{for(let i=0;i<6;i++)k.hit(t+x+i*.075,1150+k.rnd()*300,.035,.5,5)});return 9},
 churchyard:(k,t)=>{k.wind(t,5,360,.09);return 6.5},
 morning:(k,t)=>{const R=[12,11,9,7,5,4,2,0];for(let r=0;r<5;r++){const L=r<1?R:R.map((_,i)=>R[r%2?(i^1):(i&&i<7?((i-1)^1)+1:i)]);L.forEach((n,i)=>k.bell(t+.1+(r*8+i)*.2,sndHz(n,294),.13,2.2))}return 9.8}};
let sndNow=null;
function sndStop(){const s=sndNow;if(!s)return;sndNow=null;clearTimeout(s.t);try{s.g.gain.setTargetAtTime(0,s.c.currentTime,.06);setTimeout(()=>s.c.close(),400)}catch(e){}s.done&&s.done()}
/* every sound goes through one compressor, so that none is much louder than the rest */
function sndGraph(c){const g=c.createGain(),z=c.createDynamicsCompressor();z.threshold.value=-20;z.ratio.value=5;g.connect(z);z.connect(c.destination);return g}
function sndPlay(id,done){sndStop();if(!SND_MAKE[id])return false;let c;try{c=new(window.AudioContext||window.webkitAudioContext)()}catch(e){toast("This browser can’t play sounds. The words are underneath.");return false}
  if(c.state==="suspended")c.resume();const g=sndGraph(c),n=SND_MAKE[id](sndKit(c,g),c.currentTime+.06);sndNow={id,c,g,done,t:setTimeout(sndStop,(n+.3)*1000)};return true}
const sndBtn=id=>`<button type="button" class="btn sm snd-b" data-act="sndGo" data-k="${id}">${sndNow&&sndNow.id===id?"Stop":"Hear it"}</button>`;
const sndMark=()=>$$(".snd-b").forEach(b=>{const on=!!sndNow&&sndNow.id===b.dataset.k;b.textContent=on?"Stop":b.dataset.w||"Hear it";const w=b.closest(".snd");if(w)w.classList.toggle("on",on)});
ACT.sndGo=b=>{const k=b.dataset.k;if(sndNow&&sndNow.id===k)sndStop();else sndPlay(k,sndMark);sndMark()};
/* the strip on #places */
const sndStrip=id=>{const s=SNDS[id];return s?`<div class="snd"><span class="snd-w" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div><p class="snd-l"><b>What you would hear.</b> “${esc(s.line)}”</p><p class="snd-s">${rich(s.say)}</p></div>${sndBtn(id)}</div>`:""};

/* ---------- Eyes shut ---------- */
const shL=()=>PLZ.filter(p=>SNDS[p.id]&&frAllowed(+p.m[0]));
const shS=()=>gstate("shut",()=>{const L=shuffle(shL()).slice(0,5),st={L:L.map(p=>p.id),i:0,right:0,pick:"",heard:false,words:false,o:[]};shDeal(st);return st});
/* the wrong answers: never one that sounds the same (the sea is in two places, the bells in two) */
const SH_NOT={ship:["lighthouse"],lighthouse:["ship"],streets:["morning"],morning:["streets"]};
function shDeal(st){const id=st.L[st.i];st.o=shuffle([id].concat(shuffle(shL().map(p=>p.id).filter(x=>x!==id&&!(SH_NOT[id]||[]).includes(x))).slice(0,3)));st.pick="";st.words=false;st.heard=false}
VIEW_GAMES.shut=()=>{const T="Eyes shut",lede="Listen to a place from the novella. Where are you? Then see the words that made the sound.";
  if(shL().length<4)return gameHead(T,"")+empty("Read a stave first","The places you have read about will be in the game.");
  const st=shS();if(st.end)return `${gameHead(T,lede)}<section class="shu"><div class="shu-p">${ART.eyesShut?ART.eyesShut(true):""}</div><div><h3 class="h3" id="shu-h" tabindex="-1">${st.right} of ${st.L.length}</h3><p>${st.right===st.L.length?"You could find your way round this book in the dark.":"Dickens gives most places a sound of their own. Listen for one the next time you read."}</p><p>Which sound would you write about? Say what it is, and what it makes the reader feel.</p>${ta("notes.shut_say","Dickens lets us hear …, which …",2,"One sentence about a sound")}<div class="row"><button type="button" class="btn pri" data-act="shuNew">Five more</button>${goBtn("places","Walk through the places","")}</div></div></section>`;
  const id=st.L[st.i],p=PLZ.find(x=>x.id===id),s=SNDS[id],k=st.pick,ok=k===id,nm=x=>PLZ.find(y=>y.id===x).t;
  return `${gameHead(T,lede)}<section class="shu"><div class="shu-p snd">${k?slideArt(p.m[0],p.m.slice(2),"shu-s"):ART.eyesShut?ART.eyesShut():""}</div><div>
   <p class="count">Sound ${st.i+1} of ${st.L.length}</p><h3 class="h3" id="shu-h" tabindex="-1">${k?esc(p.t):"Where are you?"}</h3>
   <div class="row"><button type="button" class="btn ${st.heard||k?"":"pri "}snd-b" data-act="shuHear" data-k="${id}" data-w="${st.heard?"Hear it again":"Hear it"}">${st.heard?"Hear it again":"Hear it"}</button>${k||st.words?"":`<button type="button" class="link" data-act="shuWords">Tell me the sound in words</button>`}</div>
   ${st.words||k?`<p class="shu-w">${esc(s.said)}</p>`:""}
   <div class="choices" role="group" aria-label="Choose a place">${st.o.map(x=>`<button type="button" class="opt${k&&x===id?" right":k===x?" wrong":""}" data-act="shuPick" data-k="${x}"${k?" disabled":""}>${esc(nm(x))}</button>`).join("")}</div>
   ${k?`<div class="gfb" role="status"><b>${ok?"Yes.":"Not this time."}</b> “${esc(s.line)}” ${esc(s.say)}</div><div class="row"><button type="button" class="btn pri" data-act="shuNext" data-next>${st.i<st.L.length-1?"Next sound":"See how you did"}</button></div>`:""}</div></section>`};
const shGo=top=>{const y=scrollY;rerender();scrollTo(0,y);sndMark();if(top){const h=$("#shu-h");if(h)h.focus({preventScroll:true})}};
ACT.shuHear=b=>{const st=shS(),k=b.dataset.k;if(sndNow&&sndNow.id===k){sndStop();return}sndPlay(k,sndMark);if(!st.heard){st.heard=true;b.dataset.w="Hear it again"}sndMark()};
ACT.shuWords=()=>{shS().words=true;shGo();const o=$("#main .shu .opt");if(o)o.focus({preventScroll:true})};
ACT.shuPick=b=>{const st=shS();if(st.pick)return;sndStop();st.pick=b.dataset.k;if(st.pick===st.L[st.i])st.right++;shGo();const n=$('#main [data-act="shuNext"]');if(n)n.focus({preventScroll:true})};
ACT.shuNext=()=>{const st=shS();sndStop();if(st.i<st.L.length-1){st.i++;shDeal(st)}else{st.end=true;const b=+nb("shut")||0;nbSet("shut",Math.max(b,st.right));bump("shut");save()}shGo(true)};
ACT.shuNew=()=>{GS.shut=null;rerender();scrollTo(0,0)};
gameCards.push(["shut","Eyes shut","Listen to a place. Where are you, and which words made the sound?",()=>shL().length>3,()=>nb("shut")?`Best: ${nb("shut")} of 5`:""]);
{const g=GAME_GROUPS.find(g=>g[0]==="party");if(g)g[3].splice(4,0,"shut")}
NB_FROM.push(["shut_say","A sound","games.shut",()=>""]);
/* leaving the page stops the sound */
addEventListener("hashchange",sndStop);
/* the class board: play it, take answers, then uncover them */
const shB=()=>{const L=shL();return V.clsSh&&L.some(p=>p.id===V.clsSh)?V.clsSh:(V.clsSh=shuffle(L)[0].id)};
function shBoard(){const L=shL();if(L.length<4)return empty("Read a stave first");const id=shB(),p=PLZ.find(x=>x.id===id),s=SNDS[id];
  return `<div class="bd-sh"><div class="snd shu-p">${ART.eyesShut?ART.eyesShut():""}<p class="row"><button type="button" class="btn pri snd-b" data-act="sndGo" data-k="${id}">Hear it</button><button type="button" class="btn" data-act="clsNew" data-k="sound">Another sound</button></p></div>
   <div><p class="board-q">Eyes shut. Where are we, and what makes you think so?</p><dl class="bd-qa"><div><dt>The sound in words</dt><dd>${hold(esc(s.said))}</dd></div><div><dt>Where are we?</dt><dd>${hold(esc(p.t+", "+actLabel(p.m[0])))}</dd></div><div><dt>Which words made the sound?</dt><dd>${hold(`“${esc(s.line)}”`)}</dd></div><div><dt>What does it do?</dt><dd>${hold(esc(s.say))}</dd></div></dl></div></div>`}
{const _n=ACT.clsNew;ACT.clsNew=b=>{if(b.dataset.k==="sound"){sndStop();const L=shL().map(p=>p.id);V.clsSh=L[(L.indexOf(shB())+1+Math.floor(Math.random()*(L.length-1)))%L.length]}_n(b)}}
BOARDS.push(["sound","Eyes shut"]);CLS_GROUPS[0][1].splice(3,0,"sound");
{const _b=boardBody;boardBody=function(k){return k==="sound"?shBoard():_b.apply(this,arguments)}}
