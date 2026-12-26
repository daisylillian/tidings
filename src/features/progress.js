/* ================= PROGRESS: counters, seals, All the year =================
   Counters live in U.notes.n.<name> (bump("review") adds one), so saved work already covers them. Seals are worked out from the counters and the rest of
   the saved work, never stored as separate keys; the ones already shown are remembered in U.notes.seals so each toast comes once. */
const bump=k=>{const n=(+nb("n."+k)||0)+1;nbSet("n."+k,n);return n};
const cnt=k=>+nb("n."+k)||0;
const actsRead=()=>ACTL.filter(a=>U.studied["act."+a.n]).length;
const lookedN=()=>Object.keys(nb("seenEx")||{}).length;
const dueToday=()=>dueItems().length;
const nestVals=o=>{const out=[];const w=v=>{if(isObj(v))Object.values(v).forEach(w);else out.push(v)};w(o);return out};
const filledN=o=>nestVals(o).filter(v=>String(v==null?"":v).trim()).length;
const WROTE={thesis:()=>filledN(nb("thesis_text"))>0,plan:()=>filledN(nb("plan2"))>=3,upgrade:()=>Object.values(nb("up")||{}).filter(v=>+v>=2).length>=3,
 check:()=>String(nb("aocheck.text")||"").trim().length>40,drc:()=>Object.values(nb("drc")||{}).some(o=>isObj(o)&&String(o.v1||"").trim()&&String(o.v2||"").trim()&&String(o.why||"").trim()),timed:()=>cnt("timed")>=1};
const SEALS=[
 ["first-stave","The first stave","Mark your first stave as read",()=>actsRead()>=1],
 ["all-staves","The end of it","Mark every stave as read",()=>ACTL.length>0&&actsRead()>=ACTL.length],
 ["close-reader","Close reader","Explode ten lines",()=>lookedN()>=10],
 ["magpie","Magpie","Keep five lines in your notebook",()=>U.saved.length>=5],
 ["regular","Regular","Finish Review today five times",()=>cnt("review")>=5],
 ["gap-filler","Gap filler","Fill ten gaps in lines",()=>cnt("gap")>=10],
 ["one-sentence","One sentence","Build a thesis",WROTE.thesis],
 ["planner","Planner","Plan an essay",WROTE.plan],
 ["sharper","Sharper","Upgrade three sentences",WROTE.upgrade],
 ["draft","Three goes","Write, revise and compare a paragraph",WROTE.drc],
 ["clock","Against the clock","Finish a timed essay practice",WROTE.timed],
 ["postcards","Postcards","Write on three postcards",()=>filledN(nb("cards"))>=3],
 ["sharp-marker","Sharp marker","Guess three grades",()=>cnt("grade")>=3],
 ["trace","Tracer","Trace a character through the novella",()=>cnt("trace")>=1],
 ["topper10","Blind man’s buff","Find ten of Topper’s secrets",()=>U.eggs.length>=10],
 ["all-found","A merry Christmas","Find everything on Topper’s list",()=>EGGS.length>0&&EGGS.every(e=>eggFound(e.id))]
];
const sealsEarned=()=>SEALS.filter(s=>{try{return s[3]()}catch(e){return false}}).map(s=>s[0]);
function checkSeals(){
  if(!V.booted)return;
  const seen=isObj(nb("seals"))?nb("seals"):{},now=sealsEarned(),fresh=now.filter(id=>!seen[id]);
  if(!fresh.length)return;
  const o=Object.assign({},seen);fresh.forEach(id=>{o[id]=true});nbSet("seals",o);save();
  if(!Object.keys(seen).length&&fresh.length>2)return;   /* a pupil who restores saved work does not get a toast for every old seal */
  const s=SEALS.find(x=>x[0]===fresh[0]);
  toast(quip("seal","A new seal for your notebook.")+" "+(s?s[1]+".":""));
}
function sealsHTML(){
  const got=sealsEarned();
  return `<ul class="seals">${SEALS.map(([id,name,how])=>{const on=got.includes(id);
   return `<li class="seal-item${on?" earned":""}" data-seal="${id}"><span class="seal-art" aria-hidden="true">${art("seal")||""}</span><b>${esc(name)}</b><span class="note">${on?"Earned":esc(how)}</span></li>`}).join("")}</ul><p class="note">${got.length} of ${SEALS.length} seals. Each one is worked out from what you have done, so there is nothing to claim.</p>`}
/* progress: how far through the work you are, a rough picture and not a prediction of a mark */
function progressStats(){
  const acts=actsRead(),tot=Math.max(ACTL.length,1),looked=lookedN(),kept=U.saved.length;
  const wrote=Object.keys(WROTE).filter(k=>{try{return WROTE[k]()}catch(e){return false}}).length;
  const parts=[Math.min(1,acts/tot)*25,Math.min(1,looked/20)*20,Math.min(1,cnt("review")/10)*20,Math.min(1,wrote/6)*20,Math.min(1,sealsEarned().length/SEALS.length)*15];
  return {acts,tot,looked,kept,wrote,reviews:cnt("review"),pct:Math.round(parts.reduce((a,b)=>a+b,0)),eggs:U.eggs.length,eggsTot:EGGS.length,
  lines:[`Staves read: ${acts} of ${ACTL.length}`,`Lines looked at closely: ${looked} of ${QB.filter(q=>q.ex).length}`,`Due for review today: ${dueToday()}`,`Seals: ${sealsEarned().length} of ${SEALS.length}`,`Topper’s list: ${U.eggs.length} of ${EGGS.length}`]}}
/* All the year: what finding everything on Topper’s list gives (Settings, Lighting) */
function curtainRise(){if(S.calm||matchMedia("(prefers-reduced-motion: reduce)").matches){R.dataset.curtain="up";return}
  R.dataset.curtain="rising";setTimeout(()=>{R.dataset.curtain="up"},1600)}
function curtainCallCheck(){
  if(S.curtainCall||!EGGS.length||!EGGS.every(e=>eggFound(e.id)))return;
  S.curtainCall=true;save();drawTools();
  setTimeout(()=>toast("That is the whole list. All the year is now in Settings, under Lighting."),400)}
AFTER.person=AFTER.idea=()=>navAt();
