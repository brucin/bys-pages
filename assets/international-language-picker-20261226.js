/* Language picker interaction only: no network, tracking or timers. */
(()=>{if(location.hostname!=='www.bailuhub.com'&&location.hostname!=='bailuhub.com')return;
 const picker=t=>t&&t.closest?t.closest('[data-international-picker]'):null;
 document.addEventListener('click',e=>{const a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a||!picker(a))return;try{const u=new URL(a.getAttribute('href'),location.href),lang=u.pathname.split('/')[1];if(u.origin===location.origin&&['en','zh-cn','zh-tw','fr','de','es','ja'].includes(lang))localStorage.setItem('bailuxing-lang',lang);}catch{}});
 document.addEventListener('pointerdown',e=>{for(const d of document.querySelectorAll('[data-international-picker][open]'))if(!d.contains(e.target))d.open=false;});
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const d=picker(e.target);if(d){d.open=false;d.querySelector('summary')?.focus();}});
})();
