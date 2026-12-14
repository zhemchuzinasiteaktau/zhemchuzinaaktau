const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString('ru-RU').replace(/\u00a0/g,' ')+' ₸';
// pearl dust background
const c=bg,x=c.getContext('2d');let W,H,ps=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
for(let i=0;i<70;i++)ps.push({x:Math.random(),y:Math.random(),r:Math.random()*3+.8,v:Math.random()*.0004+.0001,p:Math.random()*6,w:Math.random()<.5});
let sy=0;addEventListener('scroll',()=>{sy=scrollY;document.querySelector('.pole').style.backgroundPositionY=-sy*.35+'px'});
(function t(n){x.clearRect(0,0,W,H);const g=x.createRadialGradient(W*.5,H*.2,0,W*.5,H*.2,H);g.addColorStop(0,'#fff6cf');g.addColorStop(1,'#fffdf4');x.fillStyle=g;x.fillRect(0,0,W,H);
ps.forEach(p=>{p.y-=p.v;if(p.y<0)p.y=1;const px=p.x*W+Math.sin(n/1500+p.p)*20,py=((p.y*H-sy*p.r*.15)%H+H)%H;x.globalAlpha=.35+.45*Math.sin(n/700+p.p)**2;
const r=x.createRadialGradient(px-p.r*.3,py-p.r*.3,0,px,py,p.r);r.addColorStop(0,'#fff');r.addColorStop(1,p.w?'#f1dfae':'#f2b705');x.fillStyle=r;x.beginPath();x.arc(px,py,p.r,0,7);x.fill()});requestAnimationFrame(t)})(0);
// reveal + tilt cards
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{threshold:.12});
function arm(r=document){r.querySelectorAll('.rv:not(.in)').forEach((e,i)=>{e.style.setProperty('--d',(i%4)*.09+'s');io.observe(e)});
r.querySelectorAll('.card:not([data-t])').forEach(k=>{k.dataset.t=1;k.addEventListener('pointermove',e=>{const b=k.getBoundingClientRect(),u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height;k.style.setProperty('--mx',u*100+'%');k.style.setProperty('--my',v*100+'%');if(!k.closest('form')&&k.offsetHeight<600)k.style.transform=`perspective(700px) rotateY(${(u-.5)*12}deg) rotateX(${(.5-v)*12}deg) translateY(-4px)`});k.addEventListener('pointerleave',()=>k.style.transform='')})}
arm();
// lightbox
document.addEventListener('click',e=>{const i=e.target.closest('.ph img');if(!i)return;const l=document.createElement('div');l.className='lb';l.innerHTML='<img src="'+i.src+'" alt="">';l.onclick=()=>l.remove();document.body.append(l)});
// menu + cart
const D=[{n:'Пепперони',e:'🍕',t:'pep',d:'Пицца',p:3000},{n:'Маргарита',e:'🍕',t:'mar',d:'Пицца',p:3000},{n:'Фри',e:'🍟',t:'fri',d:'Закуска',p:1000},{n:'Наггетсы',e:'🍗',t:'nug',d:'Закуска',p:1500},{n:'Стрипсы',e:'🍗',t:'str',d:'Закуска',p:2500}];
const Q={},price={};D.forEach(d=>{d.k=d.e+' '+d.n;price[d.k]=d.p});
// ---- 3D dishes (procedural, drag to rotate)
const mat=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:0},o||{}));
function lump(g,a,s){const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+a*(Math.sin(x*5+s)*Math.cos(y*4+s*2)+Math.sin(z*6+s))/2;p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g}
function pizza(kind){const g=new THREE.Group(),add=(m,x,y,z)=>{m.position.set(x,y,z);g.add(m);return m};
add(new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.55,.16,64),mat(0xe3a548,{roughness:.8})),0,0,0);
const rim=add(new THREE.Mesh(new THREE.TorusGeometry(1.5,.14,16,64),mat(0xd48f2e,{roughness:.8})),0,.08,0);rim.rotation.x=Math.PI/2;
if(kind=='pep'){add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,.06,64),mat(0xf7c948,{roughness:.4})),0,.1,0);
const pts=[[0,0]];for(let i=0;i<3;i++){const a=i*2.094+.4;pts.push([Math.cos(a)*.62,Math.sin(a)*.62])}for(let i=0;i<7;i++){const a=i*.8976;pts.push([Math.cos(a)*1.05,Math.sin(a)*1.05])}
pts.forEach((q,i)=>{const m=add(new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.06,32),mat(0xb3261e,{roughness:.35})),q[0],.16+(i%2)*.005,q[1]);m.rotation.y=i;
add(new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.065,24),mat(0xc9382a,{roughness:.3})),q[0],.165+(i%2)*.005,q[1])})}
else{add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,.06,64),mat(0xd23b24,{roughness:.5})),0,.1,0);
for(let i=0;i<9;i++){const a=i*2.4,r=i?Math.sqrt(i/9)*1.15:0,m=add(new THREE.Mesh(new THREE.SphereGeometry(.3,20,12),mat(0xfff4dc,{roughness:.35})),Math.cos(a)*r,.15,Math.sin(a)*r);m.scale.set(1,.22,1);m.rotation.y=i}
for(let i=0;i<6;i++){const a=i*1.1+.5,r=.25+i*.17,m=add(new THREE.Mesh(new THREE.SphereGeometry(.2,16,10),mat(0x2f8a2f,{roughness:.55})),Math.cos(a)*r,.24,Math.sin(a)*r);m.scale.set(1.2,.12,.7);m.rotation.y=i*1.7}}
return g}
function fries(){const g=new THREE.Group(),c=new THREE.Mesh(new THREE.CylinderGeometry(.95,.7,1.3,4,1,true),mat(0xd62828,{side:THREE.DoubleSide,roughness:.5}));c.rotation.y=Math.PI/4;c.position.y=-.5;g.add(c);
let s=3;const R=()=>(s=(s*16807)%2147483647)/2147483647;
for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){if(x*x+z*z>8)continue;const h=1.1+R()*.8,m=new THREE.Mesh(new THREE.BoxGeometry(.17,h,.17),mat(R()>.5?0xf3c84a:0xe8b030,{roughness:.7}));m.position.set(x*.2,-.95+h/2,z*.2);m.rotation.set((R()-.5)*.25,R()*3,(R()-.5)*.25);g.add(m)}
return g}
function nuggets(){const g=new THREE.Group();[[-.7,0,.3],[.6,0,.5],[.05,0,-.6],[-.1,.42,.05]].forEach((p,i)=>{const m=new THREE.Mesh(lump(new THREE.SphereGeometry(.62,36,24),.2,i*2+1),mat(i%2?0xc98a3c:0xb87a30,{roughness:.9}));m.scale.set(1.15,.62,.9);m.position.set(...p);m.rotation.set(0,i*1.3,i%2?.15:-.1);g.add(m)});return g}
function strips(){const g=new THREE.Group();[[0,0,.55,.1],[.25,0,-.15,-.25],[-.1,.3,.2,.7]].forEach((p,i)=>{const m=new THREE.Mesh(lump(new THREE.SphereGeometry(.5,40,24),.12,i*3+2),mat(i==1?0xb87a30:0xc98030,{roughness:.9}));m.scale.set(2.1,.3,.5);m.position.set(p[0],p[1],p[2]);m.rotation.y=p[3];g.add(m)});return g}
const B={pep:()=>pizza('pep'),mar:()=>pizza('mar'),fri:fries,nug:nuggets,str:strips},TILT={pep:.95,mar:.95,fri:.25,nug:.6,str:.6},O=[],vis=new Set();
function mk(d,cv){const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,50);cam.position.set(0,0,7.2);
s.add(new THREE.HemisphereLight(0xffffff,0xffe3a0,1.05),new THREE.AmbientLight(0xffffff,.5));const l=new THREE.DirectionalLight(0xffffff,1.5);l.position.set(3,5,4);const w=new THREE.PointLight(0xffc940,1.1,40);w.position.set(-4,-2,4);s.add(l,w);
const m=B[d.t](),bx=new THREE.Box3().setFromObject(m),sz=bx.getSize(new THREE.Vector3()),c=bx.getCenter(new THREE.Vector3()),k=3.1/Math.max(sz.x,sz.y,sz.z);m.scale.setScalar(k);m.position.set(-c.x*k,-c.y*k,-c.z*k);
const piv=new THREE.Group(),hold=new THREE.Group();piv.add(m);hold.add(piv);s.add(hold);
const o={cv,r,s,cam,piv,hold,ry:Math.random()*6,vy:0,tl:0,base:TILT[d.t],drag:false,lx:0,ly:0};cv._o=o;O.push(o);
cv.addEventListener('pointerdown',e=>{o.drag=true;o.lx=e.clientX;o.ly=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!o.drag)return;o.vy=(e.clientX-o.lx)*.012;o.ry+=o.vy;o.tl=Math.max(-.7,Math.min(.7,o.tl+(e.clientY-o.ly)*.008));o.lx=e.clientX;o.ly=e.clientY});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>o.drag=false));
new ResizeObserver(()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}).observe(cv);
vio.observe(cv)}
const vio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vis.add(e.target._o):vis.delete(e.target._o)));
(function lp(n){vis.forEach(o=>{if(!o)return;if(!o.drag){o.ry+=o.vy+.008;o.vy*=.95;o.tl*=.97}o.piv.rotation.y=o.ry;o.hold.rotation.x=o.base+o.tl;o.hold.position.y=Math.sin(n/700+o.ry*0)*.06;o.r.render(o.s,o.cam)});requestAnimationFrame(lp)})(0);
// ---- carousel
const car=$('#car'),dots=$('#dots');
car.innerHTML=D.map((d,i)=>`<article class=slide><div class="card dish" data-t=1><div class=stage><canvas></canvas></div><div class=dbd><h3>${d.n}</h3><small>${d.d}</small><div class=pr><b>${fmt(d.p)}</b><div class=st><button data-d=-1 data-n="${d.k}" aria-label="Убрать ${d.n}">−</button><em data-q="${d.k}">0</em><button data-d=1 data-n="${d.k}" aria-label="Добавить ${d.n}">+</button></div></div></div></div></article>`).join('');
dots.innerHTML=D.map((d,i)=>`<button aria-label="${d.n}"></button>`).join('');
const sl=[...car.children],dt=[...dots.children];
sl.forEach((s,i)=>{const cv=s.querySelector('canvas');if(window.THREE)try{mk(D[i],cv)}catch(e){cv.parentNode.innerHTML=`<div class=fb>${D[i].e}</div>`}else cv.parentNode.innerHTML=`<div class=fb>${D[i].e}</div>`});
const goTo=i=>{const s=sl[Math.max(0,Math.min(sl.length-1,i))];car.scrollTo({left:s.offsetLeft+s.offsetWidth/2-car.clientWidth/2,behavior:'smooth'})};
let act=0;
function fx(){const mid=car.scrollLeft+car.clientWidth/2;let best=0,bd=1e9;sl.forEach((s,i)=>{const dd=(s.offsetLeft+s.offsetWidth/2-mid)/s.offsetWidth,a=Math.min(1.3,Math.abs(dd)),sg=Math.max(-1.3,Math.min(1.3,dd));
s.style.transform=`perspective(900px) translateZ(${-a*110}px) rotateY(${-sg*32}deg) scale(${1-a*.1})`;s.style.opacity=1-a*.5;if(Math.abs(dd)<bd){bd=Math.abs(dd);best=i}});
act=best;sl.forEach((s,i)=>s.classList.toggle('on',i==best));dt.forEach((b,i)=>b.classList.toggle('on',i==best))}
function pad(){const w=sl[0].offsetWidth;car.style.paddingInline=Math.max(0,(car.clientWidth-w)/2)+'px';fx()}
car.addEventListener('scroll',()=>requestAnimationFrame(fx),{passive:true});addEventListener('resize',pad);pad();
$('#pv').onclick=()=>goTo(act-1);$('#nx').onclick=()=>goTo(act+1);dt.forEach((b,i)=>b.onclick=()=>goTo(i));
function upd(){const it=Object.keys(Q).filter(n=>Q[n]>0),tot=it.reduce((s,n)=>s+Q[n]*price[n],0),cnt=it.reduce((s,n)=>s+Q[n],0);
$('#bc').textContent=cnt;$('#bt').textContent=fmt(tot);$('#bar').classList.toggle('on',cnt>0);
document.querySelectorAll('[data-q]').forEach(e=>e.textContent=Q[e.dataset.q]||0);
$('#sum').innerHTML=it.length?it.map(n=>`<div class=row><span>${n}<small>${Q[n]} × ${fmt(price[n])}</small></span><b>${fmt(Q[n]*price[n])}</b></div>`).join('')+`<div class=tot><span>Итого</span><b>${fmt(tot)}</b></div>`:'<p class=note>Корзина пуста. Добавьте блюда в меню выше.</p>';return[it,tot]}
document.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const n=b.dataset.n;Q[n]=Math.max(0,(Q[n]||0)+ +b.dataset.d);upd()});upd();
let mode='Доставка',num='77783928338';
function seg(id,fn){$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$(id).children].forEach(k=>k.classList.toggle('on',k==b));fn(b)}}
seg('#mode',b=>{mode=b.dataset.m;$('#ad').style.display=mode=='Доставка'?'':'none'});seg('#num',b=>num=b.dataset.n);
$('#send').onclick=()=>{const[it,tot]=upd();const er=$('#err');er.textContent='';
if(!it.length)return er.textContent='Добавьте хотя бы одно блюдо из меню.';
if(mode=='Доставка'&&!$('#ad').value.trim())return er.textContent='Укажите адрес доставки.';
const t=['Здравствуйте! Хочу сделать заказ в кафе «Жемчужина»:','',...it.map(n=>`• ${n} × ${Q[n]} — ${fmt(Q[n]*price[n])}`),'',`Итого: ${fmt(tot)}`,`Способ: ${mode}`];
if($('#nm').value.trim())t.push('Имя: '+$('#nm').value.trim());if(mode=='Доставка')t.push('Адрес: '+$('#ad').value.trim());if($('#cm').value.trim())t.push('Комментарий: '+$('#cm').value.trim());
window.open('https://wa.me/'+num+'?text='+encodeURIComponent(t.join('\n')),'_blank')};
// 3D: spoon (hero) + pearl oyster, both driven by scroll
if(window.THREE){const el=scene,r=new THREE.WebGLRenderer({canvas:el,alpha:true,antialias:true}),s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,50);cam.position.set(0,0,10);
const gold=new THREE.MeshStandardMaterial({color:0xf5c02a,metalness:.7,roughness:.22,side:THREE.DoubleSide}),shellOut=new THREE.MeshStandardMaterial({color:0xf3d27a,metalness:.2,roughness:.55,side:THREE.DoubleSide}),shellIn=new THREE.MeshStandardMaterial({color:0xfff3df,metalness:.35,roughness:.2,side:THREE.BackSide}),pearlM=new THREE.MeshStandardMaterial({color:0xfffaf0,metalness:.25,roughness:.12,emissive:0xffe9a8,emissiveIntensity:.25});
s.add(new THREE.HemisphereLight(0xffffff,0xffe3a0,1),new THREE.AmbientLight(0xffffff,.45));const l1=new THREE.PointLight(0xffffff,2.2,50);l1.position.set(5,6,8);const l2=new THREE.PointLight(0xffc940,1.4,50);l2.position.set(-6,-3,5);s.add(l1,l2);
// spoon
const sp=new THREE.Group(),bowl=new THREE.Mesh(new THREE.SphereGeometry(1,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),gold);bowl.scale.set(.8,.3,1.1);bowl.rotation.x=Math.PI/2;bowl.position.y=1.9;sp.add(bowl);
const prof=[[.001,.9],[.07,.9],[.09,.2],[.12,-1.5],[.2,-2.8],[.22,-3.1],[.001,-3.2]].map(a=>new THREE.Vector2(a[0],a[1])),h=new THREE.Mesh(new THREE.LatheGeometry(prof,24),gold);h.scale.z=.4;sp.add(h);
const rim=new THREE.Mesh(new THREE.TorusGeometry(1,.035,10,64),gold);rim.scale.set(.8,1.1,1);rim.position.y=1.9;sp.add(rim);
const spoon=new THREE.Group();spoon.add(sp);s.add(spoon);
// oyster
const oy=new THREE.Group(),dome=new THREE.SphereGeometry(1,48,24,0,Math.PI*2,0,Math.PI/2);
function shell(){const g=new THREE.Group();const a=new THREE.Mesh(dome,shellOut),b=new THREE.Mesh(dome,shellIn);g.add(a,b);g.scale.set(1.2,.55,1);return g}
const bot=shell();bot.rotation.x=Math.PI;oy.add(bot);const hinge=new THREE.Group();hinge.position.z=-1;const top=shell();top.position.z=1;hinge.add(top);oy.add(hinge);
const pearl=new THREE.Mesh(new THREE.SphereGeometry(.42,40,40),pearlM);pearl.position.y=.05;oy.add(pearl);s.add(oy);
let k=1,Wd=10,drag=false,lx=0,dy=0,vy=0,cur={sx:0,sy:0,ss:0,ox:0,oy:0,os:0};
function fit(){const w=innerWidth,hh=innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,hh,false);cam.aspect=w/hh;cam.updateProjectionMatrix();Wd=2*10*Math.tan(20*Math.PI/180)*cam.aspect}fit();addEventListener('resize',fit);
const hero=$('.hero');hero.style.touchAction='pan-y';
hero.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;drag=true;lx=e.clientX});addEventListener('pointermove',e=>{if(!drag)return;vy=(e.clientX-lx)*.012;dy+=vy;lx=e.clientX});addEventListener('pointerup',()=>drag=false);
const sm=v=>v*v*(3-2*v),L=(a,b,t)=>a+(b-a)*t;
(function f(n){const vh=innerHeight,e=sm(Math.min(1,Math.max(0,sy/(vh*.9)))),p=sy/Math.max(1,document.body.scrollHeight-vh);
const ph=innerWidth<700,hs=ph?Wd/9:Math.min(.85,Wd/4.5),bs=hs*(ph?.7:.5),os=ph?Wd/13:Math.min(.8,Wd/6);
const T={sx:L(0,-Wd*(ph?.42:.36),e),sy:L(-.2,1.2-p*3,e),ss:L(hs,bs,e),ox:L(Wd*.12,Wd*(ph?.4:.32),e),oy:L(ph?-2.6:-2.2,-.8+Math.sin(p*9)*1.2,e),os:L(os*.6,os*.8,e)};
for(const q in cur)cur[q]+=(T[q]-cur[q])*.08;
if(!drag){dy+=vy;vy*=.95}
spoon.position.set(cur.sx,cur.sy,0);spoon.scale.setScalar(cur.ss);spoon.rotation.set(.35+Math.sin(n/1800)*.1,sy*.006+dy+n/3500,0);sp.rotation.z=.35;
oy.position.set(cur.ox,cur.oy,0);oy.scale.setScalar(cur.os);oy.rotation.set(.45,-.5+sy*.003+n/6000,.1);
hinge.rotation.x=-(.05+.5*(1+Math.sin(sy*.004))*.5*1.9);
pearl.position.y=.05+Math.sin(n/700)*.03;
r.render(s,cam);requestAnimationFrame(f)})(0)}
