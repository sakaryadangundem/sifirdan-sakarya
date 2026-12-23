// İlçe arazisi: yükseklik, su, eğim, tren hattı.
import{N,NN}from'./sim.js';
const G0=192,Y=64;
export const coz16=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Int16Array(u.buffer)};
export const coz8=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
export function araziCoz(j){
  const h=coz16(j.h),c=coz8(j.c),A={su:new Uint8Array(NN),dik:new Uint8Array(NN),ray:new Uint8Array(NN),yuk:new Float32Array(NN),suya:new Uint8Array(NN).fill(9),orman:new Uint8Array(NN),kum:new Uint8Array(NN),kx:j.kasaba[0]-Y,ky:j.kasaba[1]-Y,h,c,j};
  const k=(x,y)=>h[y*(G0+1)+x]/1000;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=y*N+x,X=x+Y,Z=y+Y,a=[k(X,Z),k(X+1,Z),k(X,Z+1),k(X+1,Z+1)],mn=Math.min(...a),mx=Math.max(...a),cl=c[Z*G0+X];
    A.yuk[q]=(a[0]+a[1]+a[2]+a[3])/4;A.su[q]=A.yuk[q]<0||(cl&15)===3?1:0;A.dik[q]=A.su[q]?0:mx-mn<.42?0:mx-mn<.9?1:2;A.orman[q]=(cl>>4)&7;A.kum[q]=(cl&15)===4?1:0}
  for(const r of j.ray)for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*4);for(let t=0;t<=n;t++){const x=Math.floor(a[0]+(b[0]-a[0])*t/n)-Y,y=Math.floor(a[1]+(b[1]-a[1])*t/n)-Y;if(x>=0&&y>=0&&x<N&&y<N)A.ray[y*N+x]=1}}
  let L=[];for(let i=0;i<NN;i++)if(A.su[i]){A.suya[i]=0;L.push(i)}
  for(let d=1;d<9;d++){const M=[];for(const q of L)for(const e of[1,-1,N,-N]){const w=q+e;if(w<0||w>=NN||Math.abs(w%N-q%N)>1)continue;if(A.suya[w]>d){A.suya[w]=d;M.push(w)}}L=M}
  return A}
