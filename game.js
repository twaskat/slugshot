import * as T from 'three'
const $=id=>document.getElementById(id),ink=0x090520,cream=0xffefab,orange=0xf87931,red=0xe73326
let renderer
try{renderer=new T.WebGLRenderer({antialias:true})}catch(e){$('ui').hidden=true;$('error').textContent='Enable WebGL 2 in your browser to play Slugshot.';throw e}
document.body.append(renderer.domElement)
let scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.055,230)
scene.background=new T.Color(0x0e0632);scene.fog=new T.Fog(0x7345ed,39,145)
function resize(){cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?78:60;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight)}
resize();window.onresize=resize
function group(p=scene,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
let mats=new Map(),geos=new Map()
const ramp=new T.DataTexture(new Uint8Array([3,22,205,255]),4,1,T.RedFormat);ramp.needsUpdate=true;ramp.minFilter=ramp.magFilter=T.NearestFilter
function mat(c,flat){let key=c+'-'+flat;if(!mats.has(key))mats.set(key,flat?new T.MeshBasicMaterial({color:c}):new T.MeshToonMaterial({color:c,gradientMap:ramp}));return mats.get(key)}
let outline=new T.MeshBasicMaterial({color:0x000000,side:T.BackSide})
function obj(p,geo,x,y,z,a,b,d,c,l=.035,flat=false){let m=new T.Mesh(geo,mat(c,flat));m.position.set(x,y,z);m.scale.set(a,b,d);p.add(m);if(l){let edge=new T.Mesh(geo,outline);edge.scale.set(1+3.15*l/a,1+3.15*l/b,1+3.15*l/d);m.add(edge)}return m}
let cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,12,8)
function box(p,x,y,z,a,b,d,c,l,f){return obj(p,cube,x,y,z,a,b,d,c,l,f)}
function tube(p,x,y,z,r,h,c,l,n=12,k=1,f=false){let key=n+','+k;if(!geos.has(key))geos.set(key,new T.CylinderGeometry(k,1,1,n,1,false));return obj(p,geos.get(key),x,y,z,r,h,r,c,l,f)}
function orb(p,x,y,z,a,b,d,c,l,f){return obj(p,ball,x,y,z,a,b,d,c,l,f)}
scene.add(new T.HemisphereLight(0xbfbaff,0x881fff,.85));let sun=new T.DirectionalLight(0xffffff,3.7);sun.position.set(-9,13,6);scene.add(sun)
let seed=52;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
box(scene,0,-.2,-65,260,.4,250,0x7650ce,0,true)
let sky=group(),stars=[]
for(let i=0;i<1100;i++)stars.push(rand()*310-155,rand()*95,-119)
let pts=new T.BufferGeometry();pts.setAttribute('position',new T.Float32BufferAttribute(stars,3));sky.add(new T.Points(pts,new T.PointsMaterial({color:0xf4edff,size:.42,fog:false})))
for(let i=0;i<46;i++){let p=group(sky,rand()*165-82,rand()*49,-89);for(let j of [0,1])box(p,0,0,0,.19,1.28,.1,0x8efaff,0,true).rotation.z=j*1.57; p.children[0].material.fog=false}
let planet=group(sky,23,19,-78);planet.rotation.z=.34
orb(planet,0,0,0,13,13,13,0x2078ff,.3).material.fog=false
let ring=new T.Mesh(new T.RingGeometry(15,19,64),new T.MeshBasicMaterial({color:0xf598ff,side:T.DoubleSide,fog:false}));ring.rotation.x=1.34;planet.add(ring)
for(let [r,c] of [[13.3,0x78f8ff],[20,0xaf86ff]]){let o=new T.Mesh(new T.TorusGeometry(r,.18,6,64),mat(c,true));o.material.fog=false;if(r>15)o.rotation.x=1.34;planet.add(o)}
for(let side of [-1,1]){
for(let i=0;i<40;i++){let z=8-i*4.6,x=side*(16+rand()*27),h=3+rand()*13,r=4+rand()*6
let rock=tube(scene,x,h*.32,z,r,h,rand()>.5?0x4e32a3:0x3e3cbb,.13,5,.12);rock.rotation.z=rand()*.6-.3
}
for(let i=0;i<26;i++){let x=side*(7.5+rand()*4),z=-i*6.7,p=group(scene,x,0,z)
orb(p,0,.08,0,2,.7,1.4,0x402077,.07)
for(let j=-1;j<=1;j++){let h=1+rand()*4;let a=group(p,j*.66,0,0);a.rotation.z=-j*.35;tube(a,0,h/2,0,.48,h,j?0x8034ef:0x1678f9,.045,5,.92);tube(a,0,h+.45,0,.46,.9,j?0xf259ff:0x58faff,.025,5,.01)}
}
for(let i=0;i<68;i++){let x=side*(rand()*15+1.5),z=-rand()*160,r=.18+rand()*1.6;orb(scene,x,.012,z,r,.018,r*.83,0x39257c,0,true);orb(scene,x,.024,z+.14*r,r*.83,.016,r*.64,0x573396,0,true)}
for(let i=0;i<42;i++){let z=-i*4;box(scene,side*5.9,.04,z,.14,.05,2.3,0x77eaff,0,true)}
}

let bore=group(),steel=[0x140c38,0x281b66,0x443096,0x25205a]
for(let i=0;i<32;i++){let a=i*Math.PI/16,p=group(bore);p.rotation.z=a;box(p,0,2.67,7,.56,.28,18,steel[i%4],.018,true);box(p,0,3.65,-2,1,2.25,.25,steel[i%4],.035,true);if(i%2===0)box(p,0,2.51,7,.09,.05,18,0x686cff,0,true)}
for(let z of [-1.8,1,5,9,13]){let m=new T.Mesh(new T.TorusGeometry(2.51,.055,6,48),mat(z<0?0x4cfaff:ink,true));bore.add(m);m.position.z=z}
bore.position.y=3.5
let bullet=group(),body=group(bullet);body.rotation.x=-Math.PI/2
for(let [a,h,r,c,k] of [[0,1.03,.43,0x469bff,1],[.73,.48,.43,0x70eeff,.73],[1.11,.31,.315,0xffb221,.05],[-.49,.12,.455,0x5f29fe,1],[-.34,.055,.444,0x55ffff,1],[-.57,.06,.38,0x99caff,1],[-.612,.035,.235,0x4324be,1],[-.64,.03,.17,0x45ffff,1]])tube(body,0,a,0,r,h,c,.016,24,k)
let trails=group(bullet);for(let i=0;i<6;i++){let p=group(trails);p.rotation.z=i*Math.PI/3;let a=tube(p,0,.35,1,.055,1.9,i%2?0xeb31ff:0x33ffff,0,5,.01,true);a.rotation.x=Math.PI/2}
let man=group(),alien=group(man),lime=0xb1fa27,pink=0xff2288
let hide=orb(alien,0,2.96,0,1.68,1.92,1.1,lime,.083)
let eyeGroup=group(alien,0,3.62,.88)
orb(eyeGroup,0,0,0,1.09,.86,.44,cream,.08,true);orb(eyeGroup,0,0,.38,.55,.59,.23,pink,.045,true);orb(eyeGroup,0,0,.58,.19,.44,.075,ink,.02,true);orb(eyeGroup,-.17,.25,.67,.115,.115,.04,0xffffff,0,true)
orb(alien,0,2.12,.99,1.06,.52,.22,ink,.025,true)
for(let j=-2;j<=2;j++)for(let s of [-1,1])tube(alien,j*.37,2.12+s*(.32-j*j*.032),1.2,.17,.38-j*j*.025,0xffffff,.013,5,.02,true).rotation.z=s>0?Math.PI:0
for(let j of [-1,1]){
let horn=group(alien,j*1.11,4.06,0);horn.rotation.z=-j*.51;tube(horn,0,.61,0,.43,1.7,0xff38b8,.06,7,.02)
orb(alien,j*.81,.86,0,.51,.91,.54,lime,.065);orb(alien,j*.93,.42,.27,.73,.36,.79,0x7620d3,.055)
orb(alien,j*1.62,2.76,0,.45,1.05,.5,lime,.057).rotation.z=j*.39
for(let k=-1;k<=1;k++)tube(alien,j*2+k*.22,1.7,.21,.15,.69,0xff72da,.03,5,.01).rotation.z=Math.PI+k*.23
box(alien,j*.58,4.23,1.24,1.33,.22,.21,ink,.01).rotation.z=j*.35
}
let shadow=orb(scene,0,.04,0,2,.025,.92,0x271356,0,true)
let serial=0
function astronaut(){
let type=serial++%5,suit=[0xf5faff,0xffc525,0x2bf4b7,0xfa69ee,0x81aaff][type]
let p=group()
for(let j of [-1,1]){
box(p,j*.34,.74,0,.55,1.37,.67,0xd7e5ff,.044);box(p,j*.35,.26,.08,.63,.45,.9,suit,.04)
let arm=group(p,j*.77,2.3,0);arm.rotation.z=j*(j>0?2.55:.42);orb(arm,0,-.48,0,.28,.75,.34,0xeefaff,.048);orb(arm,0,-1.13,0,.29,.32,.31,suit,.04)
}
box(p,0,1.94,0,1.26,1.53,.93,suit,.06);box(p,0,1.94,.51,.87,.57,.15,0x2040ab,.028)
box(p,0,2.04,.6,.6,.14,.04,0x4bffff,0,true)
orb(p,0,3.36,0,1.06,1.03,.97,suit,.065);orb(p,0,3.33,.5,.93,.71,.62,0x101953,.05,true)
for(let j of [-1,1])orb(p,j*.31,3.3,1.1,.087,.21,.05,0x51ffff,0,true)
orb(p,-.48,3.72,.96,.21,.085,.04,0xb0eaff,0,true).rotation.z=.4
for(let j of [-1,1]){
if(type===1)tube(p,j*.63,4.14,0,.35,.81,suit,.034,4,.02).rotation.z=-j*.24
if(type===2||type===4)orb(p,j*.98,3.33,0,.23,.43,.42,suit,.044)
if(type===3)box(p,j*.41,3.23,1.13,.31,.058,.04,0xff9bcb,0,true)
}
if(type===4||type===3){box(p,.72,4.24,0,.08,.94,.09,ink,0);orb(p,.72,4.74,0,.15,.15,.15,suit,.02,true)}
if(type===2)box(p,0,3.29,1.13,1.17,.16,.07,0x23ffdb,.015,true)
if(type===0)box(p,0,4.09,.55,1.68,.14,.53,0x407aff,.028)
let heart=group(p,0,5.03,0);box(heart,0,-.07,0,.54,.54,.11,0x54ffff,.047,true).rotation.z=.785
for(let s of [-1,1])orb(heart,s*.19,.1,0,.24,.24,.09,0x54ffff,.03,true)
let shade=orb(scene,0,.045,0,1.2,.025,.65,0x26104e,0,true)
let pack=group(p),jets=[],lights=[]
box(pack,0,2,-.65,1.9,1.65,.65,0x662aff,.06)
for(let j of [-1,1]){
tube(pack,j*1.06,2.05,-.47,.31,1.53,0xff832f,.046,8)
tube(pack,j*1.06,1.35,-.47,.38,.42,0x25175c,.034,8,.71)
lights.push(orb(pack,j*1.06,2.92,-.47,.27,.24,.27,0xffdd31,.03,true))
let jet=group(pack,j*1.06,1.2,-.47)
for(let [r,h,c] of [[.29,1.58,0xff4a2c],[.19,1.08,0xfffb68]])tube(jet,0,-h/2,r===.19?.15:0,r,h,c,0,7,.01,true).rotation.z=Math.PI
jets.push(jet)
}
p.userData={shade,pack,jets,lights}

return p}

let spark=group()
for(let i=0;i<17;i++){let p=group(spark);p.rotation.z=i*2*Math.PI/17;let a=tube(p,0,1,0,.16,1.6+rand(),i%2?0xff6421:0xffe632,.025,4,.001,true)}
let crew=Array.from({length:18},astronaut),marker=group(man)
for(let s of [-1,1])box(marker,s*.26,5.96,0,.84,.24,.16,0xff3368,.055,true).rotation.z=s*.68
let wings=group(alien),stalks=group(alien)
for(let j of [-1,1]){
for(let i=0;i<3;i++){let w=tube(wings,j*(2.04+i*.16),2.8+i*.54,-.6,.55,2.65, i===1?0x9d37fc:0xf834ba,.058,4,.01);w.rotation.z=-j*(1.8-i*.37)}
let a=group(stalks,j*1.18,4.19,.35);a.rotation.z=-j*.66;tube(a,0,.79,0,.135,1.65,0xa53df5,.04);orb(a,0,1.58,0,.54,.54,.48,cream,.06,true);orb(a,0,1.58,.4,.24,.31,.16,ink,.016,true)
}
let colors=[lime,0xff388a,0xff8532,0x40ffa5,0xf238ef]

const titan=group(man),armor=0x41159e,hot=0xff174d,bone=0xffecbd
let jaw=group(titan,0,2.9,1.7),claws=[]
orb(titan,0,4.8,-.65,5,5.7,3.15,armor,.17)
orb(titan,0,5.4,.48,4.34,4.57,2.48,0x190a39,.12)
orb(jaw,0,-.56,.17,3.45,1.78,1.17,ink,.1)
for(let i=-5;i<=5;i++){
let q=i*.54
for(let j of [-1,1]){
let h=.76+.68*Math.abs(Math.sin(i*2.4))+(Math.abs(i)===4?.74:0)
tube(jaw,q,j*(1.27-.018*i*i)-.57,1.32-.022*i*i,.31,h,bone,.036,6,.01,true).rotation.z=(j>0?Math.PI:0)+i*.049*j
}}
let core=group(titan,0,5.14,3.09)
orb(core,0,0,0,1.94,1.77,.64,hot,.11,true)
orb(core,0,0,.48,1.55,1.45,.48,0xff9724,.055,true)
orb(core,0,0,.84,1.1,1.12,.25,0xfff382,0,true)
orb(core,0,0,1.06,.32,1.17,.09,ink,.024,true)
orb(core,-.38,.49,1.16,.23,.23,.04,0xffffff,0,true)
for(let side of [-1,1]){
for(let i=0;i<3;i++){
let spike=group(titan,side*(1.26+i*1.17),8.3-i*.8,-.75)
spike.rotation.z=-side*(.17+i*.43)
tube(spike,0,1.68,0,1.24,4.7,0x591ed1,.1,6,.26)
tube(spike,0,4.68,0,.38,1.86,0xff3387,.052,6,.015,true).rotation.z=side*.3
let eye=group(titan,side*(2.44+i*.28),7.51-i*.94,2.09-i*.09);eye.rotation.z=side*.37
orb(eye,0,0,0,.87,.37,.31,hot,.075,true);orb(eye,0,0,.31,.16,.29,.07,cream,0,true)
}
box(titan,side*1.9,7.25,2.88,4.48,.62,.71,armor,.08).rotation.z=side*.42
let hand=group(titan,side*5.34,3.58,1);claws.push(hand)
orb(hand,0,0,0,1.63,2.15,1.75,0x7221f7,.125)
for(let i=-1;i<=1;i++){let talon=group(hand,i*.82,-1.55,1.1);talon.rotation.z=-side*.32
tube(talon,0,-.68,0,.51,2.61,0xff4e8a,.054,6,.015).rotation.z=Math.PI}
for(let i=0;i<4;i++)tube(titan,side*(4.2+i*.79),6.11-i*.86,-1.8,.92,5.3,0x892bfc,.115,5,.015).rotation.z=-side*(.9+i*.21)
}
let hp=3
let spires=[]
for(let i=0;i<7;i++){
let side=i%2?1:-1,p=group(scene,side*5.47,0,-19-i*21),h=3.4+i%3*.71
p.rotation.z=side*.17
tube(p,0,h/2,0,.68,h,0x9122ed,.07,5,.87)
tube(p,0,h+.88,0,.6,1.76,0xff52cc,.05,5,.01,true)
spires.push({p,h,side})}
function setStage(){
titan.visible=level===15;alien.visible=marker.visible=!titan.visible
$('boss').hidden=!titan.visible
$('boss').textContent='DREADMAW  '+ '◆'.repeat(hp)+'◇'.repeat(3-hp)
for(let {p} of spires)p.visible=-p.position.z<dist-18
}
function hazards(){
for(let {p,h,side} of spires)if(p.visible){
let r=y<h?.7:Math.max(0,.63*(1-(y-h)/1.76))
if(y<h+2&&Math.hypot(x-side*(5.47-y*.17),z-p.position.z)<r+.37){change('crash');return}
}
}

let mode='ready',level=1,x=0,y=3.5,z=0,vx=0,vy=0,time=0,finish=0,dist=0,keys={},drag=null,tx=0,last=0
let speed,elapsed,waves,dodge,baseX
function layout(){
wings.visible=level===2||level>=4;stalks.visible=level>=3
waves=Math.min(6,2+Math.floor((level-1)/2));speed=14.5+Math.min(level,10)*.69
dist=26+21*(waves-1)+37;setStage();elapsed=0;dodge=null;baseX=level%2?-.65:.65
crew.forEach((p,i)=>{
let row=Math.floor(i/3),lane=i%3,u=p.userData
p.visible=row<waves;u.shade.visible=p.visible;u.pack.visible=level>=6
p.position.set(0,0,-26-row*21);p.rotation.z=0
u.row=row;u.lane=lane;u.side=(row+level)%2?1:-1
u.phase=level*.72+row*1.7+lane*2.3
u.boost=level>=6&&(lane===1||level>=8&&lane===2)
})
man.position.set(baseX,0,-dist);man.rotation.set(0,0,0);hide.material=mat(colors[(level-1)%5]);alien.scale.set(1+(level%2)*.08,1,1)}
function floatCrew(p,dz){
let {lane,side,phase,boost,jets,lights,shade}=p.userData
let beat=elapsed*(.84+.033*level)+phase
let eta=dz/speed,warning=boost&&eta<1.41&&eta>.81
let pulse=boost?clamp((.81-eta)/.42,0,1):0,thrust=boost&&eta<.81&&eta>.39
let glide=pulse*pulse*(3-2*pulse)
let lateral=lane===1?(-.91+1.07*Math.sin(beat)+1.55*(1-glide)*(boost?1:0)):lane===0?-4.35+.48*Math.sin(beat):5.34+.42*Math.sin(beat)-.26*glide
p.position.x=side*(lateral+(level>=11?(lane===1?-.54:lane===2?.35:0):0))
p.position.y=.28+(lane===1?1.19:1.62)*(1+Math.sin(beat*1.29))+(boost?1.86*glide:0)
p.rotation.z=.14*Math.sin(beat+.5)+side*(thrust?.23:0)
shade.position.set(p.position.x,.045,p.position.z);shade.scale.x=1.18-p.position.y*.1
for(let j of jets){j.visible=thrust;j.scale.y=.92+.21*Math.sin(elapsed*52)}
for(let lamp of lights)lamp.material=mat(warning&&Math.sin(34*elapsed)>0?0xffffff:warning?0xff2550:thrust?0xfffd4c:0xff9021,true)
return warning
}
function evade(){
if(level===15){tx=Math.sin(elapsed*(1.6+.24*(3-hp)))*1.52;man.position.x=tx;return}
let left=(z+dist-1.42)/speed
if(!dodge){
tx=baseX+.52*Math.sin(elapsed*2.4)
let predicted=x+vx*.16
if(left<1.52&&left>.86&&Math.abs(predicted-tx)<2.5&&y<6.1){
let sign=predicted>=tx?-1:1
if(Math.abs(tx+sign*2.7)>4.2)sign=-sign
dodge={at:elapsed,from:tx,to:clamp(tx+sign*(2.36+level*.126),-4.25,4.25)}
}}
if(dodge){
let t=clamp((elapsed-dodge.at-.13)/.46,0,1),arc=Math.sin(t*Math.PI)
tx=T.MathUtils.lerp(dodge.from,dodge.to,t*t*(3-2*t))
man.position.y=arc*(.48+level*.049);man.rotation.z=-Math.sign(dodge.to-dodge.from)*arc*.18
}
man.position.x=tx
}


layout()
function change(m){
mode=m;$('panel').hidden=$('title').hidden=m==='fly';$('playing').hidden=m!=='fly'
$('title').textContent=({pause:'PAUSED',save:'CREW IN PATH!',miss:'MISSED!',crash:'SHATTERED!',wound:'DIRECT HIT!',hit:level===15?'VICTORY!':'POW!'})[m]||'SLUGSHOT'
$('fire').textContent=m==='hit'?({5:'LEVEL 6 · JETPACKS',14:'FACE DREADMAW',15:'PLAY AGAIN'}[level]||'NEXT SHOT'):m==='pause'?'RESUME':m==='wound'?'FIRE AGAIN':'RETRY'
$('tip').textContent=m==='hit'?({5:'Flashing lights warn you before a jetpack boost.',14:'Strike the giant golden eye three times.',15:'Dreadmaw defeated · All 15 levels cleared'}[level]||'Space or tap to continue'):({save:'Shot stopped. Steer around the astronauts.',crash:'Keep clear of the pink crystal tips.',miss:level===15?'Aim for the golden eye.':'Track the monster under the pink marker.',wound:hp+' more '+(hp===1?'hit':'hits')+' to defeat Dreadmaw.'}[m]||'Space or tap to continue')
if(m==='fly')$('warning').textContent=''
if(['miss','hit','wound'].includes(m))finish=time}
function start(){if(mode==='fly')return;if(mode!=='pause'){if(mode==='hit'){level=level%15+1;hp=3}layout();z=10;x=vx=vy=0;y=3.5;drag=null;tx=0}change('fly');$('hud').textContent='SHOT '+level+' / 15'}
$('fire').onclick=start;$('pause').onclick=()=>change('pause')
window.onkeydown=e=>{keys[e.code]=true;if(e.repeat)return;if(e.code==='Space'){e.preventDefault();start()}if(['Escape','KeyP'].includes(e.code)){if(mode==='fly')change('pause');else if(mode==='pause')start()}}
window.onkeyup=e=>keys[e.code]=false;window.onblur=()=>{keys={};drag=null;if(mode==='fly')change('pause')}
let canvas=renderer.domElement
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,x,y,x,y]}
canvas.onpointermove=e=>{if(drag){drag[4]=drag[2]+(e.clientX-drag[0])*12/Math.min(innerWidth,innerHeight);drag[5]=drag[3]-(e.clientY-drag[1])*12/Math.min(innerWidth,innerHeight)}}
canvas.onpointerup=canvas.onpointercancel=()=>drag=null
const clamp=T.MathUtils.clamp
function frame(now){let dt=Math.min(.05,(now-last)/1000);last=now;if(mode!=='pause')time+=dt
let menu=mode==='ready'
if(mode==='fly'){
elapsed+=dt;z-=dt*speed
let dx=+(keys.ArrowRight||keys.KeyD||0)-(keys.ArrowLeft||keys.KeyA||0),dy=+(keys.ArrowUp||keys.KeyW||0)-(keys.ArrowDown||keys.KeyS||0)
if(drag){dx=clamp((drag[4]-x)*1.75,-1,1);dy=clamp((drag[5]-y)*1.75,-1,1)}
let k=1-Math.exp(-dt*14)
vx+=(dx*7.3-vx)*k;vy+=(dy*7.3-vy)*k
if(z<-4.8){x=clamp(x+vx*dt,-5,5);y=clamp(y+vy*dt,.6,7.2)}
evade()
let warning=false
for(let p of crew)if(p.visible){
let dz=z-p.position.z
warning=floatCrew(p,dz)||warning
let a=p.rotation.z,dx=x-p.position.x,dy=y-p.position.y
let u=dx*Math.cos(a)+dy*Math.sin(a),v=dy*Math.cos(a)-dx*Math.sin(a)
let head=Math.hypot(u,v-3.36)<1.46
let body=Math.abs(u)<(v<1.07?1.09:p.userData.pack.visible?1.71:1.39)&&v>-.39&&v<2.98
let hand=u>1&&u<1.91&&v>2&&v<3.88
if(dz<2.15&&dz>-.65&&(head||body||hand))change('save')
if(dz<-.65){p.visible=false;p.userData.shade.visible=false}
}
$('warning').textContent=warning?'JETPACK IGNITION':dodge&&elapsed-dodge.at<.6?'DODGE!':''

if(mode==='fly')hazards()
if(mode==='fly'&&level===15&&z<=-dist+4.27){
if(Math.hypot(x-tx,y-5.14)<1.94){hp--;change(hp?'wound':'hit')}else change('miss')
}else if(mode==='fly'&&z<=-dist+1.42)change((Math.abs(x-tx)<(y<1.55?1.65:2.07)&&y<4.82)||(Math.abs(x-tx)<1.85&&y>4.26&&y<5.04)?'hit':'miss')
$('fill').style.width=clamp((10-z)/(dist+10)*100,0,100)+'%'
}
let e=time-finish
wings.rotation.x=.34*Math.sin(time*7);alien.position.y=.11*Math.sin(time*3);marker.position.y=.17*Math.sin(time*4);if(mode==='hit'){man.rotation.x=-Math.min(1.5,e*4);man.position.z=-dist-Math.min(3,e*6)}
jaw.position.y=2.87+.19*Math.sin(time*5)
claws.forEach((h,i)=>h.position.y=3.5+.61*Math.sin(time*3+i*3))
core.rotation.z=.11*Math.sin(time*2)
bullet.visible=mode!=='hit'&&mode!=='wound';bullet.position.set(x,y,z);bullet.rotation.set(vy*.023,-vx*.023,time*1.3);trails.visible=mode==='fly';trails.scale.z=.73+Math.sin(time*46)*.09
cam.position.set(x,y+1.19,z+4.42);cam.rotation.set(-.022,0,-vx*.006);sky.position.z=z
if(menu){cam.position.set(0,4.58,4.45);bullet.position.set(0,3.5+.04*Math.sin(time*2),0);bullet.rotation.set(.1,-.36,time*.4);bore.position.z=3.75;man.position.set(-3.1,0,-11.5);crew.forEach((p,i)=>{p.visible=i===0;p.position.set(3.45,.35+.29*Math.sin(time*1.6),-12.5);p.rotation.z=.09*Math.sin(time*1.2);p.userData.shade.visible=i===0;p.userData.shade.position.set(3.45,.045,-12.5)})}else bore.position.z=0
if(mode==='fly'||mode==='pause')$('dot').style.top=(50+50*(1.19/Math.max(4.42,4.42+Math.min(dist+z,...crew.filter(p=>p.visible&&p.position.z<z).map(p=>z-p.position.z)))-.022)/Math.tan(cam.fov*Math.PI/360))+'%'
if(level===15){
let pull=clamp(1-(z+dist-4.27)/29,0,1)
cam.position.z+=pull*7.4;cam.position.y+=pull*2.25
$('dot').style.top=(50+50*((1.19+pull*2.25)/Math.max(4,cam.position.z+dist-4.27)-.022)/Math.tan(cam.fov*Math.PI/360))+'%'
}
shadow.position.set(man.position.x,.025,man.position.z)
spark.visible=(mode==='hit'||mode==='wound')&&e<.44
if(spark.visible){spark.position.set(x,y,z-.25);spark.scale.setScalar(.35+e*3.5);spark.rotation.z=e}
renderer.render(scene,cam);requestAnimationFrame(frame)}
requestAnimationFrame(frame)
