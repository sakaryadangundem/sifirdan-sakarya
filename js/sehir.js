// İlçe sahnesi: gerçek arazi üstünde yol, bina, ağaç, araç ve insanlar.
import * as THREE from 'three';
import{N,NN,YOL,KONUT,TICARET,SANAYI,TARIM,YB,UST,eksen,kavsakEksen}from'./sim.js';
import{dolapGeo,koniGeo,rampa,RY}from'./dukkan.js';
import{YAPI,TUR}from'./veri.js';
import*as B from'./bina.js';
import{haritaGeo,carkGeo}from'./anit.js';
const G0=192,Y=64,YR=32,kis=(v,a,b)=>v<a?a:v>b?b:v,hs=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
// ziyaretçilerin gezdiği alan: kayma x,z, en, boy, yükseklik (su üstünde yürümesinler)
const KAL={carkcad:[0,0,6.5,.7],uzuncarsi:[0,0,4.4,.3],ucak:[0,.62,2.4,.5],golya:[0,.25,2.6,.16],cinar:[0,0,1.3,1.3],yenimahalle:[0,.02,3.5,.2],kocaseyir:[-.3,-.1,.7,.8,.19],esentepe:[.3,.1,.8,.6,.33],hespark:[0,.3,3.6,.18],bayraktepe:[0,-.1,1.1,1.1,.33],kucukbogaz:[0,-.86,3.6,.2],dikmen:[.2,.6,1.8,.3],acelle:[-.6,-.25,1.8,.3],akgol:[-.7,.2,.8,.1,.04],longoz:[-.2,0,.1,2.4,.06],
 pazar:[0,0,2.6,1.7],lunapark:[0,.35,3.5,.34],avm:[-.1,1.12,2.6,.5],caybahce:[0,.1,1.6,.5],havuz:[-.2,.68,2.4,.3],belediye:[0,.75,2,.36],dugun:[0,.78,1.4,.3],sinema:[0,.76,1.4,.34],halisaha:[-.1,-.05,1.4,.9,.02],kutuphane:[0,.36,1.6,.16],islama:[0,.4,.8,.12],kabakci:[.1,.41,.6,.1],kahve:[0,.4,.8,.1],dondurma:[0,.41,.8,.1],atastad:[0,2.3,3,.36]};
const YON=[[0,1],[1,0],[0,-1],[-1,0]]; // güney, doğu, kuzey, batı
const BOY={atastad:1.15,lunapark:1.3,avm:.95,sinema:.9,ustgecit:.8,otopark:1,belediye:.8,dugun:.7,park:.25,plaj:.2,yayla:.5,kiyipark:.3,akgol:.3,longoz:.4,kentpark:.35,ruzgar:.3,gunes:.2,hastane:1,stadyum:1,santral:1.1,depo:1.2,cami:1,orhancami:1.5,universite:1,aritma:.4,carkcad:.5,pasalar:1.4,keremali:1,dogancay:1.2,madendere:1.1,cinar:1.5,teleferik:1.2,yunuspasa:1.5,hendekcami:1.5,kirantepe:1.2,sudolabi:1.5};
const ZFS=`uniform sampler2D tZem,tOv,tNo;uniform float uIz,uKar,uGece,uT;uniform vec4 uMev;varying vec3 vW;
`;
export class Sehir{
  constructor(o){this.o=o;this.mat=B.malzeme();this.sahne=new THREE.Scene();this.no=o.noise;this.mesh={};this.dog=new Float32Array(NN);this.binDog=new Map();
    const s=this.sahne;s.fog=new THREE.Fog(0xcfe6ea,95,210);s.background=new THREE.Color(0xcfe6ea);
    this.gunes=new THREE.DirectionalLight(0xfff1d6,2.6);const g=this.gunes;g.castShadow=true;g.shadow.mapSize.setScalar(o.dusuk?1024:2048);g.shadow.bias=-.00025;g.shadow.normalBias=.025;s.add(g,g.target);
    this.gok=new THREE.HemisphereLight(0xdff0ff,0x7d8f5e,1.5);s.add(this.gok);
    this.kalici=new THREE.Group();this.gecici=new THREE.Group();s.add(this.kalici,this.gecici);
    this.zem=new Uint8Array(NN*4);this.ov=new Uint8Array(NN*4);this.yu=new Uint8Array(NN*4);
    const dt=(a,f)=>{const t=new THREE.DataTexture(a,N,N);t.magFilter=t.minFilter=f;t.needsUpdate=true;return t};this.tZem=dt(this.zem,THREE.LinearFilter);this.tOv=dt(this.ov,THREE.NearestFilter);this.tYu=dt(this.yu,THREE.NearestFilter);
    this.U={tZem:{value:this.tZem},tOv:{value:this.tOv},tNo:{value:this.no},uIz:{value:0}};
    this.suU={uT:B.ORT.uT,uGece:B.ORT.uGece,tH:{value:null},tNo:{value:this.no},uSun:{value:new THREE.Vector3(0,1,0)},uGok:{value:new THREE.Color()},uSis:{value:new THREE.Color()},uSel:{value:0},uLin:{value:0}};
    this.su=new THREE.Mesh(new THREE.PlaneGeometry(620,620,1,1).rotateX(-Math.PI/2),new THREE.ShaderMaterial({uniforms:this.suU,transparent:true,vertexShader:`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:`precision highp float;varying vec3 vW;uniform sampler2D tH,tNo;uniform float uT,uGece,uSel,uLin;uniform vec3 uSun,uGok,uSis;
      void main(){vec2 u=(vW.xz+96.5)/193.;float h=(texture2D(tH,clamp(u,.003,.997)).r-.5)*2.;float d=vW.y-h;
       vec2 q=vW.xz*.11;float t=uT*.02;vec3 a=texture2D(tNo,q+t).rgb,b=texture2D(tNo,q*2.7-t*1.6).rgb;vec3 n=normalize(vec3((a.g-.5+b.b-.5)*.34,1.,(a.b-.5+b.g-.5)*.34));
       vec3 v=normalize(cameraPosition-vW);float f=pow(1.-max(dot(n,v),0.),4.);
       vec3 c=mix(vec3(.22,.74,.74),vec3(.04,.42,.62),smoothstep(.05,.7,d));c+=vec3(.05,.10,.09)*smoothstep(.55,.78,a.r)*(1.-uGece);c=mix(c,vec3(.36,.30,.18),uSel*.85);
       float s=pow(max(dot(reflect(-uSun,n),v),0.),90.);c=mix(c,uGok,f*.62+.06);c*=mix(1.,.22,uGece);c+=vec3(1.,.93,.75)*s*(1.-uGece)*.9;
       float k=smoothstep(.16,.0,d+(a.r-.5)*.12-.02*sin(uT*1.4+vW.x*.8+vW.z*.6));c=mix(c,vec3(.93,.98,.97)*mix(1.,.3,uGece),k*.62);
       vec2 pi=floor(vW.xz*5.);float ph=fract(sin(dot(pi,vec2(12.9,78.2)))*43758.5);vec2 pf=abs(fract(vW.xz*5.)-.5);float yl=smoothstep(.985,1.,sin(uT*1.6+ph*90.))*step(.86,ph)*smoothstep(.30,.0,pf.x+pf.y+min(pf.x,pf.y)*5.);c+=vec3(1.,.98,.88)*yl*(1.4-.9*uGece);
       float g=smoothstep(95.,210.,distance(cameraPosition,vW));c=mix(c,uSis,g);if(uLin>.5)c=pow(max(c,vec3(0.)),vec3(2.2));gl_FragColor=vec4(c,mix(.80,.97,smoothstep(0.,.35,d)));}`}));
    s.add(this.su);
    this.yolM=this.yolMalz();this.yolG=new THREE.Mesh(new THREE.BufferGeometry(),this.yolM);this.yolG.receiveShadow=true;this.yolG.frustumCulled=false;s.add(this.yolG);
    this.ob=new THREE.Object3D();
    this.araba=[0,1,2].map(i=>this.ins(B.arabaGeo(i),i?40:190,true));this.insan=this.ins(B.insanGeo(),o.dusuk?130:280,true);this.vagon=[0,1].map(i=>this.ins(B.vagonGeo(i),i?8:2,true));
    this.lamba=this.ins(B.lambaGeo(),900,false);this.lamba.count=0;this.kanat=this.ins(B.kanatGeo(),200,true);this.kanat.count=0;this.ayak=this.ins(B.ayakGeo(),400,true);this.ayak.count=0;this.dolap=this.ins(carkGeo().geo(),1,true);this.dolap.count=0;this.donme=this.ins(dolapGeo().geo(),8,true);this.donme.count=0;this.koni=this.ins(koniGeo().geo(),6,true);this.koni.count=0;this.blok=new Map();
    this.hedef=new THREE.Group();{const a=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}),h=new THREE.Mesh(new THREE.RingGeometry(1.75,2.1,40).rotateX(-Math.PI/2),a(0xffc72e)),i=new THREE.Mesh(new THREE.CylinderGeometry(1.92,1.92,3.4,40,1,true).translate(0,1.7,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{uT:B.ORT.uT},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float uT;void main(){float a=pow(1.-u.y,2.)*(.42+.14*sin(uT*3.+u.x*31.4));gl_FragColor=vec4(vec3(1.,.78,.25)*a,a);}'}));this.hedef.add(h,i);h.renderOrder=4}this.hedef.visible=false;s.add(this.hedef);
    const R=[0xffffff,0xd8dde0,0x2b3440,0xc8332a,0x2f64b5,0x8f9aa1,0xf2c230,0x1f8f4a];
    this.araba.forEach((m,k)=>{for(let i=0;i<m.instanceMatrix.count;i++)m.setColorAt(i,new THREE.Color(k===1?[0x1f8f4a,0xffffff,0xf2c230][i%3]:R[i*5%R.length]))});
    this.kiyafet=[0xd8412f,0x2f77c9,0xf2c230,0x1f8f4a,0xf4f1e8,0x7d4aa8,0xe88aa8,0x2b3440,0xe07b2a,0x59b5ad].map(x=>new THREE.Color(x));for(let i=0;i<this.insan.instanceMatrix.count;i++)this.insan.setColorAt(i,this.kiyafet[i%10]);
    this.hayaletM=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.78,depthWrite:false});this.hayalet=new THREE.Mesh(new THREE.BufferGeometry(),this.hayaletM);this.hayalet.visible=false;s.add(this.hayalet);
    this.halka=new THREE.Mesh(new THREE.RingGeometry(.97,1,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,depthTest:false}));this.halka.visible=false;this.halka.renderOrder=5;s.add(this.halka);
    this.parcacik();
    this.balon=this.ins(B.balonGeo(),3,true);this.kus=this.ins(B.kusGeo(),21,false);this.yelken=this.ins(B.yelkenGeo(),6,true);
  }
  sus(dt,t,o){const ob=this.ob;for(let i=0;i<3;i++){const a=t*.012+i*2.1,x=Math.cos(a)*(20+i*7),z=Math.sin(a*1.2)*(18+i*5);ob.position.set(x,Math.max(6,this.zemin(x,z)+4.5)+i*1.4+Math.sin(t*.4+i)*.35,z);ob.rotation.set(0,t*.05+i,0);ob.scale.setScalar(o.yagis?0:.95);ob.updateMatrix();this.balon.setMatrixAt(i,ob.matrix)}
    for(let i=0;i<21;i++){const g=i/7|0,k=i%7,a=t*(.045+g*.012)+g*2.4,r=16+g*9,x0=Math.cos(a)*r,z0=Math.sin(a)*r*.8,y=Math.atan2(-Math.sin(a),Math.cos(a)*.8),yn=(k%2?1:-1)*Math.ceil(k/2)*.42,ge=-Math.ceil(k/2)*.40,x=x0+Math.sin(y)*ge+Math.cos(y)*yn,z=z0+Math.cos(y)*ge-Math.sin(y)*yn;ob.position.set(x,Math.max(4.2,this.zemin(x0,z0)+3.4)+g+Math.sin(t*.7+i)*.08,z);ob.rotation.set(0,y,0);ob.scale.setScalar(o.gece>.7||o.yagis?0:1.15);ob.updateMatrix();this.kus.setMatrixAt(i,ob.matrix)}
    const L=this.yelkenYer||[];this.yelken.count=Math.min(6,L.length);for(let i=0;i<this.yelken.count;i++){const p=L[i],a=t*.05+i*1.7;ob.position.set(p[0]+Math.sin(a)*1.3,(o.sel||0)-.02+Math.sin(t*1.3+i)*.015,p[1]+Math.cos(a)*1.3);ob.rotation.set(Math.sin(t*1.1+i)*.04,a+1.57,Math.sin(t*.9+i*2)*.07);ob.scale.setScalar(1.15);ob.updateMatrix();this.yelken.setMatrixAt(i,ob.matrix)}ob.scale.setScalar(1);ob.rotation.set(0,0,0);
    for(const m of[this.balon,this.kus,this.yelken])m.instanceMatrix.needsUpdate=true}
  yelkenBul(){const L=[],A=this.A;for(let t=0;t<900&&L.length<6;t++){const x=-46+hs(t,this.idx)*92,z=-46+hs(t*3.1,this.idx+7)*92;let ok=1;for(const[a,b]of[[0,0],[2.6,0],[-2.6,0],[0,2.6],[0,-2.6],[1.9,1.9],[-1.9,-1.9]])if(this.zemin(x+a,z+b)>-.22){ok=0;break}if(ok&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>7))L.push([x,z])}this.yelkenYer=L}
  ins(g,n,golge){const m=new THREE.InstancedMesh(g,this.mat,n);m.frustumCulled=false;m.castShadow=golge;m.receiveShadow=true;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.sahne.add(m);return m}
  yolMalz(){const m=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});m.defines={};
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,B.ORT,{tNo:{value:this.no},tYu:{value:this.tYu}});s.vertexShader=`attribute vec4 aY;varying vec4 vY;varying vec2 vC;
`+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvY=aY;vC=position.xz;');
      s.fragmentShader=`varying vec4 vY;varying vec2 vC;uniform float uT,uGece,uKar;uniform sampler2D tNo,tYu;float seg(vec2 p,vec2 b){float h=clamp(dot(p,b)/dot(b,b),0.,1.);return length(p-b*h);}
`+s.fragmentShader.replace('#include <color_fragment>',`vec2 p=vY.xy;int m=int(vY.z+.5);bool S=(m&1)>0,D=(m&2)>0,K=(m&4)>0,W=(m&8)>0;int n=int(S)+int(D)+int(K)+int(W);float d=length(p),t=0.,o=0.;
 if(n==2&&(S||K)&&(D||W)){vec2 c=vec2(D?.5:-.5,S?.5:-.5);float r=length(p-c);d=abs(r-.5);o=atan(p.y-c.y,p.x-c.x)*.5;t=.5;}
 else{if(S)d=min(d,seg(p,vec2(0.,.5)));if(K)d=min(d,seg(p,vec2(0.,-.5)));if(D)d=min(d,seg(p,vec2(.5,0.)));if(W)d=min(d,seg(p,vec2(-.5,0.)));bool dk=(S||K)&&(!(D||W)||abs(p.y)>abs(p.x));o=dk?p.y:p.x;t=abs(o);}
 float e=fwidth(d)*.8+.001;float asf=1.-smoothstep(.25-e,.25+e,d),kal=1.-smoothstep(.365-e,.365+e,d);if(kal<.02)discard;
 vec3 no=texture2D(tNo,vC*.7).rgb;vec3 kc=vec3(.74,.72,.67)*(.93+.14*no.b);vec2 ta=abs(fract(vC*11.)-.5);kc*=1.-.10*step(.44,max(ta.x,ta.y))*(1.-smoothstep(.02,.09,fwidth(vC.x)));kc=mix(kc,vec3(.55,.55,.52),smoothstep(.028,.0,abs(d-.262)));
 vec3 ac=vec3(.235,.245,.255)*(.86+.28*no.g);
 float kes=n>2?step(.33,t):1.;float ser=(1.-smoothstep(.010,.010+e,d))*step(.5,fract(o*4.+.25))*kes;ac=mix(ac,vec3(.93,.92,.85),ser*.9);
 if(n>2){float y=step(.335,t)*step(t,.42);float yan=abs(abs(p.x)>abs(p.y)?p.y:p.x);ac=mix(ac,vec3(.95),y*step(.5,fract(yan*13.+.2))*step(yan,.235)*.92);}
 diffuseColor.rgb=mix(kc,ac,asf);diffuseColor.a=kal;if(vY.w>.5)diffuseColor.a=1.;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.93,.97),uKar*(1.-asf*.72)*.85);
 {vec4 yu=texture2D(tYu,(vC+32.)/64.);diffuseColor.rgb=mix(diffuseColor.rgb,yu.rgb,yu.a*(.35+.6*asf));}
 diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.1));vec2 lp=vec2(.31,.31);float gl=0.;gl+=exp(-dot(p-lp,p-lp)*9.);gl+=exp(-dot(p+lp,p+lp)*9.)*.8;vec3 isi=vec3(1.,.72,.36)*gl*uGece*.55*diffuseColor.rgb*2.4;`).replace('#include <opaque_fragment>','outgoingLight+=isi;\n#include <opaque_fragment>')};return m}
  // --- ilçeyi kur
  ac(j,A,img,s,t){
    this.s=s;this.A=A;this.idx=s.idx;this.gecici.clear();for(const k in this.mesh){this.sahne.remove(this.mesh[k]);this.mesh[k].geometry.dispose();delete this.mesh[k]}
    this.dog.fill(0);this.binDog.clear();const h=A.h,V=G0+1;
    this.kose=(X,Z)=>h[kis(Z,0,G0)*V+kis(X,0,G0)]/1000;
    this.zemin=(x,z)=>{let u=kis(x+96,0,191.999),v=kis(z+96,0,191.999);const i=u|0,k=v|0;u-=i;v-=k;const a=k*V+i;return((h[a]*(1-u)+h[a+1]*u)*(1-v)+(h[a+V]*(1-u)+h[a+V+1]*u)*v)/1000};
    // arazi
    const W=V+2,p=new Float32Array(W*W*3),uv=new Float32Array(W*W*2),ix=[];
    for(let k=0;k<W;k++)for(let i=0;i<W;i++){const a=k*W+i,X=i-1,Z=k-1,x=X<0?-300:X>G0?300:X-96,z=Z<0?-300:Z>G0?300:Z-96;p.set([x,this.kose(X,Z)*(X<0||Z<0||X>G0||Z>G0?.7:1),z],a*3);uv.set([kis(X/G0,0,1),1-kis(Z/G0,0,1)],a*2);if(i<W-1&&k<W-1)(i+k)%2?ix.push(a,a+W,a+1,a+1,a+W,a+W+1):ix.push(a,a+W,a+W+1,a,a+W+1,a+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(new Uint32Array(ix),1));g.computeVertexNormals();
    if(this.arazi){this.kalici.remove(this.arazi);this.arazi.geometry.dispose();this.arazi.material.map.dispose();this.arazi.material.dispose()}
    img.colorSpace=THREE.SRGBColorSpace;img.anisotropy=8;img.wrapS=img.wrapT=THREE.ClampToEdgeWrapping;
    const M=new THREE.MeshLambertMaterial({map:img,color:0xffffff});M.onBeforeCompile=q=>{Object.assign(q.uniforms,B.ORT,this.U);
      q.vertexShader='varying vec3 vW;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
      q.fragmentShader=ZFS+q.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 n1=texture2D(tNo,vW.xz*.09).rgb,n2=texture2D(tNo,vW.xz*.55).rgb,n3=texture2D(tNo,vW.xz*2.3).rgb,n4=texture2D(tNo,vW.xz*7.).rgb;
 float uzk=distance(cameraPosition,vW),yk=1.-smoothstep(14.,62.,uzk);vec3 c=mix(diffuseColor.rgb,texture2D(map,vMapUv,4.2).rgb,yk*.72);
 float dis=max(abs(vW.x),abs(vW.z));c=mix(c,vec3(.10,.17,.07),smoothstep(94.,110.,dis));c=pow(c,vec3(.86))*1.12;
 // tarla parselleri: yakında net dikiş ve ekin sıraları
 {float an=floor(n1.g*3.)*.42+.35;mat2 R=mat2(cos(an),-sin(an),sin(an),cos(an));vec2 pp=R*vW.xz*vec2(.46,.21)+n1.rb*.12,pi=floor(pp),pf=fract(pp);float h=fract(sin(dot(pi,vec2(12.9,78.2)))*43758.5),h2=fract(h*37.);
  float lum=dot(c,vec3(.33)),ek=smoothstep(.055,.10,lum)*yk*step(.30,vW.y);vec3 pr=h<.34?vec3(.24,.47,.07):h<.58?vec3(.12,.36,.06):h<.74?vec3(.62,.50,.10):h<.84?vec3(.36,.22,.11):vec3(.36,.56,.09);
  float sr=.86+.28*smoothstep(.25,.75,abs(fract(pf.x*(h2<.5?9.:14.))-.5)*2.);vec2 kn=min(pf,1.-pf)/vec2(.46,.21);float ce=smoothstep(.0,.07,min(kn.x,kn.y));pr*=sr*(.82+.36*n3.g);pr=mix(vec3(.10,.18,.05)*(.7+.6*n3.b),pr,ce);c=mix(c,pr*(.75+lum*1.6),ek*.62);}
 c*=.80+.24*n2.g+.30*(n3.b-.25)+(n4.g-.5)*.34*yk;c=mix(c,c*vec3(.84,1.14,.76),.3+n1.r*.5);c*=mix(1.08,1.26,yk);
 {vec2 fp=vW.xz*5.;vec2 fi=floor(fp),ff=fract(fp)-.5;float fh=fract(sin(dot(fi,vec2(41.3,289.1)))*45758.5);float cc=step(.93,fh)*step(.28,vW.y)*yk*(1.-uMev.w)*smoothstep(.17,.10,length(ff-vec2(fract(fh*91.)-.5,fract(fh*57.)-.5)*.5));vec3 fr=fract(fh*733.)<.35?vec3(1.,.25,.20):fract(fh*733.)<.7?vec3(1.,.80,.12):vec3(1.,.95,1.);c=mix(c,fr,cc*.9*smoothstep(26.,12.,uzk));}
 {float bg=texture2D(tNo,vW.xz*.012+vec2(uT*.0032,uT*.0014)).r;c*=1.+(smoothstep(.62,.40,bg)*.16-smoothstep(.52,.74,bg)*.24)*(1.-uGece);}
 vec2 cu=(vW.xz+32.)/64.;vec4 ovr=vec4(0.);if(cu.x>0.&&cu.y>0.&&cu.x<1.&&cu.y<1.){vec4 z=texture2D(tZem,cu);vec3 cim=vec3(.20,.48,.09)*(.72+.6*n3.g)*(.85+.3*n2.b);vec3 bet=vec3(.55,.50,.40)*(.82+.36*n3.b);c=mix(c,cim,z.g*.85);c=mix(c,bet,smoothstep(.35,.95,z.r)*.75);
  ovr=texture2D(tOv,cu);vec2 f=abs(fract(vW.xz)-.5);float ln=smoothstep(.5-fwidth(vW.x)*1.6-.004,.5,max(f.x,f.y));c=mix(c,vec3(.92,1.,.88),ln*uIz*.42);}
 if(vW.y<.30)c=mix(c,vec3(.62,.54,.36)*(.8+.4*n3.b),smoothstep(.20,.07,vW.y+(n2.r-.5)*.08)*.8);
 c=mix(c,c*vec3(1.35,.98,.62)+vec3(.05,.01,0.),uMev.z*.45);c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.05,.98,.86),uMev.w*.5);
 float kr=uKar*smoothstep(.12,.55,n2.g*.6+n1.b*.6+uKar*.25);c=mix(c,vec3(.86,.91,.98),kr*.93);
 c=mix(c,ovr.rgb,ovr.a);diffuseColor.rgb=c;`)};
    this.arazi=new THREE.Mesh(g,M);this.arazi.receiveShadow=true;this.arazi.frustumCulled=false;this.kalici.add(this.arazi);
    const d8=new Uint8Array(V*V);for(let i=0;i<V*V;i++)d8[i]=kis((h[i]/2000+.5)*255,0,255);const tH=new THREE.DataTexture(d8,V,V,THREE.RedFormat);tH.magFilter=tH.minFilter=THREE.LinearFilter;tH.unpackAlignment=1;tH.needsUpdate=true;this.suU.tH.value=tH;
    this.agacKur();this.rayKur(j);this.kopruKur(j);this.hepsi(t);this.yolcular();this.yelkenBul();
  }
  agacKur(){const A=this.A,r=[],s=this.s;if(this.agac)for(const m of this.agac){this.sahne.remove(m);m.dispose()}
    const lim=this.o.dusuk?4200:9500;let kat=0;const L=[];
    for(let Z=0;Z<G0;Z++)for(let X=0;X<G0;X++){const c=A.c[Z*G0+X],d=(c>>4)&7,tip=c&15;if(tip===3)continue;const x=X-96,z=Z-96,ic=X>=Y&&Z>=Y&&X<Y+N&&Z<Y+N,u=Math.max(Math.abs(x+.5),Math.abs(z+.5));
      if(u>78)continue;let n=d/7*(ic?2.6:u<50?1.7:1.0);if(d<2)n+=hs(X,Z)<.10?1:0;if(tip===4)n=0;let k=Math.floor(n+hs(Z,X*3.1));while(k-->0)L.push([x+hs(X+k*9.7,Z),z+hs(Z+k*5.3,X),ic?(Z-Y)*N+X-Y:-1,(ic?.85:1.05)+hs(X+k,Z*2+k)*.75,u])}
    if(L.length>lim){L.sort((a,b)=>a[4]-b[4]);const ic=L.filter(a=>a[4]<=33),dis=L.filter(a=>a[4]>33),k=Math.max(0,lim-ic.length)/dis.length;L.length=0;L.push(...ic.slice(0,lim),...dis.filter((_,i)=>hs(i,3)<k))}
    this.hucreAgac=Array.from({length:NN},()=>null);const P=[[],[],[],[]];
    for(const a of L){const y=this.zemin(a[0],a[1]);if(y<.12)continue;const ibr=y>4||(this.idx===15&&hs(a[0],a[1])<.6)||hs(Math.floor(a[0]/7),Math.floor(a[1]/7))<.18;P[(ibr?1:0)+(a[4]>33?2:0)].push([...a,y])}
    this.agac=P.map((l,i)=>{const m=new THREE.InstancedMesh(B.agacGeo(i),this.mat,Math.max(1,l.length));m.count=l.length;m.frustumCulled=false;m.castShadow=i<2;m.receiveShadow=true;const o=this.ob;
      l.forEach((a,k)=>{o.position.set(a[0],a[5],a[1]);o.rotation.set(0,hs(k,1)*6.28,0);o.scale.setScalar(a[3]);if(a[2]>=0&&(s.z[a[2]]||A.ray[a[2]]))o.scale.setScalar(0);o.updateMatrix();m.setMatrixAt(k,o.matrix);if(a[2]>=0)(this.hucreAgac[a[2]]||(this.hucreAgac[a[2]]=[])).push(i,k)});this.sahne.add(m);return m})}
  agacSil(q){const l=this.hucreAgac[q];if(!l)return;const o=this.ob;o.position.set(0,-9,0);o.scale.setScalar(0);o.updateMatrix();for(let i=0;i<l.length;i+=2){this.agac[l[i]].setMatrixAt(l[i+1],o.matrix);this.agac[l[i]].instanceMatrix.needsUpdate=true}this.hucreAgac[q]=null}
  rayKur(j){this.hat=[];for(const r of j.ray){if(r.length<2)continue;const c=new THREE.CatmullRomCurve3(r.map(p=>new THREE.Vector3(p[0]-96,0,p[1]-96)),false,'centripetal'),uz=c.getLength(),n=Math.ceil(uz*2),P=c.getSpacedPoints(n);
      let y=P.map(p=>Math.max(.34,this.zemin(p.x,p.z)+.05));for(let t=0;t<14;t++)y=y.map((v,i)=>i&&i<n?Math.max((y[i-1]+v*2+y[i+1])/4,this.zemin(P[i].x,P[i].z)+.03):v);P.forEach((p,i)=>p.y=y[i]);
      const po=[],u=[],ix=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1,nx=-dz/l*.24,nz=dx/l*.24;for(const[s,dy]of[[-1.5,-.5],[-1,0],[1,0],[1.5,-.5]]){po.push(p.x+nx*s,p.y+dy,p.z+nz*s);u.push(s,i*uz/n)}if(i)for(let k=0;k<3;k++){const q=i*4+k;ix.push(q-4,q-3,q,q,q-3,q+1)}});
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(po,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
      const m=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});m.defines={USE_UV:''};m.onBeforeCompile=s=>{Object.assign(s.uniforms,B.ORT);s.fragmentShader='uniform float uKar;\n'+s.fragmentShader.replace('#include <map_fragment>',`float a=abs(vUv.x);vec3 c=vec3(.14,.12,.10)*(.8+.4*fract(sin(dot(floor(vUv*vec2(9.,30.)),vec2(12.9,78.2)))*43758.5));c=mix(c,vec3(.07,.04,.025),step(a,.82)*step(.55,fract(vUv.y*7.)));c=mix(c,vec3(.93,.96,1.),uKar*.7);c=mix(c,vec3(.45,.47,.50),step(abs(a-.42),.055));diffuseColor.rgb=c;`)};
      const me=new THREE.Mesh(g,m);me.receiveShadow=true;this.gecici.add(me);this.hat.push({P,uz,n})}}
  kopruKur(j){this.anit=[];for(const k in j.yer){const g=new THREE.Mesh(B.KOPRU[k]().geo(),this.mat),[a,b]=j.yer[k];let x=a-96,z=b-96,en=1e9,bx=x,bz=z;for(let dz=-5;dz<=5;dz+=.5)for(let dx=-5;dx<=5;dx+=.5){const y=this.zemin(x+dx,z+dz),e=y*6+Math.hypot(dx,dz)*.12;if(e<en){en=e;bx=x+dx;bz=z+dz}}
      let ba=0,bs=-1e9;for(let i=0;i<12;i++){const t=i/12*Math.PI,s=Math.min(this.zemin(bx+Math.cos(t)*2.1,bz-Math.sin(t)*2.1),.6)+Math.min(this.zemin(bx-Math.cos(t)*2.1,bz+Math.sin(t)*2.1),.6);if(s>bs){bs=s;ba=t}}
      g.position.set(bx,.05,bz);g.rotation.y=ba;g.castShadow=g.receiveShadow=true;this.gecici.add(g);this.anit.push({ad:k,x:bx,z:bz,y:1})}}
  hepsi(t){this.zeminBoya();this.yolKur();this.binaKur(t)}
  zeminBoya(){const s=this.s,Z=this.zem;for(let i=0;i<NN;i++){const z=s.z[i],l=s.l[i];Z[i*4]=z===YOL?120:z===KONUT?70+l*26:z===TICARET?130+l*24:z===SANAYI?170:z>=YB?60:0;Z[i*4+1]=z===KONUT?l?200:60:z===TICARET||z===YOL?150:z>=YB?210:0;Z[i*4+3]=255}this.tZem.needsUpdate=true}
  maske(q){const z=this.s.z,x=q%N,y=q/N|0;let m=0;if(y===N-1||z[q+N]===YOL)m|=1;if(x===N-1||z[q+1]===YOL)m|=2;if(y===0||z[q-N]===YOL)m|=4;if(x===0||z[q-1]===YOL)m|=8;
    if(y===N-1&&!(m&4))m&=~1;if(y===0&&!(m&1))m&=~4;if(x===N-1&&!(m&8))m&=~2;if(x===0&&!(m&2))m&=~8;return m}
  yolKur(){const s=this.s,A=this.A,p=[],a=[],ix=[],o=this.ob;this.yollar=[];this.mask=this.mask||new Uint8Array(NN);this.mask.fill(0);let L=0,K=0;
    const kopru=q=>A.su[q];const ky=(X,Z)=>this.kose(X,Z);
    for(let q=0;q<NN;q++){if(s.z[q]!==YOL)continue;this.yollar.push(q);const m=this.mask[q]=this.maske(q),x=q%N,y=q/N|0,X=x+Y,Z=y+Y,i0=p.length/3,yan=(a,b)=>{const u=x+a,v=y+b;return u>=0&&v>=0&&u<N&&v<N&&s.z[v*N+u]===YOL&&A.su[v*N+u]};
      const kos=(dx,dz)=>{let e=ky(X+dx,Z+dz);let br=A.su[q];for(const[a,b]of[[dx?1:-1,0],[0,dz?1:-1],[dx?1:-1,dz?1:-1]])if(yan(a,b))br=1;return br?Math.max(e,.34):e};
      const h=[kos(0,0),kos(1,0),kos(0,1),kos(1,1)];for(const[dx,dz,k]of[[0,0,0],[1,0,1],[0,1,2],[1,1,3]]){p.push(x-YR+dx,h[k]+.014,y-YR+dz);a.push(dx-.5,dz-.5,m,A.su[q]?1:0)}
      (X+Z)%2?ix.push(i0,i0+2,i0+1,i0+1,i0+2,i0+3):ix.push(i0,i0+2,i0+3,i0,i0+3,i0+1);
      if(A.su[q]&&K<400){o.position.set(x-YR+.5,.33,y-YR+.5);o.rotation.set(0,(m&5)?0:Math.PI/2,0);o.scale.setScalar(1);o.updateMatrix();this.ayak.setMatrixAt(K++,o.matrix)}
      if((x+y)%2===0&&L<900){const ya=h.reduce((t,v)=>t+v,0)/4;const dk=m&5;o.position.set(x-YR+.5+(dk?.31:0),ya,y-YR+.5+(dk?0:.31));o.rotation.set(0,dk?-Math.PI/2:Math.PI,0);o.scale.setScalar(1);o.updateMatrix();this.lamba.setMatrixAt(L++,o.matrix)}}
    this.lamba.count=L;this.ayak.count=K;this.lamba.instanceMatrix.needsUpdate=this.ayak.instanceMatrix.needsUpdate=true;
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aY',new THREE.Float32BufferAttribute(a,4));g.setIndex(ix);g.computeVertexNormals();this.yolG.geometry.dispose();this.yolG.geometry=g;this.yolY=(q)=>{const X=q%N+Y,Z=(q/N|0)+Y;const e=(ky(X,Z)+ky(X+1,Z)+ky(X,Z+1)+ky(X+1,Z+1))/4;return A.su[q]?Math.max(.34,e):e}}
  yon(q){const s=this.s.z,x=q%N,y=q/N|0;for(let r=1;r<3;r++)for(let i=0;i<4;i++){const j=(i+(q%2))%4,a=x+YON[j][0]*r,b=y+YON[j][1]*r;if(a>=0&&b>=0&&a<N&&b<N&&s[b*N+a]===YOL)return j*Math.PI/2}return (q%4)*Math.PI/2}
  tepe(x,y,w=1,h=1){let m=-9;for(let j=0;j<=h;j++)for(let i=0;i<=w;i++)m=Math.max(m,this.kose(x+i+Y,y+j+Y));return m}
  engel(x,z){const a=Math.floor(x+YR),b=Math.floor(z+YR);if(!this.s||a<0||b<0||a>=N||b>=N)return this.zemin(x,z);const q=b*N+a,k=this.s.z[q],l=this.s.l[q],t=k===KONUT?[.1,.35,.48,.7,1.06,1.66][l]:k===TICARET?[.1,.24,.5,.78,1.18,2.05][l]:k===SANAYI?[.1,.3,.4,.8,1.1,1.2][l]:k>=YB?BOY[TUR[k-YB]]??.55:0;return this.zemin(x,z)+t}
  binYon(b){const t=YAPI[b.t],z=this.s.z,A=this.A;if(t.w===1&&t.h===1&&(t.kat==='dukkan'||t.kat==='yol'))return this.yon(b.y*N+b.x);let a=0,c=0;for(let i=-1;i<=t.w;i++)for(let r=1;r<=2;r++){const x=b.x+i,k=b.y+t.h-1+r,g=b.y-r;if(x<0||x>=N)continue;if(k<N){const q=k*N+x;a+=t.kiyi?A.su[q]:z[q]===YOL?1:0}if(g>=0){const q=g*N+x;c+=t.kiyi?A.su[q]:z[q]===YOL?1:0}}return c>a?Math.PI:0}
  binaKur(t){const s=this.s,gr={};
    const ekle=(k,f,x,y,z,r,d,has,ol=1)=>{(gr[k]||(gr[k]={f,l:[]})).l.push(x,y,z,r,d,has,ol)};
    for(let q=0;q<NN;q++){const z=s.z[q];if(z>=KONUT&&z<=TARIM){const x=q%N,y=q/N|0,[k,f]=B.bolgeGeo(z,s.l[q],Math.floor(hs(q,7)*12));ekle(k,f,x-YR+.5,this.tepe(x,y),y-YR+.5,z===TARIM?(hs(Math.floor(x/3),Math.floor(y/3))<.5?0:Math.PI/2):this.yon(q),this.dog[q],s.d[q]?1:z===KONUT&&s.nuf<1?.45:0)}}
    this.pervane=[];this.donmeYer=[];this.dolapYer=null;this.duman=[];this.kalabalik=[];
    for(const b of s.bin){const y=YAPI[b.t],x=b.x-YR+y.w/2,z=b.y-YR+y.h/2,h=this.tepe(b.x,b.y,y.w,y.h);ekle('o_'+b.t,()=>B.ozelGeo(b.t),x,h,z,this.binYon(b),this.binDog.get(b)||0,0);
      if(b.t==='sudolabi')this.dolapYer=[x,h+.8,z,this.binYon(b)];if(b.t==='ruzgar')this.pervane.push([x,h+1.25,z]);if(b.t==='santral')this.duman.push([x-.85,h+1.1,z-.75,2],[x-.2,h+1.1,z-.75,2]);if(b.t==='kaplica')this.duman.push([x-.4,h+.1,z+.4,1.4]);
      if(b.t==='lunapark'){const d=this.binYon(b)?-1:1;this.donmeYer.push([x-.95*d,h+1.22,z-.45*d])}
      if(this.mac&&y.stad){const d=this.binYon(b)?-1:1,B_=b.t==='atastad';this.kalabalik.push({x,z,w:B_?2:2.6,h:B_?1.2:1.6,y:h+.05,t:'saha',kap:22});for(const[dx,dz,w,k]of B_?[[0,2.3,4.6,.4],[2.75,0,.3,3]]:[[0,2.5,4,.8]])this.kalabalik.push({x:x+dx*d,z:z+dz*d,w,h:k,y:h+.02,t:'mac'})}
      {const q=KAL[b.t],r=this.binYon(b),co=Math.cos(r),si=Math.sin(r),yn=Math.abs(si)>.5;if(q)this.kalabalik.push({x:x+q[0]*co+q[1]*si,z:z-q[0]*si+q[1]*co,w:yn?q[3]:q[2],h:yn?q[2]:q[3],y:h+.02+(q[4]||0),t:b.t});else if(['park','kentpark','plaj','kiyipark','universite','taraklievi','okul','stadyum2','gar'].includes(b.t))this.kalabalik.push({x,z,w:y.w-.5,h:y.h-.5,y:h+.02,t:b.t})}}
    // yolun üstündekiler: üst geçit, ışık, köprülü kavşak
    this.rampaYer=new Map();for(const k in s.ust){const q=+k,t=s.ust[k],x=q%N-YR+.5,z=(q/N|0)-YR+.5;let r=0,h=this.yolY(q)+.012;if(t===1)r=eksen(s,q)==='x'?Math.PI/2:0;if(t===3){const e=kavsakEksen(s,this.A,q)||'z',d=e==='x'?1:N;r=e==='x'?Math.PI/2:0;for(let i=-2;i<=2;i++)h=Math.max(h,this.yolY(q+i*d)+.012);for(let i=-2;i<=2;i++)this.rampaYer.set(q+i*d,{e,x,z,h,m:i===0})}
      ekle('o_'+UST[t],()=>B.ozelGeo(UST[t]),x,h,z,r,this.dog[q],0)}
    for(let q=0;q<NN;q++)if(s.z[q]===SANAYI&&s.l[q]>2&&this.duman.length<26&&hs(q,2)<.5)this.duman.push([q%N-YR+.8,this.tepe(q%N,q/N|0)+.95,(q/N|0)-YR+.3,1]);
    const o=this.ob;for(const k in this.mesh)if(!gr[k])this.mesh[k].count=0;
    for(const k in gr){const{f,l}=gr[k],n=l.length/7;let m=this.mesh[k];
      if(!m||m.kap<n){const kap=Math.ceil(n*1.5)+6;if(m){this.sahne.remove(m);m.dispose();m.geometry.dispose()}const g=new THREE.BufferGeometry(),a=f();for(const q of['position','normal','color','aP'])g.setAttribute(q,a.attributes[q]);g.setAttribute('iB',new THREE.InstancedBufferAttribute(new Float32Array(kap*2),2));m=this.mesh[k]=new THREE.InstancedMesh(g,this.mat,kap);m.kap=kap;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;this.sahne.add(m)}
      const ib=m.geometry.attributes.iB;for(let i=0;i<n;i++){const j=i*7;o.position.set(l[j],l[j+1],l[j+2]);o.rotation.set(0,l[j+3],0);o.scale.setScalar(1);o.updateMatrix();m.setMatrixAt(i,o.matrix);ib.setXY(i,l[j+4],l[j+5])}
      m.count=n;m.instanceMatrix.needsUpdate=ib.needsUpdate=true}
    this.kanat.count=Math.min(200,this.pervane.length)}
  // tek binanın geometrisi: hayalet
  hayaletGoster(k,x,y,ok){const h=this.hayalet,t=YAPI[k];if(!k){h.visible=this.halka.visible=false;return}h.geometry=haritaGeo(k);h.position.set(x-YR+t.w/2,this.tepe(kis(x,0,N-1),kis(y,0,N-1),t.w,t.h)+.03,y-YR+t.h/2);{const q=y*N+x,e=t.yolda===1?eksen(this.s,q):t.yolda===3?kavsakEksen(this.s,this.A,q):null;h.rotation.y=t.yolda?(e==='x'?Math.PI/2:0):this.binYon({t:k,x,y})}h.visible=true;this.hayaletM.color.setHex(ok?0xffffff:0xff8573);this.hayaletM.emissive.setHex(ok?0x0b4d1f:0x7a1408);
    const r=t.r||(t.azalt?t.azalt[0]:0);this.halka.visible=!!r;if(r){this.halka.position.set(h.position.x,h.position.y+.25,h.position.z);this.halka.scale.setScalar(r+(t.w-1)/2);this.halka.material.color.setHex(ok?0xffffff:0xff6a55)}}
  ovTemiz(){this.ov.fill(0);this.tOv.needsUpdate=true}
  ovBoya(q,c,a){const i=q*4;const r=(c>>16&255)/255,g=(c>>8&255)/255,b=(c&255)/255;this.ov[i]=r*r*255;this.ov[i+1]=g*g*255;this.ov[i+2]=b*b*255;this.ov[i+3]=a*255;this.tOv.needsUpdate=true}
  yolBoya(q,c,a){const i=q*4,Y=this.yu;Y[i]=c>>16&255;Y[i+1]=c>>8&255;Y[i+2]=c&255;Y[i+3]=a*255;this.tYu.needsUpdate=true}
  yolTemiz(){this.yu.fill(0);this.tYu.needsUpdate=true}
  koniKur(L){const o=this.ob;this.blok.clear();let n=0;for(const q of L){this.blok.set(q,1);if(n<6){o.position.set(q%N-YR+.5,this.yolY(q)+.015,(q/N|0)-YR+.5);o.rotation.set(0,(this.mask[q]&5)?0:Math.PI/2,0);o.scale.setScalar(1);o.updateMatrix();this.koni.setMatrixAt(n++,o.matrix)}}this.koni.count=n;this.koni.instanceMatrix.needsUpdate=true}
  // --- hareketliler
  yolcular(){this.yk=[];this.in=[];const n=this.insan.instanceMatrix.count;for(let i=0;i<270;i++)this.yk.push({q:-1});for(let i=0;i<n;i++)this.in.push({q:-1,bekle:0,i})}
  basla(a,yakin){const L=this.yollar;if(!L.length)return false;let q=L[Math.random()*L.length|0];if(yakin){const k=yakin;let ok=0;for(let t=0;t<14;t++){q=L[Math.random()*L.length|0];const dx=q%N-YR+.5-k.x,dz=(q/N|0)-YR+.5-k.z;if(dx*dx+dz*dz<k.r*k.r){ok=1;break}}if(!ok)return false}
    const m=this.mask[q];if(!m)return false;const y=[0,1,2,3].filter(i=>m>>i&1);a.q=q;a.g=y[Math.random()*y.length|0];a.c=y.length>1?y.filter(i=>i!==a.g)[Math.random()*(y.length-1)|0]:a.g;a.s=Math.random();return true}
  adim(a,ds,yan){a.s+=ds;while(a.s>=1){a.s-=1;const d=YON[a.c],x=a.q%N+d[0],y=(a.q/N|0)+d[1];if(x<0||y<0||x>=N||y>=N||this.s.z[y*N+x]!==YOL){a.q=-1;return null}a.q=y*N+x;const m=this.mask[a.q];a.g=(a.c+2)%4;const s=[];for(let i=0;i<4;i++)if(m>>i&1&&i!==a.g)s.push(i);a.c=s.length?(s.includes((a.g+2)%4)&&Math.random()<.6?(a.g+2)%4:s[Math.random()*s.length|0]):a.g;const rp=this.rampaYer&&this.rampaYer.get(a.q);if(rp&&rp.m)a.c=m>>((a.g+2)%4)&1?(a.g+2)%4:a.g}
    const A=YON[a.g],C=YON[a.c],t=a.s,cx=a.q%N-YR+.5,cz=(a.q/N|0)-YR+.5;
    // giriş kenarı -> merkez -> çıkış kenarı; yan: sağ şerit kayması
    const gx=-A[0],gz=-A[1],P0=[cx+A[0]*.5-gz*yan,cz+A[1]*.5+gx*yan],P2=[cx+C[0]*.5-C[1]*yan,cz+C[1]*.5+C[0]*yan];let P1;
    if(a.g===a.c)P1=[cx+gx*.32,cz+gz*.32];else P1=[cx-(gz+C[1])*yan*.5*(gx===C[0]&&gz===C[1]?1:2),cz+(gx+C[0])*yan*.5*(gx===C[0]&&gz===C[1]?1:2)];
    const u=1-t,x=u*u*P0[0]+2*u*t*P1[0]+t*t*P2[0],z=u*u*P0[1]+2*u*t*P1[1]+t*t*P2[1],dx=2*u*(P1[0]-P0[0])+2*t*(P2[0]-P1[0]),dz=2*u*(P1[1]-P0[1])+2*t*(P2[1]-P1[1]);
    const rp=this.rampaYer&&this.rampaYer.get(a.q);if(rp&&Math.abs(yan)<.2){const d=rp.e==='x'?x-rp.x:z-rp.z;if((rp.e==='x')===(a.g%2===1))return[x,rp.h+rampa(d)+.004,z,Math.atan2(dx,dz)]}
    return[x,this.A.su[a.q]?this.yolY(a.q)+.02:Math.max(this.zemin(x,z),.02)+.02,z,Math.atan2(dx,dz)]}
  hareket(dt,t,kam,o){const ob=this.ob,s=this.s,nuf=s.nuf,T=s.t,tk=T.trafik||0,na=nuf<3?0:Math.min(this.o.dusuk?150:260,Math.floor(3+this.yollar.length*(.28+tk*.3)),Math.floor(4+Math.sqrt(nuf)*(1.1+tk*1.2)))*(o.gece>.6?.6:1),hiz=o.hiz?Math.min(1.6,.9+o.hiz*.15):.0;const say=[0,0,0];
    ob.scale.setScalar(1);
    // şerit doluluğu: önündeki araca çarpmadan bekler
    const dolu=this.dolu||(this.dolu=new Map());dolu.clear();for(let i=0;i<na;i++){const a=this.yk[i];if(a.q<0)continue;const k=a.q*4+a.g,l=dolu.get(k);l?l.push(a.s):dolu.set(k,[a.s])}
    for(let i=0;i<this.yk.length;i++){const a=this.yk[i],k=i%9===4?1:i%9===7?2:0;if(i>=na){a.q=-1;continue}if(a.q<0||s.z[a.q]!==YOL){if(!this.basla(a))continue}a.v=a.v||.8+Math.random()*.5;let ds=dt*a.v*hiz;{const y=(T.yuk?T.yuk[a.q]:0)*(T.yukK||0);if(y>.8)ds*=Math.max(.16,1-(y-.8)*1.3);if(this.blok.has(a.q))ds*=.22;const l=dolu.get(a.q*4+a.g),ar=k===1?.42:.3;if(l)for(const s1 of l)if(s1>a.s&&s1<a.s+ar){ds=0;break}if(ds&&a.s>1-ar){const d=YON[a.c],l2=dolu.get(((a.q/N|0)+d[1])*N*4+(a.q%N+d[0])*4+(a.c+2)%4);if(l2)for(const s1 of l2)if(s1<a.s-1+ar){ds=0;break}}a.bk=ds?0:(a.bk||0)+dt;if(a.bk>7){a.q=-1;a.bk=0;continue}}const p=this.adim(a,ds,k===1?.125:.12);if(!p)continue;const m=this.araba[k];if(say[k]>=m.instanceMatrix.count)continue;ob.position.set(p[0],p[1],p[2]);ob.rotation.set(0,p[3],0);ob.updateMatrix();m.setMatrixAt(say[k]++,ob.matrix)}
    this.araba.forEach((m,k)=>{m.count=say[k];m.instanceMatrix.needsUpdate=true});
    // insanlar: yalnız yakından
    let n=0;if(kam.d<36&&nuf>=1){const yk={x:kam.x,z:kam.z,r:kis(kam.d*.62,5,15)},L=this.kalabalik.filter(b=>Math.hypot(b.x-kam.x,b.z-kam.z)<yk.r+4);for(const b of L){b.kis=0;b.kap=b.t==='saha'?22:b.t==='mac'?999:Math.max(7,Math.round(b.w*b.h*11))}const top=Math.min(this.in.length,Math.floor(nuf*1.2),Math.floor((26+Math.sqrt(nuf)*3.2)*(o.gece>.6?.45:1)*(o.mac?1.8:1)));
      for(let i=0;i<top;i++){const a=this.in[i];let p=null;
        let kal=L.length&&(o.mac?i%2:i%5<2);
        if(kal){if(a.b&&L.includes(a.b)&&a.b.kis<a.b.kap)a.b.kis++;else{a.b=null;const y=L[Math.random()*L.length|0];if(y.kis<y.kap){y.kis++}else kal=0;if(kal)a.yb=y}}
        if(kal){if(!a.b){a.b=a.yb;a.x=a.b.x+(Math.random()-.5)*a.b.w;a.z=a.b.z+(Math.random()-.5)*a.b.h;a.hx=a.x;a.hz=a.z}
          const dx=a.hx-a.x,dz=a.hz-a.z,l=Math.hypot(dx,dz);if(l<.04){a.hx=a.b.x+(Math.random()-.5)*a.b.w;a.hz=a.b.z+(Math.random()-.5)*a.b.h}else{const v=dt*(a.b.t==='saha'?.42:.13)*hiz;a.x+=dx/l*v;a.z+=dz/l*v;a.yo=Math.atan2(dx,dz)}p=[a.x,a.b.y,a.z,a.yo||0]}
        else{a.b=null;const cx=a.q%N-YR-yk.x,cz=(a.q/N|0)-YR-yk.z;if(a.q<0||s.z[a.q]!==YOL||cx*cx+cz*cz>yk.r*yk.r*1.7){a.q=-1;if(!this.basla(a,yk))continue}a.v=a.v||.10+Math.random()*.09;p=this.adim(a,dt*a.v*hiz,(i%3?1:-1)*((this.rampaYer&&this.rampaYer.has(a.q)?.36:.29)+(i%4)*.017))}
        if(!p)continue;ob.position.set(p[0],p[1],p[2]);ob.rotation.set(0,p[3],0);ob.scale.setScalar(1.08+(i%5)*.05);ob.updateMatrix();this.insan.setMatrixAt(n,ob.matrix);n++}}
    this.insan.count=n;this.insan.instanceMatrix.needsUpdate=true;ob.scale.setScalar(1);
    // tren
    let v0=0,v1=0;this.hat.slice(0,2).forEach((h,k)=>{const sr=h.uz+34,f=(t*3.1+k*17)%(sr*2),geri=f>sr,b=geri?f-sr:f;for(let i=0;i<5;i++){let d=b-i*.98;if(geri)d=h.uz-d;if(d<.6||d>h.uz-.6)continue;const u=d/h.uz*h.n,j=u|0,a=h.P[j],c=h.P[Math.min(h.n,j+1)],w=u-j;ob.position.set(a.x+(c.x-a.x)*w,a.y+(c.y-a.y)*w+.02,a.z+(c.z-a.z)*w);ob.rotation.set(0,Math.atan2(c.x-a.x,c.z-a.z)+(geri?Math.PI:0),0);ob.updateMatrix();if(i===0)this.vagon[0].setMatrixAt(v0++,ob.matrix);else if(v1<8)this.vagon[1].setMatrixAt(v1++,ob.matrix)}});
    this.vagon[0].count=v0;this.vagon[1].count=v1;this.vagon.forEach(m=>m.instanceMatrix.needsUpdate=true);
    this.pervane.forEach((p,i)=>{if(i>199)return;ob.position.set(p[0],p[1],p[2]+.06);ob.rotation.set(0,0,-t*1.7-i);ob.updateMatrix();this.kanat.setMatrixAt(i,ob.matrix)});this.kanat.instanceMatrix.needsUpdate=true;
    const dy=this.dolapYer;this.dolap.count=dy?1:0;if(dy){ob.position.set(dy[0],dy[1],dy[2]);ob.rotation.set(0,dy[3],t*.55,'YXZ');ob.updateMatrix();this.dolap.setMatrixAt(0,ob.matrix);this.dolap.instanceMatrix.needsUpdate=true;ob.rotation.order='XYZ'}
    this.donme.count=Math.min(8,this.donmeYer?this.donmeYer.length:0);for(let i=0;i<this.donme.count;i++){const p=this.donmeYer[i];ob.position.set(p[0],p[1],p[2]);ob.rotation.set(0,0,t*.28+i);ob.updateMatrix();this.donme.setMatrixAt(i,ob.matrix)}if(this.donme.count)this.donme.instanceMatrix.needsUpdate=true;
    if(this.hedef.visible){const q=1+.06*Math.sin(t*3.2);this.hedef.scale.set(q,1,q)}}
  hedefGoster(p){this.hedef.visible=!!p;if(p)this.hedef.position.set(p.x-YR,Math.max(.05,this.zemin(p.x-YR,p.y-YR))+.10,p.y-YR)}
  parcacik(){const mk=(n,vs,fs,u)=>{const g=new THREE.BufferGeometry(),a=new Float32Array(n*4);for(let i=0;i<n*4;i++)a[i]=Math.random();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('aR',new THREE.BufferAttribute(a,4));const p=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false}));p.frustumCulled=false;this.sahne.add(p);return p};
    this.yU={uT:B.ORT.uT,uMer:{value:new THREE.Vector3()},uKarM:{value:0},uB:{value:20},uP:{value:2}};
    this.yagis=mk(this.o.dusuk?700:1500,`attribute vec4 aR;uniform float uT,uKarM,uB,uP;uniform vec3 uMer;varying float vK;void main(){vK=uKarM;float h=mix(2.6,.32,uKarM)+aR.w*.3;vec3 p=vec3((aR.x-.5)*2.,fract(aR.y-uT*h),(aR.z-.5)*2.);p.x+=sin(uT*.8+aR.w*20.)*.03*uKarM;p*=vec3(uB,uB*.8,uB);p+=uMer;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=uP*mix(7.,2.6+aR.w*2.5,uKarM)*clamp(18./-q.z,.35,2.2);}`,
      `varying float vK;void main(){vec2 p=gl_PointCoord-.5;float a=vK>.5?smoothstep(.5,.15,length(p)):step(abs(p.x),.055)*smoothstep(.5,.1,abs(p.y))*.6;gl_FragColor=vec4(vK>.5?vec3(1.):vec3(.70,.84,.96),a*.85);if(a<.02)discard;}`,this.yU);this.yagis.visible=false;
    this.dU={uT:B.ORT.uT,uP:this.yU.uP,uGece:B.ORT.uGece};this.dumanP=mk(260,`attribute vec4 aR;uniform float uT,uP;varying float vA;void main(){float y=fract(uT*.16+aR.x);vec3 p=position+vec3(y*.9+sin(uT+aR.y*20.)*.08,y*1.5,y*.35+(aR.z-.5)*.2);p.xz+=(aR.yz-.5)*.25;vA=(1.-y)*smoothstep(0.,.12,y);vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=uP*(12.+y*46.)*clamp(14./-q.z,.1,2.4);if(position.y<-50.)gl_Position=vec4(9.);}`,
      `uniform float uGece;varying float vA;void main(){float a=smoothstep(.5,.0,length(gl_PointCoord-.5))*vA*.42;gl_FragColor=vec4(vec3(.93,.95,.95)*mix(1.,.4,uGece),a);}`,this.dU);}
  yildizKur(){if(!this.yildizP){const g=new THREE.BufferGeometry(),n=170,a=new Float32Array(n*4);for(let i=0;i<n*4;i++)a[i]=Math.random();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('aR',new THREE.BufferAttribute(a,4));
      this.yildizP=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{uT:B.ORT.uT,uP:this.yU.uP},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`attribute vec4 aR;uniform float uT,uP;varying float vA;void main(){float f=fract(uT*(.10+aR.x*.12)+aR.y);vec3 p=position+vec3(0.,f*.55,0.);vA=pow(max(0.,sin(f*3.1416)),2.)*(.55+.45*sin(uT*6.+aR.z*30.));vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=uP*(9.+aR.w*15.)*clamp(16./-q.z,.25,2.2);if(position.y<-50.)gl_Position=vec4(9.);}`,
        fragmentShader:`varying float vA;void main(){vec2 p=abs(gl_PointCoord-.5);float s=max(0.,1.-(p.x+p.y)*2.6-min(p.x,p.y)*9.);float a=(s+smoothstep(.12,.0,length(p))*.9)*vA;gl_FragColor=vec4(vec3(1.4,1.18,.62)*a,a);}`}));this.yildizP.frustumCulled=false;this.sahne.add(this.yildizP)}
    const L=[];for(const b of this.s.bin){const y=YAPI[b.t];if(!y)continue;if(y.kat==='simge'||y.kap==='park'||b.t==='cami'||b.t==='stadyum'||b.t==='lunapark'||b.t==='belediye')for(let k=0;k<(y.kat==='simge'?12:3);k++)L.push([b.x-YR+Math.random()*y.w,this.tepe(b.x,b.y,y.w,y.h)+.1+Math.random()*.45,b.y-YR+Math.random()*y.h])}for(const a of this.anit)for(let k=0;k<16;k++)L.push([a.x+(Math.random()-.5)*4,.4+Math.random()*.5,a.z+(Math.random()-.5)*2.4]);
    const g=this.yildizP.geometry.attributes.position;for(let i=0;i<g.count;i++){const p=L.length?L[(i*7)%L.length]:null;p&&i<L.length*2?g.setXYZ(i,p[0],p[1],p[2]):g.setXYZ(i,0,-99,0)}g.needsUpdate=true}
  dumanKur(){this.yildizKur();const g=this.dumanP.geometry.attributes.position,D=this.duman;for(let i=0;i<g.count;i++){if(!D.length||i>=D.length*14)g.setXYZ(i,0,-99,0);else{const d=D[i%D.length];g.setXYZ(i,d[0],d[1],d[2])}}g.needsUpdate=true}
  // ortam: {saat,gece,mev:Vector4,kar,yagis 0|1|2,sel}
  guncelle(dt,t,o,kam){const g=this.gunes;const a=(o.saat-6)/12*Math.PI,gun=o.saat>=6&&o.saat<18,e=gun?a:(o.saat<6?o.saat+6:o.saat-18)/12*Math.PI;
    const yk=Math.max(.36,Math.sin(e)),yon=new THREE.Vector3(Math.cos(e)*.85,yk,.42).normalize(),bul=o.yagis?.55:1,al=1-kis((Math.sin(a)-.12)/.4,0,1);
    g.color.setRGB(1,.94-.24*al*(gun?1:0),.78-.42*al*(gun?1:0));if(o.gece>.5)g.color.setRGB(.55,.70,1);g.intensity=(gun?3.5*bul*kis(Math.sin(a)*4,.15,1):.62)*(o.kar>.4?.86:1);
    this.gok.intensity=(1.18-.58*o.gece)*(o.yagis?1.3:1);this.gok.color.setRGB(.86-.42*o.gece,.94-.36*o.gece,1);this.gok.groundColor.setRGB(.42-.28*o.gece,.46-.28*o.gece,.32-.10*o.gece);
    const c=[.58,.86,.99],n=[.045,.085,.15],b=[.62,.68,.72],w=[1,.74,.52],f=(i)=>{let v=o.yagis?b[i]:c[i];if(gun)v+=(w[i]-v)*al*.55*(o.yagis?.3:1);return v+(n[i]-v)*o.gece};this.sahne.background.setRGB(f(0),f(1),f(2),THREE.SRGBColorSpace);this.sahne.fog.color.copy(this.sahne.background);const uz=Math.max(0,kam.d-55);this.sahne.fog.near=(o.yagis?62:95)+uz*1.3;this.sahne.fog.far=(o.yagis?165:215)+uz*1.3;
    const S=kis(kam.d*.95,10,58),q=S/256,tx=Math.round(kam.x/q)*q,tz=Math.round(kam.z/q)*q;g.target.position.set(tx,0,tz);g.position.set(tx+yon.x*90,yon.y*90,tz+yon.z*90);const k=g.shadow.camera;if(Math.abs(k.right-S)>S*.04){k.left=k.bottom=-S;k.right=k.top=S;k.near=Math.max(4,80-S*1.1);k.far=100+S*1.1;k.updateProjectionMatrix();g.shadow.bias=-.022/(k.far-k.near)}g.shadow.normalBias=.004+S*.0006;
    this.suU.uSun.value.copy(yon);this.suU.uLin.value=o.post?1:0;this.suU.uGok.value.setRGB(f(0),f(1),f(2));this.suU.uSis.value.setRGB(f(0),f(1),f(2));this.su.position.y=o.sel||0;this.suU.uSel.value=kis((o.sel||0)*4,0,1);
    this.yagis.visible=!!o.yagis;if(o.yagis){this.yU.uMer.value.set(kam.x,this.zemin(kam.x,kam.z),kam.z);this.yU.uKarM.value=o.yagis===2?1:0;this.yU.uB.value=kis(kam.d*.8,7,45)}
    this.hareket(dt,t,kam,o);this.sus(dt,t,o);this.U.uIz.value+=((o.izgara?1:0)-this.U.uIz.value)*Math.min(1,dt*8)}
}
