const SEC=["I. Disposiciones generales","II. Autoridades y personal","III. Otras disposiciones","IV. Administración de Justicia","V. Anuncios y edictos"];
const DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const key=ts=>{const d=new Date(ts);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const larga=k=>{const [y,m,d]=k.split("-").map(Number);const f=new Date(y,m-1,d);const w=DIAS[f.getDay()];return w[0].toUpperCase()+w.slice(1)+" "+d+" de "+MES[m-1]+" de "+y};
const item=d=>`<div class="it"><a class="tt" href="index.html#doc-${esc(d.id)}">${esc(d.titulo)}</a><span class="rf">${esc(d.ref)}</span></div>`;
document.addEventListener("click",e=>{if(e.target.id==="tema"){const r=document.documentElement;r.dataset.theme=getComputedStyle(r).getPropertyValue("--bg").trim()==="#0f1620"?"light":"dark"}});
/* Carga: data.json del repositorio de GitHub (si config.js está relleno); si no, el data.json local */
async function cargar(){
  if(typeof BOE_CONFIG!=="undefined"&&BOE_CONFIG.repo){
    try{const r=await fetch("https://raw.githubusercontent.com/"+BOE_CONFIG.repo+"/"+(BOE_CONFIG.branch||"main")+"/"+(BOE_CONFIG.file||"data.json")+"?t="+Date.now(),{cache:"no-store"});if(r.ok){const j=await r.json();return{docs:j.docs||[],api:true}}}catch(e){}
  }
  try{const r=await fetch("data.json",{cache:"no-store"});const j=await r.json();return{docs:j.docs||[],api:false}}catch(e){return{docs:[],api:false,error:true}}
}
