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
 window.setTimeout(reveal,3600);
 splash.addEventListener('click',reveal,{once:true});
})();
