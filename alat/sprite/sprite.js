import * as X from './model.js';
import {NAMA,buatMonster} from './monster.js';
import * as B from './benda.js';
import * as P from './pahlawan.js';
const {T,M,F,m,bola,sil,kps,batang,bonyok,U,pilih}=X;
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0,0);
const daftar=[];
// kotak = [kiri, atas, lebar, tinggi] dalam satuan game (48 = satu petak), titik asal di pijakan benda.
function foto(nama,obj,kotak,{f=2.2,miring=38,bayang=true,lapis}={}){
 const [l,t,w,h]=kotak,s=new T.Scene();s.add(new T.HemisphereLight(0xd6e6ff,0x6a7048,1.4));
 const d=new T.DirectionalLight(0xffe2ae,2.35);d.position.set(-6,10,5);s.add(d);
 const rim=new T.DirectionalLight(0x9fd0ff,.8);rim.position.set(5,3,-5);s.add(rim);
 s.add(obj);
 if(bayang){d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-9,right:9,top:9,bottom:-9,far:40});d.shadow.radius=5;d.shadow.normalBias=.03;
  obj.traverse(q=>{if(q.isMesh)q.receiveShadow=true});const p=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.28,color:0x0c2418}));p.rotation.x=-Math.PI/2;p.receiveShadow=true;s.add(p)}
 if(lapis!==undefined){const kosong=new T.MeshBasicMaterial({colorWrite:false});
  const jalan=(q,n)=>{n=q.userData.lapis||n;if(q.isMesh){const tampil=(n||'badan')===lapis;
     // lapisan tambahan tidak boleh melubangi lapisan lain
     const pilihan=['dasi','topi','kacamata','ransel'];
     if(!tampil){if(pilihan.includes(n)){q.visible=false;return}q.material=kosong;q.renderOrder=-1}}
    [...q.children].forEach(c=>jalan(c,n))};jalan(obj,'')}
 const e=miring*Math.PI/180,cam=new T.OrthographicCamera(l/48,(l+w)/48,-t/48,-(t+h)/48,.1,80);
 cam.position.set(0,Math.sin(e)*30,Math.cos(e)*30);cam.lookAt(0,0,0);
 const W=Math.round(w*f),H=Math.round(h*f);R.setPixelRatio(1);R.setSize(W,H);R.render(s,cam);
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(R.domElement,0,0);
 // pangkas bagian kosong
 const px=g.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(px[(y*W+x)*4+3]>4){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1)}
 if(x1<=x0)return;daftar.push({nama,c,x0,y0,sw:x1-x0,sh:y1-y0,dx:l+x0/f,dy:t+y0/f,dw:(x1-x0)/f,dh:(y1-y0)/f})}
const grup=(...a)=>{const g=new T.Group();g.add(...a);return g};
const dalam=fn=>{const g=new T.Group();fn(g);return g};

/* ---------- tokoh ---------- */
const hex=s=>parseInt(s,16);
const ARAH={0:0,1:Math.PI,3:Math.PI/2},KOTAK=[-36,-82,72,96],KOTAK_P=[-48,-98,96,114];
const miringkan=g=>{const h=new T.Group();h.add(g);h.rotation.x=-.2;h.scale.setScalar(.68);return h};
function pose(o,arah){const g=X.orang(o);g.rotation.y=ARAH[arah];return miringkan(g)}
const AYUN=[0,.13,-.13];
const snap=(nama,o,arah,fr,lapis,pakai)=>{const g=P.pahlawan({...o,ayun:AYUN[fr]});if(pakai)pakai(g);g.rotation.y=ARAH[arah];foto(nama,miringkan(g),KOTAK_P,{f:2.6,bayang:false,lapis})};
const WARNA_JUBAH=[...new Set([...Object.values(P.SET).map(s=>s.jubah.toString(16).padStart(6,'0')),'3f7fd0','2f9e5b','ffd23f','7a3fae'])];
for(const arah of [0,1,3])for(const fr of [0,1,2]){const k=`.${arah}.${fr}`,dasar={...P.HERO.sinta,set:'hutan'};
 for(const [n,o] of Object.entries(P.HERO))for(const set of Object.keys(P.SET))snap(`t.${n}.${set}${k}`,{...o,set},arah,fr,'badan');
 // jubah: dua bentuk (dengan dan tanpa lubang untuk rambut ekor), tanpa bawaan di punggung
 for(const w of WARNA_JUBAH)for(const [akhir,h] of [['','raka'],['.e','sinta']])snap('b.'+w+akhir+k,{...P.HERO[h],set:'kata',jubah:hex(w)},arah,fr,'baju');
 if(fr)continue;const i=`.${arah}`;
 for(const set of Object.keys(P.SET))snap(`h.r_${set}${i}`,dasar,arah,0,'topi',g=>{const t=new T.Group();t.userData.lapis='topi';P.tutupKepala(t,set);g.children.at(-1).add(t)});
 // topi toko memakai bentuk lama, dipasang di kepala pahlawan
 for(const [j,w] of [['pet',0x23a6b4],['petani',0xcfa468],['bunga',0xff8fb3],['mahkota',0xffd23f]])snap('h.'+j+i,dasar,arah,0,'topi',g=>{const lama=X.orang({kulit:0,rambut:0,baju:0,bawah:0,jenis:j,topi:w});const kepala=lama.children.find(c=>c.isGroup),t=new T.Group();t.userData.lapis='topi';t.add(...kepala.children.filter(c=>c.userData.lapis==='topi'));g.children.at(-1).add(t)});
 snap('k'+i,dasar,arah,0,'kacamata',g=>P.tambahan(g,'topeng'));
 snap('r'+i,dasar,arah,0,'ransel',g=>P.tambahan(g,'sayap'));
}
const WARGA={wira:{kulit:0xb57a50,rambut:0xeeeaf6,baju:0x2f7a48,bawah:0x9a6a34,jubah:true,kumis:0xeeeaf6,topi:0x9a6a34},
 tika:{kulit:0xc78a5c,rambut:0x251a30,baju:0x23aab4,bawah:0x2c4a8c,ekor:true},
 sari:{kulit:0xe0a274,rambut:0x5a3f96,baju:0xffd23f,bawah:0x23a6b4,jubah:true},
 ranti:{kulit:0xd8996a,rambut:0x3a2230,baju:0xfffaf0,bawah:0x23a6b4,jubah:true,kacamata:true},
 sekar:{kulit:0xd8996a,rambut:0x4a2a1c,baju:0xc0529a,bawah:0x5a3f96,jubah:true},
 empu:{kulit:0xb57a50,rambut:0xeeeade,baju:0x8f5a2c,bawah:0x4a3864,jubah:true,kumis:0xeeeade},
 ratna:{kulit:0xd8996a,rambut:0x3a2230,baju:0x5a9ee0,bawah:0x3a6aa0,jubah:true,kacamata:true},
 lurah:{kulit:0xc48a5e,rambut:0x251c34,baju:0xc4622e,bawah:0x4a3864,jubah:true,kumis:0x251c34,topi:0x2d2350},
 lala:{kulit:0xd8996a,rambut:0x6b3318,baju:0x8a4fc0,bawah:0x5a3f96,jubah:true,kacamata:true}};
for(const [n,o] of Object.entries(WARGA))for(const arah of [0,3])foto(`n.${n}.${arah}`,pose(o,arah),KOTAK,{f:3.4,bayang:false});

/* ---------- monster ---------- */
for(const raja of [false,true]){const n=raja?'raksasa':'pecahan';
 for(const bagian of ['bawah','atas']){const g=X.pecahan(raja);
  // anak pertama sampai sebelum grup kepala = badan bawah
  const kepala=g.children.find(q=>q.isGroup);g.children.slice().forEach(q=>{if(q.isSprite)g.remove(q)});kepala.children.slice().forEach(q=>{if(q.isSprite)kepala.remove(q)});
  if(bagian==='atas')g.children.slice().forEach(q=>{if(q!==kepala)g.remove(q)});else g.remove(kepala);
  const h=grup(g);h.rotation.x=-.16;h.scale.setScalar(.66);foto(`m.${n}.${bagian}`,h,[-40,-76,80,90],{f:raja?5.5:3.6,bayang:false})}}

for(const id of NAMA)for(const f of [0,1]){const h=grup(buatMonster(id,f));h.rotation.x=-.16;h.scale.setScalar(.9);foto(`m.${id}.${f}`,h,[-50,-84,100,98],{f:3,bayang:false})}
for(let v=0;v<3;v++)foto('rak'+v,B.rak(v*2),[-28,-90,56,94],{f:2.4,bayang:false});
foto('dinding',B.dinding(),[-26,-78,52,80],{f:2.4,bayang:false});
for(const [n,k] of [['kios',[-34,-76,70,92]],['lab',[-34,-62,70,76]],['papankata',[-34,-66,70,82]],['candi',[-34,-70,70,86]],['cermin',[-26,-66,52,78]],['meja',[-30,-40,60,56]],['halaman',[-18,-44,36,46]]])foto(n,B[n](),k,{bayang:n!=='halaman'});
foto('kabut',B.kabut(),[-36,-52,72,64],{bayang:false});

/* ---------- lingkungan ---------- */
for(let i=0;i<3;i++){const g=dalam(g=>X.pohon(g,0,0));g.children[0].scale.setScalar(1.08+i*.06);foto('pohon'+i,g,[-66,-124,150,150])}
foto('semak',dalam(g=>X.semak(g,0,0,1)),[-36,-52,80,72]);
for(let i=0;i<3;i++)foto('batu'+i,dalam(g=>X.batu(g,0,0,.17+i*.07)),[-28,-34,62,52]);
for(let i=0;i<4;i++){const w=[0x5fae45,0x71bf4c,0x8bd058,0x4f9c48][i];foto('rumput'+i,dalam(g=>{for(let j=0;j<8;j++){const q=m(g,X.helai,M(w),U(-.11,.11),0,U(-.08,.08),{r:[U(-.3,.3),U(0,6),U(-.3,.3)],s:[1,U(.13,.28),1],tanpaBayang:1})}}),[-16,-18,32,26],{bayang:false})}
[0xffffff,0xffd23f,0xff9ec4,0xc9a6ff].forEach((w,i)=>foto('bunga'+i,dalam(g=>{for(let j=0;j<3;j++)X.bunga(g,U(-.2,.2),U(-.16,.16),w)}),[-22,-22,44,34],{bayang:false}));
for(let i=0;i<2;i++){const g=dalam(g=>X.api(g,0,0));g.children[0].children.slice().forEach(q=>{if(q.isSprite)q.parent.remove(q);else if(q.geometry?.type==='ConeGeometry'){q.scale.y=i?1.18:.9;q.position.x=i?.03:-.02}});foto('api'+i,g,[-34,-52,70,68],{bayang:false})}
const peti=buka=>dalam(g=>{const k=M(0xa9622c),e=M(0xffd23f);m(g,new T.BoxGeometry(.66,.34,.46),k,0,.17,0,{o:.016});
 const tutup=new T.Group();tutup.position.set(0,.34,-.23);tutup.rotation.x=buka?-1.9:0;g.add(tutup);m(tutup,new T.CylinderGeometry(.23,.23,.68,24,1,false,0,Math.PI),M(0xc47a38),0,0,.23,{r:[0,0,Math.PI/2],o:.016});
 for(const x of [-.24,.24])m(g,new T.BoxGeometry(.07,.36,.48),e,x,.17,0);if(buka)m(g,new T.BoxGeometry(.58,.04,.38),M(0x3a1c0c),0,.34,0);else m(g,new T.BoxGeometry(.13,.15,.05),e,0,.3,.24,{o:.01})});
foto('peti0',peti(false),[-30,-46,60,60]);foto('peti1',peti(true),[-30,-52,60,66]);
foto('permata',dalam(g=>{m(g,new T.OctahedronGeometry(.28),M(0x52d8f0,{emissive:0x1a7a96}),0,.45,0,{s:[.8,1.25,.8],o:.018})}),[-22,-42,44,48],{bayang:false});
foto('papan',dalam(g=>{m(g,sil(.05,.06,.5,10),M(0x7a4a24),0,.25,0,{o:.012});m(g,new T.BoxGeometry(.8,.44,.08),M(0xd09a5c),0,.6,0,{o:.016});for(const y of [.68,.54])m(g,kps(.018,.46),M(0x7a4a24),0,y,.06,{r:[0,0,Math.PI/2]})}),[-30,-52,60,66]);
foto('jembatan',dalam(g=>{for(let i=0;i<4;i++)m(g,new T.BoxGeometry(1.02,.1,.23),M(i%2?0xb9804a:0xa9713f),0,.05,-.375+i*.25,{o:.012})}),[-28,-30,56,56],{bayang:false,miring:90});
foto('tiang',dalam(g=>{for(const z of [-.4,.4])m(g,sil(.065,.075,.5,10),M(0x7a4a24),0,.25,z,{o:.014});m(g,kps(.05,.86),M(0x8f5a30),0,.43,0,{r:[Math.PI/2,0,0],o:.012})}),[-12,-40,28,64]);
foto('pagar',dalam(g=>{m(g,sil(.09,.1,.66,10),M(0xb98345),0,.33,0,{o:.016});for(const y of [.24,.48])m(g,new T.BoxGeometry(1.02,.09,.07),M(0x9a6a35),0,y,0,{o:.012})}),[-28,-40,58,52]);

/* ---------- gedung ---------- */
// Muka depan di z=0. Ukuran dalam satuan game; tinggi dibagi cos(miring) supaya pas di layar.
const C=Math.cos(30*Math.PI/180),u=v=>v/48,ty=v=>v/48/C;
const balok=(g,x,y,w,h,d,mat,z=-d/2,o=.022)=>m(g,new T.BoxGeometry(w,h,d),mat,x,y+h/2,z,{o});
function atapPelana(g,w,y,t,d,warna,z=0){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2*.74,t);s.lineTo(w/2*.74,t);s.lineTo(w/2,0);s.closePath();
 const geo=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2});m(g,geo,M(warna),0,y,z-d,{o:.022})}
function jendela(g,x,y,w,h,bingkai=0x6b3a17){const r=w/2;const bentuk=(w,h,mat,z)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,Math.PI);s.closePath();m(g,new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),mat,x,y,z,{tanpaBayang:1})};
 bentuk(w+u(7),h+u(4),M(bingkai),-.02);bentuk(w,h,M(0xffd98a,{emissive:0x5a3a08}),.03);balok(g,x,y,u(3),h,.04,M(bingkai),.09,0)}
function pintu(g,x,w,h){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,Math.PI);s.closePath();m(g,new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}),M(0x2c1208),x,0,0,{tanpaBayang:1,o:.03})}
const GAYA={istana:[0xe9b98a,0x8a4a2a,0xa8432a,0xc98a1f],taman:[0xfde3ef,0xa7597f,0xb0428a,0xd96aa9],balai:[0xdcecfb,0x4f6f93,0x2f5a8a,0x4a8fd0],gedunglab:[0xe8eef2,0x56707a,0x1f9aa5,0xbfe9f2],gedungpasar:[0xf6e3bd,0xa7744a,0xb0552a,0xd9402f]};
for(const [nama,[tembok,alas,atap,atap2]] of Object.entries(GAYA)){const g=new T.Group(),W=u(270),H=ty(116);
 balok(g,0,0,W,H,1.4,M(tembok));balok(g,0,0,W+u(8),ty(12),1.5,M(alas),-.7);
 for(const x of [-u(104),u(104)])jendela(g,x,ty(28),u(32),ty(48));
 for(const x of [-u(63),u(63)]){m(g,sil(u(7),u(8),ty(80),16),M(0xfffaf0),x,ty(52),u(10),{o:.018});balok(g,x,ty(92),u(22),ty(7),u(20),M(0xfffaf0),u(10),.015)}
 pintu(g,0,u(92),ty(76));
 if(nama==='istana'){for(const [w,y,t,c] of [[300,114,20,atap],[236,134,20,atap2],[156,154,20,atap],[76,174,18,atap2]]){balok(g,0,ty(y),u(w),ty(t),1.5-(y-114)/90,M(c),-.6)}m(g,bola(u(8)),M(0xffd23f),0,ty(199),-.6,{o:.015})}
 else if(nama==='taman'){atapPelana(g,u(298),H,ty(56),1.4,atap,.12);for(let i=0;i<9;i++)m(g,bola(u(15)),M(i%2?atap2:0xfffaf0),u(-128+i*32),H+ty(2),.16,{s:[1,.8,.5],o:.016});for(const [x,y] of [[-74,30],[0,50],[74,30]]){for(let i=0;i<5;i++)m(g,bola(u(8)),M(0xfffaf0),u(x)+Math.cos(i*1.26)*u(10),H+ty(y)+Math.sin(i*1.26)*u(10),.24,{o:.012});m(g,bola(u(7)),M(0xffd23f),u(x),H+ty(y),.3)}}
 else if(nama==='balai'){m(g,bola(u(146),40,24,0,7,0,Math.PI/2),M(atap),0,H,-.75,{s:[1,.5,.55],o:.022});m(g,new T.TorusGeometry(u(19),u(4),12,32),M(0xc9a227),0,H+ty(34),.25,{s:[.85,1.2,1],o:.012});m(g,new T.CircleGeometry(u(18),32),M(0xdff4ff,{emissive:0x3a5a70}),0,H+ty(34),.24,{s:[.85,1.2,1]})}
 else if(nama==='gedunglab'){balok(g,0,H,u(296),ty(22),1.6,M(atap),-.65);m(g,bola(u(60),36,24,0,7,0,Math.PI/2),M(atap2,{emissive:0x14384a}),0,H+ty(20),-.6,{s:[1,.8,.8],o:.02});for(const [x,w] of [[-110,0x2f9e5b],[110,0xd9402f]]){m(g,new T.ConeGeometry(u(19),ty(34),24),M(w),u(x),H+ty(38),-.2,{o:.018});m(g,sil(u(6),u(6),ty(20),12),M(0xcfe3ea),u(x),H+ty(58),-.2,{o:.012})}}
 else{atapPelana(g,u(298),H+ty(6),ty(52),1.5,atap,.05);for(let i=0;i<9;i++){m(g,sil(u(17),u(17),.5,18,false),M(i%2?0xfffaf0:atap2),u(-128+i*32),H+ty(6),.06,{r:[Math.PI/2,0,0],s:[1,1,.75],o:.012})}m(g,sil(u(18),u(18),.1,28),M(0xffd23f),0,H+ty(40),.2,{r:[Math.PI/2,0,0],o:.015})}
 foto(nama,g,[-170,-226,350,262],{miring:30,f:1.9})}
{const g=new T.Group(),W=u(372),H=ty(108);balok(g,0,0,W,H,1.5,M(0xe8c9a0));balok(g,0,0,W+u(8),ty(14),1.6,M(0xa7744a),-.75);
 atapPelana(g,u(404),H,ty(48),1.6,0x4b2f7f,.14);const s=new T.Shape();s.moveTo(u(-70),0);s.lineTo(0,ty(72));s.lineTo(u(70),0);s.closePath();m(g,new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:true,bevelSize:.04,bevelThickness:.04}),M(0x6d4bab),0,H,-.24,{o:.022});
 m(g,sil(u(15),u(15),.1,28),M(0xffd23f),0,H+ty(28),.34,{r:[Math.PI/2,0,0],o:.015});
 for(const x of [-150,-100,100,150])jendela(g,u(x),ty(28),u(30),ty(50));
 for(const x of [-64,64]){m(g,sil(u(8),u(9),ty(86),16),M(0xfffaf0),u(x),ty(43),u(10),{o:.018})}
 pintu(g,0,u(96),ty(80));foto('gedung',g,[-212,-222,440,258],{miring:30,f:1.9})}
{const g=new T.Group(),W=u(132),H=ty(62);balok(g,0,0,W,H,1.2,M(0xf6e3bd));atapPelana(g,u(160),H,ty(50),1.4,0xd9402f,.14);
 for(const x of [-42,42])jendela(g,u(x),ty(18),u(24),ty(32));pintu(g,0,u(30),ty(46));foto('rumah',g,[-90,-160,190,192],{miring:30,f:2})}

/* ---------- gabung jadi satu lembar ---------- */
export function lembar(){
 daftar.sort((a,b)=>b.sh-a.sh);const LB=4096,jarak=2;let x=0,y=0,t=0;const peta={};
 for(const s of daftar){if(x+s.sw>LB){x=0;y+=t+jarak;t=0}s.X=x;s.Y=y;x+=s.sw+jarak;t=Math.max(t,s.sh)}
 const c=document.createElement('canvas');c.width=LB;c.height=y+t;const g=c.getContext('2d');
 const bl=v=>Math.round(v*10)/10;
 for(const s of daftar){g.drawImage(s.c,s.x0,s.y0,s.sw,s.sh,s.X,s.Y,s.sw,s.sh);peta[s.nama]=[s.X,s.Y,s.sw,s.sh,bl(s.dx),bl(s.dy),bl(s.dw),bl(s.dh)]}
 return {url:c.toDataURL('image/webp',.9),peta,ukuran:[c.width,c.height],jumlah:daftar.length}}
