// Oyun kuralları. Çizimden bağımsız: node ile de çalışır.
import{ILCELER,ILLER,YAPI,TUR,KAP,PROJE,KOMSU,SEVIYE}from'./veri.js';
export const N=64,NN=N*N,BOS=0,YOL=1,KONUT=2,TICARET=3,SANAYI=4,TARIM=5,YB=20;
export const AY=30,YIL=360;
export const EVKAP=[0,14,44,115,270,540],TICK=[0,8,26,70,160,300],SANK=[0,14,42,95,170,260];
const kis=(v,a,b)=>v<a?a:v>b?b:v;
export const seviye=n=>{let i=0;while(i+1<SEVIYE.length&&n>=SEVIYE[i+1][0])i++;return i};
export function rast(s){return()=>{s=Math.imul(s^s>>>15,s|1);s^=s+Math.imul(s^s>>>7,s|61);return((s^s>>>14)>>>0)/4294967296}}

export function yeniOyun(){
  return{v:2,hf:0,moral:0,seri:0,sayi:0,para:32000,gun:75,hiz:1,projeler:[],basarim:{},say:{},gorev:0,gorevSay:{},vergi:10,haber:[],
    il:ILLER.map(o=>({ad:o.ad,n:o.n,b:o.n,e:(Math.random()-.4)*.012,pl:Math.random()*4|0})),
    sehir:{},sonOlay:0,enIyi:81,ziyaret:{}};
}
export const koyNuf=()=>0; // henüz girilmemiş ilçeler bomboş
export function yeniSehir(idx,arazi){
  const s={idx,id:ILCELER[idx].id,z:new Uint8Array(NN),l:new Uint8Array(NN),d:new Uint8Array(NN),bin:[],ust:{},nuf:0,yolT:0,mac:0};
  koyKur(s,arazi);s.yolT=say(s,YOL);sayim(s,null);return s;
}
const say=(s,k)=>{let n=0;for(let i=0;i<NN;i++)if(s.z[i]===k)n++;return n};
// arazi: {su:Uint8Array(NN), dik:Uint8Array(NN) 0 düz 1 yol olur 2 olmaz, ray:Uint8Array, kiyi:Uint8Array, kx,ky}
function koyKur(s,A){
  const cx=kis(A.kx|0,11,52),cy=kis(A.ky|0,11,52);let bx=cx,by=cy;
  for(let r=0;r<14;r++){let ok=false;for(let a=0;a<16&&!ok;a++){const x=kis(Math.round(cx+Math.cos(a*.393)*r),9,54),y=kis(Math.round(cy+Math.sin(a*.393)*r),9,54);let t=0;for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++){const q=(y+j)*N+x+i;if(A.su[q]||A.dik[q]||A.ray[q])t++}if(t<3){bx=x;by=y;ok=true}}if(ok)break}
  s.kx=bx;s.ky=by;
  for(const yon of [0,1]){const p=yolBul(A,bx,by,yon);if(p)for(const q of p)s.z[q]=YOL}
  const yolY=(x0,y0,x1,y1)=>{for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++){const q=y*N+x;if(!A.su[q]&&!A.ray[q]&&A.dik[q]<2)s.z[q]=YOL}};
  yolY(bx,by-2,bx,by+2);yolY(bx-3,by,bx+3,by);
  // yalnız birkaç terk edilmiş ev
  const r=rast(s.idx*97+13);let ev=0;
  const boS=(x,y)=>{const q=y*N+x;return x>0&&y>0&&x<N-1&&y<N-1&&!s.z[q]&&!A.su[q]&&!A.ray[q]&&!A.dik[q]};
  for(let t=0;t<500&&ev<4;t++){const x=bx-4+(r()*9|0),y=by-3+(r()*7|0);if(boS(x,y)&&yolYakin(s,x,y,1)){s.z[y*N+x]=KONUT;s.l[y*N+x]=1;ev++}}
}
function yolBul(A,sx,sy,yon){ // iki karşı kenara ana yol
  const git=hedef=>{const M=new Float32Array(NN).fill(1e9),K=new Int16Array(NN).fill(-1),H=[[0,sy*N+sx]];M[H[0][1]]=0;
    while(H.length){let m=0;for(let i=1;i<H.length;i++)if(H[i][0]<H[m][0])m=i;const[c,q]=H.splice(m,1)[0];if(c>M[q])continue;const x=q%N,y=q/N|0;if(hedef(x,y)){const p=[];let k=q;while(k>=0){p.push(k);k=K[k]}return[c,p]}
      const gd=K[q]>=0?q-K[q]:0;for(const d of[1,-1,N,-N]){if((d===1&&x===N-1)||(d===-1&&x===0)||(d===N&&y===N-1)||(d===-N&&y===0))continue;const w=q+d;if(A.dik[w]>1)continue;const e=c+1+(A.su[w]?9:0)+(A.ray[w]?3:0)+A.dik[w]*3+(gd&&gd!==d?1.5:0);if(e<M[w]){M[w]=e;K[w]=q;H.push([e,w])}}}
    return null};
  const a=yon?git((x,y)=>x===0):git((x,y)=>x===N-1),b=yon?git((x,y)=>y===N-1):git((x,y)=>y===0);
  if(!a)return b&&b[1];if(!b)return a[1];return(a[0]<=b[0]+6?a:b)[1];
}
export function yolYakin(s,x,y,r){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const a=x+i,b=y+j;if(a>=0&&b>=0&&a<N&&b<N&&s.z[b*N+a]===YOL&&Math.abs(i)+Math.abs(j)<=r+(r>1?1:0))return true}return false}

// ---- türetilmiş değerler
export function sayim(s,G){
  const T=s.t||(s.t={kap:{},skor:new Uint8Array(NN),kir:new Float32Array(NN),yol2:new Uint8Array(NN)});
  for(const k of KAP)(T.kap[k]||(T.kap[k]=new Uint8Array(NN))).fill(0);
  T.kir.fill(0);let guc=0,su=0,g=0,is=0,tur=0,trf=0,goc=0,tarK=1,sanK=1,bi=0,dtic=0,nese=0;T.var={};s.ust=s.ust||{};const AZ=T.az||(T.az=new Float32Array(NN));AZ.fill(1);const dk=new Set;
  const daire=(cx,cy,r,f)=>{for(let y=Math.max(0,Math.ceil(cy-r));y<=Math.min(N-1,cy+r);y++)for(let x=Math.max(0,Math.ceil(cx-r));x<=Math.min(N-1,cx+r);x++){const d=Math.hypot(x-cx,y-cy);if(d<=r)f(y*N+x,1-d/r)}};
  for(const b of s.bin){const t=YAPI[b.t],cx=b.x+(t.w-1)/2,cy=b.y+(t.h-1)/2;T.var[b.t]=(T.var[b.t]||0)+1;
    g+=t.g||0;guc+=t.guc||0;su+=t.su||0;is+=t.is||0;tur+=t.turizm||0;trf+=t.trafik||0;goc+=t.goc||0;tarK+=t.tarK||0;sanK+=t.sanK||0;bi+=3+(t.w*t.h)*2;dtic+=t.tic||0;nese+=t.nese||0;if(t.kat==='dukkan')dk.add(b.t);if(t.azalt)daire(cx,cy,t.azalt[0],q=>AZ[q]*=t.azalt[1]);
    if(t.kap)daire(cx,cy,t.r+(t.w-1)/2,(q,k)=>{const v=t.kap==='park'?Math.round(60+k*195):255;const K=T.kap[t.kap];K[q]=Math.max(K[q],v)});
    if(t.kir)daire(cx,cy,t.kir+4,(q,k)=>{T.kir[q]+=k*t.kir*.16})}
  for(const q in s.ust){const k=UST[s.ust[q]],t=YAPI[k];if(!t)continue;T.var[k]=(T.var[k]||0)+1;g+=t.g;daire(q%N,q/N|0,t.azalt[0],i=>AZ[i]*=t.azalt[1])}
  T.cesit=dk.size;T.nese=nese+Math.min(8,dk.size*.55);
  let ev=0,tk=dtic,sk=0,tar=0,yol=0,bos=0;T.bos2=T.bos3=T.bos4=T.bos5=0;
  T.yol2.fill(0);
  for(let i=0;i<NN;i++)if(s.z[i]===YOL){yol++;const x=i%N,y=i/N|0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(Math.abs(a)+Math.abs(b)<=3&&x+a>=0&&y+b>=0&&x+a<N&&y+b<N)T.yol2[(y+b)*N+x+a]=1}
  for(let i=0;i<NN;i++){const z=s.z[i],l=s.l[i];if(z<KONUT||z>TARIM)continue;const k=s.d[i]?.35:1;
    if(z===KONUT)ev+=EVKAP[l]*k;else if(z===TICARET)tk+=TICK[l]*k;else if(z===SANAYI){sk+=SANK[l]*k;if(l)daire(i%N,i/N|0,2.5+l*.9,(q,m)=>{T.kir[q]+=m*(.35+l*.16)})}else if(l)tar++;if(!l){bos++;T['bos'+z]=(T['bos'+z]||0)+1}}
  Object.assign(T,{ev,tk,sk,tar,yol,guc,su,gider:g+bi*.0+Math.max(0,yol-(s.yolT||0))*.4,is,tur,trf,goc,tarK,sanK,bos});
  trafikYuk(s,T);s.kirli=false;return T;
}
export const UST=[null,'ustgecit','isik','kavsak'];
const kom=(s,q)=>{const x=q%N,y=q/N|0;return(y<N-1&&s.z[q+N]===YOL?1:0)|(x<N-1&&s.z[q+1]===YOL?2:0)|(y>0&&s.z[q-N]===YOL?4:0)|(x>0&&s.z[q-1]===YOL?8:0)};
export const yolKom=kom;
const SAY4=m=>(m&1)+(m>>1&1)+(m>>2&1)+(m>>3&1);
// her yol parçasının yükü: çevredeki insan ve iş, yol sıklığına bölünür
function trafikYuk(s,T){const A=T.sat||(T.sat=new Float64Array((N+1)*(N+1))),B=T.satY||(T.satY=new Float64Array((N+1)*(N+1)));
  for(let y=0;y<N;y++){let a=0,b=0;for(let x=0;x<N;x++){const q=y*N+x,z=s.z[q],l=s.l[q];a+=z===KONUT?EVKAP[l]:z===TICARET?TICK[l]*1.5:z===SANAYI?SANK[l]*1.1:z>=YB?14:0;b+=z===YOL?1:0;const i=(y+1)*(N+1)+x+1;A[i]=A[i-N-1]+a;B[i]=B[i-N-1]+b}}
  const Y=T.yuk||(T.yuk=new Float32Array(NN));Y.fill(0);T.yolL=[];const top=(S,x0,y0,x1,y1)=>S[y1*(N+1)+x1]-S[y0*(N+1)+x1]-S[y1*(N+1)+x0]+S[y0*(N+1)+x0];
  for(let q=0;q<NN;q++){if(s.z[q]!==YOL)continue;const x=q%N,y=q/N|0,a=Math.max(0,x-5),b=Math.max(0,y-5),c=Math.min(N,x+6),d=Math.min(N,y+6),k=SAY4(kom(s,q));Y[q]=top(A,a,b,c,d)/(top(B,a,b,c,d)+7)/64*(k>2?1.3:.92)*T.az[q];T.yolL.push(q)}}

export function skorla(s,G){ // hücre refahı ve ortalama
  const T=s.t,n=s.nuf,p=G?G.projeler:[],vergi=G?G.vergi:10;
  const isler=T.tk+T.sk+T.is+T.tar*9+T.tur*.35,isg=n*.42;
  T.isler=isler;T.issiz=kis((isg-isler)/Math.max(isg,40),0,1);T.acik=kis((isler-isg)/Math.max(isg,40),0,1);
  T.gucK=T.guc?kis(T.guc/Math.max(1,n+T.sk*.5),0,1):0;T.suK=T.su?kis(T.su/Math.max(1,n+T.sk*.3),0,1):0;
  // trafik: yolların yükü 1'i geçince kilitlenme başlar
  {const dl=T.ev?kis(n/T.ev,0,1):0,k=dl*(p.includes('adatren')?.86:1)*(p.includes('metro')?.5:1)*(G&&G.karYol?1.35:1);T.yukK=k;let t0=0,w=0;const J=[];for(const q of T.yolL){const v=T.yuk[q]*k,a=Math.min(1,T.yuk[q]);w+=a;if(v>1){t0+=Math.min(1,(v-1)*1.1)*a;if(SAY4(kom(s,q))>2&&v>1.12)J.push([v,q])}}
  T.trafik=w>6?kis(t0/w*1.5,0,1):0;J.sort((a,b)=>b[0]-a[0]);T.kilit=[];for(const[v,q]of J){if(T.kilit.length>3)break;if(T.kilit.every(o=>Math.hypot(o.q%N-q%N,(o.q/N|0)-(q/N|0))>8))T.kilit.push({q,v})}}
  const ort=46-(1-T.gucK)*34-(1-T.suK)*30-T.issiz*16-(vergi-10)*1.7-T.trafik*17+(p.includes('sehirh')?5:0)+(p.includes('donusum')?4:0)+T.nese+(G&&G.moral||0)-(s.dert||0)+Math.min(4,T.acik*6);
  let top=0,ag=0,hs=0;const K=T.kap;
  for(let i=0;i<NN;i++){if(s.z[i]!==KONUT)continue;let v=ort+(K.sag[i]?10:0)+(K.okul[i]?9:0)+(K.lise[i]?6:0)+K.park[i]*.043+(K.kul[i]?7:0)+(K.guv[i]?6:0)+(K.itf[i]?3:0)-Math.min(26,T.kir[i]*9)-(s.d[i]?22:0);
    if(!T.yol2[i])v-=20;v=kis(v,1,100);T.skor[i]=v;if(s.d[i])hs++;const a=EVKAP[s.l[i]];top+=v*a;ag+=a}
  T.hasar=hs;s.refah=ag?top/ag:kis(ort,1,100);
  T.cek=kis(.60+(s.refah-50)/100*.95+T.acik*.30-T.issiz*.55+T.goc+(p.includes('adatren')?.06:0)+(p.includes('metro')?.1:0),.05,1);
  T.dol=T.ev?n/T.ev:1;
  T.talep={konut:kis((T.dol/T.cek-.80)/.17,0,1)*kis((T.cek-.38)/.34,0,1),ticaret:kis((n*.17+T.tur*.4-T.tk)/(n*.17+20)+.12,0,1),sanayi:kis((isg-isler)/(isg+30)+.25,0,1)};
}
const HIZ=[.95,.42,.24,.15,.10];
const YAZ=ay=>ay>=5&&ay<=8;
export function maliye(s,G){ // aylık
  const T=s.t,b=ILCELER[s.idx].bon,v=G.vergi/10,p=G.projeler,ay=(G.gun/AY|0)%12;
  const fil=kis(s.nuf*.42/Math.max(1,T.isler),0,1),yk=(p.includes('yol')?1.12:1);
  const g={ev:s.nuf*.62*v,tic:T.tk*fil*1.35*v*(b.tic||1)*yk*(p.includes('tekno')?1.25:1)*kis(.4+(s.nuf*.2+T.tur)/Math.max(1,T.tk)*.6,.3,1),san:(T.sk+T.is*1.1)*fil*1.2*v*(b.san||1)*T.sanK*yk,
    tar:T.tar*13*(b.tar||1)*T.tarK*(ay>=10||ay<2?.7:1.1),tur:(T.tur>700?700+(T.tur-700)*.55:T.tur)*1.5*(b.turizm||1)*(.5+s.refah/100)*(YAZ(ay)?1.35:.85)};
  g.gelir=g.ev+g.tic+g.san+g.tar+g.tur;g.gider=T.gider+s.nuf*.10+Math.pow(s.nuf,1.12)*.012;g.net=g.gelir-g.gider;return g;
}
export const evIzin=(s,q)=>{const T=s.t,v=T.skor[q],n=s.nuf;let m=1;if(v>=44&&T.gucK>.96&&T.suK>.96)m=2;if(m===2&&v>=56&&T.kap.sag[q]&&n>=300)m=3;if(m===3&&v>=68&&T.kap.okul[q]&&n>=2200)m=4;if(m===4&&v>=78&&T.kap.lise[q]&&n>=9000)m=5;return m};
export const isIzin=n=>n>=40000?5:n>=9000?4:n>=2200?3:n>=350?2:1;
// bir gün. degisen: hücre listesi (çizim için)
export function gun(s,G,degisen,kat=1){
  if(s.kirli!==false||!s.t)sayim(s,G);skorla(s,G);const T=s.t;
  const h=T.guc>0&&T.su>0?T.ev*T.cek:0;s.nuf+=(h-s.nuf)*(h>s.nuf?.032:.03)*kat;if(h>0&&s.nuf<h)s.nuf+=.12;s.nuf=Math.max(s.nuf,0);
  const dene=2.2*kat+(T.bos+Math.sqrt(T.ev+T.tk+T.sk))*.075*kat;let b=0;
  if(!s.liste||s.listeK!==s.surum){s.liste=[];for(let i=0;i<NN;i++)if(s.z[i]>=KONUT&&s.z[i]<=TARIM)s.liste.push(i);s.listeK=s.surum}
  const L=s.liste,n_=s.nuf;
  for(let t=0;t<dene&&L.length;t++){const q=L[Math.random()*L.length|0],z=s.z[q],l=s.l[q];if(s.d[q]||!T.yol2[q])continue;
    if(z===TARIM){if(l<3&&Math.random()<.5){s.l[q]=l+1;degisen&&degisen.push(q);b=1}continue}
    if(!T.guc||!T.su)continue;const tl=z===KONUT?(n_<60?1:T.talep.konut):z===TICARET?T.talep.ticaret:T.talep.sanayi;const m=z===KONUT?evIzin(s,q):isIzin(s.nuf);
    if(l<m&&l<5&&Math.random()<tl*HIZ[l]){s.l[q]=l+1;degisen&&degisen.push(q);b=1}
    else if(z===KONUT&&l>1&&l>m+1&&Math.random()<.02){s.l[q]=l-1;degisen&&degisen.push(q);b=1}}
  if(b)s.kirli=true;
}
// ---- inşa kuralları: null = olur, metin = neden olmaz
export function yapiEngel(s,A,G,k,x,y){
  const t=YAPI[k];if(s.nuf<(t.ac||0))return`${t.ac.toLocaleString('tr-TR')} nüfusta açılır`;
  if(t.yolda)return ustEngel(s,A,t.yolda,x,y);if(t.tek&&s.bin.some(b=>b.t===k))return'Bu ilçede zaten var';if(t.kat==='simge'){if(!ILCELER[s.idx].simge.includes(k))return'Bu yapı başka ilçenin';if(s.bin.some(b=>b.t===k))return'Bu yapı zaten var'}
  if(x<0||y<0||x+t.w>N||y+t.h>N)return'Harita dışı';let kiyi=false,yol=false,su=0;
  for(let j=0;j<t.h;j++)for(let i=0;i<t.w;i++){const q=(y+j)*N+x+i;if(A.su[q]){su++;if(!t.kiyi)return'Su üstüne kurulmaz'}if(A.dik[q])return'Zemin fazla dik';if(A.ray[q])return'Tren hattı geçiyor';if(s.z[q]===YOL)return'Yol geçiyor';if(s.z[q]>=YB)return'Burada bina var'}
  if(su>t.w*t.h*.5)return'Kıyıya biraz daha yaklaştır';
  for(let j=-2;j<t.h+2;j++)for(let i=-2;i<t.w+2;i++){const a=x+i,b=y+j;if(a<0||b<0||a>=N||b>=N)continue;const q=b*N+a;if(A.su[q])kiyi=true;if(s.z[q]===YOL)yol=true}
  if(t.kiyi&&!kiyi)return'Su kenarına kurulmalı';if(!yol&&k!=='ruzgar')return'Yola yakın olmalı';return null;
}
// yolun üstüne kurulanlar
export const eksen=(s,q)=>{const m=kom(s,q);return(m&5)===5&&!(m&10)?'z':(m&10)===10&&!(m&5)?'x':null};
export function kavsakEksen(s,A,q){const x=q%N,y=q/N|0;const duz=(d,k)=>{for(const g of[-1,1])for(let i=1;i<=3;i++){const a=x+(d?g*i:0),b=y+(d?0:g*i);if(a<0||b<0||a>=N||b>=N)return false;const w=b*N+a;if(s.z[w]!==YOL||A.su[w]||A.ray[w]||s.ust[w])return false;if(i<3&&kom(s,w)&k)return false}return true};return duz(1,5)?'x':duz(0,10)?'z':null}
function ustEngel(s,A,t,x,y){const q=y*N+x;if(x<0||y<0||x>=N||y>=N||s.z[q]!==YOL)return t===1?'Düz bir yolun üstüne kur':'Bir kavşağa kur';if(s.ust[q])return'Burada zaten bir şey var';if(A.su[q])return'Köprünün üstüne kurulmaz';
  for(const p in s.ust)if(s.ust[p]===3&&Math.abs(p%N-x)+Math.abs((p/N|0)-y)<=3&&(p%N===x||(p/N|0)===y))return'Köprülü kavşağa fazla yakın';
  if(t===1)return eksen(s,q)?null:'Kavşağa değil, düz yola kur';if(SAY4(kom(s,q))<3)return'Üç ya da dört yolun birleştiği yere kur';if(t===3&&!kavsakEksen(s,A,q))return'İki yanında üçer parça düz ve boş yol olmalı';return null}
export function yapiKoy(s,k,x,y){if(YAPI[k].yolda){s.ust[y*N+x]=YAPI[k].yolda;s.kirli=true;s.surum=(s.surum||0)+1;return}const t=YAPI[k],kod=YB+TUR.indexOf(k);for(let j=0;j<t.h;j++)for(let i=0;i<t.w;i++){const q=(y+j)*N+x+i;s.z[q]=kod;s.l[q]=0;s.d[q]=0}s.bin.push({t:k,x,y});s.kirli=true;s.surum=(s.surum||0)+1}
export const binBul=(s,x,y)=>s.bin.findIndex(b=>{const t=YAPI[b.t];return x>=b.x&&y>=b.y&&x<b.x+t.w&&y<b.y+t.h});
export function hucreEngel(s,A,k,q){ // yol ve bölgeler
  if(s.z[q]>=YB)return 1;if(k==='yol')return A.dik[q]>1||s.z[q]===YOL?1:0;return A.su[q]||A.dik[q]||A.ray[q]||s.z[q]===YOL||s.z[q]===YAPI[k].b+1?1:0}
export const yolFiyat=(A,q)=>A.su[q]?420:40+(A.dik[q]?60:0);
// ---- diğer iller: her biri kendi planını seçen basit yapay zekâ
const PLAN=[['sanayi','yeni fabrikalar açtı',.016],['tarım','çiftçiye destek verdi',.006],['turizm','turizme yatırım yaptı',.010],['tasarruf','yatırımları durdurdu',-.012]];
export function illerAy(G,sakNuf,artis){
  const ek=kis(artis/40000,0,1);
  for(const o of G.il){
    if(Math.random()<.035){const kucuk=o.n<o.b;const i=Math.random()<(kucuk?.75:.55)?Math.random()*3|0:3;if(i!==o.pl){o.pl=i;if(o.n>300000||KOMSU[o.ad])haberEkle(G,`${o.ad} ${PLAN[i][1]}`)}}
    o.e+=(PLAN[o.pl][2]-o.e)*.12+(Math.random()-.5)*.009;o.e-=(o.n/o.b-1)*.012;o.e=kis(o.e,-.035,.04);
    let d=o.e/12*4;if(KOMSU[o.ad])d-=ek*.0035*KOMSU[o.ad];o.f=o.n*d;o.n=Math.max(20000,o.n*(1+d))}
}
export function haberEkle(G,m,t,a,s){G.haber.unshift({m,t:t||0,g:G.gun,...(a?{a}:{}),...(s?{s}:{})});if(G.haber.length>40)G.haber.length=40}
export function siralama(G,n){const L=G.il.map(o=>({ad:o.ad,n:o.n,f:o.f||0}));L.push({ad:'Sakarya',n,ben:1});L.sort((a,b)=>b.n-a.n);return L}
export function ilNufus(G){let t=0;for(let i=0;i<16;i++){const s=G.sehir[ILCELER[i].id];t+=s?s.nuf:koyNuf(i)}return t}
// ---- afet ve onarım
export function firtinaUygula(s,G,gucu){ // hasar listesi: çatılar uçar
  const h=[],T=s.t,k=G.projeler.includes('donusum')?.35:1;
  for(let i=0;i<NN;i++){const z=s.z[i],l=s.l[i];if(z<KONUT||z>SANAYI||!l||s.d[i])continue;let p=gucu*(.012+l*.012)*k*(T.kap.itf[i]?.5:1);if(Math.random()<p){s.d[i]=1;h.push(i)}}
  s.kirli=true;return h}
export function selUygula(s,G,A,yuk){const h=[],k=G.projeler.includes('set')?.3:1;
  for(let i=0;i<NN;i++){const z=s.z[i];if(z<KONUT||z>TARIM||!s.l[i]||s.d[i])continue;if(A.yuk[i]<yuk&&A.suya[i]<5&&Math.random()<.6*k*(s.t.kap.itf[i]?.5:1)){s.d[i]=1;h.push(i)}}s.kirli=true;return h}
export const onarFiyat=s=>{let f=0;for(let i=0;i<NN;i++)if(s.d[i])f+=80+s.l[i]*s.l[i]*45;return f};
export function onar(s){const h=[];for(let i=0;i<NN;i++)if(s.d[i]){s.d[i]=0;h.push(i)}s.kirli=true;return h}
// ---- kayıt
const rle=a=>{let o='';for(let i=0;i<a.length;){let j=i;while(j<a.length&&a[j]===a[i]&&j-i<999)j++;const n=j-i;o+=a[i].toString(36)+(n>1?'x'+n.toString(36):'')+',';i=j}return o};
const coz=(t,n)=>{const a=new Uint8Array(n);let i=0;for(const p of t.split(',')){if(!p)continue;const[v,c]=p.split('x');const k=c?parseInt(c,36):1;a.fill(parseInt(v,36),i,i+k);i+=k}return a};
export function kaydet(G){const S={};for(const k in G.sehir){const s=G.sehir[k];S[k]={i:s.idx,z:rle(s.z),l:rle(s.l),d:rle(s.d),b:s.bin.map(b=>[b.t,b.x,b.y]),n:Math.round(s.nuf),k:[s.kx,s.ky],yt:s.yolT,r:Math.round(s.refah||50),mc:s.mac||0,u:Object.entries(s.ust||{}).map(([q,t])=>[+q,t])}}
  const{sehir,...R}=G;return JSON.stringify({...R,para:Math.round(G.para),il:G.il.map(o=>[o.ad,Math.round(o.n),+o.e.toFixed(4),o.pl]),sehir:S})}
export function yukle(j){const o=typeof j==='string'?JSON.parse(j):j;const taban=Object.fromEntries(ILLER.map(x=>[x.ad,x.n]));
  const G={...yeniOyun(),...o,v:o.v||1,il:o.il.map(a=>({ad:a[0],n:a[1],e:a[2],pl:a[3],b:taban[a[0]]||a[1]})),sehir:{}};
  for(const k in o.sehir){const a=o.sehir[k];G.sehir[k]={idx:a.i,id:k,z:coz(a.z,NN),l:coz(a.l,NN),d:coz(a.d,NN),bin:a.b.filter(b=>YAPI[b[0]]).map(b=>({t:b[0],x:b[1],y:b[2]})),nuf:a.n,kx:a.k[0],ky:a.k[1],yolT:a.yt,refah:a.r,mac:a.mc,ust:Object.fromEntries((a.u||[]).filter(e=>UST[e[1]]))}}
  return G}

// yol değişince havada kalan üst geçit ve kavşakları kaldır
export function ustTemizle(s,A){const L=[];for(const k in s.ust){const q=+k,t=s.ust[k];if(s.z[q]!==YOL||(t===1?!eksen(s,q):SAY4(kom(s,q))<3||(t===3&&!kavsakEksen(s,A,q)))){delete s.ust[k];L.push(UST[t])}}if(L.length)s.kirli=true;return L}
