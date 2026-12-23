// İl haritası: yükseltilmiş yeşil Sakarya, altında beyaz komşu iller.
import * as THREE from 'three';
import{LineSegments2}from'./LineSegments2.js';
import{LineSegmentsGeometry}from'./LineSegmentsGeometry.js';
import{LineMaterial}from'./LineMaterial.js';
import{coz16}from'./arazi.js';
export const KM=1/1000,ABARTI=2.7,YUKSELT=4.2;
export function gurultu(n=256){ // döşenebilir 4 kanallı gürültü
  const a=new Uint8Array(n*n*4),r=(s=>()=>(s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296))(77);
  for(let c=0;c<4;c++){const f=new Float32Array(n*n);let top=0;
    for(let o=0,g=[4,8,16,32][c],amp=1;o<4&&g<=n;o++,g*=2,amp*=.55){top+=amp;const G=new Float32Array(g*g).map(r);
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){let u=x/n*g,v=y/n*g,i=u|0,j=v|0;u-=i;v-=j;u=u*u*(3-2*u);v=v*v*(3-2*v);const p=(a,b)=>G[(b%g)*g+a%g];
        f[y*n+x]+=amp*((p(i,j)*(1-u)+p(i+1,j)*u)*(1-v)+(p(i,j+1)*(1-u)+p(i+1,j+1)*u)*v)}}
    for(let i=0;i<n*n;i++)a[i*4+c]=Math.max(0,Math.min(255,((f[i]/top-.5)*1.7+.5)*255))}
  const t=new THREE.DataTexture(a,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
const VS=`varying vec2 vUv;varying vec3 vN,vP;void main(){vUv=uv;vN=normal;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS=`precision highp float;varying vec2 vUv;varying vec3 vN,vP;
uniform sampler2D tDoga,tSehir,tMaske,tId,tKenar,tNoise;uniform float uGrow[17],uT,uGece,uKar,uYakin,uSec,uUz;uniform vec3 uSun;
void main(){
  float k=texture2D(tKenar,vUv).r;if(k<.5)discard;
  vec3 d=texture2D(tDoga,vUv).rgb;vec4 m=texture2D(tMaske,vUv);
  int id=int(texture2D(tId,vUv).r*17.+.5);float g=0.;for(int i=1;i<17;i++)if(i==id)g=uGrow[i];
  float L=dot(d,vec3(.3,.59,.11));
  vec3 gr=L<.33?mix(vec3(.015,.15,.07),vec3(.05,.42,.16),L/.33):mix(vec3(.05,.42,.16),vec3(.66,.90,.38),min(1.,(L-.33)/.42));
  vec3 c=mix(d*1.12,gr,.74);
  vec4 n1=texture2D(tNoise,vP.xz*.9),n2=texture2D(tNoise,vP.xz*3.1);
  c*=1.+(n2.b-.5)*m.g*(.35+.75*uYakin)+(n1.a-.5)*.16*uYakin*(1.-m.b);
  float su=smoothstep(.35,.7,m.b);vec3 suR=mix(vec3(.05,.38,.55),vec3(.16,.62,.74),.5+.5*sin(vP.x*2.+vP.z*3.+n1.r*9.+uT*.7)*.35);
  c=mix(c,suR,su*.9);
  float lam=dot(normalize(vN),uSun);c*=mix(.52,1.22,clamp(lam*1.25-.12,0.,1.))*mix(1.,.92,su);
  float bul=texture2D(tNoise,vP.xz*.011+vec2(uT*.004,uT*.0015)).r;c*=1.-.26*smoothstep(.55,.8,bul)*(1.-uGece);
  float rev=smoothstep(1.-g-.025,1.-g+.025,m.r)*step(.02,m.r)*step(.0005,g);
  vec3 s=texture2D(tSehir,vUv).rgb;s=mix(s,vec3(.95,.93,.86)*dot(s,vec3(.4)),.25)*(.9+.35*n2.a);c=mix(c,s*(.75+.4*clamp(lam,0.,1.)),rev*.94);
  float kar=uKar*smoothstep(.62-.5*uKar,1.25-.5*uKar,(vP.y-uUz)*.42+n1.g*.75);c=mix(c,vec3(.93,.97,1.)*(.62+.45*clamp(lam,0.,1.)),kar*(1.-su)*.9);
  c=mix(c,c*vec3(.20,.30,.46),uGece);
  c+=vec3(1.,.78,.36)*uGece*rev*smoothstep(.38,.75,n2.b+n1.b*.4)*1.35;
  float e=1.-smoothstep(.5,.60,k);c=mix(c,vec3(.80,1.,.55),e*(.62+.25*sin(uT*2.+vP.x*.25+vP.z*.18)));
  if(abs(float(id)-uSec)<.5)c=mix(c,vec3(.85,1.,.62),.20+.10*sin(uT*4.));
  float hal=fract(uT*.07);float r=length(vP.xz-vec2(-8.,-2.))/95.;c+=vec3(.45,.9,.35)*.16*smoothstep(.05,0.,abs(r-hal*1.3))*(1.-hal);
  gl_FragColor=vec4(c,1.);}`;
const FS2=`precision highp float;varying vec2 vUv;varying vec3 vN,vP;uniform sampler2D tKenar,tMaske,tNoise;uniform float uT,uGece,uAc;uniform vec3 uSun;
void main(){
  float k=texture2D(tKenar,vUv).r;if(k>.56)discard;vec3 m=texture2D(tMaske,vUv).rgb;
  float lam=clamp(dot(normalize(vN),uSun),0.,1.);
  vec3 c=mix(vec3(.70,.76,.78),vec3(1.),smoothstep(.12,.82,lam));
  float su=smoothstep(.3,.6,m.b);float d=sin(vP.x*.9+vP.z*1.6+texture2D(tNoise,vP.xz*.05).r*12.+uT*.5)*.5+.5;
  c=mix(c,mix(vec3(.66,.86,.88),vec3(.80,.94,.94),d*.5),su);
  vec2 su2=vUv+vec2(.010,-.012);float g=texture2D(tKenar,su2).r;c*=1.-.42*smoothstep(.02,.62,g)-.22*smoothstep(.1,.5,k);
  {float l=dot(c,vec3(.33));vec3 y=mix(vec3(.012,.11,.055),vec3(.075,.40,.20),smoothstep(.42,.98,l));y=mix(y,vec3(.03,.30,.24)*(.7+l*.5),su*.8);c=mix(c,y,uAc);}
  vec2 q=abs(vUv-.5)*2.;float uz=smoothstep(.72,1.,max(q.x,q.y));c=mix(c,mix(vec3(.925,.965,.94),vec3(.035,.235,.12),uAc),uz);
  c=mix(c,mix(c*vec3(.26,.34,.50),vec3(.09,.15,.20),uz),uGece);gl_FragColor=vec4(c,1.);}`;
const YVS=`attribute vec4 aP;attribute vec3 color;varying vec3 vC,vN;varying vec4 vA;varying float vY;void main(){vC=color;vA=aP;vN=mat3(modelMatrix)*normal;vY=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const YFS=`precision highp float;varying vec3 vC,vN;varying vec4 vA;varying float vY;uniform float uRenk,uGece,uT,uDis,uAc;
void main(){float tip=floor(vA.x+.5),l=dot(vC,vec3(.34,.5,.16));vec3 r=pow(vC,vec3(.4545))*1.04;float ck=0.;
  if(tip==1.){vec2 f=fract(vec2(vA.y/.21,vA.z/.25));ck=step(.24,f.x)*step(f.x,.76)*step(.28,f.y)*step(f.y,.80);r=mix(r,vec3(.24,.36,.42),ck*.85);}else if(tip==3.)ck=1.;
  vec3 b=mix(vec3(.93,.965,.92),vec3(.97,.985,.99),uDis)*(.45+.60*smoothstep(0.,.62,l))*(1.-ck*.30);
  vec3 c=mix(b,r,uRenk);float d=max(0.,dot(normalize(vN),normalize(vec3(-.45,.78,.62))));c*=mix(.46+.62*d,.62+.50*d,uRenk)+.05*vN.y;c*=smoothstep(-.6,.05,vY)*.25+.75;
  if(uDis>.5)c=mix(c,vec3(.10,.42,.22)*(.35+dot(c,vec3(.33))),uAc*.92);
  c=mix(c,c*vec3(.27,.38,.56),uGece);c+=vec3(1.,.76,.36)*ck*uGece*uRenk*.85;gl_FragColor=vec4(c,1.);}`;
export class Il{
  constructor(v,T,ilceler){
    this.v=v;this.sahne=new THREE.Scene();this.ilce=ilceler;const w=v.hw,h=v.hh,H=this.H=coz16(v.h);
    this.hy=(x,z)=>{let u=(x/(v.W*KM)+.5)*w-.5,q=(z/(v.H*KM)+.5)*h-.5;u=Math.max(0,Math.min(w-1.001,u));q=Math.max(0,Math.min(h-1.001,q));const i=u|0,j=q|0;u-=i;q-=j;const a=j*w+i;return((H[a]*(1-u)+H[a+1]*u)*(1-q)+(H[a+w]*(1-u)+H[a+w+1]*u)*q)*KM*ABARTI};
    this.zemin=(x,z)=>this.hy(x,z)+YUKSELT;
    const kenar=this.kenar=v.dis.map(p=>[p[0]*KM,-p[1]*KM]);
    const ic=(x,z,R=kenar)=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
    this.ic=ic;this.poly=ilceler.map(d=>d.sinir.map(p=>[p[0]*KM,-p[1]*KM]));
    const U=this.U={tDoga:{value:T.doga},tSehir:{value:T.sehir},tMaske:{value:T.maske},tId:{value:T.id},tKenar:{value:T.kenar},tNoise:{value:T.noise},uGrow:{value:new Float32Array(17)},uT:{value:0},uGece:{value:0},uKar:{value:0},uYakin:{value:0},uSec:{value:-1},uAc:{value:0},uUz:{value:YUKSELT},uSun:{value:new THREE.Vector3(-.55,.62,-.52).normalize()}};
    const kur=(st,yuk,katla,tut)=>{ // yükseklik ızgarası
      const X=Math.floor((w-1)/st)+1,Z=Math.floor((h-1)/st)+1,pos=new Float32Array(X*Z*3),nor=new Float32Array(X*Z*3),uv=new Float32Array(X*Z*2),ix=[];
      const px=v.W*KM/w,pz=v.H*KM/h;
      for(let j=0;j<Z;j++)for(let i=0;i<X;i++){const a=j*X+i,I=Math.min(w-1,i*st),J=Math.min(h-1,j*st),x=(I+.5)*px-v.W*KM/2,z=(J+.5)*pz-v.H*KM/2;
        const y=H[J*w+I]*KM*ABARTI*katla;pos.set([x,y+yuk,z],a*3);uv.set([(I+.5)/w,1-(J+.5)/h],a*2);
        const g=(q,s)=>H[Math.max(0,Math.min(h-1,s))*w+Math.max(0,Math.min(w-1,q))]*KM*ABARTI*katla;
        let nx=(g(I-1,J)-g(I+1,J))/(2*px),nz=(g(I,J-1)-g(I,J+1))/(2*pz),l=Math.hypot(nx,1,nz);nor.set([nx/l,1/l,nz/l],a*3)}
      const gor=tut?new Uint8Array(X*Z):null;
      if(tut)for(let j=0;j<Z;j++)for(let i=0;i<X;i++){const a=(j*X+i)*3;gor[j*X+i]=ic(pos[a],pos[a+2])?1:0}
      for(let j=0;j<Z-1;j++)for(let i=0;i<X-1;i++){const a=j*X+i;
        if(tut){let n=0;for(let q=-1;q<=2&&!n;q++)for(let p=-1;p<=2;p++){const e=(j+q)*X+i+p;if(e>=0&&e<X*Z&&gor[e]){n=1;break}}if(!n)continue}
        ix.push(a,a+X,a+1,a+1,a+X,a+X+1)}
      const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.setIndex(new THREE.BufferAttribute(new Uint32Array(ix),1));return G};
    const S=new THREE.Mesh(kur(T.dusuk?2:1,YUKSELT,1,true),new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS}));
    const D=new THREE.Mesh(kur(3,0,.55,false),new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS2}));
    this.sahne.add(S,D);
    // yan duvar: toprak katmanları
    {const p=[],r=[],ix=[];let u=0;const K=[];for(let i=0;i<kenar.length;i++){const a=kenar[i],b=kenar[(i+1)%kenar.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/.6));for(let j=0;j<n;j++)K.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}K.push(K[0]);
      K.forEach((q,i)=>{if(i)u+=Math.hypot(q[0]-K[i-1][0],q[1]-K[i-1][1]);const y=this.zemin(q[0],q[1])+.03;p.push(q[0],y,q[1],q[0],-.4,q[1]);r.push(u,y,u,-.4);if(i){const a=i*2;ix.push(a-2,a-1,a,a,a-1,a+1)}});
      const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(r,2));G.setIndex(ix);
      this.sahne.add(new THREE.Mesh(G,new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:`varying vec2 vU;varying vec3 vP;void main(){vU=uv;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader:`precision highp float;varying vec2 vU;varying vec3 vP;uniform sampler2D tNoise;uniform float uGece,uT;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float l=.62+.38*abs(dot(n,normalize(vec3(-.6,.2,.75))));
        float q=texture2D(tNoise,vec2(vU.x*.03,vU.y*.10)).g,y=vU.y+q*.9;vec3 c=mix(vec3(.05,.30,.15),vec3(.09,.46,.21),smoothstep(0.,4.5,y));float b=sin(y*5.2)*.5+.5;c=mix(c,vec3(.16,.56,.26),b*.35);c=mix(c,vec3(.55,.92,.42),smoothstep(3.7,4.5,y)*.55);
        c*=l*(.72+.28*smoothstep(-.4,2.2,vU.y));c=mix(c,c*vec3(.22,.32,.5)+vec3(.02,.08,.03),uGece);gl_FragColor=vec4(c,1.);}`})))}
    // ilçe sınırları
    const cizgi=(L,renk,kal,op,ust)=>{const a=[];for(const s of L)for(let i=1;i<s.length;i++){const p=s[i-1],q=s[i],l=Math.hypot(p[0]-q[0],p[1]-q[1])*KM,n=Math.max(1,Math.ceil(l/.5));for(let j=0;j<n;j++)for(const t of[j/n,(j+1)/n]){const x=(p[0]+(q[0]-p[0])*t)*KM,z=-(p[1]+(q[1]-p[1])*t)*KM;a.push(x,this.zemin(x,z)+ust,z)}}
      const G=new LineSegmentsGeometry();G.setPositions(a);const M=new LineMaterial({color:renk,linewidth:kal,transparent:true,opacity:op,depthWrite:false});const o=new LineSegments2(G,M);o.frustumCulled=false;this.sahne.add(o);return M};
    this.cizgiler=[cizgi(v.sinirlar,0x03331a,4.2,.42,.08),cizgi(v.sinirlar,0xf4fff0,1.9,.95,.12)];
    // ana yollar ve tren hattı
    this.cizgiler.push(cizgi(v.yollar.map(kirp(this)),0xfff3c4,1.1,.55,.05),cizgi(v.ray,0x0b2b18,2.0,.75,.06));
    this.yol=v.yollar.filter(r=>r.length>1).map(yolHazir(this,.09)).filter(y=>y.uz>2);this.ray=v.ray.map(yolHazir(this,.1));
    const kutu=(n,s,m)=>{const o=new THREE.InstancedMesh(new THREE.BoxGeometry(...s),m,n);o.frustumCulled=false;this.sahne.add(o);return o};
    this.aracM=new THREE.MeshBasicMaterial({color:0xffffff});this.arac=kutu(140,[.16,.12,.30],this.aracM);
    const R=[0xffffff,0xffd54a,0xff6b4a,0x3aa0ff,0xe8ffe0];this.araclar=[...Array(140)].map((_,i)=>{this.arac.setColorAt(i,new THREE.Color(R[i%5]));return{y:this.yol[Math.random()*this.yol.length|0],s:Math.random(),v:(Math.random()<.5?-1:1)*(.5+Math.random()*.5)}});
    this.trenM=new THREE.MeshBasicMaterial({color:0xffffff});this.tren=kutu(12,[.34,.30,.86],this.trenM);for(let i=0;i<12;i++)this.tren.setColorAt(i,new THREE.Color(i%6==0?0xe23b2e:0xffffff));
    // bulutlar
    const bt=bulutDoku(),bm=new THREE.SpriteMaterial({map:bt,transparent:true,opacity:.8,depthWrite:false});this.bulutM=bm;
    this.bulut=[...Array(16)].map((_,i)=>{const s=new THREE.Sprite(bm);const b=9+Math.random()*13;s.scale.set(b,b*.5,1);s.position.set((Math.random()-.5)*120,15+Math.random()*7,(Math.random()-.5)*115);s.userData.v=.25+Math.random()*.5;this.sahne.add(s);return s});
    this.sahne.background=new THREE.Color(.925,.965,.94);this.obj=new THREE.Object3D();this.yer=[];
  }
  // gerçek yerlerin küçük 3D modelleri: kurulmamış olan beyaz maket, kurulan renkli
  yerlerKur(L,K,geo,kgeo,boy){const ek=(y,g,b,ks)=>{const u={...this.U,uRenk:{value:0},uDis:{value:ks?1:0}},m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,vertexShader:YVS,fragmentShader:YFS}));m.rotation.y=.42;m.visible=false;this.sahne.add(m);this.yer.push({y,m,u,ks,b:3/b,x:y.x,z:y.z,hx:y.x,hz:y.z,r:0,o:0})};
    for(const y of L)ek(y,geo(y.k),boy(y.k),0);for(const y of K)ek(y,kgeo(y.k),2.6,1);
    // üst üste binen yerleri birbirinden biraz ayır
    const Y=this.yer.filter(a=>!a.ks);for(let t=0;t<90;t++)for(let i=0;i<Y.length;i++){for(let j=i+1;j<Y.length;j++){const a=Y[i],b=Y[j];let dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz);if(l>=2.05)continue;if(l<.01){dx=.3;dz=.2*(i%2?1:-1);l=.36}const k=(2.05-l)/l*.25,wa=a.y.a?.5:1,wb=b.y.a?.5:1;for(const[q,w]of[[a,-wa],[b,wb]]){const X=q.x+dx*k*w,Z=q.z+dz*k*w;if(this.ic(X,Z)){q.x=X;q.z=Z}else{q.x-=dz*k*w*.8;q.z-=Math.abs(k)*.3}}}}
    for(const a of Y)if(!this.ic(a.x,a.z)||Math.hypot(a.x-a.hx,a.z-a.hz)>4.5){a.x=a.hx;a.z=a.hz}
    for(const a of this.yer)a.yy=a.ks?this.hy(a.x,a.z)*.55:this.zemin(a.x,a.z)}
  yerCiz(dt,o,kam){const S=Math.max(.27,Math.min(2.15,kam.d*.0122)),ya=Math.max(0,Math.min(1,(128-kam.d)/22)),uz=Math.max(0,Math.min(1,(kam.d-25)/70)),v=new THREE.Vector3();
    for(const a of this.yer){const hedef=a.ks?1.25:a.y.a?1:ya*.86;a.o+=(hedef-a.o)*Math.min(1,dt*5);const g=S*a.o;a.m.visible=a.o>.03;a.u.uRenk.value+=((a.ks?0:Math.max(a.r,o.ac||0))-a.u.uRenk.value)*Math.min(1,dt*3);if(!a.m.visible)continue;
      const k=g*a.b;a.m.scale.set(k,k*(1+.55*uz),k);a.m.position.set(a.x,a.yy+.10*g,a.z);a.g=g;v.set(a.x,a.yy+.6*g,a.z).project(kam.cam);a.sx=(v.x+1)/2*kam.w;a.sy=(1-v.y)/2*kam.h;a.on=v.z<1;v.set(a.x+1.5*g,a.yy+.6*g,a.z).project(kam.cam);a.px=Math.abs((v.x+1)/2*kam.w-a.sx)}}
  yerBak(x,y){let e=null,m=1e9;for(const a of this.yer){if(!a.m.visible||!a.on||a.o<.4)continue;const d=Math.hypot(a.sx-x,a.sy-y);if(d<Math.max(17,a.px*1.05)&&d<m){m=d;e=a}}return e}
  ilceBul(x,z){for(let i=0;i<this.poly.length;i++)if(this.ic(x,z,this.poly[i]))return i;return-1}
  guncelle(dt,t,o,kam){
    const U=this.U,ac=o.ac||0;U.uT.value=t;U.uAc.value=ac;o={...o,gece:o.gece*(1-ac),kar:o.kar*(1-ac)};U.uGece.value=o.gece;U.uKar.value=o.kar;U.uYakin.value=Math.max(0,Math.min(1,(60-kam.d)/40));
    {const q=(a,b,c)=>(a-b*o.gece)*(1-ac)+c*ac;this.sahne.background.setRGB(q(.925,.84,.035),q(.965,.82,.235),q(.94,.74,.12),THREE.SRGBColorSpace)}this.yerCiz(dt,o,kam);this.bulutM.color.setRGB(1-.45*ac,1-.12*ac,1-.4*ac);
    for(const m of this.cizgiler)m.resolution.set(kam.w,kam.h);
    const ob=this.obj,bk=Math.max(.45,Math.min(1.5,kam.d/75));
    this.araclar.forEach((a,i)=>{a.s+=a.v*dt*.55/a.y.uz;if(a.s>1)a.s=0;if(a.s<0)a.s=1;yolda(a.y,a.s,ob,a.v<0,a.v>0?.10:-.10);ob.scale.setScalar(bk);ob.updateMatrix();this.arac.setMatrixAt(i,ob.matrix)});this.arac.instanceMatrix.needsUpdate=true;
    this.ray.forEach((r,k)=>{const f=(t*(k?.6:1.1)/r.uz)%2,yn=f>1;for(let i=0;i<6;i++){let s=(yn?2-f:f)*r.uz+(yn?1:-1)*i*.95*bk;yolda(r,Math.max(0,Math.min(1,s/r.uz)),ob,yn,0);ob.scale.setScalar(bk);ob.updateMatrix();this.tren.setMatrixAt(k*6+i,ob.matrix)}});this.tren.instanceMatrix.needsUpdate=true;
    this.aracM.color.setScalar(1);this.bulutM.opacity=.82*Math.max(0,Math.min(1,(kam.d-38)/45))*(1-.55*o.gece)*(1-.62*ac);
    for(const b of this.bulut){b.position.x+=b.userData.v*dt;if(b.position.x>66)b.position.x=-66}
  }
}
const kirp=il=>s=>{const r=s.filter(p=>il.ic(p[0]*KM,-p[1]*KM));return r.length>1?r:[]};
const yolHazir=(il,ust)=>s=>{const P=s.map(p=>[p[0]*KM,-p[1]*KM]).filter(p=>il.ic(p[0],p[1])),D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,D,uz:D[D.length-1]||0,il,ust}};
function yolda(y,s,ob,ters,yan){const d=s*y.uz;let i=1;while(i<y.D.length-1&&y.D[i]<d)i++;const a=y.P[i-1],b=y.P[i],k=(d-y.D[i-1])/Math.max(1e-6,y.D[i]-y.D[i-1]),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;
  const x=a[0]+dx*k-dz/l*yan,z=a[1]+dz*k+dx/l*yan;ob.position.set(x,y.il.zemin(x,z)+y.ust+.05,z);ob.rotation.set(0,Math.atan2(dx,dz)+(ters?Math.PI:0),0)}
export function bulutDoku(){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
  for(const[x,y,r]of[[70,78,44],[112,58,52],[158,64,48],[196,82,36],[130,86,48],[40,90,26]]){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(.55,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,256,128)}
  const t=new THREE.CanvasTexture(c);return t}
