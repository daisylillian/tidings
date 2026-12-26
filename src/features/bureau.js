/* ================= THE DESK AT THE TOP OF MY NOTEBOOK =================
   A picture that fills as a pupil works (ART.bureau), a row of what is on it, each one a way to that section, and one suggestion for what to do next. It only counts what is saved already. */
const buNow=()=>({acts:ACTL.map(a=>!!U.studied["act."+a.n]),kept:U.saved.length,written:nbWritten().length,terms:U.words.length,seals:sealsEarned().length,letter:ltGot().length});
/* what is missing, in the order it helps: read, keep, write, then remember */
function buNext(d){const i=d.acts.indexOf(false),due=dueToday();
  if(due)return [`${due} question${due===1?" is":"s are"} due again today.`,"Review today","games.review"];
  if(!d.kept)return ["Keep one line you like, and it goes in a pigeonhole.","Find a line","quotes"];
  if(i>=0)return [`${actLabel(ACTL[i].n)} is not on the shelf yet.`,"Open "+actLabel(ACTL[i].n),"act."+ACTL[i].n];
  if(!d.written)return ["There is nothing in your own words yet. One sentence is a start.","Write a first sentence","write.open"];
  if(d.kept<5)return ["Five lines, known well, will take you a long way in the exam.","Find another line","quotes"];
  return d.written<5?["Try a whole paragraph next.","A paragraph in slips","write.slips"]:["The desk is full. Try a whole answer against the clock.","50-minute practice","write.timed"]}
{const _b=VIEWS.book;VIEWS.book=()=>{const d=buNow(),n=d.acts.filter(Boolean).length,T=[["progress",n,"of "+ACTL.length+" staves read"],["kept",d.kept,d.kept===1?"line kept":"lines kept"],["written",d.written,d.written===1?"piece of writing":"pieces of writing"]].concat(S.show>1?[["words",d.terms,d.terms===1?"term":"terms"]]:[],[["seals",d.seals,"of "+SEALS.length+" seals"]]),x=buNext(d),full=n===ACTL.length&&d.kept&&d.written&&d.seals;
  const top=`<section class="bu-w" aria-label="Your desk"><div class="bu-p">${ART.bureau?ART.bureau(Object.assign({bird:full},d)):""}</div>
   <div class="bu-b"><ul class="bu-t">${T.map(([k,c,l])=>`<li><button type="button" data-act="jump" data-k="${k}"><b>${c}</b> ${l}</button></li>`).join("")}</ul><p class="bu-n">${n||d.kept||d.written?"":"This desk fills up as you work. "}${esc(x[0])} ${goBtn(x[2],x[1],"sm")}</p></div></section>`;
  return _b().replace('<section class="lt-way">',m=>top+m)}}
/* ---------- an address that has moved or is mistyped ----------
   #plan finds write.plan, #who finds games.who, #Quotes finds quotes; anything else opens the title page and says so. */
/* the names on the menu, and the words a pupil or a link might use for a page */
const ALSO={timeline:"play",novella:"read",text:"read",stave:"act.1",characters:"people",character:"people",themes:"ideas",theme:"ideas",quotations:"quotes",quote:"quotes",words:"glossary",terms:"glossary",essay:"essays",exams:"exam",past:"pastq",questions:"pastq",practice:"pastq.practice",notebook:"book",teachers:"classroom",teacher:"classroom",boards:"classroom",print:"sheets",secrets:"edna",revision:"soon",test:"soon",map:"arcs"};
{const _p=parse;let told="";parse=function(){const r=_p();if(r.v!=="home")return r;let h="";try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
  if(!h||/^home\b/.test(h)||document.getElementById(h))return r;const l=h.toLowerCase(),v=l.split(".")[0],to=VIEWS[v]?l:WRITE_VIEWS[v]?"write."+l:VIEW_GAMES[v]?"games."+l:ALSO[v]||"";
  if(to){history.replaceState(null,"","#"+to);return _p()}
  if(told!==h){told=h;setTimeout(()=>toast("That page is not in this guide. Search finds the rest."),500)}return r}}
