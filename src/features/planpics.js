/* ================= THE WRITING TOOLS, WITH SOMETHING TO LOOK AT =================
   #write.plan    each middle paragraph takes a moment: its slide, and the lines from it, which drop into the box. Kept as "stave.part" in
                  U.notes.plan_pics.<question>.p1 to p3, apart from the text, so that only writing counts towards a seal. The five panes under the question show which staves the plan reaches.
   #write.drc     each move with the same sentence before and after it (REVISE_TASKS was, now), and the two paragraphs with what changed marked.
   #write.check   the pupil's own paragraph back again, with what the scan found marked in it, and an example to try it on (AOCHECK.example). */

/* ---------- the planner ---------- */
const pmGet=(qid,k)=>{const v=nb("plan_pics."+qid+"."+k);return typeof v==="string"&&/^\d\.\d+$/.test(v)&&PRT[v[0]]&&PRT[v[0]].parts[+v.slice(2)-1]&&frAllowed(+v[0])?v:""};
const pmName=v=>v?PRT[v[0]].parts[+v.slice(2)-1].t:"";
/* the lines of a moment: first the ones that suit this question (EIGHT says why), then the rest of the bank */
const pmLines=(qid,v)=>{const why=id=>{const e=E8.find(x=>x.qid===id);return e&&e.on[qid]||""};
  return QB.filter(q=>frAllowed(q.act)&&partRef(q.id)===v).map(q=>[q,why(q.id)]).sort((a,b)=>!!b[1]-!!a[1])};
function pmBox(qid,k){const v=pmGet(qid,k),L=v?pmLines(qid,v):[],id="pm-"+k;
  const sel=`<label class="sr" for="${id}">The moment for paragraph ${k.slice(1)}</label><select id="${id}" class="pm-sel no-print" data-ch="pmSet" data-k="${k}"><option value="">Choose a moment …</option>${ACTL.filter(a=>PRT[a.n]&&frAllowed(a.n)).map(a=>`<optgroup label="${esc(actLabel(a.n))}">${PRT[a.n].parts.map((p,i)=>`<option value="${a.n}.${i+1}"${v===a.n+"."+(i+1)?" selected":""}>${esc(p.t)}</option>`).join("")}</optgroup>`).join("")}</select>`;
  return `<div class="pm"><div class="pm-pic${v?"":" pm-no"}">${v?slideArt(v[0],v.slice(2))+`<p class="pm-cap">${esc(actLabel(+v[0]))}: ${esc(pmName(v))}</p>`:`<span aria-hidden="true">${esc(k.slice(1))}</span>`}</div>${sel}
   ${L.length?`<details class="pm-l no-print"${S.show===1?" open":""}><summary>Lines from this moment</summary><ul>${L.map(([q,why])=>`<li><button type="button" class="pm-q" data-act="pmLine" data-k="${k}" data-q="${q.id}">“${esc(q.text)}”</button>${why?`<span>${rich(why)}</span>`:""}</li>`).join("")}</ul></details>`:""}</div>`}
/* which staves the three moments come from, with the extract's own stave marked */
function pmReach(qid){const p=PQ(qid),x=p&&p.x?xtrRef(p.x):"",xs=x?+x[0]:0,ms=["p1","p2","p3"].map(k=>pmGet(qid,k)).filter(Boolean),on=[...new Set(ms.map(v=>+v[0]))].sort();
  const names=l=>l.length===1?"Stave "+l[0]:"Staves "+l.slice(0,-1).join(", ")+" and "+l[l.length-1];
  const say=!ms.length?(xs?`The extract is from Stave ${xs}. Choose three moments, and take at least two of them from other staves.`:"Choose three moments from different staves.")
   :ms.length<3?`${names(on)} so far. ${3-ms.length} more to choose.`
   :on.length===1?`All three are from Stave ${on[0]}. The question asks about the whole novella, so swap at least one.`
   :xs&&!on.includes(xs)?`${names(on)}. Remember to write about the extract as well: it is from Stave ${xs}.`
   :on[on.length-1]<4?`${names(on)}. Is there anything from the end of the story you could use?`
   :on[0]>2?`${names(on)}. Is there anything from the start of the story to set against them?`
   :`${names(on)}. That reaches across the novella.`;
  const sug=!ms.length&&E8.some(e=>e.on[qid]&&frAllowed(QUOTE(e.qid).act));
  return `<div class="pm-reach"><span class="pm-st" aria-hidden="true">${[1,2,3,4,5].map(n=>`<i class="${on.includes(n)?"on":""}${n===xs?" x":""}">${n}</i>`).join("")}</span><p role="status">${say}</p>${sug?`<button type="button" class="btn sm no-print" data-act="pmSug">Suggest three</button>`:""}</div>`}
CH.pmSet=t=>{nbSet("plan_pics."+wqid()+"."+t.dataset.k,t.value);save();keepFocus(t.id)};
ACT.pmLine=b=>{const q=QUOTE(b.dataset.q),path="notes.plan2."+wqid()+"."+b.dataset.k,had=String(getPath(path)||"").trim(),add="“"+q.text+"”";
  if(!had.includes(add)){setPath(path,had?had+" "+add+" ":add+" ");save()}rerender();const e=document.getElementById(fid(path));if(e){e.focus({preventScroll:true});e.setSelectionRange(e.value.length,e.value.length)}};
/* three moments with a line that suits the question: early, middle and late, and not all from the extract's stave */
ACT.pmSug=()=>{const qid=wqid(),p=PQ(qid),x=p&&p.x?+(xtrRef(p.x)||"0")[0]:0,by={};E8.filter(e=>e.on[qid]&&frAllowed(QUOTE(e.qid).act)).forEach(e=>{const r=partRef(e.qid);if(r)(by[r[0]]||(by[r[0]]=[])).push(r)});
  let st=Object.keys(by).map(Number).sort();if(st.length>3)st=[st[0],shuffle(st.slice(1,-1)).sort((a,b)=>(a===x)-(b===x))[0],st[st.length-1]];
  st.forEach((n,i)=>nbSet("plan_pics."+qid+".p"+(i+1),shuffle(by[n])[0]));save();rerender();const e=document.getElementById("pm-p1");if(e)e.focus({preventScroll:true})};

/* ---------- what changed between two versions: a word-by-word comparison, so only the pupil's own changes are marked ---------- */
function dcDiff(a,b){const A=String(a).trim().split(/\s+/).slice(0,450),B=String(b).trim().split(/\s+/).slice(0,450),n=A.length,m=B.length,key=w=>w.toLowerCase().replace(/[^\p{L}\p{N}’']/gu,"");
  const ka=A.map(key),kb=B.map(key),T=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i][j]=ka[i]===kb[j]?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);
  const x=[],y=[];let i=0,j=0;while(i<n||j<m){if(i<n&&j<m&&ka[i]===kb[j]){x.push([A[i++],0]);y.push([B[j++],0])}else if(j<m&&(i>=n||T[i][j+1]>=T[i+1][j]))y.push([B[j++],1]);else x.push([A[i++],1])}
  const html=(l,tag)=>{let o="",on=0;l.forEach(([w,c],k)=>{if(c&&!on)o+=(k?" ":"")+`<${tag}>`;else if(!c&&on)o+=`</${tag}> `;else if(k)o+=" ";o+=esc(w);on=c});return o+(on?`</${tag}>`:"")};
  return {a:html(x,"del"),b:html(y,"ins"),cut:x.filter(w=>w[1]).length,add:y.filter(w=>w[1]).length}}
/* [[ ]] in REVISE_TASKS holds the words the move added */
const dcMove=mv=>mv&&mv.now?`<div class="dc-eg"><p><b>Before</b> ${rich(mv.was)}</p><p><b>After</b> ${rich(mv.now).replace(/\[\[/g,"<ins>").replace(/\]\]/g,"</ins>")}</p></div>`:"";

/* ---------- the paragraph with what the scan found marked in it ---------- */
const AW_K={q:"Quotation",h:"Tentative word",e:"What it does",t:"Method",c:"Context",l:"Link"};
function awMarks(text,r){const t=String(text),hit=[],esc1=w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  for(const m of t.matchAll(/[“"«][^”"»]{2,}[”"»]/g))hit.push([m.index,m.index+m[0].length,"q"]);
  [["h",r.hedge],["t",r.terms],["e",r.effect],["c",r.ctx],["l",r.link]].forEach(([k,l])=>l.forEach(w=>{for(const m of t.matchAll(new RegExp("(^|[^a-z])("+esc1(w)+AO_END+")","gi"))){const s=m.index+m[1].length;hit.push([s,s+m[2].length,k])}}));
  hit.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);let o="",at=0;const used=new Set();
  hit.forEach(([s,e,k])=>{if(s<at)return;o+=esc(t.slice(at,s))+`<mark class="aw-${k}">${esc(t.slice(s,e))}</mark>`;used.add(k);at=e});
  return `<div class="aw"><p class="aw-p">${o+esc(t.slice(at))}</p><p class="aw-key">${Object.keys(AW_K).filter(k=>used.has(k)).map(k=>`<mark class="aw-${k}">${AW_K[k]}</mark>`).join(" ")}</p></div>`}
ACT.aoEg=()=>{V.aoEx=!V.aoEx;V.aoScan=V.aoEx;rerender();const e=$('[data-act="aoEg"]');if(e)e.focus({preventScroll:true})};
