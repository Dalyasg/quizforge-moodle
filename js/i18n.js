/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["QuizForge","مصنع الاختبارات"],
lead:["Type questions in a friendly plain-text format. The preview is interactive, so you can test yourself. One click exports a GIFT file ready for Moodle's Question bank → Import.","اكتب الأسئلة بصيغة نصية بسيطة، وجرّب الأسئلة مباشرة في المعاينة التفاعلية، ثم صدّرها بضغطة واحدة كملف GIFT جاهز للاستيراد في بنك أسئلة مودل."],
write:["Questions (plain text)","الأسئلة (نص عادي)"],syn:["Syntax:","الصيغة:"],
prev:["Live preview","معاينة تفاعلية"],gift:["GIFT code","كود GIFT"],dl:["⬇ Download .gift","⬇ تحميل ‎.gift"],copy:["Copy","نسخ"],copied:["Copied ✓","تم النسخ ✓"],
sample:["Load sample","تحميل مثال"],qs:["questions","سؤال"],mc:["Multiple choice","اختيار من متعدد"],tf:["True / False","صح / خطأ"],sa:["Short answer","إجابة قصيرة"],
t:["True","صح"],f:["False","خطأ"],type:["Type your answer…","اكتب إجابتك…"],
e1:["Line {n}: a choice question needs one * correct answer.","السطر {n}: سؤال الاختيار يحتاج إجابة صحيحة واحدة تبدأ بـ *."],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
