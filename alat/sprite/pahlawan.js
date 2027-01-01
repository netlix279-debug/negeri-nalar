// Tokoh pemain bergaya anime: 2 perempuan, 2 laki-laki, satu kostum per wilayah.
import {T,M,F,m,bola,sil,kps,batang} from './model.js';
export const HERO={
 sinta:{kulit:0xf3c6a2,rambut:0xff6fb5,mata:0xa13fc4,gaya:'ekor'},
 dara:{kulit:0xdc9f70,rambut:0x74462a,mata:0x2f9e5b,gaya:'bob'},
 raka:{kulit:0xf0bd95,rambut:0x31479c,mata:0x1f86d6,gaya:'tajam'},
 aji:{kulit:0xbd8057,rambut:0xd9432a,mata:0xd9821a,gaya:'jambul'}};
// baju, celana, sepatu, aksen, jubah bawaan
export const SET={
 hutan:{baju:0x3f9a45,bawah:0x5a3a24,sepatu:0x3f7a34,aksen:0xf3e6c4,jubah:0x2f6b34},
 dasar:{baju:0x5b3fa8,bawah:0x33236a,sepatu:0x5b3fa8,aksen:0xffc933,jubah:0x4a2f8c},
 pasar:{baju:0xf3dfb4,bawah:0x6a3d22,sepatu:0xc98a4a,aksen:0xd9402f,jubah:0xb0552a},
 alam:{baju:0x1fa8a8,bawah:0x24506a,sepatu:0x1fa8a8,aksen:0xffffff,jubah:0xf4f8ff},
 kata:{baju:0xe8609f,bawah:0x8c3a6e,sepatu:0xe8609f,aksen:0xfff7fb,jubah:0x7fcf7a},
 nusa:{baju:0x8c2430,bawah:0x2b2030,sepatu:0x8c2430,aksen:0xffc933,jubah:0x6a3a1c},
 balai:{baju:0xd8e6fb,bawah:0x4a5f9e,sepatu:0xd8e6fb,aksen:0x5fc6ff,jubah:0x8fb4ee}};
const lapis=(n,q)=>{q.userData.lapis=n;return q};
const grup=(g,n)=>{const h=new T.Group();if(n)h.userData.lapis=n;g.add(h);return h};
const kerucut=(g,mat,r,t,x,y,z,rx=0,rz=0)=>m(g,new T.ConeGeometry(r,t,12),mat,x,y,z,{r:[rx,0,rz],o:.012});
const kotak=(g,mat,w,h,d,x,y,z,r,o=.012)=>m(g,new T.BoxGeometry(w,h,d),mat,x,y,z,{r,o});
const emas=0xffd23f;

function mata(h,x,warna){const k=Math.sign(x);
 m(h,bola(.105,18,14),F(0xffffff),x,-.025,.345,{s:[.95,1.18,.5],tanpaBayang:1,o:.008});
 m(h,bola(.076,18,14),F(warna),x,-.04,.385,{s:[.95,1.25,.45],tanpaBayang:1});
 m(h,bola(.038,12,10),F(0x150d2b),x,-.048,.418,{s:[1,1.3,.4],tanpaBayang:1});
 m(h,bola(.027,8,8),F(0xffffff),x-.025,.005,.432,{tanpaBayang:1});m(h,bola(.013,8,8),F(0xffffff),x+.027,-.082,.428,{tanpaBayang:1});
 batang(h,[x-k*.085,.085,.42],[x+k*.095,.1,.385],.021,F(0x231a3d),0);
 batang(h,[x-k*.06,.18,.405],[x+k*.08,.2,.37],.011,F(0x231a3d),0)}

function rambutnya(h,o){const R=M(o.rambut);
 m(h,bola(.435,36,24,0,7,0,1.15),R,0,.035,-.055,{r:[-.52,0,0],o:.014});
 m(h,bola(.425,28,20,Math.PI,Math.PI,0,2.3),R,0,0,-.075,{o:.014});
 // poni runcing
 for(const [x,y,z,rz,t] of [[-.27,.22,.28,-.45,.26],[-.13,.27,.36,-.2,.24],[.03,.29,.38,.15,.28],[.18,.26,.34,.4,.22],[.3,.19,.24,.6,.25]])kerucut(h,R,.1,t,x,y,z,Math.PI-.25,rz);
 if(o.gaya==='tajam')for(const [x,y,z,rx,rz] of [[-.35,.25,-.05,0,1],[-.22,.43,0,0,.55],[0,.5,.02,.15,0],[.22,.44,0,0,-.55],[.37,.24,-.05,0,-1],[-.2,.3,-.32,-.9,.4],[.2,.3,-.32,-.9,-.4],[0,.12,-.45,-1.45,0],[-.3,-.1,-.34,-1.9,.6],[.3,-.1,-.34,-1.9,-.6]])kerucut(h,R,.14,.34,x,y,z,rx,rz);
 if(o.gaya==='jambul'){for(const [x,y,z,r] of [[-.17,.42,.02,.17],[0,.5,.06,.2],[.18,.43,0,.16],[.01,.42,-.2,.19]])m(h,bola(r),R,x,y,z,{o:.012});kerucut(h,R,.13,.32,.06,.68,.12,.2,-.5)}
 if(o.gaya==='ekor'){m(h,bola(.14),R,.27,.3,-.24,{o:.012});m(h,bola(.07),M(emas),.32,.36,-.14,{o:.01});
  batang(h,[.34,.28,-.28],[.56,0,-.3],.14,R);batang(h,[.56,0,-.3],[.53,-.48,-.24],.1,R);kerucut(h,R,.09,.22,.49,-.68,-.23,Math.PI,-.25);
  for(const k of [-1,1])batang(h,[k*.38,.05,.12],[k*.4,-.38,.14],.06,R)}
 if(o.gaya==='bob'){for(const k of [-1,1]){m(h,bola(.2),R,k*.33,-.18,-.04,{s:[.8,1.45,1.1],o:.012});kerucut(h,R,.1,.22,k*.4,-.43,.02,Math.PI,k*.5)}m(h,bola(.34),R,0,-.16,-.2,{s:[1.15,1,.8],o:.012});
  m(h,bola(.11),M(0xa8ef6a),.34,.36,.06,{s:[1.4,.55,.4],r:[0,0,.6],o:.01})}}

// penutup kepala khas wilayah (lapisan topi, diganti kalau anak memakai topi lain)
export function tutupKepala(h,set){const s=SET[set];
 if(set==='hutan'){m(h,new T.TorusGeometry(.415,.05,8,32),M(s.jubah),0,.2,-.02,{r:[Math.PI/2-.25,0,0],o:.01});m(h,bola(.14),M(0xffb13d),-.34,.4,.1,{s:[1.5,.5,.4],r:[0,0,-.7],o:.01})}
 if(set==='dasar'){m(h,sil(.58,.62,.05,28),M(s.jubah),0,.34,-.03,{r:[-.2,0,0],o:.014});m(h,new T.ConeGeometry(.33,.58,24),M(s.baju),0,.65,-.1,{r:[-.25,0,.12],o:.014});m(h,sil(.31,.335,.07,24),M(emas),0,.41,-.045,{r:[-.22,0,0]});m(h,new T.OctahedronGeometry(.08),M(emas),0,.5,.25,{s:[1,1,.4],o:.008})}
 if(set==='pasar'){m(h,bola(.465,32,18,0,7,0,1.05),M(s.aksen),0,.06,-.04,{r:[-.35,0,0],o:.014});for(const k of [-1,1])kerucut(h,M(s.aksen),.09,.3,.42+k*.03,.15+k*.07,-.26,0,-1.5-k*.4);for(const [x,y] of [[-.18,.44],[.08,.47],[.28,.37]])m(h,bola(.028),F(0xffffff),x,y,.15)}
 if(set==='alam'){m(h,new T.TorusGeometry(.43,.03,8,32),M(0x3a4a6a),0,.22,-.02,{r:[Math.PI/2-.3,0,0]});for(const k of [-1,1]){m(h,new T.TorusGeometry(.11,.035,10,20),M(0xb9d4e4),k*.14,.34,.37,{r:[-.5,0,0],o:.01});m(h,new T.CircleGeometry(.1,20),F(0x8ee7ff),k*.14,.34,.37,{r:[-.5,0,0]})}}
 if(set==='kata')for(let i=0;i<9;i++){const a=(i-4)*.42,x=Math.sin(a)*.36,z=Math.cos(a)*.3;m(h,bola(.08),M([0xffe45c,0xffffff,0xff8fc0,0xc9a6ff][i%4]),x,.34+z*.15,z,{s:[1,.75,1],o:.01});m(h,bola(.03),M(0xffb13d),x*1.08,.39+z*.15,z*1.12)}
 if(set==='nusa'){m(h,bola(.468,32,18,0,7,0,.98),M(0x5a2f1c),0,.05,-.04,{r:[-.35,0,0],o:.014});m(h,new T.TorusGeometry(.4,.028,8,32),M(emas),0,.24,0,{r:[Math.PI/2-.35,0,0]});kerucut(h,M(0x6a3a1c),.13,.34,.17,.56,-.05,0,-.45)}
 if(set==='balai'){m(h,new T.TorusGeometry(.43,.025,8,32),M(0xbfc9e0),0,.2,-.02,{r:[Math.PI/2-.3,0,0],o:.008});m(h,new T.OctahedronGeometry(.1),M(0x8ef0ff,{emissive:0x1a6a7a}),0,.37,.37,{s:[.8,1.3,.5],o:.01})}}

function bawaan(g,o,s,tangan){const [x,y,z]=tangan.kanan,set=o.set;
 if(set==='hutan'){batang(g,[x+.06,y-.4,z],[x+.2,y,z],.028,M(0x8a5a2b),.008);batang(g,[x+.2,y,z],[x+.06,y+.45,z],.028,M(0x8a5a2b),.008);batang(g,[x+.06,y-.4,z],[x+.06,y+.45,z],.006,M(0xfff3d6),0)}
 if(set==='dasar'){kotak(g,M(0xc0392b),.3,.24,.07,x+.02,y-.02,z+.1,[-.5,0,0]);kotak(g,M(0xfff8e6),.25,.2,.02,x+.02,y,z+.15,[-.5,0,0],0);kotak(g,M(0x6a3d22),.012,.2,.02,x+.02,y,z+.162,[-.5,0,0],0)}
 if(set==='pasar'){m(g,bola(.14),M(0xc99c62),x+.04,y-.15,z,{s:[1,.95,.9],o:.012});m(g,sil(.06,.09,.08),M(0x6a3d22),x+.04,y-.01,z,{o:.01});m(g,bola(.045),M(emas),x+.04,y-.15,z+.13,{s:[1,1,.4]});batang(g,[-.22,1.05,.2],[.24,.66,.27],.025,M(0x6a3d22),.006)}
 if(set==='alam'){m(g,new T.ConeGeometry(.14,.24,16),M(0x7be36a,{emissive:0x14400e}),x+.03,y-.1,z+.06,{o:.014});m(g,sil(.045,.045,.14),M(0xdff6ff),x+.03,y+.07,z+.06,{o:.01});m(g,bola(.04),F(0x9dff8a),x+.07,y+.24,z+.06)}
 if(set==='kata'){batang(g,[x,y-.15,z+.08],[x+.14,y+.3,z+.08],.018,M(0xc99a2e),.006);m(g,bola(.13),M(0xfff7fb),x+.17,y+.42,z+.08,{s:[.55,1.6,.25],r:[0,0,-.35],o:.012})}
 if(set==='nusa'){m(g,sil(.22,.22,.06,28),M(s.baju),x+.04,y,z+.1,{r:[Math.PI/2,0,0],o:.016});m(g,new T.TorusGeometry(.13,.028,8,24),M(emas),x+.04,y,z+.14);m(g,bola(.06),M(emas),x+.04,y,z+.14,{s:[1,1,.5]})}
 if(set==='balai'){m(g,sil(.2,.2,.05,28),M(0xbfc9e0),x+.05,y,z+.1,{r:[Math.PI/2,0,0],s:[1,1,1.25],o:.016});m(g,new T.CircleGeometry(.15,28),F(0xbfefff),x+.05,y,z+.135,{s:[1,1.25,1]});batang(g,[x,y-.04,z+.15],[x+.1,y+.14,z+.15],.012,F(0xffffff),0)}}

export function pahlawan(o){const g=new T.Group(),s=SET[o.set],kulit=M(o.kulit),baju=M(s.baju),bawah=M(s.bawah),aksen=M(s.aksen),sepatu=M(s.sepatu);
 const gadis=o.gaya==='ekor'||o.gaya==='bob';
 for(const k of [-1,1]){const a=k*(o.ayun||0),n=Math.max(0,a)*.5;batang(g,[k*.12,.6,0],[k*.14,.2+n,.01+a],.088,bawah);
  m(g,sil(.11,.095,.2),sepatu,k*.14,.17+n,.01+a,{o:.014});m(g,sil(.122,.122,.05),aksen,k*.14,.27+n,.01+a,{o:.01});m(g,bola(.115),sepatu,k*.14,.075+n,.06+a,{s:[1,.7,1.45],o:.014})}
 m(g,sil(.22,gadis?.34:.28,.22),baju,0,.64,0,{o:.016});
 m(g,sil(.19,.23,.36),baju,0,.88,0,{o:.016});m(g,bola(.2,28,14,0,7,0,1.6),baju,0,1.05,0,{o:.016});
 m(g,sil(.235,.24,.075),M(s.bawah),0,.72,0,{o:.008});kotak(g,M(emas),.09,.085,.04,0,.72,.235,0,.008);
 m(g,new T.OctahedronGeometry(.09),aksen,0,.93,.215,{s:[1,1.15,.35],o:.01});m(g,bola(.032),M(emas),0,.93,.26);
 m(g,new T.TorusGeometry(.15,.035,8,24),aksen,0,1.11,0,{r:[Math.PI/2,0,0],o:.008});
 const tangan={};
 for(const k of [-1,1]){const a=k*(o.ayun||0),bahu=[k*.23,1.0,0],siku=[k*.34,.84,.03+a*.6],t=[k*.39,.65+Math.abs(a)*.3,.09+a*1.6];
  batang(g,bahu,siku,.075,baju);batang(g,siku,t,.07,aksen);m(g,bola(.08),kulit,...t,{o:.012});m(g,bola(.11),M(emas),k*.25,1.04,0,{s:[1.15,.7,1.1],o:.012});tangan[k>0?'kanan':'kiri']=t}
 // jubah (lapisan baju: warnanya bisa diganti di Lemari Baju)
 const J=grup(g,'baju'),warna=M(o.jubah??s.jubah,{side:T.DoubleSide});
 m(J,new T.CylinderGeometry(.22,.5,.88,28,1,true,Math.PI*.6,Math.PI*.8),warna,0,.66,-.04,{o:.014});
 for(const k of [-1,1])m(J,bola(.075),warna,k*.17,1.09,-.08,{o:.01});
 // tambahan kostum
 if(o.set==='dasar'){m(g,sil(.25,.42,.5,28,true),M(s.baju,{side:T.DoubleSide}),0,.47,0,{o:.014});m(g,new T.TorusGeometry(.405,.022,8,32),M(emas),0,.25,0,{r:[Math.PI/2,0,0]})}
 if(o.set==='alam'){m(g,new T.CylinderGeometry(.24,.38,.76,28,1,true,.5,Math.PI*2-1),M(0xf4f8ff,{side:T.DoubleSide}),0,.66,0,{o:.014})}
 if(o.set==='pasar')m(g,new T.CylinderGeometry(.235,.265,.4,28,1,true,.6,Math.PI*2-1.2),M(0xa7442a,{side:T.DoubleSide}),0,.9,0,{o:.012});
 if(o.set==='nusa'){m(g,sil(.29,.34,.24),M(0x7a4a22),0,.54,0,{o:.014});for(let i=-2;i<=2;i++)m(g,new T.OctahedronGeometry(.035),M(0xffd98a),i*.11,.54+(i&1)*.05,.32-Math.abs(i)*.04,{s:[1,1,.3]})}
 if(o.set==='hutan'){batang(g,[-.24,.72,-.3],[.16,1.22,-.34],.07,M(0x8a5a2b));for(const x of [.16,.24])kerucut(g,M(0xa8ef6a),.05,.14,x,1.33,-.33,0,-.5)}
 bawaan(g,o,s,tangan);
 const h=new T.Group();h.position.set(0,1.49,.02);h.rotation.x=-.16;g.add(h);
 m(h,bola(.4),kulit,0,0,0,{s:[1,.94,.93],o:.016});m(h,bola(.2),kulit,0,-.21,.09,{s:[1.15,.85,1.05]});
 for(const k of [-1,1]){m(h,bola(.08),kulit,k*.39,-.05,0,{o:.012})}
 mata(h,-.145,o.mata);mata(h,.145,o.mata);
 for(const k of [-1,1])m(h,bola(.055,12,8),F(0xff6f7d,{transparent:true,opacity:.4}),k*.27,-.15,.27,{s:[1.3,.6,.3],tanpaBayang:1});
 m(h,new T.TorusGeometry(.06,.015,8,20,2.5),F(0x8c2436),0,-.165,.375,{r:[0,0,-2.82],tanpaBayang:1});
 rambutnya(h,o);
 return g}

// lapisan pilihan dari Lemari Baju (dipasang pada model pahlawan)
export function tambahan(g,jenis){const h=g.children.at(-1);
 if(jenis==='topeng'){const K=grup(h,'kacamata'),w=M(0x2b2547);for(const x of [-.145,.145])m(K,new T.TorusGeometry(.125,.045,10,28),w,x,-.025,.415,{s:[1.08,1.05,.4],o:.008});batang(K,[-.04,0,.45],[.04,0,.45],.035,w,0);for(const k of [-1,1])kerucut(K,w,.07,.2,k*.32,.07,.34,0,-k*1.1)}
 if(jenis==='sayap'){const S=grup(g,'ransel');for(const k of [-1,1])for(const [x,y,t,a] of [[.42,1.2,.62,1],[.46,.98,.56,1.45],[.4,.78,.44,1.9]])m(S,new T.ConeGeometry(.1,t,12),M(0x8ef0ff,{emissive:0x1a6a8a}),k*x,y,-.36,{r:[0,0,-k*a],s:[1,1,.35],o:.012})}}
