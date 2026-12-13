'use strict';
(() => {
 document.querySelectorAll('a[download]').forEach(a=>a.addEventListener('click',()=>window.gtag?.('event','resume_download')));
 document.querySelectorAll('a[href^="work/"]').forEach(a=>a.addEventListener('click',()=>window.gtag?.('event','project_open',{path:a.getAttribute('href')})));
 const shortcut=document.querySelector('.command-trigger kbd');
 if(shortcut)shortcut.textContent=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const menu=document.querySelector('#mobile-menu'),toggle=document.querySelector('#menu-toggle');
 const closeMenu=()=>{menu.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation menu')};
 toggle.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu')});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!toggle.contains(e.target))closeMenu()});
 const film=document.querySelector('#film-dialog'),player=document.querySelector('#film-player');
 document.querySelectorAll('[data-film]').forEach(b=>b.addEventListener('click',()=>{
  window.gtag?.('event','video_play',{project:b.dataset.filmTitle});
  if(!/^work\/assets\/(demos|generated|showcase)\/[a-z0-9.-]+\.mp4$/.test(b.dataset.film))return;
  document.querySelector('#film-title').textContent=b.dataset.filmTitle||'Project demo';document.querySelector('#film-kind').textContent=b.dataset.filmKind||'Project demo';
  document.querySelector('#film-note').textContent=b.dataset.filmKind==='Animated overview'?'Animated project explanation, not a live application recording.':'Existing project demonstration. Explore the full project for context.';
  player.src=b.dataset.film;player.poster=b.dataset.poster||'';film.showModal();player.play().catch(()=>{});
 }));
 const closeFilm=()=>{player.pause();film.close()};document.querySelector('[data-close-film]').addEventListener('click',closeFilm);
 film.addEventListener('close',()=>{player.pause();player.removeAttribute('src');player.load()});
 film.addEventListener('click',e=>{if(e.target===film){const r=film.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeFilm()}});
 const command=document.querySelector('#command-dialog'),input=document.querySelector('#command-search'),actions=[...document.querySelectorAll('[data-command-item]')];
 const filterCommands=()=>{const q=input.value.trim().toLowerCase();let found=0;actions.forEach(a=>{a.hidden=!a.dataset.commandItem.includes(q);if(!a.hidden)found++});document.querySelector('#command-empty').hidden=found>0};
 const openCommand=()=>{closeMenu();if(film.open)closeFilm();command.showModal();input.value='';filterCommands();input.focus()};
 document.querySelectorAll('[data-command]').forEach(b=>b.addEventListener('click',openCommand));document.querySelector('#close-command').addEventListener('click',()=>command.close());input.addEventListener('input',filterCommands);actions.forEach(a=>a.addEventListener('click',()=>command.close()));
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();command.open?command.close():openCommand()}if(e.key==='Escape'){closeMenu();if(command.open){e.preventDefault();command.close()}else if(film.open){e.preventDefault();closeFilm()}}});
 let toastTimer;function toast(text){const el=document.querySelector('#site-toast');el.textContent=text;el.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('is-visible'),3500)}
 document.querySelector('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('vineetkukreti34@gmail.com');toast('Email copied. Let’s make something useful.')}catch{toast('Email: vineetkukreti34@gmail.com')}});
 if('IntersectionObserver'in window&&!reduced){document.body.classList.add('js-ready');const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{rootMargin:'0px 0px 40px 0px',threshold:.07});document.querySelectorAll('.reveal').forEach(e=>io.observe(e))}
 let visibleMs=0,lastTick=performance.now();
 const engagement=setInterval(()=>{
  const now=performance.now();
  if(document.visibilityState==='visible')visibleMs+=Math.min(now-lastTick,1500);
  lastTick=now;
  if(visibleMs>=30000){window.gtag?.('event','engaged_30_seconds',{page:'portfolio'});clearInterval(engagement)}
 },1000);
 document.addEventListener('visibilitychange',()=>{lastTick=performance.now()});
 let pending=false;const progress=document.querySelector('.reading-progress');function update(){const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=(total>0?100*scrollY/total:0)+'%';pending=false}addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});update();
})();
