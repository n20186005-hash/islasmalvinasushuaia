const id = 'G-HXM22WWPKP';
const key = 'islas-analytics-consent-v1';
const flag = 'ga-disable-' + id;
const w = window;
let loaded = false;
let allowed = false;
const granted = () => { try { return localStorage.getItem(key) === 'granted'; } catch { return false; } };
function apply(enable) {
  allowed = enable;
  w[flag] = !enable;
  if (!enable) {
    if (loaded) w.gtag('consent','update',{analytics_storage:'denied'});
    return;
  }
  if (loaded) {
    w.gtag('consent','update',{analytics_storage:'granted'});
    return;
  }
  loaded = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  w.gtag('js', new Date());
  w.gtag('config', id,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const script=document.createElement('script');
  script.async=true; script.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.appendChild(script);
}
apply(granted());
const box=document.querySelector('input[data-id="analytics"]');
const status=document.getElementById('analytics-choice-status');
const languages = {
 es:['Guardar preferencia de analítica','Rechazar analítica','Analítica permitida.','Analítica desactivada.','Analítica desactivada; no se pudo guardar la preferencia.','Analítica opcional'],
 en:['Save analytics preference','Decline analytics','Analytics allowed.','Analytics disabled.','Analytics disabled; preference could not be saved.','Optional analytics'],
 zh:['保存分析偏好','拒绝分析','已允许网站分析。','已关闭网站分析。','本次浏览已关闭分析，未能保存设置。','可选网站分析'],
 it:['Salva preferenza di analisi','Rifiuta analisi','Analisi consentita.','Analisi disattivata.','Analisi disattivata; la preferenza non è stata salvata.','Analisi facoltativa'],
 de:['Analyse-Einstellung speichern','Analyse ablehnen','Analyse erlaubt.','Analyse deaktiviert.','Analyse deaktiviert; die Einstellung konnte nicht gespeichert werden.','Optionale Analyse']
};
let locale = new URLSearchParams(location.search).get('lang');
try { if(!locale && document.referrer) locale = new URL(document.referrer).pathname.split('/')[1]; } catch {}
if (!Object.hasOwn(languages,locale)) locale = 'zh';
const copy = languages[locale];
if (status) {
 status.lang=locale;
 const save=document.getElementById('cookie-save'), reject=document.getElementById('cookie-reject');
 if (save) {save.lang=locale;save.textContent=copy[0];}
 if (reject) {reject.lang=locale;reject.textContent=copy[1];}
 if (box) {box.setAttribute('aria-label',copy[5]);box.lang=locale;}
}
function sync(){ if(box){box.checked=allowed;box.dispatchEvent(new Event('change'));} }
function choose(enable){
  if(!enable) apply(false);
  let saved=false;
  try { localStorage.setItem(key,enable?'granted':'denied'); saved=localStorage.getItem(key)===(enable?'granted':'denied'); } catch {}
  if(!saved && !enable){try{localStorage.removeItem(key);saved=localStorage.getItem(key)===null;}catch{}}
  if(enable) apply(saved);
  sync();
  if(status) status.textContent=copy[saved ? (allowed ? 2 : 3) : 4];
}
sync();
document.getElementById('cookie-save')?.addEventListener('click',()=>choose(box?.checked===true));
document.getElementById('cookie-reject')?.addEventListener('click',()=>choose(false));
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){apply(granted());sync();}});
