// Model 3D yang dipakai untuk membuat sprite Hutan Angka. Semua bentuk dibuat sendiri.
import * as T from 'three';
let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647, U=(a,b)=>a+R()*(b-a), pilih=a=>a[Math.floor(R()*a.length)];
const grad=new T.DataTexture(new Uint8Array([120,150,196,226,246,255].flatMap(v=>[v,v,v,255])),6,1);grad.needsUpdate=true;grad.minFilter=grad.magFilter=T.LinearFilter;
const cache={};
const M=(c,o={})=>{const k=c+JSON.stringify(o);return cache[k]||(cache[k]=new T.MeshToonMaterial({color:c,gradientMap:grad,...o}))};
const F=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const tepi={};const garis=(w,c=0x2a1538)=>tepi[w+c]||(tepi[w+c]=(()=>{const m=new T.MeshBasicMaterial({color:c,side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normal*${w.toFixed(4)};`)};m.customProgramCacheKey=()=>'g'+w;return m})());
function m(p,geo,mat,x=0,y=0,z=0,o={}){const q=new T.Mesh(geo,mat);q.position.set(x,y,z);if(o.r)q.rotation.set(...o.r);if(o.s)q.scale.set(...o.s);q.castShadow=o.tanpaBayang?false:true;q.receiveShadow=!!o.terima;p.add(q);if(o.o){const g=new T.Mesh(geo,garis(o.o));q.add(g)}return q}
const bola=(r,a=28,b=20,...x)=>new T.SphereGeometry(r,a,b,...x), sil=(a,b,h,n=20,open=false)=>new T.CylinderGeometry(a,b,h,n,1,open), kps=(r,l)=>new T.CapsuleGeometry(r,l,6,14);
function batang(p,a,b,r,mat,o=.014){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),q=m(p,kps(r,d.length()),mat,0,0,0,{o});q.position.copy(A).addScaledVector(d,.5);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return q}
const tekRadial=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.35,'rgba(255,255,255,.4)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
function kilau(p,col,s,x,y,z,op=1){const q=new T.Sprite(new T.SpriteMaterial({map:tekRadial,color:col,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:op}));q.position.set(x,y,z);q.scale.set(s,s,1);p.add(q);return q}
function alas(p,r,x,z,op=.5){const q=new T.Mesh(new T.PlaneGeometry(r*2,r*2),new T.MeshBasicMaterial({map:tekRadial,color:0x0e2a1c,transparent:true,opacity:op,depthWrite:false}));q.rotation.x=-Math.PI/2;q.position.set(x,.02,z);p.add(q)}

/* ---------- batu, rumput, pohon ---------- */
function bonyok(r,det,k){const g=new T.IcosahedronGeometry(r,det),p=g.attributes.position,v=new T.Vector3(),a=U(0,9),b=U(0,9);
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();const f=1+k*(Math.sin(n.x*3.1+a)*Math.sin(n.y*2.7+b)+.5*Math.sin(n.z*5.3+a*2));v.multiplyScalar(f);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
// normal halus (bola) supaya gumpalan daun tampak lembut
const daunGeo=[0,1,2,3].map(()=>bonyok(1,4,.07));
function pohon(s,x,z){const g=new T.Group();g.position.set(x,0,z);const k=U(.9,1.2);g.scale.setScalar(k);g.rotation.y=U(0,6);
 m(g,sil(.13,.24,1.0,10),M(0x8a5534),0,.45,0,{o:.02,terima:1});
 const w=pilih([[0x1f7a58,0x36a064,0x74c96a],[0x24805a,0x3fa85c,0x8fd465],[0x1c6e5c,0x2f9468,0x5fbf75]]);
 const daun=(r,px,py,pz,c)=>m(g,pilih(daunGeo),M(c),px,py,pz,{s:[r,r*.86,r],o:.028,terima:1});
 daun(.72,0,1.2,0,w[0]);daun(.5,-.46,1.12,.22,w[0]);daun(.5,.48,1.15,.14,w[0]);daun(.56,.06,1.68,.04,w[1]);daun(.38,-.34,1.62,.22,w[1]);daun(.3,.1,2.04,.12,w[2]);s.add(g);}
function batu(s,x,z,r){const q=m(s,bonyok(r,1,.2),M(pilih([0xa9a4bd,0xbcb6c6,0x948fae]),{flatShading:false}),x,r*.35,z,{s:[1,.66,.9],r:[U(-.2,.2),U(0,6),U(-.2,.2)],o:.014,terima:1});m(s,bonyok(r*.62,3,.1),M(0x74b75a),x-r*.1,r*.72,z-r*.1,{s:[1,.22,1],tanpaBayang:!R()});}
const helai=(()=>{const g=new T.ConeGeometry(.032,1,5,4);g.translate(0,.5,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)+y*y*.22)}g.computeVertexNormals();return g})();
function rumput(s,titik){const n=titik.length*7,im=new T.InstancedMesh(helai,M(0xffffff),n),o=new T.Object3D(),c=new T.Color();let i=0;
 for(const [x,z] of titik){const w=pilih([0x5fae45,0x71bf4c,0x8bd058,0x4f9c48]);for(let j=0;j<7;j++){o.position.set(x+U(-.09,.09),0,z+U(-.09,.09));o.rotation.set(U(-.25,.25),U(0,6.3),U(-.25,.25));const t=U(.11,.25);o.scale.set(1,t,1);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c.set(w));i++}}
 im.receiveShadow=true;s.add(im)}
function bunga(s,x,z,w){const g=new T.Group();g.position.set(x,0,z);m(g,sil(.01,.01,.16,5),M(0x4f9c48),0,.08,0);for(let i=0;i<5;i++){const a=i*1.257;m(g,bola(.045,10,8),M(w),Math.cos(a)*.052,.17,Math.sin(a)*.052,{s:[1,.45,1]})}m(g,bola(.032,10,8),M(0xffb52e),0,.19,0);s.add(g)}
function semak(s,x,z,k=1){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(k);for(const [a,b,c,r,w] of [[-.18,.2,0,.25,0x2f8a52],[.2,.2,.02,.24,0x2f8a52],[0,.34,-.03,.3,0x49ac5a],[-.05,.22,.18,.22,0x49ac5a]])m(g,pilih(daunGeo),M(w),a,b,c,{s:[r,r*.9,r],o:.018,terima:1});for(let i=0;i<5;i++)m(g,bola(.035,10,8),M(0xff6f61),U(-.28,.28),U(.28,.52),U(.16,.3));s.add(g);}

/* ---------- karakter ---------- */
function mata(g,x,y,z,r){m(g,bola(r,16,12),F(0xffffff),x,y,z,{s:[.9,1.12,.5],tanpaBayang:1,o:.008});m(g,bola(r*.66,16,12),F(0x2a1538),x,y-r*.06,z+r*.38,{s:[.9,1.15,.45],tanpaBayang:1});m(g,bola(r*.2,8,8),F(0xffffff),x+r*.22,y+r*.3,z+r*.64,{tanpaBayang:1})}
export function orang(o){const g=new T.Group();const kulit=M(o.kulit),rambut=M(o.rambut),baju=M(o.baju),bawah=M(o.bawah);
 for(const k of [-1,1]){const a=k*(o.ayun||0),n=Math.max(0,a)*.5;batang(g,[k*.13,.46,0],[k*.14,.16+n,.01+a],.085,kulit);m(g,sil(.095,.095,.12),M(0xffffff),k*.14,.16+n,.01+a,{o:.012});m(g,bola(.115),M(0x2d2350),k*.14,.075+n,.06+a,{s:[1,.7,1.45],o:.014})}
 if(o.celana){for(const k of [-1,1])batang(g,[k*.12,.62,0],[k*.135,.42,k*(o.ayun||0)*.5],.12,bawah)}
 if(o.celana)m(g,sil(.25,.27,.14),bawah,0,.62,0,{o:.016});else if(o.jubah)m(g,sil(.24,.44,.62),bawah,0,.5,0,{o:.016,terima:1});else m(g,sil(.25,.39,.3),bawah,0,.52,0,{o:.016,terima:1});
 L('baju',m(g,sil(.21,.27,.42),baju,0,.84,0,{o:.016,terima:1}),m(g,bola(.215,28,14,0,7,0,1.6),baju,0,1.03,0,{o:.016}));
 m(g,sil(.262,.27,.07),M(0x4a3560),0,.66,0);
 if(o.dasi){L('dasi',m(g,new T.ConeGeometry(.075,.28,4),M(o.dasi),0,.91,.245,{r:[Math.PI-.14,0,0],s:[1,1,.35],o:.01}))}
 for(const k of [-1,1]){const a=k*(o.ayun||0);L('baju',batang(g,[k*.25,.98,0],[k*.34,.84,.03+a*.6],.083,baju));batang(g,[k*.35,.83,.03+a*.6],[k*.41,.62+Math.abs(a)*.3,.08+a*1.5],.055,kulit);m(g,bola(.078),kulit,k*.42,.58+Math.abs(a)*.35,.09+a*1.75,{o:.012})}
 const h=new T.Group();h.position.set(0,1.45,.02);h.rotation.x=-.16;g.add(h);
 m(h,bola(.41),kulit,0,0,0,{s:[1,.95,.94],o:.016,terima:1});
 m(h,bola(.445,36,24,0,7,0,1.25),rambut,0,.02,-.035,{r:[-.42,0,0],o:.014,terima:1});
 m(h,bola(.43,28,20,Math.PI,Math.PI,0,2.3),rambut,0,0,-.05,{o:.014});
 for(const [x,y,r,s] of [[-.2,.27,.17,.9],[.04,.31,.19,-.1],[.25,.25,.14,-.9]])m(h,bola(r),rambut,x,y,.22,{s:[1,.55,.75],r:[0,0,s*.5],o:.01});
 if(o.ekor){m(h,bola(.17),rambut,.3,-.02,-.33,{s:[.9,1,.9],o:.014});batang(h,[.34,-.08,-.34],[.52,-.42,-.28],.12,rambut)}
 mata(h,-.14,-.01,.355,.087);mata(h,.14,-.01,.355,.087);
 for(const k of [-1,1]){m(h,bola(.06,12,8),F(0xff7f8f,{transparent:true,opacity:.45}),k*.255,-.115,.285,{s:[1.2,.65,.3],tanpaBayang:1});m(h,kps(.012,.08),rambut,k*.14,.125,.38,{r:[0,0,Math.PI/2+k*.16],tanpaBayang:1})}
 if(o.kumis){for(const k of [-1,1])m(h,bola(.085),M(o.kumis),k*.075,-.15,.37,{s:[1.3,.6,.6],o:.01})}else m(h,new T.TorusGeometry(.065,.016,8,20,2.4),F(0x8c2f35),0,-.115,.37,{r:[0,0,-2.77],tanpaBayang:1});
 if(o.pita){const P0=h.children.length;for(const k of [-1,1])m(h,new T.ConeGeometry(.105,.22,16),M(o.pita),-.12+k*.11,.44,.08,{r:[0,0,k*Math.PI/2],s:[1,1,.55],o:.012});m(h,bola(.055),M(0xffd23f),-.12,.44,.1,{o:.008});L('topi',...h.children.slice(P0))}
 if(o.topi&&!o.jenis){m(h,sil(.5,.62,.07),M(o.topi),0,.3,-.04,{r:[-.25,0,0],o:.016});m(h,sil(.25,.34,.24),M(o.topi),0,.44,-.08,{r:[-.25,0,0],o:.016});m(h,sil(.335,.348,.06),M(0x5b3520),0,.37,-.063,{r:[-.25,0,0]})}
 const P1=h.children.length;
 if(o.jenis==='pet'){m(h,bola(.47,32,20,0,7,0,1.25),M(o.topi),0,.05,-.03,{r:[-.3,0,0],o:.016});m(h,sil(.27,.27,.05,24),M(o.topi),0,.23,.38,{s:[1,1,.8],r:[.08,0,0],o:.012})}
 else if(o.jenis==='petani'){m(h,new T.ConeGeometry(.66,.46,28),M(o.topi),0,.5,-.04,{r:[-.22,0,0],o:.016});m(h,new T.TorusGeometry(.34,.025,8,28),M(0x8a5a2b),0,.48,-.035,{r:[Math.PI/2-.22,0,0]})}
 else if(o.jenis==='mahkota'){m(h,sil(.27,.25,.13,20,true),M(o.topi,{side:T.DoubleSide}),0,.43,-.02,{r:[-.2,0,0],o:.012});for(let i=0;i<6;i++){const a=i*1.047;m(h,new T.ConeGeometry(.07,.18,10),M(o.topi),Math.sin(a)*.25,.57,-.02+Math.cos(a)*.25,{o:.01})}m(h,bola(.05),M(0xd9402f),0,.43,.26)}
 else if(o.jenis==='bunga'){for(let i=0;i<11;i++){const a=i*.571,x=Math.sin(a)*.36,z=Math.cos(a)*.36;m(h,bola(.085),M(i%2?0xffffff:0xff8fb3),x,.33+z*.16,z-.03,{s:[1,.7,1],o:.01});m(h,bola(.035),M(0xffd23f),x*1.08,.38+z*.16,z*1.08-.03)}}
 if(o.jenis)L('topi',...h.children.slice(P1));
 if(o.kacamata){const P2=h.children.length;for(const k of [-1,1])m(h,new T.TorusGeometry(.115,.017,10,28),M(0x2a1538),k*.14,-.012,.42);m(h,sil(.014,.014,.07,8),M(0x2a1538),0,.01,.44,{r:[0,0,Math.PI/2]});L('kacamata',...h.children.slice(P2))}
 if(o.ransel){L('ransel',m(g,new T.CapsuleGeometry(.17,.14,8,18),M(o.ransel),0,.86,-.31,{s:[1.15,1,.75],o:.016}),m(g,kps(.06,.16),M(0x8f2a22),0,.76,-.45,{r:[0,0,Math.PI/2],o:.01}));for(const k of [-1,1])L('ransel',batang(g,[k*.14,1.08,.14],[k*.17,.74,.22],.028,M(o.ransel),.008))}
 return g}
const L=(n,...q)=>q.forEach(a=>a.userData.lapis=n);
export function pecahan(raja){const g=new T.Group(),w=raja?0x8c3325:0xf0722c,w2=raja?0x5e1d18:0xb84a18,krim=M(0xffe7b0);
 const bawah=m(g,bonyok(.36,4,.04),M(w2),0,.28,0,{s:[1.12,.72,1],o:.018,terima:1});
 for(const k of [-1,1])m(g,bola(.12),M(w2),k*.22,.07,.12,{s:[1,.65,1.25],o:.014});
 m(g,kps(.055,.86),krim,0,.66,.05,{r:[0,0,Math.PI/2],o:.014});kilau(g,0xffd070,1.6,0,.66,.1,.35);
 const atas=new T.Group();atas.position.set(0,1.14,0);g.add(atas);
 m(atas,bonyok(.43,4,.035),M(w,{emissive:raja?0x24060a:0x3a1000}),0,0,0,{s:[1.12,.92,.98],o:.018,terima:1});
 for(const [x,y,t,r] of [[-.3,.36,.34,.5],[.04,.47,.4,0],[.34,.33,.3,-.6]])m(atas,new T.ConeGeometry(.13,t,20),M(w),x,y,-.02,{r:[0,0,r],o:.016});
 for(const k of [-1,1]){mata(atas,k*.16,.02,.39,.11);m(atas,kps(.03,.17),M(w2),k*.17,.17,.46,{r:[0,0,Math.PI/2+k*.18],o:.008})}
 m(atas,new T.TorusGeometry(.1,.022,8,20,2.6),F(0x3a0d10),0,-.14,.4,{r:[0,0,3.41],tanpaBayang:1});
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='900 104px Baloo, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.strokeStyle='#4a1408';x.strokeText(raja?'8':'4',64,70);x.fillStyle='#fff0c4';x.fillText(raja?'8':'4',64,70);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;m(g,new T.PlaneGeometry(.38,.38),new T.MeshBasicMaterial({map:t,transparent:true}),0,.3,.4,{tanpaBayang:1});
 for(let i=0;i<7;i++)kilau(g,raja?0xb25cff:0xff8a3d,U(.12,.26),U(-.7,.7),U(.2,1.7),U(-.2,.4),.75);
 return g}

export function api(s,x,z){const g=new T.Group();g.position.set(x,0,z);for(let i=0;i<7;i++){const a=i*.9;batu(g,Math.cos(a)*.36,Math.sin(a)*.3,.1)}for(const k of [-1,1])m(g,kps(.07,.46),M(0x7a4524),0,.1,0,{r:[0,k*.7,Math.PI/2],o:.014});
 for(const [r,h,y,c] of [[.2,.6,.38,0xff6a2a],[.13,.44,.33,0xffb02e],[.07,.26,.26,0xfff09a]])m(g,new T.ConeGeometry(r,h,14),F(c),0,y,y*.08,{tanpaBayang:1});kilau(g,0xff9a3a,2.4,0,.45,.15,.75);s.add(g)}

export {T,M,F,m,R,U,pilih,bola,sil,kps,batang,kilau,bonyok,daunGeo,pohon,batu,helai,bunga,semak};
