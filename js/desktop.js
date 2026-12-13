'use strict';
(() => {
 const root=document.querySelector('#project-desktop');if(!root)return;
 const win=document.querySelector('#desk-window'),view=document.querySelector('#desk-view'),search=document.querySelector('#desk-search'),status=document.querySelector('#desk-status'),back=document.querySelector('#desk-back'),crumb=document.querySelector('#desk-breadcrumbs'),restore=document.querySelector('#desk-restore'),title=document.querySelector('#desk-window-title');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const folderSvg=root.querySelector('.desk-icon svg').outerHTML;
 let projects=[],loading,route={type:'folders',name:'Projects'},history=[],opener;
 const scopes={current:'Current projects',all:'Projects',agents:'AI & agents',healthcare:'Healthcare',research:'Research',videos:'Videos & demos'};
 const load=()=>loading||(loading=fetch('work/assets/catalog.json').then(r=>{if(!r.ok)throw Error('Catalog unavailable');return r.json()}).then(xs=>{projects=xs.filter(x=>/^[a-z0-9-]+$/.test(x.id));return projects}).catch(e=>{loading=null;throw e}));
 const matches=(p,r)=>r.scope==='current'?p.featured:r.scope==='videos'?Boolean(p.video):r.scope==='agents'?['Agents & automation','Retrieval & AI'].includes(p.category):r.scope==='healthcare'?p.category==='Healthcare':r.scope==='research'?p.category==='Research':r.category?p.category===r.category:true;
 function rows(){const q=search.value.trim().toLowerCase();return projects.filter(p=>matches(p,route)&&(!q||[p.title,p.summary,...p.stack].join(' ').toLowerCase().includes(q))).sort((a,b)=>(Number(b.featured)-Number(a.featured))||a.title.localeCompare(b.title))}
 function navigate(next,push=true){if(push)history.push({...route,query:search.value});route=next;search.value=next.query||'';render();view.scrollTop=0;view.focus({preventScroll:true})}
 function render(){
  back.disabled=history.length===0;title.textContent=route.type==='detail'?projects.find(p=>p.id===route.id)?.title||'Project':route.name||'File Explorer';
  crumb.innerHTML='<button data-desk-action="home">Desktop</button><span>›</span><strong>'+esc(route.name||'Projects')+'</strong>';
  search.disabled=route.type==='detail';search.placeholder=route.type==='folders'?'Search all projects…':'Search this folder…';
  const query=search.value.trim();
  if(route.type==='folders'&&!query){
   const categories=[...new Set(projects.map(p=>p.category))];
   view.innerHTML='<div class="desk-view-heading"><h3>Project folders</h3></div><div class="desk-folder-grid">'+categories.map((c,i)=>'<button class="desk-folder-tile desk-'+['cyan','mint','purple','blue','amber','rose'][i%6]+'" data-desk-category="'+esc(c)+'">'+folderSvg+'<span><strong>'+esc(c)+'</strong><small>'+projects.filter(p=>p.category===c).length+' entries</small></span></button>').join('')+'</div>';
   status.textContent=categories.length+' folders · '+projects.length+' project entries';return;
  }
  if(route.type==='detail'){
   const p=projects.find(p=>p.id===route.id);if(!p){navigate({type:'folders',name:'Projects'},false);return}
   const m=p.video,valid=m&&/^assets\/(demos|generated)\/[a-z0-9.-]+\.mp4$/.test(m.src)&&/^assets\/(demos|generated)\/[a-z0-9.-]+\.jpg$/.test(m.poster);
   view.innerHTML='<article class="desk-project-detail"><span class="desk-detail-eyebrow">'+esc(p.category)+' / '+esc(p.status)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><div class="desk-detail-tags">'+p.stack.slice(0,5).map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'+(valid?'<figure class="desk-detail-video"><video controls playsinline preload="none" poster="work/'+esc(m.poster)+'" aria-label="'+esc(p.title)+' video"><source src="work/'+esc(m.src)+'" type="video/mp4"></video><figcaption>'+esc(m.kind)+' · '+esc(m.duration)+(m.kind==='Animated overview'?' · Animated explanation, not a live recording.':'')+'</figcaption></figure>':'')+'<p>'+esc(p.architecture)+'</p><div class="desk-detail-actions"><a href="work/projects/'+p.id+'.html">Open full project ↗</a>'+(/^https:\/\/github\.com\//.test(p.url)?'<a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">Source code ↗</a>':'')+'</div><p class="desk-detail-note">'+esc(p.caveat)+'</p></article>';
   status.textContent=p.ownership;return;
  }
  const studies=(route.scope==='research'||route.category==='Research')?'<p class="desk-studies"><a href="#currently">Kafal AI</a><a href="#healthcare-ai">Healthcare AI Knowledge Platform</a></p>':'';
  const ps=rows();view.innerHTML='<div class="desk-view-heading"><h3>'+esc(route.name||'Projects')+'</h3><span>'+ps.length+' entries</span></div>'+studies+'<div class="desk-project-grid">'+ps.map(p=>'<button class="desk-project-card" data-desk-project="'+p.id+'"><span class="desk-app-mark" aria-hidden="true">'+esc(p.title[0])+'</span><span class="desk-project-text"><strong>'+esc(p.title)+'</strong><p>'+esc(p.summary)+'</p><small>'+(p.video?'▷ '+esc(p.video.kind):esc(p.status))+'<span>'+esc(p.stack.slice(0,2).join(' · '))+'</span></small></span></button>').join('')+'</div>'+(!ps.length?'<p class="desk-empty">No matches. Try another project name or technology.</p>':'');status.textContent=ps.length+' entries';
 }
 async function open(scope,trigger){
  window.gtag?.('event','desktop_open',{folder:scope});
  opener=trigger;win.hidden=false;root.classList.add('has-window');restore.hidden=false;history=[];route=scope==='all'?{type:'folders',name:'Projects'}:{type:'projects',scope,name:scopes[scope]||'Projects'};search.value='';view.innerHTML='<p class="desk-loader">Opening your project workspace…</p>';win.setAttribute('aria-busy','true');
  try{await load();render();view.focus({preventScroll:true})}catch{view.innerHTML='<div class="desk-error"><strong>The workspace couldn’t load.</strong><p>You can still open every project in the full explorer.</p><a href="work/">Open project explorer ↗</a></div>';status.textContent='Catalog unavailable'}finally{win.removeAttribute('aria-busy')}
 }
 document.querySelectorAll('[data-desk-open]').forEach(b=>b.addEventListener('click',()=>open(b.dataset.deskOpen,b)));
 root.addEventListener('click',e=>{
  const category=e.target.closest('[data-desk-category]'),project=e.target.closest('[data-desk-project]');
  if(category)navigate({type:'projects',category:category.dataset.deskCategory,name:category.dataset.deskCategory});
  if(project){window.gtag?.('event','desktop_project_open',{project:project.dataset.deskProject});navigate({type:'detail',id:project.dataset.deskProject,name:projects.find(p=>p.id===project.dataset.deskProject)?.title});}
  if(e.target.closest('[data-desk-action="home"]'))navigate({type:'folders',name:'Projects'});
 });
 search.addEventListener('input',render);back.addEventListener('click',()=>{if(history.length)navigate(history.pop(),false)});
 document.querySelector('#desk-home').addEventListener('click',()=>navigate({type:'folders',name:'Projects'}));
 const pause=()=>view.querySelectorAll('video').forEach(v=>v.pause());
 function close(){pause();win.hidden=true;root.classList.remove('has-window');restore.hidden=true;opener?.focus({preventScroll:true})}
 document.querySelector('#desk-close').addEventListener('click',close);
 document.querySelector('#desk-show-desktop').addEventListener('click',close);
 document.querySelector('#desk-minimize').addEventListener('click',()=>{pause();win.hidden=true;root.classList.remove('has-window');restore.hidden=false;restore.focus({preventScroll:true})});
 restore.addEventListener('click',()=>{win.hidden=false;root.classList.add('has-window');view.focus({preventScroll:true})});
 const maximize=document.querySelector('#desk-maximize');maximize.addEventListener('click',()=>{const active=win.classList.toggle('is-maximized');maximize.setAttribute('aria-pressed',String(active));maximize.setAttribute('aria-label',active?'Restore project window size':'Maximize project window')});
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement&&!win.hidden){e.preventDefault();close()}});
 const bar=document.querySelector('#desk-window-titlebar');let drag;
 bar.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.target.closest('button')||win.classList.contains('is-maximized')||matchMedia('(max-width:650px)').matches)return;
  const r=win.getBoundingClientRect(),parent=root.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,left:r.left-parent.left,top:r.top-parent.top,width:r.width,height:r.height};win.style.width=r.width+'px';win.style.height=r.height+'px';win.style.right='auto';win.style.bottom='auto';bar.setPointerCapture(e.pointerId);bar.classList.add('is-dragging');
 });
 bar.addEventListener('pointermove',e=>{if(!drag)return;win.style.left=Math.max(7,Math.min(root.clientWidth-drag.width-7,drag.left+e.clientX-drag.x))+'px';win.style.top=Math.max(41,Math.min(root.clientHeight-drag.height-78,drag.top+e.clientY-drag.y))+'px'});
 const endDrag=()=>{drag=null;bar.classList.remove('is-dragging')};bar.addEventListener('pointerup',endDrag);bar.addEventListener('pointercancel',endDrag);
 window.addEventListener('resize',()=>{win.removeAttribute('style');endDrag()});
 const clock=document.querySelector('#desk-clock');function tick(){const d=new Date();clock.textContent=new Intl.DateTimeFormat(undefined,{weekday:'short',hour:'2-digit',minute:'2-digit'}).format(d);clock.dateTime=d.toISOString()}tick();setInterval(tick,60000);
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){load().catch(()=>{});io.disconnect()}},{rootMargin:'300px'});io.observe(root)}
})();
