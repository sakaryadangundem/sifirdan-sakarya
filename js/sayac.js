// Oyun içi sayaç (yalnız sitede). Çerez yok, isim yok: her adım bir tarayıcıda bir kez sayılır.
(()=>{const kuyruk=[],yolla=()=>{while(kuyruk.length&&window.goatcounter&&goatcounter.count){const[p,t]=kuyruk.shift();try{goatcounter.count({path:p,title:t,event:true})}catch(e){}}};
const say=(p,t,tek)=>{try{if(tek){const k='sayac-'+p;if(localStorage.getItem(k))return;localStorage.setItem(k,'1')}}catch(e){}kuyruk.push([p,t]);yolla()};
let oynuyor=false,sn=0;const q=i=>document.getElementById(i);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;if((b.id==='bOyna'||b.id==='bYeni')&&!b.disabled&&!oynuyor){oynuyor=true;say('oyna','Oyna’ya basan')}if(b.id==='bGonder')say('arkadasina-gonder','Arkadaşına göndere basan')},true);
if((window.matchMedia&&(matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches))||navigator.standalone)say('ana-ekrandan','Ana ekrandaki simgeden açan');
setInterval(()=>{yolla();if(!oynuyor||document.hidden)return;sn+=5;if(sn>=300)say('5-dakika','5 dakika oynayan',1);if(sn>=1200)say('20-dakika','20 dakika oynayan',1);
 try{const o=window.oyun,G=o&&o.G;if(!G||!G.sehir)return;const n=o.S.ilNufus(G);if(n>=1000)say('nufus-1000','1.000 nüfusu geçen',1);if(n>=10000)say('nufus-10000','10.000 nüfusu geçen',1);if(n>=100000)say('nufus-100000','100.000 nüfusu geçen',1);
 for(const k in G.sehir)if(G.sehir[k].bin.some(b=>b.t==='atastad'))say('stadyum','Stadyumu kuran',1);if(Object.keys(G.basarim||{}).length>=10)say('basarim-10','10 başarım açan',1)}catch(e){}},5000)})();
