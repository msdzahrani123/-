/* =========================================================
   المنطق البرمجي الكامل - مرتب ومقسم السطور لسهولة التطوير
   ========================================================= */

if(window.pdfjsLib) {
  
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  

}
const CFG= {
  url:"https://diiokllzgvxbxacbggqv.supabase.co",key:"sb_publishable__WdeZEHfooyFXy473rLCHw_Iw9SWHh5",userDomain:"gmail.com"
};

const IMGBB_KEY="cc7a444203c8092455de98d503cd0859";

const IDLE_TIMEOUT_MS=30*60*1000;

const META_PREFIX="__meta_";

const DEPTS=["قسم علوم الرياضة","قسم الإدارة التربوية والتخطيط","قسم السياسات التعليمية","قسم المناهج وطرق التدريس","قسم علم النفس","قسم التربية الخاصة","قسم الطفولة المبكرة"];

const ROOMS=["قاعة مناقشات درجة الدكتوراه (0.004-38)", "قاعة مناقشات درجة الماجستير (1.107-38)", "مجلس قسم التربية الخاصة (2.030-38)", "مجلس قسم علم النفس (2.086-38)", "قاعة مجلس قسم السياسات التعليمية (2.062-38)", "قاعة مجلس قسم الإدارة التربوية والتخطيط (2.047-38)", "مجلس قسم علوم الرياضة (2.020-38)", "مجلس قسم المناهج وطرق التدريس (2.071-38)", "قاعة شطر الطالبات (105)"];

const RMAP= {
  "0.004-38 - قاعة مناقشات درجة الدكتوراه": "قاعة مناقشات درجة الدكتوراه (0.004-38)", "1.107-38 - قاعة مناقشات درجة الماجستير": "قاعة مناقشات درجة الماجستير (1.107-38)", "2.030-38 - مجلس قسم التربية الخاصة": "مجلس قسم التربية الخاصة (2.030-38)", "2.086-38 - مجلس قسم علم النفس": "مجلس قسم علم النفس (2.086-38)", "2.062-38 - قاعة مجلس قسم السياسات التعليمية": "قاعة مجلس قسم السياسات التعليمية (2.062-38)", "2.047-38 - قاعة مجلس قسم الإدارة التربوية والتخطيط": "مجلس قسم الإدارة التربوية والتخطيط (2.047-38)", "2.020-38 - مجلس قسم علوم الرياضة": "مجلس قسم علوم الرياضة (2.020-38)", "2.071-38 - مجلس قسم المناهج وطرق التدريس": "مجلس قسم المناهج وطرق التدريس (2.071-38)", "105 - قاعة شطر الطالبات": "قاعة شطر الطالبات (105)"
};

const nrm=r=>( {
  ...r,room:RMAP[r.room]||r.room
});

const isMetaId=id=>String(id||"").startsWith(META_PREFIX);

const TIMES=[];
for(let m=540;
m<=1260;
m+=30) {
  let h=Math.floor(m/60),mi=m%60;
  TIMES.push((h>12?h-12:h)+":"+String(mi).padStart(2,"0")+" "+(h<12?"ص":"م"))
}
const DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];

const KEY="munaqashat-v1",DEL_KEY="munaqashat-deleted-ids",WA_AUTO_KEY="munaqashat-wa-auto",AUTH_KEY="munaqashat-auth-session",COLLEAGUE_KEY="munaqashat-colleague-tel";

const BACKUP_EMAIL_KEY="munaqashat-backup-email",AUTO27_LOG_KEY="munaqashat-auto27-month";

const $=id=>document.getElementById(id);

let data=[],editId=null,forced=false,quickFilter="all",activeModalAdId=null,onAutoLogout=null,deletedIds=new Set();

try {
  const rawDel=JSON.parse(localStorage.getItem(DEL_KEY)||"[]");
  if(Array.isArray(rawDel))deletedIds=new Set(rawDel.map(String))
}
catch(_) {
  
}
function markDeleted(id) {
  deletedIds.add(String(id));
  try {
    localStorage.setItem(DEL_KEY,JSON.stringify([...deletedIds].slice(-500)))
  }
  catch(_) {
    
  }
  
}
function unmarkDeleted(id) {
  if(deletedIds.delete(String(id)))try {
    localStorage.setItem(DEL_KEY,JSON.stringify([...deletedIds]))
  }
  catch(_) {
    
  }
  
}
function setPageOrientation(mode) {
  const st=$("dynamic-page-orientation");
  if(st)st.textContent=mode==="portrait"?"@media print{@page{size:A4 portrait;margin:8mm}}":"";
  
}
function kv() {
  return new Promise((res,rej)=> {
    const q=indexedDB.open("munaqashat-db",1);
    q.onupgradeneeded=()=>q.result.createObjectStore("kv");
    q.onsuccess=()=>res(q.result);
    q.onerror=()=>rej(q.error)
  })
}
async function kvGet(k) {
  try {
    const d=await kv();
    return await new Promise(r=> {
      const t=d.transaction("kv").objectStore("kv").get(k);
      t.onsuccess=()=>r(t.result);
      t.onerror=()=>r(null)
    })
  }
  catch(e) {
    return null
  }
  
}
async function kvSet(k,v) {
  try {
    const d=await kv();
    return await new Promise(r=> {
      const t=d.transaction("kv","readwrite").objectStore("kv").put(v,k);
      t.onsuccess=()=>r(1);
      t.onerror=()=>r(0)
    })
  }
  catch(e) {
    return 0
  }
  
}
async function syncMetaToCloud(metaKey,metaValue) {
  try {
    localStorage.setItem(META_PREFIX+metaKey,JSON.stringify(metaValue))
  }
  catch(_) {
    
  }
  await kvSet(META_PREFIX+metaKey,metaValue);
  if(window.CLOUD&&typeof window.cloudUpsertMeta==="function")try {
    await window.cloudUpsertMeta(META_PREFIX+metaKey,metaValue)
  }
  catch(_) {
    
  }
  
}
async function applyCloudMetaRows(rows) {
  if(!Array.isArray(rows))return;
  for(const row of rows) {
    const rawId=String(row.id||"");
    if(!rawId.startsWith(META_PREFIX))continue;
    const payloadObj=row.data&&row.data.value!==undefined?row.data.value:row.data,shortKey=rawId.slice(META_PREFIX.length);
    await kvSet(shortKey,payloadObj);
    try {
      localStorage.setItem(rawId,JSON.stringify(payloadObj))
    }
    catch(_) {
      
    }
    if(shortKey==="backup_email"&&typeof payloadObj==="string"&&$("backup-email-input"))$("backup-email-input").value=payloadObj
  }
  
}
function purgeLegacyAdDraftKeys() {
  try {
    localStorage.removeItem("munaqashat-draft-ad-jpg");
    localStorage.removeItem("munaqashat-draft-ad-url")
  }
  catch(e) {
    
  }
  
}
purgeLegacyAdDraftKeys();

function loadInitialBookings() {
  try {
    return JSON.parse(localStorage.getItem(KEY)||"[]").map(nrm).filter(r=>r&&r.id&&!isMetaId(r.id)&&!deletedIds.has(String(r.id)))
  }
  catch(e) {
    return[]
  }
  
}
data=loadInitialBookings();

(async()=> {
  const idbRows=await kvGet("bookings_cache");
  if(Array.isArray(idbRows)&&idbRows.length) {
    const map=new Map(data.map(r=>[String(r.id),r]));
    idbRows.map(nrm).forEach(r=> {
      if(r&&r.id&&!isMetaId(r.id)&&!deletedIds.has(String(r.id))&&!map.has(String(r.id)))map.set(String(r.id),r)
    });
    const merged=[...map.values()];
    if(merged.length!==data.length) {
      data=merged;
      try {
        localStorage.setItem(KEY,JSON.stringify(data))
      }
      catch(_) {
        
      }
      render()
    }
    
  }
  
})();

try {
  const savedAuto=localStorage.getItem(WA_AUTO_KEY);
  $("wa-auto").checked=savedAuto===null?true:savedAuto==="1"
}
catch(e) {
  
}
$("wa-auto").onchange=()=> {
  try {
    localStorage.setItem(WA_AUTO_KEY,$("wa-auto").checked?"1":"0")
  }
  catch(e) {
    
  }
  
};

function getColleagueTel() {
  const inp=$("colleague-tel");
  if(inp&&inp.value.trim())return inp.value.trim();
  try {
    return(localStorage.getItem(COLLEAGUE_KEY)||"").trim()
  }
  catch(e) {
    return""
  }
  
}
function formatSaWaPhone(raw) {
  let d=String(raw||"").replace(/\D+/g,"");
  if(!d)return"";
  if(d.startsWith("00"))d=d.slice(2);
  if(d.startsWith("05")&&d.length===10)d="966"+d.slice(1);
  else if(d.startsWith("5")&&d.length===9)d="966"+d;
  return d
}
try {
  const savedColTel=localStorage.getItem(COLLEAGUE_KEY)||"";
  if(savedColTel)$("colleague-tel").value=savedColTel
}
catch(e) {
  
}
$("colleague-tel").oninput=()=> {
  const v=$("colleague-tel").value.trim();
  try {
    if(v)localStorage.setItem(COLLEAGUE_KEY,v);
    else localStorage.removeItem(COLLEAGUE_KEY)
  }
  catch(e) {
    
  }
  
};

function getFixedBackupEmail() {
  const inp=$("backup-email-input");
  if(inp&&inp.value.trim())return inp.value.trim();
  try {
    return(localStorage.getItem(BACKUP_EMAIL_KEY)||"").trim()
  }
  catch(e) {
    return""
  }
  
}
function getCurrentSourceCodeHtml() {
  const clone=document.documentElement.cloneNode(true);
  ["cards","tb","sm-qr-box","ad-qr-box","chart-render-area"].forEach(id=> {
    const n=clone.querySelector("#"+id);
    if(n)n.textContent=""
  });
  return"<!DOCTYPE html>\n"+clone.outerHTML
}
function downloadCodeBackupFile(reasonTag) {
  const now=new Date(),stamp=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0"),fileName="munaqashat-code-backup-"+stamp+(reasonTag?"-"+reasonTag:"")+".html",blob=new Blob([getCurrentSourceCodeHtml()], {
    type:"text/html;charset=utf-8"
  }),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;
  a.download=fileName;
  document.body.append(a);
  a.click();
  setTimeout(()=> {
    URL.revokeObjectURL(url);
    a.remove()
  },1500);
  return fileName
}
function dispatchBackupToEmail(email,fileName,isAuto) {
  const cleanEmail=String(email||"").trim();
  if(!cleanEmail) {
    if($("code-backup-status"))$("code-backup-status").textContent="⚠️ لم يتم تثبيت بريد إلكتروني بعد. تم حفظ نسخة الكود محلياً باسم: "+fileName;
    return
  }
  const now=new Date(),dateStr=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
  if(!isAuto)window.open("mailto:"+encodeURIComponent(cleanEmail)+"?subject="+encodeURIComponent("نسخة احتياطية من الكود - "+dateStr)+"&body="+encodeURIComponent("ملف النسخة: "+fileName),"_blank","noopener");
  if($("code-backup-status"))$("code-backup-status").textContent=(isAuto?"✓ إرسال تلقائي ليوم 27 ميلادي: ":"✓ تم حفظ الكود وتجهيز الإرسال إلى: ")+cleanEmail+" · الملف: "+fileName
}
async function runCodeBackupAndEmail(isAuto) {
  const email=getFixedBackupEmail(),fileName=downloadCodeBackupFile(isAuto?"day27":"manual");
  dispatchBackupToEmail(email,fileName,isAuto)
}
async function checkMonthlyDay27AutoBackup() {
  const now=new Date();
  if(now.getDate()!==27)return;
  const monthKey=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
  let lastDone="";
  try {
    lastDone=localStorage.getItem(AUTO27_LOG_KEY)||""
  }
  catch(_) {
    
  }
  if(lastDone===monthKey)return;
  try {
    localStorage.setItem(AUTO27_LOG_KEY,monthKey)
  }
  catch(_) {
    
  }
  await kvSet("auto27_last_month",monthKey);
  await runCodeBackupAndEmail(true)
}
(async()=> {
  let savedEmail="";
  try {
    savedEmail=localStorage.getItem(BACKUP_EMAIL_KEY)||""
  }
  catch(_) {
    
  }
  if(!savedEmail) {
    const kvEmail=await kvGet("backup_email");
    if(kvEmail)savedEmail=String(kvEmail)
  }
  if(savedEmail&&$("backup-email-input"))$("backup-email-input").value=savedEmail;
  await checkMonthlyDay27AutoBackup()
})();

setInterval(checkMonthlyDay27AutoBackup,3600000);

$("lock-email-btn").onclick=async()=> {
  const em=($("backup-email-input").value||"").trim();
  if(!em||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
    $("code-backup-status").textContent="⚠️ يرجى إدخال بريد إلكتروني صحيح قبل التثبيت.";
    return
  }
  try {
    localStorage.setItem(BACKUP_EMAIL_KEY,em)
  }
  catch(_) {
    
  }
  await kvSet("backup_email",em);
  await syncMetaToCloud("backup_email",em);
  $("code-backup-status").textContent="📌 تم تثبيت البريد الإلكتروني ("+em+") بنجاح."
};

$("save-send-code-btn").onclick=async()=> {
  const em=($("backup-email-input").value||"").trim();
  if(em&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
    try {
      localStorage.setItem(BACKUP_EMAIL_KEY,em)
    }
    catch(_) {
      
    }
    await kvSet("backup_email",em);
    await syncMetaToCloud("backup_email",em)
  }
  await runCodeBackupAndEmail(false)
};

const ROLE_CARDS= {
  external: {
    title:"المناقش الخارجي",defaultSrc:"المناقش الخارجي.jpg"
  },student: {
    title:"الطالب",defaultSrc:"image_309e5c.png"
  },internal: {
    title:"المناقش الداخلي",defaultSrc:"المناقش الداخلي.jpg"
  },rapporteur: {
    title:"المقرر",defaultSrc:"المقرر.jpg"
  }
  
};

let selectedRoleKey="external",tplOffsetX=0,tplOffsetY=0,tplExpandRight=0,tplExpandLeft=0,tplExpandTop=0,tplExpandBottom=0;

const TPL_MOVE_STEP=10,TPL_SIZE_STEP=15;

async function saveCustomTemplate(roleKey,dataUrl) {
  await kvSet("tpl_"+roleKey,dataUrl);
  await syncMetaToCloud("tpl_"+roleKey,dataUrl)
}
async function getSavedCustomTemplate(roleKey) {
  let saved=await kvGet("tpl_"+roleKey);
  if(!saved)try {
    const raw=localStorage.getItem(META_PREFIX+"tpl_"+roleKey);
    if(raw)saved=JSON.parse(raw)
  }
  catch(_) {
    
  }
  return saved
}
function tryLoadImage(src) {
  return new Promise(res=> {
    if(!src)return res(null);
    const img=new Image();
    img.onload=()=>res(img);
    img.onerror=()=>res(null);
    img.src=src
  })
}
async function getTemplateImage(roleKey) {
  const cfg=ROLE_CARDS[roleKey]||ROLE_CARDS.external,saved=await getSavedCustomTemplate(roleKey);
  if(saved) {
    const i=await tryLoadImage(saved);
    if(i)return {
      img:i,fromSaved:true
    }
    
  }
  const d=await tryLoadImage(cfg.defaultSrc);
  return {
    img:d,fromSaved:false
  }
  
}
function getExaminerStyleState() {
  return {
    fontSize:Number($("ex-font-size")?.value||67)||67,textDir:$("ex-text-dir")?.value||"rtl",offsetX:Number($("ex-offset-x")?.value||0)||0,offsetY:Number($("ex-offset-y")?.value||0)||0,tplX:tplOffsetX,tplY:tplOffsetY,expandRight:tplExpandRight,expandLeft:tplExpandLeft,expandTop:tplExpandTop,expandBottom:tplExpandBottom
  }
  
}
function syncExaminerLabels() {
  const st=getExaminerStyleState();
  if($("ex-font-size-val"))$("ex-font-size-val").textContent=st.fontSize+"px";
  if($("ex-offset-x-val"))$("ex-offset-x-val").textContent=st.offsetX+"px";
  if($("ex-offset-y-val"))$("ex-offset-y-val").textContent=st.offsetY+"px";
  if($("ex-tpl-pos-val"))$("ex-tpl-pos-val").textContent="أفقي: "+st.tplX+"px · رأسي: "+st.tplY+"px";
  if($("ex-size-right-val"))$("ex-size-right-val").textContent=st.expandRight+"px";
  if($("ex-size-left-val"))$("ex-size-left-val").textContent=st.expandLeft+"px";
  if($("ex-size-top-val"))$("ex-size-top-val").textContent=st.expandTop+"px";
  if($("ex-size-bottom-val"))$("ex-size-bottom-val").textContent=st.expandBottom+"px"
}
function applyStyleStateToInputs(st) {
  if(!st)return;
  $("ex-font-size").value=String(st.fontSize??67);
  $("ex-text-dir").value=st.textDir||"rtl";
  $("ex-offset-x").value=String(st.offsetX??0);
  $("ex-offset-y").value=String(st.offsetY??0);
  tplOffsetX=Number(st.tplX)||0;
  tplOffsetY=Number(st.tplY)||0;
  tplExpandRight=Number(st.expandRight)||0;
  tplExpandLeft=Number(st.expandLeft)||0;
  tplExpandTop=Number(st.expandTop)||0;
  tplExpandBottom=Number(st.expandBottom)||0;
  syncExaminerLabels()
}
async function getLockedDimensionsForRole(roleKey) {
  let s=await kvGet("dims_"+roleKey);
  if(!s)try {
    const raw=localStorage.getItem(META_PREFIX+"dims_"+roleKey);
    if(raw)s=JSON.parse(raw)
  }
  catch(_) {
    
  }
  return s||null
}
async function lockCurrentDimensionsForRole(roleKey) {
  const st=getExaminerStyleState();
  await kvSet("dims_"+roleKey,st);
  await syncMetaToCloud("dims_"+roleKey,st);
  return st
}
async function loadLockedDimensionsForRole(roleKey) {
  const l=await getLockedDimensionsForRole(roleKey);
  if(l) {
    applyStyleStateToInputs(l);
    return true
  }
  return false
}
function resetTemplateSizes() {
  tplExpandRight=tplExpandLeft=tplExpandTop=tplExpandBottom=0;
  syncExaminerLabels()
}
function resetExaminerStyleState() {
  $("ex-font-size").value="67";
  $("ex-text-dir").value="rtl";
  $("ex-offset-x").value="0";
  $("ex-offset-y").value="0";
  tplOffsetX=tplOffsetY=0;
  resetTemplateSizes()
}
async function renderComposedCardDataUrl(roleKey,personName,opts= {
  
}) {
  
  const {
    img:tplImg,fromSaved
  }
  =await getTemplateImage(roleKey),w=tplImg?.naturalWidth||1920,h=tplImg?.naturalHeight||1080,canvas=document.createElement("canvas");
  canvas.width=w;
  canvas.height=h;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#ffffff";
  ctx.fillRect(0,0,w,h);
  
  const scaleH=h/1080,lift=Math.round(28.346*scaleH),mx=(Number(opts.tplX)||0)*scaleH,my=(Number(opts.tplY)||0)*scaleH,er=(Number(opts.expandRight)||0)*scaleH,elx=(Number(opts.expandLeft)||0)*scaleH,et=(Number(opts.expandTop)||0)*scaleH,eb=(Number(opts.expandBottom)||0)*scaleH;
  
  if(tplImg)ctx.drawImage(tplImg,mx-elx,-lift+my-et,Math.max(120,w+elx+er),Math.max(80,h+et+eb));
  
  const txt=String(personName||"").trim();
  
  if(txt) {
    if(document.fonts?.ready)try {
      await document.fonts.ready
    }
    catch(_) {
      
    }
    let fs=Math.max(20,Math.round(Math.min(200,Math.max(20,Number(opts.fontSize||67)))*scaleH));
    ctx.textAlign="center";
    ctx.textBaseline="middle";
    ctx.fillStyle="#0f172a";
    ctx.direction=opts.textDir==="auto"?(/[A-Za-z]/.test(txt)&&!/[\u0600-\u06FF]/.test(txt)?"ltr":"rtl"):(opts.textDir||"rtl");
    do {
      ctx.font=`500 ${fs}px "Sultan Medium","Segoe UI",Tahoma,Arial,sans-serif`;
      if(ctx.measureText(txt).width<=w*.92)break;
      fs-=4
    }
    while(fs>=20);
    ctx.fillText(txt,(w/2)+mx+(Number(opts.offsetX)||0)*scaleH,(h*.54)-lift+my+(Number(opts.offsetY)||0)*scaleH)
  }
  return {
    dataUrl:canvas.toDataURL("image/png"),hasTemplate:!!tplImg,fromSaved
  }

}
async function refreshExaminerPreview(customMsg="") {
  syncExaminerLabels();
  const res=await renderComposedCardDataUrl(selectedRoleKey,$("ex-name-input").value,getExaminerStyleState());
  $("ex-preview-img").src=res.dataUrl;
  const locked=!!(await getLockedDimensionsForRole(selectedRoleKey))?" · المقاسات مثبتة ✓":"";
  $("ex-status-note").textContent=customMsg||(res.fromSaved?"القالب مثبت وجاهز للطباعة ✓"+locked:res.hasTemplate?"القالب محمّل — اضغط «حفظ وتثبيت القالب» لحفظه دائماً"+locked:"⚠️ لم يتم العثور على صورة القالب بعد"+locked);
  return res
}
function openRolesMenu() {
  $("roles-menu-modal").classList.remove("hide")
}
function closeRolesMenu() {
  $("roles-menu-modal").classList.add("hide")
}
async function openRoleInputModal(roleKey) {
  selectedRoleKey=roleKey;
  $("ex-modal-title").textContent=(ROLE_CARDS[roleKey]||ROLE_CARDS.external).title;
  $("ex-name-input").value="";
  resetExaminerStyleState();
  await loadLockedDimensionsForRole(roleKey);
  closeRolesMenu();
  $("examiner-modal").classList.remove("hide");
  await refreshExaminerPreview();
  setTimeout(()=>$("ex-name-input").focus(),40)
}
function closeExaminerModal() {
  $("examiner-modal").classList.add("hide");
  document.body.classList.remove("printing-examiner","printing-card-portrait");
  setPageOrientation("landscape")
}
$("open-roles-menu-btn").onclick=openRolesMenu;
$("roles-menu-close").onclick=closeRolesMenu;
$("roles-menu-modal").onclick=e=> {
  if(e.target===$("roles-menu-modal"))closeRolesMenu()
};

document.querySelectorAll(".role-choice-btn").forEach(b=>b.onclick=()=>openRoleInputModal(b.dataset.roleKey));

$("ex-close").onclick=closeExaminerModal;
$("examiner-modal").onclick=e=> {
  if(e.target===$("examiner-modal"))closeExaminerModal()
};

["ex-name-input","ex-font-size","ex-text-dir","ex-offset-x","ex-offset-y"].forEach(id=>$(id).addEventListener("input",()=>refreshExaminerPreview()));

$("ex-lock-dims-btn").onclick=async()=> {
  await lockCurrentDimensionsForRole(selectedRoleKey);
  await refreshExaminerPreview("📌 تم تثبيت المقاسات والأبعاد الحالية.")
};

$("ex-tpl-up").onclick=async()=> {
  tplOffsetY-=TPL_MOVE_STEP;
  await refreshExaminerPreview()
};
$("ex-tpl-down").onclick=async()=> {
  tplOffsetY+=TPL_MOVE_STEP;
  await refreshExaminerPreview()
};
$("ex-tpl-right").onclick=async()=> {
  tplOffsetX+=TPL_MOVE_STEP;
  await refreshExaminerPreview()
};
$("ex-tpl-left").onclick=async()=> {
  tplOffsetX-=TPL_MOVE_STEP;
  await refreshExaminerPreview()
};
$("ex-tpl-center").onclick=async()=> {
  tplOffsetX=tplOffsetY=0;
  await refreshExaminerPreview()
};

$("ex-size-right-plus").onclick=async()=> {
  tplExpandRight+=TPL_SIZE_STEP;
  await refreshExaminerPreview()
};
$("ex-size-right-minus").onclick=async()=> {
  tplExpandRight-=TPL_SIZE_STEP;
  await refreshExaminerPreview()
};
$("ex-size-left-plus").onclick=async()=> {
  tplExpandLeft+=TPL_SIZE_STEP;
  await refreshExaminerPreview()
};
$("ex-size-left-minus").onclick=async()=> {
  tplExpandLeft-=TPL_SIZE_STEP;
  await refreshExaminerPreview()
};
$("ex-size-top-plus").onclick=async()=> {
  tplExpandTop+=TPL_SIZE_STEP;
  await refreshExaminerPreview()
};
$("ex-size-top-minus").onclick=async()=> {
  tplExpandTop-=TPL_SIZE_STEP;
  await refreshExaminerPreview()
};
$("ex-size-bottom-plus").onclick=async()=> {
  tplExpandBottom+=TPL_SIZE_STEP;
  await refreshExaminerPreview()
};
$("ex-size-bottom-minus").onclick=async()=> {
  tplExpandBottom-=TPL_SIZE_STEP;
  await refreshExaminerPreview()
};
$("ex-tpl-size-reset").onclick=async()=> {
  resetTemplateSizes();
  await refreshExaminerPreview()
};

$("ex-reset-style-btn").onclick=async()=> {
  resetExaminerStyleState();
  await refreshExaminerPreview()
};
$("ex-clear-btn").onclick=async()=> {
  $("ex-name-input").value="";
  await refreshExaminerPreview();
  $("ex-name-input").focus()
};
$("ex-name-input").onkeydown=e=> {
  if(e.key==="Enter") {
    e.preventDefault();
    $("ex-print-btn").click()
  }
  
};
$("ex-pick-tpl-btn").onclick=()=> {
  $("ex-tpl-file").value="";
  $("ex-tpl-file").click()
};

$("ex-tpl-file").onchange=async e=> {
  const f=e.target.files?.[0];
  if(!f)return;
  const r=new FileReader();
  r.onload=async()=> {
    await saveCustomTemplate(selectedRoleKey,String(r.result||""));
    await refreshExaminerPreview("🖼️ تم حفظ وتثبيت القالب.")
  };
  r.readAsDataURL(f)
};

async function triggerExaminerPrintWithOptions(roleKey,nameTxt,styleOpts) {
  if(!nameTxt) {
    alert("يرجى إدخال الاسم أولاً.");
    return
  }
  const res=await renderComposedCardDataUrl(roleKey,nameTxt,styleOpts);
  if(!res.hasTemplate) {
    alert("القالب غير موجود حالياً.");
    return
  }
  const img=$("ex-final-print-img");
  img.src=res.dataUrl;
  if(img.decode)try {
    await img.decode()
  }
  catch(_) {
    
  }
  setPageOrientation("landscape");
  document.body.classList.remove("printing-chart","printing-card-portrait");
  document.body.classList.add("printing-examiner");
  requestAnimationFrame(()=>requestAnimationFrame(()=> {
    window.print();
    setTimeout(()=> {
      document.body.classList.remove("printing-examiner");
      setPageOrientation("landscape")
    },400)
  }))
}
$("ex-print-btn").onclick=async()=> {
  const n=$("ex-name-input").value.trim();
  if(!n)$("ex-name-input").focus();
  await triggerExaminerPrintWithOptions(selectedRoleKey,n,getExaminerStyleState())
};

window.addEventListener("afterprint",()=> {
  document.body.classList.remove("printing-examiner","printing-card-portrait","printing-chart");
  setPageOrientation("landscape")
});

/* طباعة بطاقة الحجز بشكل عمودي (Portrait) مباشرة */
async function printBookingCard(r) {
  
  const cardDataUrl=generateCardDataURL(r);
  
  const img=$("ex-final-print-img");
  
  img.src=cardDataUrl;
  
  if(img.decode)try {
    await img.decode()
  }
  catch(_) {
    
  }
  setPageOrientation("portrait");
  
  document.body.classList.remove("printing-chart");
  
  document.body.classList.add("printing-examiner","printing-card-portrait");
  
  requestAnimationFrame(()=>requestAnimationFrame(()=> {
    window.print();
    setTimeout(()=> {
      document.body.classList.remove("printing-examiner","printing-card-portrait");
      setPageOrientation("landscape")
    },400)
  }));
  

}

const isFemaleRoom=room=>/شطر الطالبات|105/.test(room||"");

const isFemaleWithoutExaminers=r=>isFemaleRoom(r.room)&&!r.hasExaminers;

function roundRect(ctx,x,y,w,h,r) {
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath()
}
function wrapTextLines(ctx,text,maxW) {
  const words=String(text||"—").split(/\s+/),lines=[];
  let cur="";
  for(const w of words) {
    const t=cur?cur+" "+w:w;
    if(ctx.measureText(t).width>maxW&&cur) {
      lines.push(cur);
      cur=w
    }
    else cur=t
  }
  if(cur)lines.push(cur);
  return lines.length?lines:["—"]
}
function generateCardDataURL(r) {
  
  const isPhd=r.deg==="دكتوراه",isPend=txs(r)==="pending",accent=isPhd?"#7c3aed":"#0284c7",W=760,noteLines=r.note?wrapTextLines(document.createElement("canvas").getContext("2d"),r.note,620):[],H=630+(r.note?48+noteLines.length*28:0),c=document.createElement("canvas");
  c.width=W;
  c.height=H;
  const ctx=c.getContext("2d");
  ctx.direction="rtl";
  
  const grad=ctx.createLinearGradient(0,0,W,H);
  grad.addColorStop(0,"#ffffff");
  grad.addColorStop(1,isPhd?"#f5f3ff":"#f0f9ff");
  roundRect(ctx,8,8,W-16,H-16,24);
  ctx.fillStyle=grad;
  ctx.fill();
  ctx.lineWidth=3;
  ctx.strokeStyle=isPhd?"#ddd6fe":"#bae6fd";
  ctx.stroke();
  
  ctx.save();
  roundRect(ctx,8,8,W-16,H-16,24);
  ctx.clip();
  ctx.fillStyle=accent;
  ctx.fillRect(8,8,W-16,12);
  ctx.restore();
  
  ctx.font="bold 20px 'Segoe UI', Tahoma, Arial";
  const degTxt="الدرجة: "+r.deg,degW=ctx.measureText(degTxt).width+34;
  roundRect(ctx,W-36-degW,38,degW,40,20);
  ctx.fillStyle=isPhd?"#ede9fe":"#e0f2fe";
  ctx.fill();
  ctx.fillStyle=isPhd?"#6d28d9":"#0369a1";
  ctx.textAlign="center";
  ctx.fillText(degTxt,W-36-degW/2,65);
  
  const stTxt=isPend?"لم تصل المعاملة":"وصلت المعاملة ✓",stW=ctx.measureText(stTxt).width+34;
  roundRect(ctx,36,38,stW,40,20);
  ctx.fillStyle=isPend?"#fef3c7":"#dcfce7";
  ctx.fill();
  ctx.fillStyle=isPend?"#b45309":"#15803d";
  ctx.fillText(stTxt,36+stW/2,65);
  
  ctx.textAlign="right";
  ctx.fillStyle="#1b2433";
  ctx.font="bold 32px 'Segoe UI', Tahoma, Arial";
  ctx.fillText(r.name,W-36,132);
  ctx.fillStyle="#5f6b7e";
  ctx.font="600 21px 'Segoe UI', Tahoma, Arial";
  ctx.fillText(r.dept||"غير محدد القسم",W-36,168);
  
  function drawBox(x,y,w,h,lbl,val) {
    roundRect(ctx,x,y,w,h,14);
    ctx.fillStyle="rgba(255,255,255,0.88)";
    ctx.fill();
    ctx.lineWidth=1.5;
    ctx.strokeStyle="rgba(0,0,0,0.08)";
    ctx.stroke();
    ctx.textAlign="right";
    ctx.fillStyle="#5f6b7e";
    ctx.font="600 17px 'Segoe UI', Tahoma, Arial";
    ctx.fillText(lbl,x+w-18,y+30);
    ctx.fillStyle="#1b2433";
    ctx.font="bold 21px 'Segoe UI', Tahoma, Arial";
    ctx.fillText(val||"—",x+w-18,y+64)
  }
  const colW=(W-88)/2,rightX=W-36-colW,leftX=36;
  
  drawBox(rightX,212,colW,84,"اليوم والتاريخ الميلادي",dayName(r.date)+" · "+greg(r.date));
  drawBox(leftX,212,colW,84,"التاريخ الهجري",hijri(r.date));
  
  drawBox(rightX,310,colW,84,"الوقت والمدة",r.time+(okT(r.time)?" (حتى "+fmtT(tmin(r.time)+DUR(r))+")":""));
  drawBox(leftX,310,colW,84,"جوال الباحث",r.tel||"—");
  
  drawBox(36,408,W-72,84,"القاعة",r.room);
  drawBox(36,506,W-72,84,"المشرف العلمي",r.sup||"—");
  
  if(r.note) {
    const noteY=604;
    ctx.font="600 19px 'Segoe UI', Tahoma, Arial";
    const lines=wrapTextLines(ctx,r.note,W-116),noteH=34+lines.length*28;
    roundRect(ctx,36,noteY,W-72,noteH,12);
    ctx.fillStyle="#fffbeb";
    ctx.fill();
    ctx.fillStyle="#c59b27";
    ctx.fillRect(W-44,noteY,8,noteH);
    ctx.fillStyle="#1b2433";
    ctx.textAlign="right";
    lines.forEach((ln,i)=>ctx.fillText(ln,W-56,noteY+30+i*28))
  }
  ctx.textAlign="center";
  ctx.fillStyle="#64748b";
  ctx.font="600 15px 'Segoe UI', Tahoma, Arial";
  ctx.fillText("العلاقات العامة · نظام إدارة القاعات والمناقشات العلمية",W/2,H-22);
  
  return c.toDataURL("image/png");
  

}
function buildCompactUrl(r) {
  const p=new URLSearchParams( {
    card:"1",d:r.date||"",n:r.name||"",g:r.deg||"",dp:r.dept||"",rm:r.room||"",tm:r.time||"",sp:r.sup||"",tl:r.tel||"",tx:txs(r)
  });
  if(r.note)p.set("nt",r.note);
  const colTel=getColleagueTel();
  if(colTel)p.set("ct",colTel);
  return window.location.origin+window.location.pathname+"?"+p.toString()
}
async function uploadAdImageToHost(jpgDataUrl) {
  try {
    const b64=String(jpgDataUrl||"").split(",")[1]||"";
    if(!b64)return {
      url:"",deleteUrl:""
    };
    const fd=new FormData();
    fd.append("key",IMGBB_KEY);
    fd.append("image",b64);
    const j=await(await fetch("https://api.imgbb.com/1/upload", {
      method:"POST",body:fd
    })).json();
    if(j?.success&&j.data)return {
      url:j.data.url||j.data.display_url||"",deleteUrl:j.data.delete_url||""
    }
    
  }
  catch(e) {
    
  }
  return {
    url:"",deleteUrl:""
  }
  
}
async function deleteAdFromImgBB(deleteUrl) {
  if(deleteUrl&&/^https?:\/\//i.test(deleteUrl))try{await fetch(deleteUrl,{method:"GET",mode:"no-cors"})}catch(e){}}
function getAdQrTargetUrl(r) {
    if(r?.adUrl&&/^https?:\/\//i.test(r.adUrl))return r.adUrl;const p=new URLSearchParams({ad:"1"});if(r?.id)p.set("id",String(r.id));if(r?.name)p.set("n",r.name);const colTel=getColleagueTel();if(colTel)p.set("ct",colTel);return window.location.origin+window.location.pathname+"?"+p.toString()}
function renderQrToBox(boxEl,text) {
      boxEl.textContent="";
      if(typeof QRCode!=="undefined")new QRCode(boxEl, {
        text,width:210,height:210,colorDark:"#0f172a",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.L
      })
    }
function triggerDownloadImage(dataUrl,filename) {
      if(!dataUrl)return;
      const a=document.createElement("a");
      a.href=dataUrl;
      a.download=filename;
      document.body.append(a);
      a.click();
      a.remove()
    }
let currentCardDataUrl="",currentCardName="";
    
function openShareModal(r) {
      currentCardDataUrl=generateCardDataURL(r);
      currentCardName="بطاقة-مناقشة-"+(r.name||"باحث").replace(/\s+/g,"-")+".png";
      $("sm-title").textContent="بطاقة المناقشة — "+r.name;
      $("sm-card-img").src=currentCardDataUrl;
      const url=buildCompactUrl(r);
      renderQrToBox($("sm-qr-box"),url);
      const colTel=getColleagueTel(),waColBtn=$("sm-wa-colleague");
      if(colTel) {
        waColBtn.style.display="inline-flex";
        waColBtn.textContent="📲 إرسال للرقم المحفوظ ("+colTel+")";
        waColBtn.onclick=()=>window.open("https://api.whatsapp.com/send?phone="+encodeURIComponent(formatSaWaPhone(colTel))+"&text="+encodeURIComponent("بطاقة موعد مناقشة علمية:\nالباحث: "+r.name+"\nرابط البطاقة:\n"+url),"_blank","noopener")
      }
      else waColBtn.style.display="none";
      $("sm-dl-img").onclick=()=>triggerDownloadImage(currentCardDataUrl,currentCardName);
      $("sm-share-btn").onclick=async()=> {
        try {
          const blob=await(await fetch(currentCardDataUrl)).blob(),file=new File([blob],currentCardName, {
            type:"image/png"
          });
          if(navigator.canShare?.( {
            files:[file]
          }))await navigator.share( {
            files:[file],title:"موعد مناقشة علمية: "+r.name
          });
          else triggerDownloadImage(currentCardDataUrl,currentCardName)
        }
        catch(e) {
          
        }
        
      };
      $("share-modal").classList.remove("hide")
    }
$("sm-close").onclick=()=>$("share-modal").classList.add("hide");
    $("share-modal").onclick=e=> {
      if(e.target===$("share-modal"))$("share-modal").classList.add("hide")
    };
    

let pendingAdBookingId=null;
    
function toWesternDigits(s) {
      return String(s||"").replace(/[٠-٩]/g,d=>"0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)])
    }
function normalizeArabicText(s) {
      return toWesternDigits(String(s||"").normalize("NFKC")).replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/[ةه]/g,"ه").replace(/[^\p {
        L
      }
      \p {
        N
      }
      \s]/gu," ").replace(/\s+/g," ").trim().toLowerCase()
    }
function validateAdAgainstBooking(extractedText,booking) {
      const norm=normalizeArabicText(extractedText);
      if(!norm||norm.length<3)return {
        ok:true,mismatches:[],noTextLayer:true
      };
      const mismatches=[];
      if(booking.name) {
        const toks=normalizeArabicText(booking.name).split(" ").filter(t=>t.length>=2);
        if(toks.length&&!(norm.includes(toks[0])&&norm.includes(toks[toks.length-1])))mismatches.push("• اسم الطالب غير مطابق.")
      }
      if(booking.dept) {
        const d=normalizeArabicText(booking.dept).replace(/^قسم\s+/,"");
        if(d&&!norm.includes(d))mismatches.push("• القسم العلمي غير مطابق.")
      }
      return {
        ok:!mismatches.length,mismatches
      }
      
    }
async function extractPdfTextAndPage(file) {
      const pdf=await pdfjsLib.getDocument( {
        data:await file.arrayBuffer()
      }).promise,page=await pdf.getPage(1);
      let extractedText="";
      try {
        extractedText=(await page.getTextContent()).items.map(i=>i.str||"").join(" ")
      }
      catch(e) {
        
      }
      return {
        page,extractedText
      }
      
    }
async function convertPdfPageToJpg(page,maxDim=1800,quality=0.95) {
      const vp=page.getViewport( {
        scale:2
      }),c=document.createElement("canvas");
      c.width=Math.round(vp.width);
      c.height=Math.round(vp.height);
      const ctx=c.getContext("2d");
      ctx.fillStyle="#fff";
      ctx.fillRect(0,0,c.width,c.height);
      await page.render( {
        canvasContext:ctx,viewport:vp
      }).promise;
      return c.toDataURL("image/jpeg",quality)
    }
function setAdNotice(type,msg) {
      const b=$("ad-notice");
      if(!msg) {
        b.textContent="";
        b.className="ad-notice ok hide";
        return
      }
      b.textContent=msg;
      b.className="ad-notice "+type;
      b.classList.remove("hide")
    }
async function handleDeleteAd(r) {
      const t=data.find(d=>String(d.id)===String(r.id))||r;
      if(t.adDeleteUrl)await deleteAdFromImgBB(t.adDeleteUrl);
      if(await put( {
        ...t,adImg:"",adUrl:"",adDeleteUrl:"",adDeptWarning:""
      })&&String(activeModalAdId)===String(t.id))closeAdModal()
    }
function openAdModal(r,noticeObj=null) {
      const rec=data.find(d=>String(d.id)===String(r.id))||r;
      if(!rec?.adImg)return;
      activeModalAdId=rec.id;
      const bName=rec.name||"إعلان",fName="اعلان-مناقشة-"+bName.replace(/\s+/g,"-")+".jpg";
      $("ad-title").textContent="صورة الإعلان (JPG) — "+bName;
      $("ad-img-preview").src=rec.adImg;
      setAdNotice(noticeObj?.type||"ok",noticeObj?.text||"✓ الإعلان جاهز.");
      const adUrl=getAdQrTargetUrl(rec);
      renderQrToBox($("ad-qr-box"),adUrl);
      $("ad-save-pc-btn").onclick=()=>triggerDownloadImage(rec.adImg,fName);
      $("ad-dl-btn").onclick=()=>triggerDownloadImage(rec.adImg,fName);
      $("ad-edit-btn").onclick=()=> {
        closeAdModal();
        triggerPdfAdUpload(rec)
      };
      $("ad-del-btn").onclick=()=> {
        if(confirm("هل تريد حذف الإعلان؟"))handleDeleteAd(rec)
      };
      $("ad-share-btn").onclick=()=>window.open("https://api.whatsapp.com/send?text="+encodeURIComponent("إعلان مناقشة: "+bName+"\n"+adUrl),"_blank","noopener");
      $("ad-modal").classList.remove("hide")
    }
function closeAdModal() {
      activeModalAdId=null;
      setAdNotice("","");
      $("ad-modal").classList.add("hide")
    }
    $("ad-close").onclick=closeAdModal;
    $("ad-modal").onclick=e=> {
      if(e.target===$("ad-modal"))closeAdModal()
    };
    
function triggerPdfAdUpload(b) {
      if(!b?.id)return;
      pendingAdBookingId=b.id;
      $("ad-pdf-input").value="";
      $("ad-pdf-input").click()
    }
$("upload-pdf-ad-btn").onclick=()=> {
      if(editId) {
        const t=data.find(d=>String(d.id)===String(editId));
        if(t) {
          triggerPdfAdUpload(t);
          return
        }
        
      }
      const w=$("warn");
      w.textContent="اختر «تعديل» على بطاقة المناقشة المطلوبة أولاً.";
      w.style.display="block"
    };
    
$("ad-pdf-input").onchange=async e=> {
      const f=e.target.files?.[0],tid=pendingAdBookingId;
      pendingAdBookingId=null;
      if(!f||!tid)return;
      const rec=data.find(d=>String(d.id)===String(tid));
      if(!rec)return;
      try {
        const {
          page,extractedText
        }
        =await extractPdfTextAndPage(f),chk=validateAdAgainstBooking(extractedText,rec);
        if(!chk.ok) {
          alert("⛔ عدم تطابق الاسم أو القسم مع الإعلان.");
          return
        }
        const jpg=await convertPdfPageToJpg(page),up=await uploadAdImageToHost(jpg),upd= {
          ...rec,adImg:jpg,adUrl:up.url||"",adDeleteUrl:up.deleteUrl||""
        };
        if(await put(upd))openAdModal(upd, {
          type:"ok",text:"✓ تم رفع الإعلان وتحويله إلى JPG."
        })
      }
      catch(err) {
        alert("تعذر معالجة PDF.")
      }
      e.target.value=""
    };
    

function persist() {
      const clean=data.filter(r=>!isMetaId(r.id)&&!deletedIds.has(String(r.id)));
      try {
        localStorage.setItem(KEY,JSON.stringify(clean))
      }
      catch(e) {
        
      }
      kvSet("bookings_cache",clean)
    }
let col=null;
    const setSt=t=> {
      $("st").textContent=t
    };
    
async function put(r) {
      const norm=nrm(r);
      unmarkDeleted(norm.id);
      data=data.filter(d=>String(d.id)!==String(norm.id)&&!isMetaId(d.id)&&!deletedIds.has(String(d.id)));
      data.push(norm);
      persist();
      render();
      if(col)try {
        await col.doc(String(norm.id)).set(norm)
      }
      catch(e) {
        
      }
      return true
    }
async function del(r) {
      if(!r?.id)return;
      markDeleted(r.id);
      data=data.filter(d=>String(d.id)!==String(r.id)&&!isMetaId(d.id));
      if(String(editId)===String(r.id))clearForm();
      persist();
      render();
      if(col)try {
        await col.doc(String(r.id)).delete()
      }
      catch(e) {
        
      }
      
    }
setSt("محفوظ على هذا الجهاز");
    
function fill(sel,arr,first,extra) {
      sel.textContent="";
      if(first)sel.add(new Option(first,""));
      arr.forEach(v=>sel.add(new Option(v,v)));
      if(extra)sel.add(new Option(extra,"__x"))
    }
fill($("dept"),DEPTS,"اختر…");
    fill($("room"),ROOMS,"اختر…","أخرى (اكتب رقم القاعة)…");
    fill($("time"),TIMES,"اختر…","أخرى (اكتب الوقت)…");
    fill($("fdept"),DEPTS,"كل الأقسام");
    
function syncFemaleOption() {
      const show=isFemaleRoom(val("room","roomX"));
      $("fem-wrap").classList.toggle("hide",!show);
      if(!show)$("has-examiners").checked=false
    }
$("room").onchange=()=> {
      $("roomX").classList.toggle("hide",$("room").value!=="__x");
      syncFemaleOption()
    };
    $("roomX").oninput=syncFemaleOption;
    $("time").onchange=()=>$("timeX").classList.toggle("hide",$("time").value!=="__x");
    
const hf=new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn", {
      day:"2-digit",month:"2-digit",year:"numeric"
    });
    
function parse(s) {
      const p=s.split("-").map(Number);
      return new Date(p[0],p[1]-1,p[2],12)
    }
function hijri(s) {
      if(!s)return"";
      const o= {
        
      };
      hf.formatToParts(parse(s)).forEach(p=>o[p.type]=p.value);
      return o.day+"/"+o.month+"/"+o.year+" هـ"
    }
function dayName(s) {
      return s?DAYS[parse(s).getDay()]:""
    }
function greg(s) {
      if(!s)return"";
      const p=s.split("-");
      return p[2]+"/"+p[1]+"/"+p[0]
    }
function todayIso() {
      const n=new Date();
      return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0")
    }
function isPastDate(s) {
      return s?s<todayIso():false
    }
(()=> {
      const iso=todayIso();
      $("date").min=iso;
      $("today-badge").textContent=dayName(iso)+" · "+hijri(iso)
    })();
    
$("date").oninput=$("date").onchange=()=> {
      const v=$("date").value;
      $("date").min=todayIso();
      if(v&&isPastDate(v)) {
        $("day").textContent=$("hij").textContent="—";
        $("warn").textContent="⛔ لايمكن الحجز في يوم سابق";
        $("warn").style.display="block";
        return
      }
      $("day").textContent=dayName(v)||"—";
      $("hij").textContent=hijri(v)||"—";
      $("warn").style.display="none"
    };
    
const val=(sel,x)=>$(sel).value==="__x"?$(x).value.trim():$(sel).value,DUR=r=>r.deg==="دكتوراه"?300:180,okT=t=>/\d+:\d+\s*(ص|م)/.test(t||""),fmtT=m=> {
      const h=Math.floor(m/60)%24,mi=m%60;
      return(h%12||12)+":"+String(mi).padStart(2,"0")+" "+(h<12?"ص":"م")
    },tmin=t=> {
      const m=/(\d+):(\d+)\s*(ص|م)/.exec(t);
      if(!m)return 0;
      let h=+m[1]%12;
      if(m[3]==="م")h+=12;
      return h*60+ +m[2]
    };
    
function isExpired(r) {
      if(!r.date)return false;
      const p=r.date.split("-").map(Number),s=new Date(p[0],p[1]-1,p[2],0,0,0,0);
      return okT(r.time)?Date.now()>s.getTime()+(tmin(r.time)+DUR(r))*6e4:Date.now()>new Date(p[0],p[1]-1,p[2],23,59,59,999).getTime()
    }
function conflict(r) {
      return data.find(d=>!isMetaId(d.id)&&String(d.id)!==String(r.id)&&d.date===r.date&&d.room===r.room&&(okT(d.time)&&okT(r.time)?tmin(r.time)<tmin(d.time)+DUR(d)&&tmin(d.time)<tmin(r.time)+DUR(r):d.time===r.time))
    }
function clearForm() {
      editId=null;
      ["date","name","sup","tel","note","roomX","timeX"].forEach(i=>$(i).value="");
      ["deg","dept","room","time"].forEach(i=>$(i).value="");
      $("tx").value="pending";
      $("ftitle").textContent="حجز جديد";
      $("save").textContent="حفظ الحجز";
      $("cancel").classList.add("hide");
      $("warn").style.display="none"
    }
$("cancel").onclick=clearForm;
    
async function handleSave(forceShowQr) {
      const isNew=!editId,existing=editId?data.find(d=>String(d.id)===String(editId)):null,roomVal=val("room","roomX");
      const r= {
        id:editId||Date.now(),date:$("date").value,name:$("name").value.trim(),deg:$("deg").value,dept:$("dept").value,room:roomVal,hasExaminers:isFemaleRoom(roomVal)?$("has-examiners").checked:true,time:val("time","timeX"),sup:$("sup").value.trim(),tel:$("tel").value.trim(),note:$("note").value.trim(),tx:$("tx").value==="arrived"?"arrived":"pending",adImg:existing?.adImg||"",adUrl:existing?.adUrl||"",adDeleteUrl:existing?.adDeleteUrl||""
      };
      if(!r.date||!r.name||!r.room||!r.time||!r.deg) {
        $("warn").textContent="أكمل الحقول الأساسية.";
        $("warn").style.display="block";
        return
      }
      if(isPastDate(r.date)) {
        $("warn").textContent="⛔ لايمكن الحجز في يوم سابق.";
        $("warn").style.display="block";
        return
      }
      const c=conflict(r);
      if(c) {
        $("warn").textContent="⛔ تعارض قاعة مع «"+c.name+"».";
        $("warn").style.display="block";
        return
      }
      await put(r);
      clearForm();
      if(forceShowQr||(isNew&&$("wa-auto").checked&&!isFemaleWithoutExaminers(r)))openShareModal(r)
    }
$("save").onclick=()=>handleSave(false);
    $("save-wa").onclick=()=>handleSave(true);
    
function edit(r) {
      if(isExpired(r))return;
      editId=r.id;
      $("date").value=r.date;
      $("date").onchange();
      $("name").value=r.name||"";
      $("deg").value=r.deg||"";
      $("dept").value=r.dept||"";
      if(ROOMS.includes(r.room))$("room").value=r.room;
      else {
        $("room").value="__x";
        $("roomX").value=r.room
      }
      if(TIMES.includes(r.time))$("time").value=r.time;
      else {
        $("time").value="__x";
        $("timeX").value=r.time
      }
      $("room").onchange();
      $("time").onchange();
      $("sup").value=r.sup||"";
      $("tel").value=r.tel||"";
      $("note").value=r.note||"";
      $("tx").value=txs(r);
      $("ftitle").textContent="تعديل حجز";
      $("save").textContent="حفظ التعديل";
      $("cancel").classList.remove("hide");
      window.scrollTo( {
        top:0,behavior:"smooth"
      })
    }
const txs=r=>r.tx||(/لم\s*(يتم|تصل|يصل)/.test(r.note||"")?"pending":"arrived");
    
function setQuickFilter(f) {
      quickFilter=f;
      ["all","phd","msc","pend","exp"].forEach(k=>$("st-"+k).classList.toggle("active",k===f));
      render()
    }
["all","phd","msc","pend","exp"].forEach(k=>$("st-"+k).onclick=()=>setQuickFilter(quickFilter===k&&k!=="all"?"all":k));
    
function updateStats() {
      const list=data.filter(r=>!isMetaId(r.id)&&!deletedIds.has(String(r.id)));
      $("c-all").textContent=list.length;
      $("c-phd").textContent=list.filter(r=>r.deg==="دكتوراه").length;
      $("c-msc").textContent=list.filter(r=>r.deg==="ماجستير").length;
      $("c-pend").textContent=list.filter(r=>txs(r)==="pending").length;
      $("c-exp").textContent=list.filter(r=>isExpired(r)).length
    }
function el(tag,cls,txt) {
      const e=document.createElement(tag);
      if(cls)e.className=cls;
      if(txt!==undefined)e.textContent=txt;
      return e
    }
function td(t,cls) {
      const e=document.createElement("td");
      e.textContent=t||"";
      if(cls)e.className=cls;
      return e
    }
function mkField(lbl,val,full) {
      const d=el("div","mc-item"+(full?" full":""));
      d.append(el("span","mc-lbl",lbl),el("span","mc-val",val||"—"));
      return d
    }

function render() {
      
  updateStats();
      
  const q=$("q").value.trim(),fd=$("fdept").value;
      
  const rows=data.filter(r=> {
        
    if(isMetaId(r.id)||deletedIds.has(String(r.id)))return false;
        
    if(fd&&r.dept!==fd)return false;
        
    if(quickFilter==="phd"&&r.deg!=="دكتوراه")return false;
        
    if(quickFilter==="msc"&&r.deg!=="ماجستير")return false;
        
    if(quickFilter==="pend"&&txs(r)!=="pending")return false;
        
    if(quickFilter==="exp"&&!isExpired(r))return false;
        
    if(q&&![r.name,r.sup,r.room,r.dept,r.deg].join(" ").includes(q))return false;
        
    return true;
        
  
      }).sort((a,b)=>a.date.localeCompare(b.date)||tmin(a.time)-tmin(b.time));
      
  const box=$("cards"),tb=$("tb");
      box.textContent="";
      tb.textContent="";
      
  rows.forEach((r,i)=> {
        
    const exp=isExpired(r),isPend=txs(r)==="pending",isConf=conflict(r),dn=dayName(r.date),isWk=dn==="الجمعة"||dn==="السبت",fem=isFemaleRoom(r.room);
        
    const card=el("article","m-card "+(r.deg==="دكتوراه"?"phd":"msc")+(isPend?" pend":"")+(isConf?" conf":"")+(exp?" expired":""));
        
    if(exp)card.append(el("div","expired-ribbon","✔ مناقشة منتهية"));
        
    const top=el("div","mc-top"),badges=el("div","mc-badges");
        
    badges.append(el("span","badge "+(r.deg==="دكتوراه"?"b-phd":"b-msc"),(r.deg==="دكتوراه"?"🎓 ":"📜 ")+r.deg),el("span","badge "+(isPend?"b-pend":"b-ok"),isPend?"⏳ لم تصل المعاملة":"✓ وصلت المعاملة"));
        
    if(fem)badges.append(el("span","badge b-fem",r.hasExaminers?"👩‍🏫 يوجد مناقشون":"🚫 بدون مناقشين"));
        
    if(r.adImg)badges.append(el("span","badge b-ad","🖼️ الإعلان جاهز"));
        
    if(isWk)badges.append(el("span","badge b-wk","نهاية أسبوع"));
        
    if(isConf)badges.append(el("span","badge b-conf","⚠ تعارض قاعة"));
        
    top.append(el("span","mc-num",String(i+1)),badges);
        
    const head=el("div","mc-head");
        head.append(el("h3","mc-name",r.name),el("div","mc-dept",r.dept||"غير محدد القسم"));
        
    const body=el("div","mc-body");
        body.append(mkField("📅 اليوم والتاريخ الميلادي",dn+" · "+greg(r.date)),mkField("🌙 التاريخ الهجري",hijri(r.date)),mkField("⏰ الوقت والمدة",r.time+(okT(r.time)?" (حتى "+fmtT(tmin(r.time)+DUR(r))+")":"")),mkField("📱 جوال الباحث",r.tel||"—"),mkField("🏛️ القاعة",r.room,true),mkField("👨‍🏫 المشرف العلمي",r.sup||"—",true));
        
    card.append(top,head,body);
        if(r.note)card.append(el("div","mc-note","📝 "+r.note));
        
    const act=el("div","mc-actions no-print");
        
    if(exp) {
          
      act.append(el("span","mc-locked-msg","🔒 مغلقة لانتهاء موعدها"));
          
      const bPrintExp=el("button","sm prt-card","🖨️ طباعة البطاقة");
          
      bPrintExp.title="طباعة البطاقة بشكل عمودي";
          
      bPrintExp.onclick=()=>printBookingCard(r);
          
      act.append(bPrintExp);
          
    
        }
        else {
          
      const b1=el("button","sm sec","تعديل");
          b1.onclick=()=>edit(r);
          
      const bWa=el("button","sm wa-sec","📲 باركود بطاقة");
          bWa.onclick=()=>openShareModal(r);
          
      const bAd=el("button","sm ad-sec",r.adImg?"🖼️ عرض الإعلان":"🖼️ إضافة الاعلان");
          bAd.onclick=()=>r.adImg?openAdModal(r):triggerPdfAdUpload(r);
          
      const bPrintCard=el("button","sm prt-card","🖨️ طباعة البطاقة");
          bPrintCard.title="طباعة البطاقة بشكل عمودي";
          bPrintCard.onclick=()=>printBookingCard(r);
          
      const bSaveAd=el("button","sm ad-save","💾 حفظ الاعلان");
          bSaveAd.onclick=()=>r.adImg?triggerDownloadImage(r.adImg,"اعلان-مناقشة-"+(r.name||"إعلان").replace(/\s+/g,"-")+".jpg"):triggerPdfAdUpload(r);
          
      const bDelCard=el("button","sm del","🗑️ حذف البطاقة");
          bDelCard.onclick=()=> {
            if(bDelCard.dataset.s)del(r);
            else {
              bDelCard.dataset.s=1;
              bDelCard.textContent="تأكيد حذف البطاقة";
              setTimeout(()=> {
                if(bDelCard.isConnected) {
                  bDelCard.dataset.s="";
                  bDelCard.textContent="🗑️ حذف البطاقة"
                }
                
              },3000)
            }
            
          };
          
      act.append(b1,bWa,bAd,bPrintCard,bSaveAd,bDelCard);
          
      if(isPend) {
            const b3=el("button","sm","✓ وصلت");
            b3.style.marginInlineStart="auto";
            b3.onclick=()=>put( {
              ...r,tx:"arrived"
            });
            act.append(b3)
          }
    
        }
    card.append(act);
        box.append(card);
        
    const tr=document.createElement("tr");
        tr.className=(isPend?"pend ":"")+(isConf?"conf ":"")+(exp?"exp":"");
        tr.append(td(i+1),td(dn,isWk?"wk":""),td(greg(r.date)),td(hijri(r.date)),td(r.name,"l"),td(r.deg),td(r.dept,"l"),td(r.room,"l"),td(r.time),td(r.sup,"l"),td(r.tel),td((isPend?"لم تصل":"وصلت ✓")+(exp?" (منتهية)":"")),td(r.note,"l"));
        tb.append(tr);
        
  
      });
      
  $("empty").style.display=rows.length?"none":"block";
      $("cnt").textContent="المعروض: "+rows.length+" مناقشة";
      

    }
$("q").oninput=render;
    $("fdept").onchange=render;
    setInterval(render,60000);
    

function buildChartHtml() {
      const clean=data.filter(r=>!isMetaId(r.id)&&!deletedIds.has(String(r.id))),total=clean.length,phd=clean.filter(r=>r.deg==="دكتوراه").length,msc=clean.filter(r=>r.deg==="ماجستير").length,done=clean.filter(r=>isExpired(r)).length,pct=n=>total?Math.round(n/total*100):0;
      return `<div class="chart-sheet"><div class="chart-banner"><div><h4>التخطيط البياني لإحصاءات المناقشات العلمية</h4></div></div><div class="chart-kpis"><div class="ckpi"><span>الإجمالي</span><strong>${total}</strong></div><div class="ckpi"><span>الدكتوراه</span><strong>${phd} (${pct(phd)}%)</strong></div><div class="ckpi"><span>الماجستير</span><strong>${msc} (${pct(msc)}%)</strong></div><div class="ckpi"><span>منتهية</span><strong>${done} (${pct(done)}%)</strong></div></div></div>`
    }
$("open-chart-btn").onclick=()=> {
      $("chart-render-area").innerHTML=buildChartHtml();
      $("chart-modal").classList.remove("hide")
    };
    
$("ch-close").onclick=$("ch-close-2").onclick=()=> {
      $("chart-modal").classList.add("hide");
      document.body.classList.remove("printing-chart");
      setPageOrientation("landscape")
    };
    
$("ch-print-btn").onclick=()=> {
      setPageOrientation("landscape");
      document.body.classList.remove("printing-examiner","printing-card-portrait");
      document.body.classList.add("printing-chart");
      window.print();
      setTimeout(()=> {
        document.body.classList.remove("printing-chart")
      },500)
    };
    
$("prt").onclick=()=> {
      setPageOrientation("landscape");
      document.body.classList.remove("printing-chart","printing-examiner","printing-card-portrait");
      window.print()
    };
    

function saveFile(name,blob) {
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob);
      a.download=name;
      document.body.append(a);
      a.click();
      setTimeout(()=> {
        URL.revokeObjectURL(a.href);
        a.remove()
      },1500)
    }
const H=["م","اليوم","التاريخ الميلادي","التاريخ الهجري","اسم الباحث","الدرجة العلمية","القسم","القاعة","الوقت","اسم المشرف","الملاحظات","رقم جوال الطالب","حالة المعاملة"];
    
$("exp").onclick=()=> {
      const rows=[...data].filter(r=>!isMetaId(r.id)&&!deletedIds.has(String(r.id))).sort((a,b)=>a.date.localeCompare(b.date)||tmin(a.time)-tmin(b.time)),aoa=[H].concat(rows.map((r,i)=>[i+1,dayName(r.date),greg(r.date),hijri(r.date),r.name,r.deg,r.dept,r.room,r.time,r.sup,r.note,r.tel,txs(r)==="pending"?"لم تصل":"وصلت"]));
      if(typeof XLSX==="undefined")return;
      const ws=XLSX.utils.aoa_to_sheet(aoa),wb=XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb,ws,"المناقشات");
      saveFile("booking-schedule.xlsx",new Blob([XLSX.write(wb, {
        bookType:"xlsx",type:"array"
      })], {
        type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      }))
    };
    
$("imp").onclick=()=>$("file").click();
    
$("file").onchange=async e=> {
      const f=e.target.files?.[0];
      if(!f||typeof XLSX==="undefined")return;
      const wb=XLSX.read(await f.arrayBuffer(), {
        type:"array",cellDates:true
      });
      for(const n of wb.SheetNames) {
        const a=XLSX.utils.sheet_to_json(wb.Sheets[n], {
          header:1,raw:true,defval:""
        }),hi=a.findIndex(r=>r.some(c=>String(c).trim()==="اسم الباحث"));
        if(hi<0)continue;
        const ix= {
          
        };
        a[hi].forEach((c,k)=>ix[String(c).trim()]=k);
        for(const r of a.slice(hi+1)) {
          const name=String(r[ix["اسم الباحث"]]||"").trim(),date=String(r[ix["التاريخ الميلادي"]]||"").slice(0,10);
          if(!name||!date)continue;
          await put( {
            id:Date.now()+Math.random(),date,name,deg:String(r[ix["الدرجة العلمية"]]||"ماجستير"),dept:String(r[ix["القسم"]]||""),room:RMAP[r[ix["القاعة"]]]||String(r[ix["القاعة"]]||""),time:String(r[ix["الوقت"]]||""),sup:String(r[ix["اسم المشرف"]]||""),tel:String(r[ix["رقم جوال الطالب"]]||""),note:String(r[ix["الملاحظات"]]||""),tx:"arrived"
          })
        }
        
      }
      e.target.value=""
    };
    
$("bk").onclick=()=>saveFile("munaqashat-backup-"+todayIso()+".json",new Blob([JSON.stringify( {
      v:1,bookings:data
    },null,1)], {
      type:"application/json"
    }));
    
$("rs").onclick=()=>$("rsf").click();
    
$("rsf").onchange=async e=> {
      const f=e.target.files?.[0];
      if(!f)return;
      const j=JSON.parse(await f.text()),arr=Array.isArray(j)?j:(j.bookings||[]);
      for(const r of arr)await put(r);
      e.target.value=""
    };
    

if(/^https?:\/\//.test(CFG.url)&&CFG.key&&!/^PASTE/.test(CFG.key)){
  window.CLOUD=true;
    
  const rootUrl=CFG.url.replace(/\/$/,""),base=rootUrl+"/rest/v1/bookings";
    
  let session=null,pollTimer=null;
    
  const getSession=()=> {
      try {
        const s=JSON.parse(localStorage.getItem(AUTH_KEY)||"null");
        return s?.access_token?s:null
      }
      catch(e) {
        return null
      }
      
    };
    
  const saveSession=s=> {
      session=s;
      try {
        if(s)localStorage.setItem(AUTH_KEY,JSON.stringify(s));
        else localStorage.removeItem(AUTH_KEY)
      }
      catch(e) {
        
      }
      
    };
    
  const authHeaders=()=> {
      const h= {
        apikey:CFG.key,"Content-Type":"application/json"
      };
      if(session?.access_token)h.Authorization="Bearer "+session.access_token;
      return h
    };
    
  window.cloudUpsertMeta=async(metaId,metaVal)=> {
      if(!session?.access_token)return;
      await fetch(base, {
        method:"POST",headers: {
          ...authHeaders(),Prefer:"resolution=merge-duplicates,return=minimal"
        },body:JSON.stringify( {
          id:String(metaId),data: {
            _meta:true,value:metaVal
          }
          
        })
      })
    };
    
  const showLock=msg=> {
      clearInterval(pollTimer);
      saveSession(null);
      $("main-app").classList.add("hide");
      $("logout-btn").classList.add("hide");
      $("auth-box").classList.remove("hide");
      setSt("مقفول");
      if(msg) {
        $("auth-err").textContent=msg;
        $("auth-err").style.display="block"
      }
      
    };
    
  const pull=async()=> {
      if(!session?.access_token) {
        showLock();
        return
      }
      try {
        const res=await fetch(base+"?select=data", {
          headers:authHeaders()
        });
        if(res.status===401) {
          showLock("انتهت الجلسة.");
          return
        }
        if(!res.ok)return;
        const rows=(await res.json()).map(o=>o.data).filter(Boolean);
        await applyCloudMetaRows(rows.filter(d=>isMetaId(d.id)));
        const map=new Map();
        rows.filter(d=>!isMetaId(d.id)&&!deletedIds.has(String(d.id))).forEach(r=>map.set(String(r.id),nrm(r)));
        if(map.size) {
          data=[...map.values()];
          persist()
        }
        render();
        setSt("متصل ✓")
      }
      catch(e) {
        
      }
      
    };
    
  const unlock=()=> {
      $("auth-err").style.display="none";
      $("auth-box").classList.add("hide");
      $("main-app").classList.remove("hide");
      $("logout-btn").classList.remove("hide");
      render();
      pull();
      clearInterval(pollTimer);
      pollTimer=setInterval(pull,60000)
    };
    
  col= {
      doc:id=>( {
        set:async r=> {
          await fetch(base, {
            method:"POST",headers: {
              ...authHeaders(),Prefer:"resolution=merge-duplicates,return=minimal"
            },body:JSON.stringify( {
              id:String(r.id),data:r
            })
          });
          await pull()
        },delete:async()=> {
          await fetch(base+"?id=eq."+encodeURIComponent(id), {
            method:"DELETE",headers:authHeaders()
          });
          await pull()
        }
        
      })
    };
    
  $("auth-form").onsubmit=async e=> {
      e.preventDefault();
      const email=$("auth-email").value.trim().split("@")[0]+"@"+CFG.userDomain,res=await fetch(rootUrl+"/auth/v1/token?grant_type=password", {
        method:"POST",headers: {
          apikey:CFG.key,"Content-Type":"application/json"
        },body:JSON.stringify( {
          email,password:$("auth-pass").value
        })
      }),j=await res.json();
      if(!res.ok||!j.access_token) {
        $("auth-err").textContent="بيانات الدخول غير صحيحة.";
        $("auth-err").style.display="block"
      }
      else {
        $("auth-pass").value="";
        saveSession(j);
        unlock()
      }
      
    };
    
  $("logout-btn").onclick=()=>showLock("تم تسجيل الخروج.");
    
  session=getSession();
    if(session?.access_token)unlock();
    else showLock();
    

  }
$("ntf").onclick=async()=> {
    try {
      if("Notification" in window)await Notification.requestPermission()
    }
    catch(e) {
      
    }
    $("ntfs").textContent="تم التفعيل ✓"
  };
  
render();
