const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

/* Three.js animated 3D villa: auto-rotates and supports pointer dragging */
(function(){
 const canvas=document.getElementById('architecture3d');if(!canvas||!window.THREE)return;
 const T=window.THREE;let renderer,scene,camera,house,raf,drag=false,lastX=0,auto=true;
 try{
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
 scene=new T.Scene();camera=new T.PerspectiveCamera(34,canvas.clientWidth/canvas.clientHeight,.1,100);camera.position.set(8,6.2,10.5);
 scene.add(new T.HemisphereLight(0xffffff,0x52677f,2));const sun=new T.DirectionalLight(0xffe2b8,2.6);sun.position.set(5,9,7);scene.add(sun);const fill=new T.DirectionalLight(0x9fc8ff,1.1);fill.position.set(-7,4,-5);scene.add(fill);
 house=new T.Group();scene.add(house);const mat=(c,r=.72,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const wall=mat(0xf1eee7),white=mat(0xffffff),navy=mat(0x173a5c),gold=mat(0xc59a5b,.35,.25),glass=new T.MeshStandardMaterial({color:0x82b6d1,metalness:.35,roughness:.18,transparent:true,opacity:.78}),ground=mat(0x8b9aa5);
 function box(w,h,d,x,y,z,m){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);house.add(o);}
 box(7.2,.28,5.2,0,.14,0,navy);box(6.5,2.25,4.5,0,1.38,0,wall);box(6.8,.18,4.8,0,2.55,0,gold);box(5.6,1.85,3.7,.25,3.55,-.05,white);box(6.1,.22,4.1,.25,4.55,-.05,navy);box(2.4,.16,1.5,2.55,2.65,1.7,gold);
 box(1.7,1.65,.08,-1.75,1.38,2.29,glass);box(1.55,1.65,.08,.25,1.38,2.29,glass);box(1.35,1.45,.08,2,3.55,1.84,glass);
 [-2.62,-.88,.25,1.03].forEach(x=>box(.055,1.72,.1,x,1.38,2.35,navy));box(3.55,.07,.12,-.95,1.38,2.36,white);box(.95,2,.16,2.65,1.3,2.34,navy);box(.12,2.25,.2,-3.05,1.4,2.3,gold);box(.12,2.25,.2,3.05,1.4,2.3,gold);
 box(.08,1.1,1.35,3.27,1.5,-.65,glass);box(.08,1,1.25,3.27,3.45,-.75,glass);for(let i=0;i<5;i++)box(.07,1.95,.16,-2.8+i*.22,3.52,1.88,gold);
 const site=new T.Mesh(new T.BoxGeometry(12,.12,9),ground);site.position.y=-.12;house.add(site);const trunk=mat(0x76543a),leaf=mat(0x557b61);
 function tree(x,z){const t=new T.Mesh(new T.CylinderGeometry(.09,.13,.85,8),trunk);t.position.set(x,.42,z);house.add(t);const c=new T.Mesh(new T.SphereGeometry(.55,12,10),leaf);c.position.set(x,1.12,z);house.add(c);}tree(-4,-2);tree(4,-2.7);tree(-4,2.8);
 house.rotation.y=-.38;const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
 if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas.parentElement);else window.addEventListener('resize',resize);
 canvas.addEventListener('pointerdown',e=>{drag=true;auto=false;lastX=e.clientX;canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointermove',e=>{if(drag){house.rotation.y+=(e.clientX-lastX)*.009;lastX=e.clientX;}});const stop=()=>drag=false;canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);canvas.addEventListener('dblclick',()=>auto=true);
 const tick=()=>{raf=requestAnimationFrame(tick);if(auto&&!drag)house.rotation.y+=.0028;renderer.render(scene,camera);};resize();tick();document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else tick();});
 }catch(e){console.warn('3D preview unavailable',e);}
})();
