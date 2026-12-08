/* TEST FIXTURE: one secret for every mechanic Tidings uses. The secrets journey builds a page from src/content with this
   file in place of src/content/secrets.js. Not site content. */
const EDNA=[
{id:"t1",riddle:"Say it.",how:"type",arg:"humbug",hint:"A word.",reveal:"Typed."},
{id:"t2",riddle:"Say two words.",how:"type",arg:"yes and no",hint:"Two words.",reveal:"Typed with a space."},
{id:"bell",riddle:"Ring.",how:"bell3",arg:"3",hint:"The bell.",reveal:"Rung."},
{id:"corner",riddle:"Wait for him.",how:"edna-corner",arg:"",hint:"A corner.",reveal:"Topper looked in."},
{id:"lamp",riddle:"Tap the candle.",how:"dim",arg:"",hint:"A candle.",reveal:"It dimmed."},
{id:"morning",riddle:"Switch it on, then off.",how:"morning",arg:"",hint:"Settings.",reveal:"Morning."},
{id:"props",riddle:"Tap the things to look out for.",how:"props-all",arg:"6",hint:"Objects.",reveal:"Tapped them all."},
{id:"tap",riddle:"Tap Scrooge's line.",how:"tap:prop.scrooge",reveal:"Tapped."},
{id:"visit",riddle:"Go to the context page.",how:"visit:context",reveal:"Visited."},
{id:"look",riddle:"Look closer at q01.",how:"look:q01",qid:"q01",reveal:"Looked."},
{id:"konami",riddle:"Up, up, down, down.",how:"konami",arg:"",hint:"The keyboard.",reveal:"Done."}
];
