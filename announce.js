/* Timed announcement shown when the website or installed app opens.
   Configuration lives in site-config.js: window.MAGIC_SITE.announcements is a list and the first entry that is
   enabled and inside its from/until dates (Israel time) is the one shown; the single `announcement` object is
   still accepted. Optional `hours` {from:'21:00', until:'08:00'} limits an entry to those hours of the day
   (Israel time; the window may cross midnight) and outside them the next entry in the list gets its turn.
   Shown once per browser session, auto-closes after `seconds` (progress bar; pauses while
   hovered/focused). Optional `image` {src, poster, width, height, alt} puts a picture or GIF on top of the card
   (visitors who ask for reduced motion get the still `poster`). Optional `links` [{href, label}] replaces the
   single button with several, introduced by text.pick; focus then goes to the card so that no choice looks
   preselected. Texts and labels come from site-config.js only and may contain markup. */
(function(){
  var site=window.MAGIC_SITE||{},list=site.announcements||(site.announcement?[site.announcement]:[]),cfg=null;
  var today;try{today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}catch(_){today=new Date().toISOString().slice(0,10);}
  var now;try{now=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jerusalem',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());}catch(_){var d=new Date();now=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
  function inHours(h){if(!h||!h.from||!h.until)return true;return h.from<=h.until?(now>=h.from&&now<h.until):(now>=h.from||now<h.until);}
  for(var n=0;n<list.length;n++){var a=list[n];if(a&&a.enabled&&!(a.from&&today<a.from)&&!(a.until&&today>a.until)&&inHours(a.hours)){cfg=a;break;}}
  if(!cfg)return;
  var key='magic-announcement:'+cfg.id; try{if(sessionStorage.getItem(key))return;}catch(_){}
  var q=new URLSearchParams(location.search).get('lang'),lang=document.documentElement.lang||'ar';
  if(['he','ar','en'].indexOf(q)>-1)lang=q; else{try{lang=localStorage.getItem('magic-language')||lang;}catch(_){}} if(['he','ar','en'].indexOf(lang)<0)lang='ar';
  var text=cfg.text[lang]||cfg.text.ar, seconds=Math.max(3,Number(cfg.seconds)||5), img=cfg.image;
  function url(h){return String(h).replace('{lang}',lang);}
  var links=cfg.links&&cfg.links.length?cfg.links.map(function(l){return {href:url(l.href),label:l.label[lang]||l.label.ar};}):[{href:url(cfg.href),label:text.button}];
  function show(){
    try{sessionStorage.setItem(key,'1');}catch(_){}
    var css=document.createElement('style');css.textContent=
      '.mk-ann{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(1,52,56,.55);padding:16px;animation:mkFade .25s}'+
      '.mk-ann__card{position:relative;width:min(520px,100%);background:#fff;color:#0f2a2b;border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.35);padding:28px 26px 22px;overflow:hidden auto;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);font-family:inherit}'+
      '.mk-ann__media{margin:-28px -26px 18px;background-color:#075a5d;background-size:cover;background-position:center}.mk-ann__media img{display:block;width:100%;height:auto}'+
      '.mk-ann__media~.mk-ann__close{background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.28)}'+
      '.mk-ann__badge{display:inline-block;background:#fff1d6;color:#8a5a00;border-radius:30px;padding:4px 12px;font-size:13px;font-weight:700;margin-bottom:12px}'+
      '.mk-ann__card h2{margin:0 0 10px;font-size:clamp(20px,3.5vw,26px);line-height:1.3;color:#075a5d}.mk-ann__card p{margin:0 0 18px;font-size:16px;line-height:1.6}'+
      '.mk-ann__btn{display:block;text-align:center;background:#075a5d;color:#fff!important;text-decoration:none;border-radius:14px;padding:15px 18px;font-size:17px;font-weight:800}.mk-ann__btn:hover{background:#064b4e}'+
      '.mk-ann__pick{margin:0 0 8px!important;font-size:14px!important;font-weight:700;color:#4a6061}.mk-ann__links{display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:8px}.mk-ann__links .mk-ann__btn{padding:11px 6px;font-size:17px;line-height:1.3}.mk-ann__btn small{display:block;font-size:13px;font-weight:600;opacity:.92;white-space:nowrap}'+
      '.mk-ann__card:focus{outline:none}@media(max-width:400px){.mk-ann__media~p{font-size:15px;line-height:1.5}.mk-ann__media{margin-bottom:14px}.mk-ann__links .mk-ann__btn{padding:10px 3px;font-size:16px}.mk-ann__btn small{font-size:12px}}'+
      '.mk-ann__close{position:absolute;top:10px;inset-inline-end:10px;border:0;background:#f0f5f2;color:#0f2a2b;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer}'+
      '.mk-ann__bar{position:absolute;left:0;right:0;bottom:0;height:5px;background:#dfe9e4}.mk-ann__bar i{display:block;height:100%;width:100%;background:#f1b63a;transform-origin:0 50%;animation:mkShrink var(--mk-s) linear forwards}'+
      '.mk-ann[data-paused] .mk-ann__bar i{animation-play-state:paused}'+
      '@keyframes mkShrink{to{transform:scaleX(0)}}@keyframes mkFade{from{opacity:0}}@media(prefers-reduced-motion:reduce){.mk-ann{animation:none}}';
    document.head.appendChild(css);
    var wrap=document.createElement('div');wrap.className='mk-ann';wrap.setAttribute('dir',lang==='en'?'ltr':'rtl');wrap.setAttribute('lang',lang);wrap.style.setProperty('--mk-s',seconds+'s');
    var media=img?'<div class="mk-ann__media"'+(img.poster?' style="background-image:url('+img.poster+')"':'')+'><picture>'+
      (img.poster?'<source media="(prefers-reduced-motion: reduce)" srcset="'+img.poster+'">':'')+
      '<img src="'+img.src+'" width="'+(img.width||520)+'" height="'+(img.height||320)+'" alt="'+((img.alt||{})[lang]||(img.alt||{}).ar||'')+'" decoding="async"></picture></div>':'';
    var buttons=links.map(function(l,i){return '<a class="mk-ann__btn" href="'+l.href+'" data-link="'+i+'" data-preserve-language>'+l.label+'</a>';}).join('');
    wrap.innerHTML='<div class="mk-ann__card" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="mk-ann-title" aria-describedby="mk-ann-text">'+
      media+'<button type="button" class="mk-ann__close" aria-label="'+text.close+'">×</button>'+
      '<span class="mk-ann__badge">'+text.badge+'</span><h2 id="mk-ann-title">'+text.title+'</h2><p id="mk-ann-text">'+text.body+'</p>'+
      (links.length>1?(text.pick?'<p class="mk-ann__pick">'+text.pick+'</p>':'')+'<div class="mk-ann__links">'+buttons+'</div>':buttons)+
      '<div class="mk-ann__bar" aria-hidden="true"><i></i></div></div>';
    document.body.appendChild(wrap);
    var timer=null,remaining=seconds*1000,started=Date.now();
    function close(){clearTimeout(timer);if(wrap.parentNode)wrap.parentNode.removeChild(wrap);document.removeEventListener('keydown',onKey);}
    function arm(){started=Date.now();timer=setTimeout(close,remaining);}
    function pause(){clearTimeout(timer);remaining-=Date.now()-started;wrap.setAttribute('data-paused','');}
    function resume(){wrap.removeAttribute('data-paused');arm();}
    function onKey(e){if(e.key==='Escape')close();}
    wrap.querySelector('.mk-ann__close').addEventListener('click',close);
    wrap.addEventListener('click',function(e){if(e.target===wrap)close();});
    wrap.addEventListener('mouseenter',pause);wrap.addEventListener('mouseleave',resume);
    wrap.addEventListener('focusin',pause);wrap.addEventListener('focusout',function(e){if(!wrap.contains(e.relatedTarget))resume();});
    wrap.addEventListener('touchstart',pause,{passive:true});
    document.addEventListener('keydown',onKey);
    Array.prototype.forEach.call(wrap.querySelectorAll('.mk-ann__btn'),function(b){b.addEventListener('click',function(){try{if(window.magicTrack)window.magicTrack('announcement_click',{id:cfg.id,link:Number(b.getAttribute('data-link'))});}catch(_){}});});
    try{if(window.magicTrack)window.magicTrack('announcement_view',{id:cfg.id});}catch(_){}
    arm(); (links.length>1?wrap.querySelector('.mk-ann__card'):wrap.querySelector('.mk-ann__btn')).focus({preventScroll:true}); resume();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
})();
