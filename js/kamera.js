// Harita kamerası: kaydırma, yakınlaşma, döndürme. Yakınlaştıkça kamera yere yatar.
import * as THREE from 'three';
export const sinir=(v,a,b)=>v<a?a:v>b?b:v;
export const yumusa=(a,b,x)=>{x=sinir((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export class Kamera{
  constructor(o){
    this.cam=new THREE.PerspectiveCamera(o.fov||38,1,o.near||.1,o.far||900);
    this.o=o;this.x=this.hx=o.x||0;this.z=this.hz=o.z||0;this.d=this.hd=o.d;
    this.yaw=this.hyaw=o.yaw||0;this.egim=this.hegim=0;this.y0=0;this.sars=0;
  }
  boyut(w,h){this.w=w;this.h=h;this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
  aci(d){const o=this.o,t=yumusa(Math.log(o.min),Math.log(o.max),Math.log(d));return o.yakinAci+(o.uzakAci-o.yakinAci)*t}
  kaydir(dx,dy){
    const s=2*this.hd*Math.tan(this.cam.fov*Math.PI/360)/this.h,p=sinir(this.aci(this.hd)+this.hegim,.2,1.55);
    const c=Math.cos(this.hyaw),n=Math.sin(this.hyaw),a=-dx*s,b=-dy*s/Math.max(.35,Math.sin(p));
    this.hx+=a*c+b*n;this.hz+=-a*n+b*c;this.kisitla();
  }
  yaklas(k,px,py){
    const e=this.hd;this.hd=sinir(this.hd*k,this.o.min*.8,this.o.max*1.15);
    if(px!=null){const s=2*Math.tan(this.cam.fov*Math.PI/360)/this.h*(e-this.hd);const dx=(px-this.w/2)*s,dy=(py-this.h/2)*s*1.3;
      const c=Math.cos(this.hyaw),n=Math.sin(this.hyaw);this.hx+=dx*c+dy*n;this.hz+=-dx*n+dy*c}
    this.kisitla();
  }
  kisitla(){const s=this.o.alan;this.hx=sinir(this.hx,-s[0],s[0]);this.hz=sinir(this.hz,-s[1],s[1])}
  don(a,b){this.hyaw+=a;this.hegim=sinir(this.hegim+(b||0),-.55,.5)}
  git(x,z,d,hemen){this.hx=x;this.hz=z;if(d)this.hd=d;if(hemen){this.x=x;this.z=z;if(d)this.d=d}}
  guncelle(dt,zemin){
    const k=1-Math.exp(-dt*(this.hiz||9));
    this.x+=(this.hx-this.x)*k;this.z+=(this.hz-this.z)*k;this.d+=(this.hd-this.d)*k;
    this.yaw+=(this.hyaw-this.yaw)*k;this.egim+=(this.hegim-this.egim)*k;
    const yer=zemin?zemin(this.x,this.z):0;this.y0+=(yer-this.y0)*k;
    let p=sinir(this.aci(this.d)+this.egim,.16,1.55);const c=this.cam;
    // araya giren binaların üstünden bak
    if(this.o.engel){let g=0;const sx=Math.sin(this.yaw),sz=Math.cos(this.yaw),m=Math.min(this.d,9);for(let r=.75;r<m;r+=.3){const h=this.o.engel(this.x+sx*r,this.z+sz*r)-this.y0+.08;if(h>0)g=Math.max(g,Math.atan2(h,r))}g=Math.min(g,1.12);this.kalk=(this.kalk||0)+(g-(this.kalk||0))*(1-Math.exp(-dt*4));p=Math.max(p,Math.min(1.5,this.kalk))}
    let sx=0,sy=0;if(this.sars>0){this.sars=Math.max(0,this.sars-dt);const g=Math.min(1,this.sars)*this.d*.012;sx=(Math.random()-.5)*g;sy=(Math.random()-.5)*g}
    c.position.set(this.x+Math.sin(this.yaw)*Math.cos(p)*this.d+sx,this.y0+Math.sin(p)*this.d+sy,this.z+Math.cos(this.yaw)*Math.cos(p)*this.d);
    if(zemin){const g=zemin(c.position.x,c.position.z)+this.o.min*.12;if(c.position.y<g)c.position.y=g}
    c.lookAt(this.x+sx,this.y0,this.z);c.updateMatrixWorld();
  }
  isin(px,py){const v=new THREE.Vector3(px/this.w*2-1,1-py/this.h*2,.5).unproject(this.cam);return{o:this.cam.position.clone(),d:v.sub(this.cam.position).normalize()}}
  // yükseklik fonksiyonuna karşı ışın yürüt
  yer(px,py,zemin,adim){
    const r=this.isin(px,py),p=r.o,d=r.d;let t=0,on=0;adim=adim||this.d*.01;
    for(let i=0;i<900;i++){t+=adim;const y=p.y+d.y*t;if(y<zemin(p.x+d.x*t,p.z+d.z*t)){let a=on,b=t;for(let j=0;j<14;j++){const m=(a+b)/2;p.y+d.y*m<zemin(p.x+d.x*m,p.z+d.z*m)?b=m:a=m}return{x:p.x+d.x*b,z:p.z+d.z*b}}on=t}
    return null;
  }
}
// Dokunma ve fare girdisi. h: {kaydir,yaklas,don,dokun,ciz(asama,x,y),cizim()}
export function girdi(el,h){
  const P=new Map();let bas=null,cizim=false,son=null;
  const iki=()=>{const[a,b]=[...P.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y),a:Math.atan2(b.y-a.y,b.x-a.x)}};
  const yer=e=>{const r=el.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
  el.addEventListener('pointerdown',e=>{
    try{el.setPointerCapture(e.pointerId)}catch(_){}
    const p=yer(e);P.set(e.pointerId,p);
    if(P.size===1){bas={...p,t:performance.now(),oyna:false,sag:e.button===2||e.button===1||e.shiftKey};
      if(!bas.sag&&h.cizim()){cizim=true;h.ciz('bas',p.x,p.y,e.pointerType)}}
    else{if(cizim){cizim=false;h.ciz('iptal')}if(bas)bas.oyna=true;son=P.size===2?iki():null}
  });
  el.addEventListener('pointermove',e=>{
    const p=yer(e),q=P.get(e.pointerId);
    if(!q){h.uzerinde&&e.pointerType==='mouse'&&h.uzerinde(p.x,p.y);return}
    const dx=p.x-q.x,dy=p.y-q.y;P.set(e.pointerId,p);
    if(P.size===1&&bas){
      if(!bas.oyna&&Math.hypot(p.x-bas.x,p.y-bas.y)>8)bas.oyna=true;
      if(cizim)h.ciz('sur',p.x,p.y,e.pointerType);
      else if(bas.oyna)bas.sag?h.don(-dx*.006,dy*.005):h.kaydir(dx,dy);
    }else if(P.size===2){const n=iki();if(son){h.kaydir(n.x-son.x,n.y-son.y);if(n.d>10&&son.d>10)h.yaklas(son.d/n.d,n.x,n.y);let a=n.a-son.a;if(a>3)a-=6.283;if(a<-3)a+=6.283;h.don(a,0)}son=n}
  });
  const bit=e=>{
    if(!P.has(e.pointerId))return;const p=yer(e);P.delete(e.pointerId);
    if(cizim){cizim=false;h.ciz(e.type==='pointercancel'?'iptal':'bit',p.x,p.y,e.pointerType)}
    else if(e.type==='pointerup'&&bas&&!bas.oyna&&!bas.sag&&P.size===0&&performance.now()-bas.t<500)h.dokun(p.x,p.y,e.pointerType);
    son=null;if(P.size===0)bas=null;else if(bas)bas.oyna=true;
  };
  el.addEventListener('pointerup',bit);el.addEventListener('pointercancel',bit);
  el.addEventListener('wheel',e=>{e.preventDefault();const p=yer(e);h.yaklas(Math.exp(sinir(e.deltaY,-120,120)*.0016),p.x,p.y)},{passive:false});
  el.addEventListener('contextmenu',e=>e.preventDefault());
}
