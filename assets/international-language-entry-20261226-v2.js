/* International root routing and language preference only. No network or analytics. */
(()=>{'use strict';
 const supported=['en','zh-cn','zh-tw','fr','de','es','ja'],pref='bailuxing-lang',handoff='bailu-language-arrival-v1';
 if(!['www.bailuhub.com','bailuhub.com'].includes(location.hostname))return;
 const choose=raw=>{if(typeof raw!=='string')return null;const a=raw.toLowerCase().replace(/_/g,'-').split('-');if(a[0]==='zh'){if(a.includes('hans'))return 'zh-cn';return a.some(x=>['hant','tw','hk','mo'].includes(x))?'zh-tw':'zh-cn';}return ['en','fr','de','es','ja'].includes(a[0])?a[0]:null;};
 const read=(store,key)=>{try{return store.getItem(key);}catch{return null;}};
 const erase=()=>{try{sessionStorage.removeItem(handoff);}catch{}};
 const validOrigin=raw=>{try{const u=new URL(raw);return ['https:','http:'].includes(u.protocol)?u.origin:'';}catch{return '';}};
 if(location.pathname==='/'||location.pathname==='/index.html'){
  const stored=read(localStorage,pref);let lang=supported.includes(stored)?stored:null;
  if(!lang){const choices=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(const raw of choices){lang=choose(raw);if(lang)break;}}
  lang=lang||'en';const path='/'+lang+'/';
  if(['fr','de','es','ja'].includes(lang)){
   erase();const ref=validOrigin(document.referrer);
   try{sessionStorage.setItem(handoff,JSON.stringify({path,origin:ref,expires:Date.now()+60000}));}catch{}
   window.__bailuLanguageRedirect=true;location.replace(path+location.search+location.hash);return;
  }
  // Existing three-locale app can switch in the same document; retain referrer.
  try{history.replaceState(history.state,'',path+location.search+location.hash);}catch{return;}
 }else{
  const raw=read(sessionStorage,handoff);erase();
  try{const a=JSON.parse(raw||'null'),ref=new URL(document.referrer);const now=Date.now();
   if(a&&a.path===location.pathname&&a.expires>now&&a.expires<=now+60000&&ref.origin===location.origin&&['/','/index.html'].includes(ref.pathname)){
    const origin=validOrigin(a.origin);if(origin&&origin===a.origin)window.__bailuLanguageArrivalOrigin=origin;
   }
  }catch{}
 }
 document.addEventListener('click',event=>{const anchor=event.target&&event.target.closest?event.target.closest('a[href]'):null;if(!anchor||!anchor.closest('[data-core-languages]'))return;
  try{const u=new URL(anchor.getAttribute('href'),location.href),lang=u.pathname.split('/')[1];if(u.protocol==='https:'&&['www.bailuhub.com','www.bailuhub.cn'].includes(u.hostname)&&supported.includes(lang))localStorage.setItem(pref,lang);}catch{}
 },true);
})();
