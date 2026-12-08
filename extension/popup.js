import {describeListFailure} from "./bridge-diagnostics.js";
import {getLanguage,validateSnapshot,locateWorkspace} from "./workspace-adapter.js";
import {loadTheme,saveTheme} from "./preferences.js";
const $=id=>document.getElementById(id);
const words={
 es:{settingsLabel:"Configuración",themeLabel:"Tema",themes:["Gris oscuro","Gris claro","Claro azulado","Azul oscuro"],errorSummary:"Detalles del error",newLabel:"Nuevo Workspace",newDetail:"En construcción",baseLabel:"Workspace base",baseDetail:"Abrir una nueva ventana",existingLabel:"Workspace existente",existingDetail:"Selecciona para abrir o enfocar",refresh:"Actualizar lista",loading:"Consultando Vivaldi…",empty:"No hay Workspaces personalizados.",bridge:"Puente ONW no disponible o respuesta inválida. Consulta la guía.",focus:"Enfocar ventana",open:"Abrir en nueva ventana",unknown:"Estado no confirmado",working:"Operación en curso…",done:"Operación confirmada.",normal:"Ventana normal abierta; verifica el espacio base.",extra:"Ventana adicional abierta; no se cerrará automáticamente.",failed:"No se confirmó la operación.",pending:"No reintentes hasta comprobar las ventanas."},
 en:{settingsLabel:"Settings",themeLabel:"Theme",themes:["Dark gray","Light gray","Light blue","Dark blue"],errorSummary:"Error details",newLabel:"New Workspace",newDetail:"Under construction",baseLabel:"Base Workspace",baseDetail:"Open a new window",existingLabel:"Existing Workspace",existingDetail:"Select to open or focus",refresh:"Refresh list",loading:"Reading Vivaldi…",empty:"No custom Workspaces.",bridge:"ONW bridge unavailable or invalid response. See guide.",focus:"Focus window",open:"Open in new window",unknown:"State unconfirmed",working:"Operation in progress…",done:"Operation confirmed.",normal:"Normal window opened; verify base workspace.",extra:"Extra window opened; it will not close automatically.",failed:"Operation not confirmed.",pending:"Check windows before retrying."}
};
let saved;try{saved=localStorage.getItem("onw-language");}catch(_){}
let theme;try{theme=loadTheme(localStorage);}catch(_){theme=loadTheme(null);}
let lang=getLanguage(saved),source=null,data=null,error="",loading=false,busy=false,result=null;
const t=k=>words[lang][k]||k;
function render(){
 document.documentElement.lang=lang;$("language").value=lang;
 document.documentElement.dataset.theme=theme;$("theme").value=theme;
 for(const [i,option] of [...$("theme").options].entries())option.textContent=words[lang].themes[i];
 for(const id of ["settingsLabel","themeLabel","newLabel","newDetail","baseLabel","baseDetail","existingLabel","existingDetail","refresh","errorSummary"])$(id).textContent=t(id);
 $("base").disabled=busy||!source;$("refresh").disabled=busy||loading||!source;
 $("listStatus").textContent=loading?t("loading"):error?describeListFailure(error,lang):data?.workspaces.length===0?t("empty"):"";
 $("items").replaceChildren();
 for(const w of data?.workspaces||[]){
   let plan;try{plan=locateWorkspace(data,w.id);}catch(_){}
   const b=document.createElement("button"),name=document.createElement("span"),detail=document.createElement("small");
   name.textContent=(w.emoji?w.emoji+" ":"")+w.name;detail.textContent=plan?t(plan.kind):t("unknown");
   b.append(name,detail);b.disabled=busy||loading||!plan||plan.kind==="open"&&(data.canSelect!==true||data.workspaces.filter(x=>x.name.trim()===w.name.trim()).length!==1);
   b.addEventListener("click",()=>act("OPEN",w.id));$("items").append(b);
 }
 $("status").textContent=busy?t("working"):result?.state==="done"?(result.kind==="normal-window"?t("normal"):t("done"))+(result.extraWindow?" "+t("extra"):""):result?.state==="error"?t("failed")+" "+(result.extraWindow?t("extra")+" ":"")+t("pending"):result?.state==="running"?t("pending"):"";
 const code=!busy&&result?.state==="error"?String(result.code||"NO_RESPONSE"):"";
 const details=$("errorDetails");
 if($("errorCode").textContent!==code)details.open=false;
 $("errorCode").textContent=code;details.hidden=!code;
}
async function list(){
 if(loading||busy||!source)return;loading=true;error="";data=null;render();
 try{const r=await chrome.runtime.sendMessage({action:"LIST",source});if(!r?.ok)throw Error(r?.code||"NO_RESPONSE");data=validateSnapshot(r.data);}
 catch(e){error=e.message||"LIST_FAILED";}finally{loading=false;render();}
}
async function act(action,id){
 if(busy||!source)return;busy=true;result=null;render();
 try{const r=await chrome.runtime.sendMessage({action,source,id});result=r?.result||{state:"error",code:r?.code||"NO_RESPONSE"};}
 catch(e){result={state:"error",code:e.message||"NO_RESPONSE"};}finally{busy=false;render();}
}
$("language").addEventListener("change",e=>{lang=getLanguage(e.target.value);try{localStorage.setItem("onw-language",lang);}catch(_){}render();});
$("theme").addEventListener("change",e=>{try{theme=saveTheme(localStorage,e.target.value);}catch(_){theme=saveTheme(null,e.target.value);}render();});
$("base").addEventListener("click",()=>act("BASE"));
$("refresh").addEventListener("click",list);
render();
(async()=>{try{const w=await chrome.windows.getCurrent();if(w.type==="normal"&&!w.incognito)source=w.id;const r=await chrome.runtime.sendMessage({action:"RESULT"});busy=!!r?.busy;result=r?.result||null;}catch(_){result={state:"error",code:"STARTUP_FAILED"};}render();if(source&&!busy)await list();})();
