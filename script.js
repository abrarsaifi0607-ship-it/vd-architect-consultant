const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();


/* Run the VD logo's 3D turn, then reveal the website. */
(function(){
 const splash=document.getElementById('vd-logo-intro');
 if(!splash)return;
 document.body.classList.add('vd-logo-intro-active');
 let done=false;
 function reveal(){
  if(done)return;
  done=true;
  splash.classList.add('vd-logo-intro-leave');
  document.body.classList.remove('vd-logo-intro-active');
  window.setTimeout(()=>splash.remove(),750);
 }
 window.setTimeout(reveal,4600);
 splash.addEventListener('click',reveal,{once:true});
})();

/* VD Project Starter: build a client-reviewed WhatsApp project brief. */
(function(){
 const form=document.getElementById('vd-project-planner');
 if(!form)return;
 form.addEventListener('submit',function(event){
  event.preventDefault();
  const data=new FormData(form);
  const lines=[
   'Hello VD Architect & Consultant, I would like to discuss a project.',
   '',
   'Project type: '+(data.get('project')||'Not specified'),
   'Plot / built-up area: '+(data.get('area')||'Not specified'),
   'Floors: '+(data.get('floors')||'Not decided'),
   'Priority: '+(data.get('priority')||'Not specified'),
   'Name: '+(data.get('client')||'Not provided')
  ];
  const url='https://wa.me/919571114803?text='+encodeURIComponent(lines.join('\n'));
  window.open(url,'_blank','noopener,noreferrer');
 });
})();


/* VD Style Finder: turn visitor preferences into a clear WhatsApp brief. */
(function(){
 const form=document.getElementById('vd-style-finder-form');
 const result=document.getElementById('vd-style-finder-result');
 if(!form||!result)return;
 form.addEventListener('submit',function(event){
  event.preventDefault();
  const data=new FormData(form);
  const brief=[
   'Hello VD Architect & Consultant, I used the VD Style Finder and would like to discuss my project.',
   '',
   'Project: '+data.get('space'),
   'Preferred design direction: '+data.get('style'),
   'Current stage: '+data.get('stage'),
   '',
   'Please guide me on the next steps.'
  ].join('\n');
  const url='https://wa.me/919571114803?text='+encodeURIComponent(brief);
  result.textContent='Your design brief is ready. WhatsApp will open so you can review and send it to our team.';
  const popup=window.open(url,'_blank','noopener,noreferrer');
  if(!popup) result.textContent='Your brief is ready, but the browser blocked the new tab. Please allow pop-ups and submit again.';
 });
})();

/* Reading progress and a discreet back-to-top control. */
(function(){
 const progress=document.createElement('div');
 progress.className='vd-scroll-progress';
 progress.setAttribute('aria-hidden','true');
 document.body.appendChild(progress);
 const top=document.createElement('button');
 top.className='vd-back-top';
 top.type='button';
 top.setAttribute('aria-label','Back to top');
 top.title='Back to top';
 top.textContent='↑';
 document.body.appendChild(top);
 function update(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const pct=max>0?(window.scrollY/max)*100:0;
  progress.style.width=Math.min(100,Math.max(0,pct))+'%';
  top.classList.toggle('is-visible',window.scrollY>500);
 }
 window.addEventListener('scroll',update,{passive:true});
 window.addEventListener('resize',update);
 top.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
 update();
})();


/* Filter the visual reference collection without hiding its honest context. */
(function(){
 const filters=[...document.querySelectorAll('.project-filter')];
 const figures=[...document.querySelectorAll('.project-gallery figure[data-category]')];
 const count=document.querySelector('.project-filter-count');
 if(!filters.length||!figures.length)return;
 filters.forEach(button=>button.addEventListener('click',()=>{
  const selected=button.dataset.filter;
  let visible=0;
  figures.forEach(figure=>{
   const show=selected==='all'||figure.dataset.category===selected;
   figure.hidden=!show;
   if(show)visible++;
  });
  filters.forEach(item=>{
   const active=item===button;
   item.classList.toggle('is-active',active);
   item.setAttribute('aria-pressed',String(active));
  });
  if(count)count.textContent='Showing '+visible+' design reference'+(visible===1?'':'s')+(selected==='all'?'':' · '+selected);
 }));
})();
