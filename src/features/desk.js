/* ================= THE READING DESK =================
   games.desk: how is this line said, and how do we know? Choose a way and the reader in the picture acts it; then see the words Dickens uses for it, what that voice may
   show, and how to say it aloud. At the end, Scrooge's voice from Stave 1 to Stave 5 in six poses, and one sentence to write. Content: DESK, DESK_WAYS (src/content/desk.js).
   The sentence is kept in U.notes.desk_say. The class board (Classroom, How is it said?) uses the same lines. */
const DK=typeof DESK!=="undefined"?DESK:[],DKW=typeof DESK_WAYS!=="undefined"?DESK_WAYS:{};
const dkList=()=>DK.filter(x=>frAllowed(x.m[0]));
const dkS=()=>GS.desk||(GS.desk={i:0,way:"",miss:[],done:false,log:[]});
const dkMom=x=>{const [n,k]=x.m.split(".");return `${actLabel(n)}: ${PRT[n].parts[k-1].t}`};
const dkQ=(x,way,cls)=>`<blockquote class="dk-q ${cls||""}" data-say="${way||"none"}" aria-label="“${esc(x.q)}”"><span aria-hidden="true">“${x.q.split(" ").map((w,i)=>`<span class="dk-w" style="--i:${i}">${esc(w)}</span>`).join(" ")}”</span></blockquote>`;
const dkPic=(way,extra)=>`<div class="dk-pic" data-say="${way||"none"}"${extra||""} role="img" aria-label="${way?`The reader at the desk acts it: ${esc(DKW[way].toLowerCase())}`:"A bearded man stands at a crimson reading desk with a book, facing an audience"}">${ART.readdesk||""}</div>`;
const dkCue=x=>`<p class="dk-cue"><span class="lab">${x.at?"How Dickens says it is said":"All that Dickens tells us"}</span> “${esc(x.cue)}”</p>`;
function dkEnd(L,st){const T=L.filter(x=>x.at),good=st.log.filter(Boolean).length,S=L.filter(x=>x.who==="Scrooge");
  return `<section class="panel flat"><p class="gfb" role="status"><b>You matched Dickens on ${good} of ${T.length} at the first try.</b> Where you did not, your way may still work on a stage. You would need a reason.</p>
   ${S.length>1?`<h3 class="lh">Scrooge’s voice, from Stave ${S[0].m[0]} to Stave ${S[S.length-1].m[0]}</h3><ol class="dk-arc">${S.map(x=>`<li><span class="dk-mini" aria-hidden="true">${(ART.deskman||{})[x.at]||""}</span><b>${esc(actLabel(x.m[0]))}</b><span>${esc({growl:"He growls.",falter:"He falters.",broken:"His voice is broken.",beg:"He cries out on his knees.",whisper:"He whispers, laughing.",feign:"He can only pretend to growl."}[x.at]||"")}</span></li>`).join("")}</ol>
   ${S.length>5?`<p><b>One reading:</b> Scrooge begins with a growl that keeps people away. The Spirits take it from him, and by the end it has turned into a joke.</p>`:""}`:""}
   <div class="fd-n"><h3 class="lh">One sentence for an essay</h3><p>The word a writer uses for ‘said’ is a method. Choose one from this game and write about it.</p>${ta("notes.desk_say","When Scrooge “…”, his voice shows …, because …",3,"Your sentence about how a line is said")}</div>
   <div class="row"><button type="button" class="btn" data-act="dkAgain">Start again</button></div></section>`}
VIEW_GAMES.desk=()=>{const L=dkList(),T="The reading desk",lede="Dickens performed this story himself, with a voice for everybody in it. Choose how you would say each line. Then see how he says it is said.";
  if(!L.length)return gameHead(T,"")+empty("Read a stave first");
  const st=dkS();if(st.i>=L.length)return gameHead(T,lede)+dkEnd(L,st)+nextStep([["At your elbow","The other voice in the story: the narrator’s.",`data-go="games.elbow"`],["Learn it by heart","Say a line until you know it.",`data-go="games.heart"`]]);
  const x=L[st.i],[n,k]=x.m.split("."),way=st.way;
  const b=w=>`<button type="button" class="opt${st.done&&w===(x.at||way)?" right":st.miss.includes(w)?" wrong":""}" data-act="dkSay" data-k="${w}"${st.done||st.miss.includes(w)?" disabled":""}>${esc(DKW[w])}</button>`;
  return `${gameHead(T,lede)}
  <section class="panel flat">${gtable(dkPic(way,V.dkNew?' data-new=""':""),`<p class="count">Line ${st.i+1} of ${L.length} · ${esc(dkMom(x))}</p>
   <p class="dk-who"><b>${esc(x.who)}</b> to ${esc(x.to)}</p>${dkQ(x,way,V.dkNew?"new":"")}
   <div class="choices dk-ws" role="group" aria-label="How would you say it?">${x.ways.map(b).join("")}</div>
   ${!st.done&&st.miss.length?`<p class="gfb" role="status">An actor could try that. Dickens marks it another way. ${st.miss.length>1?"One is left.":"What has just happened to the speaker?"}</p>`:""}
   ${st.done?`<div role="status">${dkCue(x)}${x.fair?`<p><b>${esc(DKW[way])}:</b> ${rich(x.fair[way])}</p>`:""}<p>${x.fair?"":"<b>One reading:</b> "}${rich(x.why)}</p></div>
    <p class="dk-try"><b>Say it aloud.</b> ${rich(x.say)}</p>
    <div data-d="3"><h3 class="lh">To argue about</h3><p>${rich(x.more)}</p></div>
    <div class="row"><button type="button" class="btn pri" data-act="dkNext" data-next>${st.i+1<L.length?"Next line":"Hear Scrooge change"}</button>${goBtn("read."+n+".p"+k,"Read this moment")}</div>`:""}`)}</section>
  ${st.i?"":`<p class="note dk-fact">The first public reading was in Birmingham in December 1853. Dickens had a desk made that was open at the sides, so that people could see the whole of him act. In the margins of his own copy he wrote notes to himself: ‘Mystery’ just before Marley’s face appears in the knocker, and ‘Cheerful’ for Fred.</p>`}`};
ACT.dkSay=b=>{const st=dkS(),x=dkList()[st.i],w=b.dataset.k;if(!x||st.done)return;st.way=w;if(!x.at||w===x.at){st.done=true;if(x.at)st.log[st.i]=!st.miss.length}else st.miss.push(w);V.dkNew=1;rerender();V.dkNew=0};
ACT.dkNext=()=>{const st=dkS(),n=dkList().length;Object.assign(st,{i:st.i+1,way:"",miss:[],done:false});if(st.i>=n){bump("desk");save()}rerender();scrollTo(0,0)};
ACT.dkAgain=()=>{GS.desk=null;rerender();scrollTo(0,0)};
gameCards.push(["desk","The reading desk","How is this line said? Choose a voice, watch it acted, see what Dickens says.",()=>dkList().length>0,()=>""]);
{const g=GAME_GROUPS.find(g=>g[0]==="make");if(g)g[3].splice(2,0,"desk")}
/* the class board: everybody says it one way together, then the clue */
function dkBoard(){const L=dkList();if(!L.length)return empty("No lines yet");const S=V.clsV&&L[V.clsV.i]?V.clsV:(V.clsV={i:0,way:""}),x=L[S.i];
  return `<div class="bd-dk"><div>${dkPic(S.way,V.dkNew?' data-new=""':"")}</div><div><p class="dk-who"><b>${esc(x.who)}</b> to ${esc(x.to)}. ${esc(dkMom(x))}</p>${dkQ(x,S.way,V.dkNew?"new":"")}
   <p class="board-sm">Say it together, one way at a time. Which is right, and how do you know?</p><div class="row" role="group" aria-label="Ways to say it">${x.ways.map(w=>`<button type="button" class="tog" data-act="dkBd" data-k="${w}" aria-pressed="${S.way===w}">${esc(DKW[w])}</button>`).join("")}</div>
   <dl class="bd-qa"><div><dt>What does Dickens tell us?</dt><dd>${hold("“"+esc(x.cue)+"”")}</dd></div><div><dt>What might that voice show?</dt><dd>${hold(rich(x.why,{plain:true}))}</dd></div></dl></div></div><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="voice">Another line</button></p>`}
ACT.dkBd=b=>{const S=V.clsV;if(!S)return;S.way=S.way===b.dataset.k?"":b.dataset.k;V.dkNew=1;bdRedraw();V.dkNew=0};
