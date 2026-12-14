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
const M={'Пицца':[['Пепперони','',2500],['Маргарита','',2500],['Цезарь','',3000]],
'Закуски':[['Крылышки','4 шт.',2300],['Стрипсы','6 шт.',2300],['Наггетсы','10 шт.',1400],['Картофель фри','200 г',800],['Сырные палочки','6 шт.',1400],['Луковые кольца','200 г',1200],['Картофельные дольки','200 г',800]],
'Соусы':[['Сырный','',200],['Кетчуп','',200]]};
const Q={},price={};Object.values(M).flat().forEach(([n,,p])=>price[n]=p);
const tb=$('#tabs'),sv=$('#svc');let tab='Пицца';
function show(k){tab=k;[...tb.children].forEach(b=>b.classList.toggle('on',b.textContent==k));
sv.innerHTML=M[k].map(([n,d,p])=>`<div class="row rv"><span>${n}<small>${d}</small></span><b>${fmt(p)}</b><div class=st><button data-d=-1 data-n="${n}" aria-label="Убрать ${n}">−</button><em data-q="${n}">${Q[n]||0}</em><button data-d=1 data-n="${n}" aria-label="Добавить ${n}">+</button></div></div>`).join('');arm(sv)}
Object.keys(M).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>show(k);tb.append(b)});show(tab);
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
const hs=Math.min(.85,Wd/4.5),bs=hs*.5,os=Math.min(.8,Wd/6);
const T={sx:L(0,-Wd*.36,e),sy:L(-.2,1.2-p*3,e),ss:L(hs,bs,e),ox:L(Wd*.12,Wd*.32,e),oy:L(-2.2,-.8+Math.sin(p*9)*1.2,e),os:L(os*.6,os*.8,e)};
for(const q in cur)cur[q]+=(T[q]-cur[q])*.08;
if(!drag){dy+=vy;vy*=.95}
spoon.position.set(cur.sx,cur.sy,0);spoon.scale.setScalar(cur.ss);spoon.rotation.set(.35+Math.sin(n/1800)*.1,sy*.006+dy+n/3500,0);sp.rotation.z=.35;
oy.position.set(cur.ox,cur.oy,0);oy.scale.setScalar(cur.os);oy.rotation.set(.45,-.5+sy*.003+n/6000,.1);
hinge.rotation.x=-(.05+.5*(1+Math.sin(sy*.004))*.5*1.9);
pearl.position.y=.05+Math.sin(n/700)*.03;
r.render(s,cam);requestAnimationFrame(f)})(0)}
