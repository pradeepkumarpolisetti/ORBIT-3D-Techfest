import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const mount=document.querySelector('#webgl');
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x070913,.045);
const camera=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,.1,100);camera.position.z=9;
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;mount.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0x8cbcff,.75));
const light=new THREE.PointLight(0x36eaff,34,30);light.position.set(4,3,5);scene.add(light);
const green=new THREE.PointLight(0xa8ff75,20,25);green.position.set(-4,-2,3);scene.add(green);

const group=new THREE.Group();scene.add(group);
const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.22,2),new THREE.MeshPhysicalMaterial({color:0x152d48,metalness:.72,roughness:.18,transmission:.12,transparent:true,opacity:.94,emissive:0x062d48,emissiveIntensity:.8,flatShading:true}));group.add(core);
group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.34,1),new THREE.MeshBasicMaterial({color:0x76f3ff,wireframe:true,transparent:true,opacity:.34})));
const ring1=new THREE.Mesh(new THREE.TorusGeometry(1.9,.012,8,160),new THREE.MeshBasicMaterial({color:0x82f5ff,transparent:true,opacity:.8}));
const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.2,.009,8,160),new THREE.MeshBasicMaterial({color:0xaaff76,transparent:true,opacity:.7}));
ring1.rotation.set(1.15,.35,.25);ring2.rotation.set(.2,1.1,-.5);group.add(ring1,ring2);
const satellites=new THREE.Group();scene.add(satellites);
for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const m=new THREE.Mesh(new THREE.SphereGeometry(i%3===0?.075:.04,16,16),new THREE.MeshStandardMaterial({color:i%2?0x9cff75:0x75efff,emissive:i%2?0x75ff42:0x27dfff,emissiveIntensity:1.6}));m.position.set(Math.cos(a)*2.5,Math.sin(a)*1.3,Math.sin(a*2)*.5);satellites.add(m);}
const count=1200,pos=new Float32Array(count*3);for(let i=0;i<count;i++){pos[i*3]=(Math.random()-.5)*34;pos[i*3+1]=(Math.random()-.5)*22;pos[i*3+2]=(Math.random()-.5)*20-4;}
const starGeo=new THREE.BufferGeometry();starGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0x8eb9d8,size:.018,transparent:true,opacity:.75})));
let px=0,py=0,scrollTarget=0,scroll=0;addEventListener('pointermove',e=>{px=(e.clientX/innerWidth-.5)*2;py=(e.clientY/innerHeight-.5)*2;});
addEventListener('scroll',()=>{scrollTarget=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);},{passive:true});
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();scroll+=(scrollTarget-scroll)*.055;
group.rotation.y+=.0025;group.rotation.x=Math.sin(t*.3)*.13;group.position.y=Math.sin(t*.55)*.12;group.position.x=Math.sin(scroll*Math.PI*2)*1.15+px*.22;group.position.z=-Math.sin(scroll*Math.PI)*1.4;group.scale.setScalar(1-Math.sin(scroll*Math.PI)*.12);
satellites.rotation.y=-t*.12;satellites.rotation.z=t*.06;camera.position.y+=(-scroll*1.4+py*.18-camera.position.y)*.035;camera.position.x+=(px*.24-camera.position.x)*.025;camera.lookAt(0,-scroll*.9,0);renderer.render(scene,camera);}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('.card').forEach(card=>{card.addEventListener('pointermove',e=>{if(matchMedia('(pointer:coarse)').matches)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(800px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-5px)`;});card.addEventListener('pointerleave',()=>card.style.transform='');});
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
