/* QuizForge · Dalia Alotibi */
const SAMPLE=`Q: Which device forwards packets between different networks?
* Router
- Switch
- Hub
- Repeater
# Routers work at layer 3 and connect networks.

TF: MFA adds a second proof of identity = true

SA: What protocol translates domain names to IP addresses? = DNS

Q: ما الهدف الأساسي من النسخ الاحتياطي؟
* استعادة البيانات عند فقدانها
- تسريع الجهاز
- زيادة مساحة القرص
# قاعدة 3-2-1 أفضل ممارسة.`;
const $=id=>document.getElementById(id);let Q=[],view="prev";
function parse(txt){const out=[],errs=[];let cur=null;const lines=txt.split(/\r?\n/);
 const push=()=>{if(cur){if(cur.type==="mc"&&cur.opts.filter(o=>o.ok).length!==1)errs.push(t("e1").replace("{n}",cur.line));out.push(cur)}cur=null};
 lines.forEach((raw,n)=>{const l=raw.trim();if(!l){push();return}
  let m;
  if(m=l.match(/^Q:\s*(.+)/i)){push();cur={type:"mc",q:m[1],opts:[],fb:"",line:n+1}}
  else if(m=l.match(/^TF:\s*(.+?)\s*=\s*(true|false|صح|خطأ)\s*$/i)){push();cur={type:"tf",q:m[1],ans:/true|صح/i.test(m[2]),fb:"",line:n+1}}
  else if(m=l.match(/^SA:\s*(.+?)\s*=\s*(.+)$/i)){push();cur={type:"sa",q:m[1],ans:m[2].split("|").map(s=>s.trim()),fb:"",line:n+1}}
  else if(cur&&(m=l.match(/^([*-])\s*(.+)/))&&cur.type==="mc")cur.opts.push({t:m[2],ok:m[1]==="*"});
  else if(cur&&(m=l.match(/^#\s*(.+)/)))cur.fb=m[1];
 });push();return{out,errs};}
const g=s=>s.replace(/([~=#{}:])/g,"\\$1");
function gift(){return Q.map((q,i)=>{const name=`::Q${i+1}:: `;const fb=q.fb?`#${g(q.fb)}`:"";
 if(q.type==="mc")return `${name}${g(q.q)} {\n${q.opts.map(o=>`  ${o.ok?"=":"~"}${g(o.t)}`).join("\n")}\n  ${q.fb?"####"+g(q.fb):""}\n}`.replace(/\n  \n}/,"\n}");
 if(q.type==="tf")return `${name}${g(q.q)} {${q.ans?"TRUE":"FALSE"}${fb}}`;
 return `${name}${g(q.q)} {\n${q.ans.map(a=>`  =${g(a)}`).join("\n")}\n}`}).join("\n\n")+"\n";}
function render(){const r=parse($("src").value);Q=r.out;$("err").textContent=r.errs.join(" · ");$("cnt").textContent=`${Q.length} ${t("qs")}`;
 $("gift").textContent=gift();
 $("prev").innerHTML=Q.map((q,i)=>{const head=`<b>${i+1}. ${esc(q.q)} <span class="tag">${t(q.type)}</span></b>`;
  if(q.type==="mc")return `<div class="qv">${head}${q.opts.map(o=>`<div class="o" data-ok="${o.ok}">${esc(o.t)}</div>`).join("")}</div>`;
  if(q.type==="tf")return `<div class="qv">${head}<div class="o" data-ok="${q.ans}">${t("t")}</div><div class="o" data-ok="${!q.ans}">${t("f")}</div></div>`;
  return `<div class="qv">${head}<input data-ans="${esc(q.ans.join("|"))}" data-ph="type" placeholder="${t("type")}"></div>`}).join("");
 $("prev").querySelectorAll(".o").forEach(o=>o.onclick=()=>{o.classList.add(o.dataset.ok==="true"?"pick-ok":"pick-bad")});
 $("prev").querySelectorAll("input[data-ans]").forEach(inp=>inp.oninput=()=>{const ok=inp.dataset.ans.toLowerCase().split("|").includes(inp.value.trim().toLowerCase());inp.style.outline=ok?"2px solid var(--ok)":""});
 try{localStorage.setItem("mqf-src",$("src").value)}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function dl(name,txt,type){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
$("src").oninput=render;
$("dlGift").onclick=()=>dl("questions.gift",gift(),"text/plain");
$("dlJson").onclick=()=>dl("questions.json",JSON.stringify(Q,null,2),"application/json");
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText(gift());$("copy").textContent=t("copied");setTimeout(()=>$("copy").textContent=t("copy"),1500)}catch(e){}};
$("sample").onclick=()=>{$("src").value=SAMPLE;render()};
document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-v]").forEach(x=>x.classList.remove("on"));b.classList.add("on");view=b.dataset.v;$("prev").hidden=view!=="prev";$("gift").hidden=view!=="gift"});
$("src").value=(()=>{try{return localStorage.getItem("mqf-src")||SAMPLE}catch(e){return SAMPLE}})();
function onLang(){render()}

applyLang();
