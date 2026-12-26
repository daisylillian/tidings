/* ================= A GOOD FIT =================
   #games.fit: the precise word for a character. One line, three words: one would fit anybody (too loose), one says more than the line can prove (too tight), one fits. Each goes on as a coat (ART.tailor).
   Content: FITS (content/fits.js). Pupils go on trying until it fits; the first try is the score. The class board is `fit`; ftWords puts the words on each character's page.
   U.notes.fit is the best score of 5, fit_got the words found {id: 1}, fit_say the sentence at the end. */
const FTL=typeof FITS!=="undefined"?FITS:[];
const ftOk=()=>FTL.filter(x=>x.lv<=S_SHOW()&&frAllowed(+x.m[0])),ftX=id=>FTL.find(x=>x.id===id);
const ftKind={loose:"Too loose",tight:"Too tight",fit:"A good fit"};
const ftWhen=x=>`${esc(PERSON(x.who).name)}, ${esc(actLabel(x.m[0]))}`;
const ftCoats=()=>shuffle(["loose","tight","fit"]);
const ftS=()=>gstate("fit",()=>{const got=nb("fit_got")||{},L=shuffle(ftOk()).sort((a,b)=>(got[a.id]?1:0)-(got[b.id]?1:0)).slice(0,5);return {L:L.map(x=>x.id),i:0,right:0,on:"",tried:[],o:ftCoats()}});
const ftPic=(x,k)=>`<div class="cf-w">${ART.tailor?ART.tailor(k,k?x[k][0]:""):""}<span class="cf-face" aria-hidden="true">${faceArt(x.who)}</span></div>`;
const ftRail=L=>`<dl class="cf-dl">${L.map(x=>`<div><dt>${esc(x.fit[0])}</dt><dd>${esc(x.fit[1])}. <span class="note">${ftWhen(x)}</span></dd></div>`).join("")}</dl>`;
VIEW_GAMES.fit=()=>{const T="A good fit",lede="Find the word that fits the character. Not one that would fit anybody, and not one that the line cannot prove.",all=ftOk();
  if(all.length<5)return gameHead(T,"")+empty("Read a stave first","The characters you have met will be in the game.");
  const st=ftS();if(st.end){const L=st.L.map(ftX);return `${gameHead(T,lede)}<section class="cf-g"><div>${ftPic(L[0],"fit")}</div><div><h3 class="h3" id="cf-h" tabindex="-1">${st.right} of ${L.length} at the first try</h3><p>Five words to keep:</p>${ftRail(L)}<p>Use one of them in a sentence about the novella. Give it a stave, because people change.</p>${ta("notes.fit_say","In Stave …, Dickens presents … as …",2,"Your sentence")}<div class="row"><button type="button" class="btn pri" data-act="ftNew">Five more</button>${goBtn("write.thesis","Build a thesis with one","")}</div></div></section>`}
  const x=ftX(st.L[st.i]),k=st.on,fit=k==="fit",Q=x[k];
  return `${gameHead(T,lede)}<section class="cf-g"><div>${ftPic(x,k)}</div><div><p class="count">${st.i+1} of ${st.L.length}. ${ftWhen(x)}</p><h3 class="cf-l" id="cf-h" tabindex="-1">“${esc(x.line)}”</h3><p>Which word fits ${esc(PERSON(x.who).name)} here?</p>
   <div class="cf-o" role="group" aria-label="Choose a word">${st.o.map(o=>`<button type="button" class="opt${st.tried.includes(o)?o==="fit"?" right":" wrong":""}" data-act="ftTry" data-k="${o}"${st.tried.includes(o)||fit?" disabled":""}>${esc(x[o][0])}</button>`).join("")}</div>
   ${k?`<div class="gfb" role="status"><p><b>${ftKind[k]}.</b> ${rich(fit?Q[2]:Q[1])}</p>${fit?`<p><b>${esc(Q[0][0].toUpperCase()+Q[0].slice(1))}</b> means ${esc(Q[1])}.</p><p class="cf-say">${rich(x.say)}</p><p data-d="3"><b>Where does it stop fitting?</b> ${rich(x.out)}</p>`:`<p>Try another.</p>`}</div>`:""}
   ${fit?`<div class="row"><button type="button" class="btn pri" data-act="ftNext" data-next>${st.i<st.L.length-1?"Next customer":"See how you did"}</button></div>`:""}</div></section>`};
const ftDraw=f=>{const y=scrollY;rerender();scrollTo(0,y);const e=f&&$(f);if(e)e.focus({preventScroll:true})};
ACT.ftTry=b=>{const st=ftS(),k=b.dataset.k;if(st.tried.includes(k))return;st.on=k;st.tried.push(k);if(k==="fit"){if(st.tried.length===1)st.right++;const g=Object.assign({},nb("fit_got"));g[st.L[st.i]]=1;nbSet("fit_got",g);save()}ftDraw(k==="fit"?'[data-act="ftNext"]':".cf-o .opt:not([disabled])")};
ACT.ftNext=()=>{const st=ftS();if(st.i<st.L.length-1){st.i++;st.on="";st.tried=[];st.o=ftCoats()}else{st.end=true;nbSet("fit",Math.max(+nb("fit")||0,st.right));bump("fit");save()}ftDraw("#cf-h")};
ACT.ftNew=()=>{GS.fit=null;rerender();scrollTo(0,0)};
gameCards.push(["fit","A good fit","The precise word for a character: not too loose, not too tight.",()=>ftOk().length>4,()=>{const n=Object.keys(nb("fit_got")||{}).filter(ftX).length;return n?`${n} of ${FTL.length} words`:""}]);
{const g=GAME_GROUPS.find(g=>g[0]==="make");if(g)g[3].splice(1,0,"fit")}
NB_FROM.push(["fit_say","A precise word","games.fit",()=>""]);
/* on a character's page: the words that fit, and when */
const ftWords=id=>{const L=FTL.filter(x=>x.who===id&&frAllowed(+x.m[0]));return L.length?`<dl class="cf-dl">${L.map(x=>`<div><dt>${esc(x.fit[0])}</dt><dd>${esc(x.fit[1][0].toUpperCase()+x.fit[1].slice(1))}. ${esc(actLabel(x.m[0]))}: “${esc(x.line)}”.<span data-d="3"> ${rich(x.out)}</span></dd></div>`).join("")}</dl><p class="row">${goBtn("games.fit","Play A good fit","sm")}</p>`:""};
/* the class board */
function ftBoard(){const L=FTL.filter(x=>frAllowed(+x.m[0]));if(!L.length)return empty("Read a stave first");if(!V.clsFt||!L.some(x=>x.id===V.clsFt))V.clsFt=shuffle(L)[0].id;const x=ftX(V.clsFt),o=V.clsFtO&&V.clsFtO.id===x.id?V.clsFtO.o:(V.clsFtO={id:x.id,o:ftCoats()}).o;
  return `<div class="bd-ft"><p class="note">${ftWhen(x)}</p><p class="board-big">“${esc(x.line)}”</p><p class="board-q">One word would fit anybody. One is too tight: the line can’t prove it. One fits. Which is which?</p>
   <ol class="bd-ft-w">${o.map(k=>`<li><b>${esc(x[k][0])}</b>${hold(`<em>${ftKind[k]}.</em> ${rich(k==="fit"?x[k][2]:x[k][1],{plain:true})}`)}</li>`).join("")}</ol><dl class="bd-qa"><div><dt>In a sentence</dt><dd>${hold(rich(x.say,{plain:true}))}</dd></div></dl><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="fit">Another line</button></p></div>`}
if(FTL.length){const _n=ACT.clsNew;ACT.clsNew=b=>{if(b.dataset.k==="fit"){const L=FTL.filter(x=>frAllowed(+x.m[0])&&x.id!==V.clsFt);if(L.length)V.clsFt=shuffle(L)[0].id}_n(b)};
  BOARDS.push(["fit","A good fit"]);CLS_GROUPS[1][1].splice(1,0,"fit");const _b=boardBody;boardBody=function(k){return k==="fit"?ftBoard():_b.apply(this,arguments)}}
