/* PORTRAITS: the characters as hand-coloured heads in a gilt oval, 120 by 150, after the coloured plates of 1843. Each
   one is drawn from the novella's own description: Marley's kerchief, pigtail and turned-up spectacles, Fezziwig's Welsh
   wig, Bob's white comforter, the jet of light from the Ghost of Christmas Past, Old Joe's pipe.
   They fill the ovals (ART.person) everywhere a character is shown; the narrator keeps the quill in 40-engravings.js.
   A head is a profile: face() draws it from a few numbers (nose, chin, brow, lips), and hair, hat, dress and prop go on
   top. Classes, inked in src/styles/99zzzzzzzzzzz-portraits.css: pf skin, pc cheek, pk line, ph hatching, and washes pw-*. */
(()=>{
 if(typeof ART==="undefined")return;
 const NS='xmlns="http://www.w3.org/2000/svg"';
 const f=n=>+n.toFixed(1);
 const P=(c,d)=>`<path class="${c}" d="${d}"/>`;
 const L=(d,w)=>`<path class="pk" d="${d}"${w?` style="stroke-width:${w}"`:""}/>`;
 const C=(c,x,y,r)=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
 const E=(c,x,y,rx,ry,t)=>`<ellipse class="${c}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${t?` transform="rotate(${t} ${x} ${y})"`:""}/>`;
 const G=(t,b,c)=>`<g${t?` transform="${t}"`:""}${c?` class="${c}"`:""}>${b}</g>`;
 /* engraver's shading: n short parallel strokes from (x,y), each stepping (dx,dy) and running (lx,ly), bowed by k */
 const H=(x,y,n,dx,dy,lx,ly,k)=>{let d="";for(let i=0;i<n;i++){const a=x+dx*i,b=y+dy*i,t=1-.35*Math.abs(i/(n-1||1)-.5)*2;
  d+=`M${f(a)} ${f(b)}q${f(lx*t/2+(k||0))} ${f(ly*t/2)} ${f(lx*t)} ${f(ly*t)}`}return P("ph",d)};
 /* a smooth line through points (Catmull-Rom); a point with a third value of 1 is a corner */
 const thru=p=>{let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c,kb=b[2]?0:1/6,kc=c[2]?0:1/6;
  d+=`C${f(b[0]+(c[0]-a[0])*kb)} ${f(b[1]+(c[1]-a[1])*kb)} ${f(c[0]-(e[0]-b[0])*kc)} ${f(c[1]-(e[1]-b[1])*kc)} ${f(c[0])} ${f(c[1])}`}return d};
 /* the head in profile, looking right. o: n nose length, d nose droop, b brow, c chin, u and l lips, j jowl, m mouth corner
    (up is a smile), e eye (0 closed), s sunken cheek */
 const face=o=>{o=Object.assign({n:8,d:0,b:1,c:1,u:.6,l:.4,j:0,m:-.6,e:1,s:0},o);
  const front=[[60,33],[70,38],[73.4+o.b*.5,45],[73.6+o.b,50],[72.6,54],[74.4+o.n*.5,59],[73+o.n,64+o.d],[72.6+o.n*.72,67.2+o.d*.8],[74.2,68.4,1],[75.4+o.u*.8,71.3],[74,73.4,1],[74.9+o.l*.8,75.8],[73,78.6],[73.4+o.c*1.4,84],[70.4+o.c,88.6],[62,88.4+o.j],[55,86+o.j*1.6],[52,92+o.j],[52.5,106]];
  const back=[[34,106],[34.5,92],[30,78],[27.5,60],[33,42],[46,32.6],[60,33]];
  const ey=54.6;
  const fd=thru(front),bd=thru(back);
  return `<path class="pf pfn" d="${fd}L34 106${bd.replace(/^M[^C]*/,"")}Z"/>`+L(fd,1.05)+L(bd,1.05)
   +E("pc",64,70,6.4,4.6)
   +H(55,87+o.j,6,-2.6,-.4,3,12,1.4)+H(47,83,7,2.5,.9,-1.6,-6,-.6)
   +(o.s?H(55,77,6,2.1,-1.5,3.6,5,.6):"")
   +(o.e?P("pe",`M64.6 ${ey}Q67.6 ${ey-2.6} 71 ${ey-.6}Q69.4 ${ey+1.6} 64.6 ${ey}Z`)+C("pi",69,ey-.4,1.25)+L(`M63.8 ${ey+.2}Q67.4 ${ey-3.4} 71.4 ${ey-1}`,1.1):L(`M64.4 ${ey}Q68 ${ey+2} 71 ${ey-.2}`,1.1))
   +L(`M62.6 ${49.4-o.b*.1}Q67 ${46.4+(o.bf||0)} 73.4 ${48.8+(o.bf||0)*1.2}`,o.bw||1.5)
   +L(`M${72.4+o.n*.34} ${67+o.d*.5}Q${70.6+o.n*.2} ${66+o.d*.4} ${71.6+o.n*.24} ${63.4+o.d*.4}`,.9)
   +L(`M74 73.4Q70 ${73.4+o.m*.4} ${67.6} ${73.4+o.m}`,1.1)
   +(o.age?L("M66 57.6Q68.6 59.4 71 58.6M63 53Q60.6 52.4 59.6 50.6M63 55Q60.4 55.8 59 57.4M69.8 64.6Q65.6 67.4 65.6 72.6M66 42Q70 41 73 42.6M65 39Q69 38 71.6 39.4",.7):"")
   +(o.ear===0?"":P("pf pfe","M49 57C46.6 53.4 41 54 41.4 59.6C41.6 64 43.8 65 44.6 68.4C45.4 71 49 70.4 49 67Z")+L("M47.4 58.6C45.4 56.8 43.4 58 43.8 60.6M46.8 61.6Q44.8 62.6 46.4 65.6",.7))};
 /* a coat's shoulders, with the collar left to each character */
 const coat=(c,w)=>P("pw-"+c,`M34 98C22 102 ${12-(w||0)} 110 ${6-(w||0)} 124V152H${114+(w||0)}V126C${108+(w||0)} 112 84 104 54 100Z`)+H(12-(w||0),126,8,3.2,-2.6,3,20,-1);
 const cravat=c=>P(c||"pw-white","M35 94C42 99 50 99 55.6 96L58 106C52 110 40 109 33 104Z")+P(c||"pw-white","M52 104C58 101 63 103 65 108C61 112 55 111 52 108ZM53 107C50 112 51 120 54 126C58 122 60 114 57 108Z")+L("M37 98Q46 102 56 99",.7);
 const lapel=c=>P("pw-"+c,"M33 100C28 108 34 126 46 142L52 128L44 114L50 108Z")+P("pw-"+c,"M56 102C64 108 72 118 72 130L62 142L56 128L62 118Z");
 const waist=c=>P("pw-"+c,"M44 112L52 130L48 152H72L64 128L58 112Z")+C("pb",57,132,1.3)+C("pb",58,142,1.3);

 const B={};
 /* Scrooge: “his eyes red, his thin lips blue”, a nightcap, a dressing gown, a candle held low */
 B.scrooge=()=>coat("plum",0)
  +face({n:12,d:3.4,b:2.2,c:3.4,u:-.6,l:-.6,m:1.8,s:1,age:1,bf:.8,bw:2.3})
  +P("pw-white","M33 97C40 103 48 103 53.6 99L62 112L51 124L39 112Z")+P("pw-plum2","M34 95C22 108 28 134 44 152H58C44 134 40 116 47 109Z")+P("pw-plum2","M52.6 98C66 106 76 128 72 152H86C90 126 78 106 55 95Z")
  +P("pw-white","M31 58C26 62 24 70 27 76C28 72 30 72 31 78C33 74 34 73 36 77C38 72 38 66 37 60Z")+L("M29 64Q27 70 28 74M33 63Q31 70 32 76",.6)
  +P("pw-cap","M28 56C24 40 34 24 52 22C40 12 22 12 12 24C8 30 9 38 12 44C16 40 20 36 25 36C22 44 24 52 28 56Z")+P("pw-cap","M27 56C22 38 36 22 54 22C68 23 74 34 75 44C60 38 42 42 27 56Z")
  +P("pw-cap2","M25 56C38 40 58 36 76 42L77 48C60 43 42 47 28 62Z")+H(30,38,7,5,-2.4,-3,13,-1)+H(16,26,5,3.4,-1.6,-3,12,0)+G("",C("pw-red",12,47,4.6)+L("M9 50L7 56M12 51V58M15 50L17 56",1),"pt-tas");
 /* Marley: a ghost, seen through; the kerchief bound about its head and chin, pigtail, spectacles turned up on its forehead */
 B.marley=()=>G("",coat("ghost",0)+face({n:9,d:1,b:1.4,c:2,m:1.6,s:1,age:1,e:1})+waist("ghost")+cravat()+lapel("ghost2")
  +P("pw-ghost2","M30 74C22 74 16 80 14 92C13 102 15 110 18 114C19 106 22 98 28 90C32 86 33 80 32 76Z")+L("M27 78L20 84M24 84L17 90M21 91L15 97",.8)
  +P("pw-white","M27 60C25 42 38 28 56 29C64 30 70 34 72 40C64 38 56 40 50 47C42 45 32 50 27 60Z")+L("M34 46Q42 36 56 34M31 52Q38 43 50 42",.6)
  +P("pw-white","M43 40C48 38 54 38 58 40C57 56 58 74 66 90C62 93 56 92 53 89C46 74 43 58 43 40Z")+L("M47 41C47 58 50 74 57 90M53 40C52 58 55 74 62 90",.6)+P("pw-white","M46 38C42 28 48 22 52 32C58 22 64 26 56 38Z")
  +`<circle class="pk" cx="69.5" cy="40" r="4.6"/><circle class="pk" cx="62" cy="38.6" r="4"/>`+L("M58 38L46 44",.8),"pg-ghost")
  +[0,1,2,3,4,5,6].map(i=>`<rect class="pl" x="${10+i*15}" y="${f(128+7*Math.sin((i+.5)/7*Math.PI))}" width="17" height="${i%2?3.4:9}" rx="${i%2?1.7:4.5}" transform="rotate(${f(18-i*6)} ${18+i*15} 134)"/>`).join("")+P("pw-iron","M50 138H68V152H50Z")+C("pi",59,144,1.8);
 /* Fred: ruddy, quick, laughing; a tall hat, a red muffler, holly in the buttonhole */
 B.fred=()=>coat("green",0)+lapel("green2")
  +face({n:7,d:-.8,b:.6,c:1.4,m:-2.6,u:.8,l:.8,bf:-1})+P("pw-red","M50 106C56 106 60 108 61 112L66 140L54 142L49 112Z")+P("pw-red","M33 91C42 98 52 98 58 93C62 98 62 105 58 108C48 113 36 111 31 105C30 99 30 95 33 91Z")+L("M35 98Q46 104 59 100M55 112L60 138",.7)+L("M55 142L56 147M59 141.6L60 147M63 141L64.6 146",1)+E("pc2",64,69.4,6,4.4)
  +P("pw-hair","M30 74C24 62 28 48 36 44L60 41C58 46 56 48 53 49C54 54 53 60 50 62C50 58 48 55 45 55C42 56 41 60 42 66C40 72 36 76 30 74Z")+L("M34 50Q32 60 34 70M39 48Q36 56 38 64M46 46Q50 50 51 57",.6)
  +G("rotate(-7 50 40)",P("pw-black","M32 41L30 8C40 4 62 4 71 8L69 41C58 45 42 45 32 41Z")+P("pw-green2","M31.6 32C42 36 60 36 69.6 32L69 41C58 45 42 45 32 41Z")+P("pw-black","M20 41C30 36 34 41 50 42C66 41 72 36 82 40C76 48 62 50 50 50S26 49 20 41Z")+H(35,12,6,3.2,.4,-.6,20,0))
  +G("translate(80 120) scale(.62)",P("pw-leaf","M0 0C-4-6-10-4-14-9C-18-6-22-9-26-6C-22-2-22 3-17 3C-14 7-6 5 0 0ZM0 0C3-7 9-7 12-12C17-10 21-14 25-11C22-6 23-1 18 0C15 5 7 5 0 0Z")+C("pw-red",-1,2,3.4)+C("pw-red",4,4,3)+C("pw-red",0,-3,2.8));
 /* Bob Cratchit: no great-coat, but the long white comforter, and a shabby hat */
 B.bob=()=>coat("brown",-2)+lapel("brown2")
  +face({n:8.4,d:.4,b:.8,c:.2,m:-1.6,s:1,bf:-1.6})
  +P("pw-hair2","M29 76C24 64 27 50 34 46L62 42C60 47 56 49 52 50C53 56 52 61 49 63C49 58 47 55 44 55C41 57 41 62 41 70C38 76 34 79 29 76Z")+L("M32 54Q30 64 32 73M37 50Q35 60 37 70M46 47Q50 52 50 58",.6)
  +G("rotate(-3 50 42)",P("pw-black","M34 43L33 17C42 13 60 13 68 17L67 43C56 46 44 46 34 43Z")+P("pw-brown2","M33.6 34C44 38 58 38 67.4 34L67 43C56 46 44 46 34 43Z")+P("pw-black","M23 43C32 39 36 43 50 44C64 43 70 39 78 42C73 49 62 51 50 51S29 50 23 43Z")+L("M58 15L60 20L57 24",.9)+H(37,19,6,3,.4,-.4,14,0))
  +P("pw-white","M31 88C40 96 52 97 60 90C66 94 67 103 62 108C50 115 34 113 27 105C25 98 27 92 31 88Z")+P("pw-white","M40 108C46 111 52 111 56 110L60 146H40Z")+L("M31 95Q44 104 63 97M30 101Q44 110 62 103M45 112L46 144M51 112L54 144",.7)+L("M42 146V152M46 146V152M50 146V152M54 146V152M58 146V152",1.1)+L("M41 132H58.6M41 136H59",1.6).replace('class="pk"','class="pr"');
 /* Mrs Cratchit: “brave in ribbons, which are cheap” */
 B.mrsc=()=>coat("blue",-4)
  +face({n:5.2,d:-.8,b:0,c:.6,m:-1.8,u:1,l:1,bf:-.8,bw:1.1,j:1})+P("pf pfn","M34 98H54L56 112L49 121L38 112Z")+P("pw-white","M34 95C24 104 32 124 50 134C66 126 70 108 54 95C58 106 54 114 49 119C41 114 36 106 34 95Z")+L("M31 106Q38 120 49 127M61 106Q59 118 51 127",.6)
  +P("pw-hair","M40 50C46 40 58 38 68 42C62 46 58 52 52 54C48 54 44 54 40 50Z")+L("M44 48Q54 42 65 42M46 51Q54 46 62 46",.6)
  +P("pw-white","M27 78C18 62 24 38 44 32C56 29 66 32 70 38C62 38 52 42 47 50C44 58 45 68 47 78C42 84 32 84 27 78Z")+L("M30 72Q26 56 36 44M36 78Q32 60 42 46M42 79Q39 66 43 54",.6)
  +P("pw-white","M71 36C76 38 74 43 70 42C69 46 65 46 64 43C62 48 57 48 57 45C54 50 50 51 50 48C49 53 46 56 46 54C49 58 47 62 45 61C49 65 47 69 45 68C49 72 47 77 45 75C49 80 47 84 44 83C39 74 39 58 44 48C51 38 61 34 71 36Z")
  +P("pw-red","M27 60C20 54 16 60 20 64C15 66 17 73 23 70C20 80 18 88 21 96C24 90 26 84 27 76C31 84 32 92 37 95C36 86 34 76 30 68C34 66 33 60 27 60Z")+C("pw-red",27,66,3)+P("pw-red","M43 80C46 88 54 91 60 92C62 96 60 98 57 97C50 96 43 91 40 83Z");
 /* Tiny Tim: small, a cap, a muffler and the little crutch */
 B.tim=()=>G("translate(8 16)",P("pw-brown","M36 96C26 100 18 110 16 122V140H92V124C88 110 74 102 54 98Z")+H(22,122,6,3,-2.6,3,16,-1)
  +face({n:4,d:-1.8,b:-.8,c:-1,m:-2,u:1,l:1,bf:-1.6,bw:1})
  +P("pw-hair2","M31 74C25 64 28 50 36 46L66 42C64 48 60 47 58 51C56 48 54 53 52 51C52 57 50 61 48 62C48 57 46 55 44 56C41 58 42 64 40 70C38 75 34 77 31 74Z")+L("M34 54Q32 62 34 71M39 52Q37 60 39 67",.6)
  +P("pw-cloth","M27 47C26 32 40 24 54 26C66 27 74 34 74 41C62 40 44 42 27 47Z")+P("pw-black","M66 38C76 37 84 41 86 45C80 46 72 45 66 44C54 43 40 45 28 50L26 46C40 40 54 38 66 38Z")+C("pb",51,26,1.8)+H(34,34,6,4.4,-1.4,-1,9,0)
  +P("pw-red","M33 89C42 95 50 95 57 90C61 94 60 101 56 104C46 108 36 106 31 101C30 96 31 92 33 89Z")+L("M34 95Q44 101 57 96",.7)+P("pw-red","M36 104L46 106L42 126L32 122Z"))
  +P("pw-wood","M84 78H112V84H101V152H95V84H84Z")+L("M96 92H100M96 110H100",.8);
 /* Fan: Scrooge's little sister, in a travelling bonnet */
 B.fan=()=>G("translate(4 12)",P("pw-red2","M36 96C24 100 14 112 12 126V144H96V126C92 112 76 102 54 98Z")+P("pw-red2","M34 95C22 100 20 114 22 122C40 128 66 128 80 122C80 110 70 100 56 97Z")+H(28,106,9,5.4,0,-1,14,0)
  +face({n:3.8,d:-2,b:-.8,c:-.6,m:-2.6,u:1,l:1,bf:-1.4,bw:1,ear:0})+P("pw-white","M33 94C40 100 50 100 55 95L62 104C52 112 36 110 28 103Z")+L("M33 101Q44 107 57 101",.6)
  +P("pw-hair","M50 40C58 37 66 38 70 42C64 44 61 50 58 56C62 60 58 64 60 68C56 74 60 78 54 82C50 76 48 70 49 60Z")+L("M54 44Q60 41 66 42M52 56Q56 60 54 66Q58 70 55 76",.6)
  +P("pw-straw","M26 74C16 56 24 32 44 26C58 22 74 26 80 34C68 36 58 46 55 58C53 68 54 78 56 86C44 90 32 86 26 74Z")+P("pw-green2","M22 58C22 42 32 30 46 26L56 27C42 34 34 48 36 84L30 80C24 72 22 66 22 58Z")+L("M46 34Q40 54 48 86M56 32Q46 50 52 84M66 30Q54 42 52 56",.7)
  +P("pw-green2","M54 84C60 86 62 92 58 95C52 98 48 92 54 84ZM56 92C62 98 62 108 58 114C54 108 52 100 56 92ZM52 92C46 98 46 106 48 112C54 106 56 98 52 92Z"));
 /* Fezziwig: the Welsh wig, the capacious waistcoat, laughing “all over himself” */
 B.fezziwig=()=>coat("brown",6)+P("pw-gold","M34 104C28 116 30 138 38 152H90C94 132 84 112 60 102Z")+[116,127,138,149].map(y=>C("pb",74+(y-116)*.16,y,1.6)).join("")+H(40,116,8,4,2,-2,16,0)+P("pw-brown2","M33 100C22 110 24 134 32 152H40C34 134 34 116 44 106Z")
  +face({n:7.6,d:-1.4,b:.4,c:2,m:-3.4,u:.8,l:1.4,j:7,bf:-2.4,e:0,bw:1.8})+E("pc2",63.4,69,7.4,5.6)+L("M55 92Q64 97 72 91M61 62.6Q66 60 70 62",.8)
  +P("pw-white","M30 96C40 104 54 105 62 99L66 108C56 116 38 114 28 106Z")+L("M34 102Q48 110 63 104",.7)
  +P("pw-wig","M66 40C70 34 62 27 57 30C54 23 45 23 43 28C36 24 29 30 31 36C24 37 21 45 26 49C20 53 21 61 27 63C22 68 25 76 31 76C30 82 38 86 42 81C47 82 49 76 46 73C50 70 49 64 45 63C48 60 47 55 44 54C49 54 52 51 51 48C56 50 61 47 60 44C63 45 66 43 66 40Z")
  +L("M34 38Q40 34 44 38M46 32Q52 32 53 37M30 50Q36 46 40 51M30 60Q36 57 40 62M33 70Q39 67 42 72M44 44Q49 41 53 44",.8);
 /* Belle: a fair young girl in a mourning-dress */
 B.belle=()=>coat("mourn",-5)+H(30,114,9,4.6,.6,-1,18,0)
  +face({n:4.8,d:-1.6,b:-.4,c:.4,m:.2,u:1.1,l:1.1,bf:-1,bw:1})+P("pw-white","M33.6 96C40 104 50 104 53 97L62 104C54 114 38 113 27 104Z")+L("M32 103Q46 111 58 104",.6)
  +P("pw-fair","M70 40C62 27 42 26 33 38C27 46 27 58 32 66C36 72 42 70 42 64C40 60 40 55 44 54C50 56 54 58 58 54C56 48 62 43 70 40Z")+L("M66 38Q50 34 42 52M58 33Q42 34 36 50M50 30Q36 34 32 48M34 62Q30 54 34 46",.7)
  +E("pw-fair",27,54,9,11,-14)+L("M22 48Q30 50 32 60M20 54Q26 56 29 64M24 44Q32 46 34 52",.7)+P("pw-fair","M46 56C50 60 46 64 49 68C45 72 49 76 46 80C42 78 43 72 45 70C41 66 45 62 43 58Z")
  +L("M41 104Q48 122 57 104",.9)+E("pw-gold",50,116.4,3.4,4.4);
 /* the Ghost of Christmas Past: like a child, yet like an old man; white hair, a wreath of light, holly in its hand */
 B.past=()=>C("pglow an-gl",52,20,32)+P("pray an-gl","M50 32C38 20 44 8 51-8C58 8 64 20 54 32Z")+P("pray","M51 32C46 24 48 16 51.4 6C55 16 58 24 53 32Z")+[[-34,8],[-20,3],[20,3],[34,8]].map(([x,y])=>L(`M${52+x*.6} ${16+y}L${52+x*1.1} ${2+y*1.4}`,1)).join("").replace(/class="pk"/g,'class="pgl"')
  +coat("white",-4)+P("pw-gold","M30 128C46 134 74 134 92 128V135C74 141 46 141 30 135Z")+H(30,112,9,5.4,0,-1,14,0)
  +face({n:4.4,d:-1.6,b:-.4,c:0,m:-1,u:1,l:.8,bf:-.8,bw:1,ear:0})+P("pw-white","M30 95C38 104 50 104 55 95L66 106C54 118 34 116 24 106Z")
  +P("pw-white","M68 38C58 27 38 28 30 42C22 56 24 76 18 92C14 102 18 110 24 114C24 106 30 104 32 96C34 104 32 110 36 114C40 106 42 98 41 90C44 94 44 98 47 100C50 88 44 78 47 66C48 56 58 44 68 38Z")+L("M58 34Q36 38 32 66Q30 86 22 104M62 37Q42 46 40 68Q40 82 38 104M36 42Q26 60 27 78",.7)
  +G("translate(94 112) rotate(-30) scale(.8)",L("M-16 14Q-6 4 0 0",1.6)+P("pw-leaf","M0 0C-4-6-10-4-14-9C-18-6-22-9-26-6C-22-2-22 3-17 3C-14 7-6 5 0 0ZM0 0C3-7 9-7 12-12C17-10 21-14 25-11C22-6 23-1 18 0C15 5 7 5 0 0Z")+C("pw-red",-1,2,3.2)+C("pw-red",4,3,2.8));
 /* the Ghost of Christmas Present: dark brown curls, long and free, the holly wreath set with icicles, a green robe edged with fur */
 B.present=()=>coat("green",6)+P("pf pfn","M33 96C36 112 50 126 58 130C66 118 64 104 52 96Z")+P("pw-white","M32 96C22 108 32 134 54 146C68 140 78 124 70 108C66 104 60 102 57 102C64 112 62 122 56 128C46 124 40 112 38 100Z")+L("M30 108L35 110M32 118L38 118M38 128L43 126M46 136L49 132M56 139L56 134M64 133L61 129M69 124L65 122M70 114L65 114",.8)
  +face({n:7.6,d:-.6,b:1,c:1.4,m:-3,u:.6,l:1,bf:-1.6,bw:2,ear:0})+E("pc2",64,69,6.4,4.6)
  +P("pw-hair","M74 84C78 82 77 78 74 79C70 78 66 77 62 74C58 70 57 62 52 60C46 62 50 76 50 82C48 94 58 104 68 100C76 98 78 90 74 84Z")+L("M56 74Q58 88 66 94M61 78Q64 88 72 90M54 80Q56 94 64 99",.7)
  +P("pw-hair","M68 40C56 28 36 30 29 42C22 46 24 54 20 58C15 64 20 70 17 76C12 82 18 88 16 94C16 102 26 104 28 97C34 102 40 96 38 90C44 90 46 82 43 78C48 74 47 68 48 64C52 58 52 50 58 46Z")+L("M30 48Q24 58 28 66Q22 76 26 88M38 46Q31 60 35 72Q30 82 34 92M46 46Q40 58 42 70",.7)
  +[[24,46,-28],[31,37,-14],[40,31,-4],[50,29,6],[60,31,18],[69,37,34]].map(([x,y,r])=>G(`translate(${x} ${y}) rotate(${r}) scale(.56)`,P("pw-leaf","M0 0C-4-6-10-4-14-9C-18-6-22-9-26-6C-22-2-22 3-17 3C-14 7-6 5 0 0ZM0 0C3-7 9-7 12-12C17-10 21-14 25-11C22-6 23-1 18 0C15 5 7 5 0 0Z")+C("pw-red",0,1,3.6)+C("pw-red",5,2,3))).join("")+P("pice","M29 45L30.6 54L32.4 44ZM39 39L40.6 50L42.4 38ZM50 37L51.6 47L53.4 37ZM60 39L61.4 48L63 39Z");
 /* the Ghost of Christmas Yet to Come: a deep black garment that hides its head, its face, its form, and leaves one hand seen */
 B.future=()=>P("pw-void","M10 152C8 116 16 84 26 56C32 34 46 20 60 20C78 20 86 38 86 56C90 68 88 80 90 92C100 98 108 112 110 152Z")+P("pw-hole","M56 34C70 32 78 44 77 58C76 74 68 86 60 88C52 80 46 66 47 52C48 42 50 36 56 34Z")
  +L("M56 34C70 32 78 44 77 58C76 74 68 86 60 88C52 80 46 66 47 52C48 42 50 36 56 34Z",1.2)+P("phw","M34 60C28 84 22 112 22 148M42 48C34 78 32 112 34 150M46 82C44 104 46 126 48 150M60 94C58 114 62 132 62 150M76 82C80 104 78 126 82 150M88 100C94 116 96 132 96 150M52 28C44 34 40 42 38 50M72 26C78 34 82 44 83 54")
  +P("pf pfe","M84 104C92 98 100 97 106 98C112 97 118 97 118 99.4C118 101.6 110 101 106 102.4C109 103 111 104.6 109 105.6C106 106 104 105 102 105.6C104 107 103 109 101 109C95 110 90 112 86 112Z")+L("M106 102.4Q102 102 100 101M102 105.6Q99 106 97 105",.7)+P("pw-void","M74 98C82 98 88 101 88 108C88 114 84 120 78 122C70 118 68 104 74 98Z");
 /* Ignorance and Want: “a boy and girl. Yellow, meagre, ragged, scowling, wolfish” */
 B.children=()=>P("pw-green2","M4 152V60C8 28 34 8 60 8S112 28 116 60V152H100C102 110 92 60 60 58C28 60 18 110 20 152Z")+H(12,60,8,1.4,11,8,4,0)+H(108,60,8,-1.4,11,-8,4,0)
  +G("translate(15 52) scale(.62)",P("pw-brown2","M36 98C24 102 14 114 12 128V160H84V126C78 110 70 102 54 98Z")+face({n:5.4,d:.6,b:2.6,c:-.6,m:2.6,s:1,bf:2,bw:2.4})+P("pw-hair2","M28 78C18 70 20 50 26 42L22 34L34 36L36 24L46 33L54 22L58 34L70 32L66 40C72 42 70 47 66 46L60 52L56 46L50 56L47 66L43 60L40 74L34 70Z")+L("M30 46L28 66M38 40L34 62M48 38L44 54",.8))
  +G("translate(115 58) scale(-.58 .58)",P("pw-brown","M36 98C24 102 14 114 12 128V160H84V126C78 110 70 102 54 98Z")+face({n:4.8,d:0,b:2,c:-.8,m:2.2,s:1,bf:1.6,bw:2})+P("pw-hair","M26 104C16 90 18 54 28 40C38 26 58 26 70 38L64 48L58 44L52 58L49 78L52 98L44 92L42 104L34 96Z")+L("M32 50Q26 74 30 94M40 44Q34 66 38 92M50 40Q44 54 45 80",.8));
 /* the charity collectors: “portly gentlemen, pleasant to behold”, with books and papers */
 B.collectors=()=>coat("black",4)
  +face({n:7.4,d:.2,b:.8,c:1.6,m:-1.4,u:.4,l:.8,j:5,bf:-.6,bw:2,age:0})+waist("gold")+cravat()+lapel("black2")
  +P("pw-grey","M30 74C25 64 27 50 34 45L60 42C58 47 55 49 51 50C52 55 51 60 50 63C54 66 60 72 60 80C54 80 47 76 44 70C40 76 34 78 30 74Z")+L("M33 52Q31 62 33 71M39 49Q36 58 38 68M50 66Q54 72 56 78M46 68Q50 74 52 77",.6)
  +G("rotate(-4 50 40)",P("pw-black","M33 41L31 11C41 7 61 7 70 11L68 41C57 45 43 45 33 41Z")+P("pw-black2","M32.4 32C43 36 59 36 68.6 32L68 41C57 45 43 45 33 41Z")+P("pw-black","M21 41C31 36 35 41 50 42C65 41 71 36 81 40C75 48 62 50 50 50S27 49 21 41Z")+H(36,14,6,3.2,.4,-.6,18,0))
  +G("rotate(9 92 128)",P("pw-white","M74 112H108V150H74Z")+P("pw-red2","M72 110H78V152H72Z")+L("M83 119H103M83 125H103M83 131H99M83 137H103",.8));
 /* Old Joe: a grey-haired rascal, nearly seventy, smoking his pipe */
 B.joe=()=>coat("brown2",0)
  +face({n:10,d:1.6,b:2.2,c:2.6,u:-.4,l:-.2,m:-.8,s:1,age:1,bf:.4,bw:2.6})+P("pw-brown","M33 100C26 110 32 130 44 146L52 130L45 116L52 108Z")+P("pw-red2","M33 92C42 99 50 99 55 95L60 105C52 111 38 110 30 104Z")+L("M34 99Q46 105 57 100",.7)
  +P("pw-grey","M56 84C62 82 68 82 73 80L78 85C74 92 66 94 60 92C54 90 52 88 56 84Z")+L("M60 86L61 91M65 85L66 92M70 84L72 90",.7)
  +P("pw-grey","M58 34C44 26 30 34 27 48C22 52 25 58 21 64C24 66 22 72 20 76C26 78 26 84 28 88C32 86 36 82 38 76C41 74 42 68 41 62C42 54 46 48 52 44Z")+L("M34 42Q27 56 29 78M42 38Q33 52 35 74",.7)
  +P("pw-black2","M28 46C30 30 46 24 60 28C68 31 73 36 74 41C60 38 42 40 28 46Z")+H(36,34,6,5,-1.2,-1,8,0)
  +L("M75 74L90 80",2.2)+P("pw-white","M88 74H98C99 82 96 87 92 87S87 81 88 74Z")+P("psm","M93 70C88 62 98 58 93 50C89 44 97 40 94 32");

 const label={scrooge:"a sharp old man in a nightcap",marley:"a pale ghost, a kerchief bound about its head and chin",fred:"a laughing young man in a tall hat, holly in his buttonhole",bob:"a thin man in a long white comforter",
  mrsc:"a woman in a white cap with red ribbons",tim:"a small boy in a cap, with a crutch",fan:"a little girl in a travelling bonnet",fezziwig:"a stout old man in a Welsh wig, laughing",belle:"a young woman in a mourning-dress",
  past:"a child-like spirit with long white hair and a jet of light from its head",present:"a smiling giant with brown curls and a holly wreath",future:"a black hood with no face, one hand held out",children:"two ragged, scowling children under a robe",
  collectors:"a stout gentleman with a book of papers",joe:"a grey-haired old man smoking a pipe"};
 for(const k in B){const b=B[k](),flip=/^(marley|joe|belle|collectors)$/.test(k),art_=flip?G("translate(120 0) scale(-1 1)",b):b,id="pt-"+k;
  ART.person[k]=`<svg ${NS} viewBox="0 0 120 150" class="sil sil-${k} st pt" role="img" aria-label="{{name}}: ${label[k]}"><defs><clipPath id="${id}"><path d="M0-12H120V75A53.6 68.6 0 0 1 6.4 75V-12Z"/></clipPath></defs><ellipse class="m-fr" cx="60" cy="75" rx="57.6" ry="72.6"/><ellipse class="m-bg" cx="60" cy="75" rx="53.6" ry="68.6"/><g class="cut cprop" clip-path="url(#${id})">${art_}</g><ellipse class="m-ln" cx="60" cy="75" rx="55.4" ry="70.4"/></svg>`}
})();
