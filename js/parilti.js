// Işık patlaması (bloom), canlı renk ve minyatür bulanıklığı. Yavaş cihazda kapanır.
import * as THREE from 'three';
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Parilti{
  constructor(r){this.r=r;this.acik=!!(r.capabilities.isWebGL2&&(r.extensions.has('EXT_color_buffer_half_float')||r.extensions.has('EXT_color_buffer_float')));
    this.sahne=new THREE.Scene();this.kam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.kare=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.kare.frustumCulled=false;this.sahne.add(this.kare);
    const m=(f,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'precision highp float;varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false});
    this.suz=m(`uniform sampler2D t;uniform vec2 p;uniform float esik;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(t,v+o*p).rgb,vec3(4.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(esik,esik+.55,l),1.);}`,{t:{value:null},p:{value:new THREE.Vector2()},esik:{value:.8}});
    this.kck=m(`uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(t,v+o*p).rgb,vec3(1.5));}gl_FragColor=vec4(c*.25,1.);}`,{t:{value:null},p:{value:new THREE.Vector2()}});
    this.bul=m(`uniform sampler2D t;uniform vec2 y;void main(){vec3 c=texture2D(t,v).rgb*.196;c+=(texture2D(t,v+y*1.41).rgb+texture2D(t,v-y*1.41).rgb)*.297;c+=(texture2D(t,v+y*3.29).rgb+texture2D(t,v-y*3.29).rgb)*.095;c+=(texture2D(t,v+y*5.18).rgb+texture2D(t,v-y*5.18).rgb)*.012;gl_FragColor=vec4(c,1.);}`,{t:{value:null},y:{value:new THREE.Vector2()}});
    this.son=m(`uniform sampler2D t,b,b2,k;uniform float guc,mini,gece;vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
void main(){vec3 c=texture2D(t,v).rgb;float u=smoothstep(.17,.50,abs(v.y-.46))*mini;c=mix(c,texture2D(k,v).rgb,u);c+=(texture2D(b,v).rgb*.55+texture2D(b2,v).rgb*.75)*guc;
 c=c/(1.+max(max(c.r,max(c.g,c.b))-.82,0.)*.75);float l=dot(c,vec3(.25,.65,.10));c=max(mix(vec3(l),c,1.12),0.);c=srgb(c);c=mix(c,c*c*(3.-2.*c),.20);c*=vec3(1.03,1.01,.965);vec2 q=v-.5;c*=1.-dot(q,q)*.34;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},b2:{value:null},k:{value:null},guc:{value:.7},mini:{value:1},gece:{value:0}})}
  boyut(w,h){if(!this.acik)return;for(const k of['A','B','C','D','E','F','H'])this[k]&&this[k].dispose();const R=(a,b,o={})=>new THREE.WebGLRenderTarget(Math.max(4,a|0),Math.max(4,b|0),{type:THREE.HalfFloatType,depthBuffer:false,...o});
    this.w=w;this.h=h;this.A=R(w,h,{samples:4,depthBuffer:true});this.B=R(w/4,h/4);this.C=R(w/4,h/4);this.D=R(w/12,h/12);this.E=R(w/12,h/12);this.F=R(w/4,h/4);this.H=R(w/4,h/4)}
  gec(m,o){this.kare.material=m;this.r.setRenderTarget(o);this.r.render(this.sahne,this.kam)}
  bulan(a,b,f){const u=this.bul.uniforms;u.t.value=a.texture;u.y.value.set(f/a.width,0);this.gec(this.bul,b);u.t.value=b.texture;u.y.value.set(0,f/a.height);this.gec(this.bul,a)}
  ciz(sahne,kam,o){const r=this.r;r.setRenderTarget(this.A);r.render(sahne,kam);const s=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=false;
    const S=this.suz.uniforms;S.t.value=this.A.texture;S.p.value.set(1/this.w,1/this.h);S.esik.value=.95-.42*o.gece;this.gec(this.suz,this.B);this.bulan(this.B,this.C,1);
    const K=this.kck.uniforms;K.t.value=this.B.texture;K.p.value.set(1/this.B.width,1/this.B.height);this.gec(this.kck,this.D);this.bulan(this.D,this.E,1.2);
    if(o.mini>.01){K.t.value=this.A.texture;K.p.value.set(1/this.w,1/this.h);this.gec(this.kck,this.F);this.bulan(this.F,this.H,.9)}
    const u=this.son.uniforms;u.t.value=this.A.texture;u.b.value=this.B.texture;u.b2.value=this.D.texture;u.k.value=this.F.texture;u.guc.value=.60+.35*o.gece;u.mini.value=o.mini;u.gece.value=o.gece;this.gec(this.son,null)}
}
