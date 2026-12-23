// Görevler ve halkın yorumları
import{YAPI,ILCELER}from'./veri.js';
import{N,NN,KONUT,TICARET,YOL,evIzin}from'./sim.js';
const bt=(s,k)=>s?s.bin.filter(b=>b.t===k).length:0,her=(G,f)=>Object.values(G.sehir).some(f),say=(s,z)=>{let n=0;if(s)for(let i=0;i<NN;i++)if(s.z[i]===z)n++;return n};
// ol(G,s,nufus,sira) -> [mevcut, hedef]
export const GOREV=[
 {ad:'Su kuyusu aç',acik:'Burada kimse yok, birkaç boş ev var. Altyapı > Su kuyusu ile hayat getir.',o:1500,ol:G=>[her(G,c=>bt(c,'kuyu')+bt(c,'depo'))?1:0,1]},
 {ad:'Rüzgâr gülü kur',acik:'Altyapı > Rüzgâr gülü. Elektrik gelince boş evlere ilk aileler taşınır.',o:1500,ol:G=>[her(G,c=>bt(c,'ruzgar'))?1:0,1]},
 {ad:'İlk aileleri getir (10 kişi)',acik:'Su ve elektrik varsa boş evler dolmaya başlar.',o:1500,ol:(G,s)=>[s?s.nuf:0,10]},
 {ad:'6 parça yol çiz',acik:'Alttan Yol’a dokun, parmağını haritada sürükle.',o:1500,ol:(G)=>[G.gorevSay.yol||0,6]},
 {ad:'12 konut arsası boya',acik:'Bölge > Konut. Yolun kenarına kutu çizerek boya.',o:2000,ol:G=>[G.gorevSay.konut||0,12]},
 {ad:'6 çarşı arsası aç',acik:'Bölge > Çarşı. İş ve vergi demek.',o:2500,ol:G=>[G.gorevSay.ticaret||0,6]},
 {yeni:1,ad:'Islama köfteci aç',acik:'Dükkân > Islama köfteci. 60 nüfusta açılır. Her yeni dükkân çeşidi mutluluğu biraz artırır.',o:2500,ol:G=>[her(G,c=>bt(c,'islama'))?1:0,1]},
 {ad:'Bir ilçeyi 200 kişiye çıkar',acik:'Evler kendiliğinden yükselir, biraz bekle.',o:3000,ol:(G,s)=>[s?s.nuf:0,200]},
 {ad:'Sağlık ocağı kur',acik:'Hizmet > Sağlık ocağı. Evler 3. seviyeye ancak böyle çıkar.',o:3500,ol:G=>[her(G,c=>bt(c,'saglik'))?1:0,1]},
 {ad:'3 park yap',acik:'Mutluluğu en ucuza parklar artırır.',o:2500,ol:(G,s)=>[s?bt(s,'park'):0,3]},
 {ad:'Bir ilçeyi 700 nüfusa çıkar',acik:'Konut boya, işsiz bırakma.',o:4000,ol:(G,s)=>[Math.max(0,...Object.values(G.sehir).map(c=>c.nuf)),700]},
 {ad:'Okul yap',acik:'Hizmet > Okul.',o:5000,ol:G=>[her(G,c=>bt(c,'okul'))?1:0,1]},
 {yeni:1,ad:'5 çeşit dükkân aç',acik:'Dükkân menüsünden beş farklı dükkân kur.',o:5000,ol:(G,s)=>[s&&s.t?s.t.cesit||0:0,5]},
 {ad:'Mutluluğu %65’e çıkar',acik:'Göz düğmesine bas: kırmızı evlerin neye ihtiyacı var, dokunup bak.',o:6000,ol:(G,s)=>[s?s.refah||0:0,65]},
 {ad:'İlçeye bir simge yapı kur',acik:'Simge sekmesinde o ilçeye özel yapılar var.',o:8000,ol:G=>[her(G,c=>c.bin.some(b=>YAPI[b.t].kat==='simge'))?1:0,1]},
 {ad:'Bir ilçeyi 2.500 kişiye çıkar',acik:'Kasaba oluyoruz!',o:12000,ol:G=>[Math.max(0,...Object.values(G.sehir).map(c=>c.nuf)),2500]},
 {yeni:1,ad:'Trafik ışığı ya da üst geçit kur',acik:'Yol menüsünde. Haritada kırmızı araba görürsen o kavşak kilitli demektir.',o:10000,ol:G=>[her(G,c=>Object.keys(c.ust||{}).length)?1:0,1]},
 {ad:'İkinci ilçeyi geliştir (500 kişi)',acik:'Haritaya dön, başka bir ilçeye dokun.',o:12000,ol:G=>[Object.values(G.sehir).map(c=>c.nuf).sort((a,b)=>b-a)[1]||0,500]},
 {yeni:1,ad:'Sakarya Atatürk Stadyumu’nu kur',acik:'Adapazarı ilçesinde, Simge menüsünde. Kurulunca her pazar Sakaryaspor maçı var.',o:25000,ol:G=>[her(G,c=>bt(c,'atastad')+bt(c,'stadyum'))?1:0,1]},
 {ad:'Sakarya 10.000 kişi olsun',acik:'Bütün ilçelerin toplamı sayılır.',o:20000,ol:(G,s,n)=>[n,10000]},
 {ad:'İlk büyük projeyi tamamla',acik:'Haritada Projeler düğmesi.',o:25000,ol:G=>[G.projeler.length,1]},
 {ad:'Bir ilçeyi 12.000 kişiye çıkar',acik:'Okul, sağlık ve park tamsa apartmanlar yükselir.',o:35000,ol:G=>[Math.max(0,...Object.values(G.sehir).map(c=>c.nuf)),12000]},
 {ad:'Sakaryaspor 3 maç kazansın',acik:'Maçlar pazar günü. Kazanınca bütün şehrin mutluluğu artar.',o:50000,ol:G=>[G.say.galibiyet||0,3]},
 {ad:'Bayburt’u geç, 80. ol',acik:'Türkiye sıralamasında ilk adım.',o:80000,ol:(G,s,n,r)=>[82-r,2]},
 {ad:'Bir ilçeyi gerçek nüfusuna ulaştır',acik:'Hedefler ilçe listesinde yazıyor. Taraklı en kolayı: 7.064.',o:80000,ol:G=>[Object.values(G.sehir).filter(c=>c.nuf>=ILCELER[c.idx].hedef).length,1]},
 {ad:'5 ilçeyi gerçek nüfusuna ulaştır',acik:'Uydu haritasında gerçek şehir geri gelir.',o:200000,ol:G=>[Object.values(G.sehir).filter(c=>c.nuf>=ILCELER[c.idx].hedef).length,5]},
 {ad:'Sıralamada ilk 50’ye gir',acik:'Rakip iller de büyüyor, acele et.',o:300000,ol:(G,s,n,r)=>[82-r,32]},
 {ad:'Sakarya’yı gerçek yerine, 21. sıraya taşı',acik:'2025 nüfusu 1.123.693 idi.',o:600000,ol:(G,s,n,r)=>[82-r,61]},
 {ad:'İlk 10’a gir',acik:'Artık büyüklerin arasındayız.',o:1500000,ol:(G,s,n,r)=>[82-r,72]},
 {ad:'İstanbul’u geç, birinci ol',acik:'Efsane olma zamanı.',o:5000000,ol:(G,s,n,r)=>[82-r,81]},
];
// eski kayıttaki görev sırası, araya giren yeni görevlere göre kaydırılır
export const gorevTasi=g=>{let i=0;for(;i<GOREV.length;i++){if(GOREV[i].yeni)continue;if(g--<=0)break}return i};
const AD='Ayşe,Mehmet,Fatma,Hasan,Elif,Mustafa,Zeynep,Emre,Hatice,Yusuf,Merve,İbrahim,Esra,Ömer,Nurcan,Kadir,Sevgi,Burak,Şerife,Tolga,Meryem,Halil,Derya,Cemal,Gülsüm,Onur'.split(','),EK=[['teyze','abla','hoca','',''],['abi','amca','usta','hoca','','']];
const R=a=>a[Math.random()*a.length|0];
export const kisi=()=>{const i=Math.random()*AD.length|0,a=AD[i],k=R(EK[i%2]);return k?`${a} ${k}`:a};
export function yorum(s,G,o){if(s.nuf<8)return null;const T=s.t,n=s.nuf,ad=ILCELER[s.idx].ad,p=[];const ek=(w,r,...m)=>{for(const x of m)p.push([w,x,r])};
  if(T.gucK<.97)ek(9,-1,'Yine elektrik gitti, çay bile demleyemedik.','Buzdolabı çözüldü, elektriği ne zaman verecekler?','Akşam karanlıkta oturuyoruz, bir rüzgâr gülü daha şart.');
  if(T.suK<.97)ek(9,-1,'Musluktan hava geliyor, su yok!','Bidonla su taşımaktan belim koptu.','Bir kuyu daha açsalar ne olur sanki?');
  if(T.issiz>.15)ek(6,-1,'Oğlan üç aydır iş arıyor.','Dükkân açılsa da çalışsak.','Gençler iş yok diye gidiyor buralardan.');
  if(T.trafik>.25)ek(5,-1,'Trafikte bir saat bekledim, yürüsem varırdım.','Yeni yol lazım, kornadan uyuyamıyoruz.','Dolmuş tıklım tıklım, bir durak daha açılsın.','Şuraya bir üst geçit yapsalar karşıya geçerdim, iki gündür bekliyorum.','Işık yok, kural yok; kavşakta göz göze gelen geçiyor.');
  if(T.var.ustgecit)ek(2,1,'Üst geçit güzel de herkes yine alttan koşuyor.');if(T.var.kavsak)ek(2,1,'Köprülü kavşaktan geçtim, kendimi büyükşehirde sandım.');if(T.var.otopark)ek(1,1,'Otoparkta yer buldum, fotoğrafını çektim.');
  if(G.vergi>12)ek(5,-1,'Vergiler belimizi büktü başkanım.','Bu vergiyle dükkân dönmez.');if(G.vergi<8)ek(2,1,'Vergi az, yüzümüz güldü.');
  if(n>250&&!T.var.saglik&&!T.var.hastane)ek(5,-1,'Çocuk ateşlendi, en yakın doktor kilometrelerce uzakta.','Bir sağlık ocağı çok mu şey istiyoruz?');
  if(n>450&&!T.var.okul)ek(5,-1,'Çocuklar okula komşu ilçeye gidiyor.','Okul yapılsın, torun evde sıkılıyor.');
  if(n>300&&!T.var.park&&!T.var.kentpark)ek(4,-1,'Çocuğu götürecek bir park yok.','Bir ağaç gölgesi, bir bank yeter bize.');
  if(n>1500&&!T.var.karakol)ek(3,-1,'Geçen gece bisikletim çalındı, karakol yok mu?');
  if(T.hasar>0)ek(9,-1,'Evimiz hasarlı, onarımı bekliyoruz.','Çatı akıyor, tencereler yere dizili.');
  if(s.refah>66)ek(3,1,`${ad} çok güzel oldu, helal olsun!`,'Akrabaları da çağırdım, buraya taşınıyorlar.','Sabah yürüyüşü burada bir başka.','Komşular bir araya geldi, akşam çaya bekleriz.');
  if(s.refah<42)ek(4,-1,'Böyle giderse taşınacağız.','Kimse bizi duymuyor mu?');
  if(T.var.carkcad)ek(4,1,'Çark Caddesi’nde bir tur attık, içimiz açıldı.','Çark’ta buluşalım, saatin altında.');if(T.var.universite)ek(3,1,'Kampüste vize haftası, kütüphane dolu.');if(T.var.bungalov)ek(3,1,'Göl kenarında kahvaltı gibisi yok.');if(T.var.plaj&&o.yaz)ek(5,1,'Deniz bugün çarşaf gibi, gelin!');if(T.var.kaplica)ek(3,1,'Kaplıcadan çıktım, on yaş gençleştim.');if(T.var.taraklievi)ek(3,1,'Turistler konakların önünde sıra sıra fotoğraf çekiyor.');if(T.var.gar)ek(2,1,'Tren düdüğünü duyunca çocukluğum geliyor.');
  if(T.var.islama)ek(3,1,'Islama köfteye iki kişi gittik, dört porsiyon yedik.','Ekmeği et suyuna banmayan bu ilçeye giremez.');if(T.var.kabakci)ek(3,1,'Kabak tatlısının cevizi bol olsun, gerisi kolay.');if(T.var.firin)ek(2,1,'Ekmeğin ucunu eve gelmeden yedim.');if(T.var.berber)ek(1,0,'Berbere ‘az al’ dedim, kulaklarım üşüyor.');if(T.var.kahve)ek(2,0,'Kıraathanede okey dördüncüsü aranıyor.');if(T.var.pazar)ek(2,1,'Pazar akşamı domates yarı fiyat, geç gidin.');if(T.var.halisaha)ek(2,0,'Halı sahaya bir adam eksiğiz, kaleye geçer misin?');if(T.var.lunapark)ek(3,1,'Dönme dolabın tepesinde yarım saat kaldık, manzara şahane.');if(T.var.avm)ek(2,0,'Bakıp çıkacaktık, üç poşetle döndük.');if(T.var.dugun)ek(2,0,'Bu hafta üç düğün var, maaş zarflara gitti.');if(T.var.kutuphane)ek(1,1,'Kütüphanede fısıldadım, yine de ‘şşş’ dediler.');if(T.var.dondurma&&o.kar>.3)ek(3,0,'Karda dondurma yedim, anneme söylemeyin.');
  if((G.moral||0)>4&&!o.mac)ek(5,1,'Maçı kazandık ya, işe bile gülerek gittim.','Bakkal veresiyeyi sildi, sebebi üç puan.');
  if(o.mac)ek(20,1,'Bugün maç var, herkes yeşil siyah!','Atkıyı aldım, tribüne koşuyorum!','Stattan ses buraya kadar geliyor.');
  if(o.kar>.5)ek(4,1,'Kar yağdı, çocuklar kızakla tepede.','Sobanın üstünde kestane var, buyurun.');if(o.yagis===1)ek(2,0,'Yağmur mısıra iyi geldi.');if(o.mevsim===2)ek(2,1,'Fındık toplandı, bereketli yıl.','Ayvalar sarardı, reçel zamanı.');if(o.mevsim===0)ek(2,1,'Erikler çiçek açtı, buralar gelin gibi.');
  ek(1,0,'Islama köfte yemeden dönmeyin.','Kabak tatlısı yaptım, komşuya da götürdüm.','Akşam hava serinledi, çay demlendi.','Dün gece nehir kenarında kurbağa korosu vardı.');
  let t=0;for(const x of p)t+=x[0];let r=Math.random()*t;for(const x of p)if((r-=x[0])<=0)return{ad:kisi(),m:x[1],r:x[2],il:ad,g:G.gun};}
export function evEksik(s,q){const T=s.t,K=T.kap,e=[];if(!T.yol2[q])e.push('yol');if(T.gucK<.97)e.push('elektrik');if(T.suK<.97)e.push('su');if(!K.sag[q])e.push('sağlık');if(!K.okul[q])e.push('okul');if(!K.park[q])e.push('park');if(s.l[q]>=3&&!K.lise[q])e.push('lise');if(!K.kul[q])e.push('cami veya kültür');if(!K.guv[q]&&s.nuf>800)e.push('karakol');if(T.kir[q]>.6)e.push('temiz hava');if(T.issiz>.12)e.push('iş');return e}

// ---------- Sakaryadan Gündem gazetesi. Rakibin adı hiç yazılmaz.
const sec=L=>L[Math.random()*L.length|0];
export function macYazi(o){const{k,a,b,seri,onceki,kar,yagis,trafik}=o,p=[],ek=(w,...m)=>m.forEach(x=>p.push([w,x]));
  if(k){ek(1,'Tribünler son düdükten sonra da yerinden kalkmadı, stat görevlisi anahtarla kapıda bekledi.','Korna sesleri Adapazarı’ndan Karasu’ya kadar gitti. Balıklar da haberi almış oldu.','Çark Caddesi yeşil siyaha döndü. Bir tur atan ikinciyi de attı.','Islama köfteciler erken kapattı: önce köfte bitti, sonra ekmek.','Berberlerde yarına yer yok, herkes golcünün saç modelini istiyor.','Maçtan sonra şehirde kimse kimseye yol vermedi, herkes sarıldı.','Kahvelerde çaylar şirketten. Hangi şirketten, kimse sormadı.','Bugün doğan üç bebeğe golü atan oyuncunun adı düşünülüyor, dedeler ikna edilmeye çalışılıyor.','Yarın okullarda ilk ders maç özeti, ikinci ders yine maç özeti.');
    if(b===0)ek(3,'Kale kapalı kaldı. Kaleci eldivenlerini tertemiz geri verdi.');if(a>=4)ek(6,`Skor ${a}-${b}. Tabelayı değiştiren görevli fazla mesai istedi.`);if(a-b===1)ek(2,'Son dakikalar geçmek bilmedi. Tribünde tırnak kalmadı ama üç puan geldi.');if(a===1)ek(5,'Tek gol yetti, gerisini savunma ve dua halletti.');
    if(yagis===1)ek(5,'Yağmur altında gelen üç puan, şemsiyesini evde unutanı bile güldürdü.');if(kar)ek(7,'Kar altında oynandı. Golü ilk görenler turuncu topu takip edenler oldu.');if(seri>=3)ek(9,`Üst üste ${seri}. galibiyet geldi. Totem yapanlar aynı çorabı yıkamadan giyiyor.`);if(onceki<0)ek(5,'Geçen haftanın acısı çıktı, mahallede küsler barıştı.');if(trafik>.25)ek(4,'Konvoy yüzünden trafik durdu. Bu sefer kimse kornadan rahatsız olmadı.')}
  else{ek(1,'Kahvede yapılan oylamada suç oy birliğiyle zemine atıldı. Zemin henüz açıklama yapmadı.','Gol gelmedi, çekirdek bitti, dönüş yolu uzun sürdü.','Teselliyi kabak tatlısı verdi. Kabakçılar gece ek tepsi açtı.','Taraftar çorbacıda taktik tahtası kurdu, kaşıklar forvet oynadı.','Herkes aynı cümleyi kurdu: haftaya bakacağız.','Kumandalar sessizce masaya bırakıldı, kimse maç özetini açmadı.','Tribünler yine de takımı alkışladı. Sesler kısık, moral yerinde.','Dolmuşta konuşulmadı. Şoför radyoyu bile açmadı.');
    if(a===0)ek(3,'Top kaleye girmemekte ısrar etti. Direkler maçın adamı seçildi.');if(b-a>=2)ek(3,'Fark açılınca büfede kuyruk uzadı. En çok ıhlamur satıldı.');if(b-a===1)ek(3,'Son bölümde bastırdık, süre yetmedi. Hakemin saati inceleniyor.');if(yagis===1)ek(5,'Yağmur da yağınca eve dönüş iki kat uzun geldi.');if(kar)ek(6,'Karda top kayboldu, bulunduğunda skor değişmişti.');if(onceki>=2)ek(8,`${onceki} maçlık seri bitti. Uğurlu atkı yıkanmış, sorumlusu evde aranıyor.`);if(onceki<=-1)ek(6,'İkinci hafta da olmadı, totem komisyonu acil toplandı.')}
  let t=0;for(const x of p)t+=x[0];let r=Math.random()*t;for(const x of p)if((r-=x[0])<=0)return x[1];return p[0][1]}
// gazetenin alt köşesi: şehrin gerçek durumundan kısa haberler
export function kisaHaber(G,s,o){const L=[],T=s&&s.t,ad=s?ILCELER[s.idx].ad:'Sakarya',S0=n=>Math.round(n).toLocaleString('tr-TR');
  if(o.n>=100)L.push([2,'Nüfus',`Sakarya ${S0(o.n)} kişi oldu, Türkiye’de ${o.sira}. sırada.`]);
  if(T){if(T.trafik>.2)L.push([4,'Trafik',`${ad} yollarında araçlar tespih tanesi gibi. Üst geçit bekleniyor.`]);if(T.issiz>.15)L.push([3,'İş ilanı','Eleman aranıyor ilanı arayanlar aranıyor.']);if(T.talep&&T.talep.konut>.6)L.push([2,'Emlak',`${ad} ilçesinde boş ev kalmadı, taşınmak isteyen sırada.`]);if(T.hasar)L.push([4,'Onarım',`${T.hasar} ev usta bekliyor.`]);if(T.var.islama)L.push([2,'Lezzet','Islama köftede tartışma sürüyor: soğan yanında mı, içinde mi?']);if(T.var.kabakci)L.push([2,'Lezzet','Kabak tatlısına ceviz az konunca müşteri tutanak tuttu.']);if(T.var.halisaha)L.push([2,'Kayıp','Halı sahada kaybolan kaleci evinde bulundu.']);if(T.var.ustgecit)L.push([2,'Yol','Üst geçidi kullanan ilk vatandaşa alkış.']);if(T.var.lunapark)L.push([2,'Eğlence','Dönme dolapta en uzun kuyruk babalarda.']);if(T.var.pazar)L.push([2,'Pazar','Domates indi, abla geldi.'])}
  L.push([o.yagis===2||o.kar>.4?4:0,'Hava','Kar var. Okullar açık, çocuklar üzgün.'],[o.yagis===1?4:0,'Hava','Yağış sürüyor, çamaşırlar içeri.'],[!o.yagis&&o.kar<.2?1.5:0,'Hava','Açık ve çekirdeklik.'],[1,'Kayıp','Tek eldiven bulundu. Sahibi diğerini getirip alabilir.'],[1,'Duyuru','Çay demlendi, bekleriz.']);
  const c=[];while(c.length<2&&L.some(x=>x[0]>0)){let t=0;for(const x of L)t+=x[0];let r=Math.random()*t;const i=L.findIndex(x=>x[0]>0&&(r-=x[0])<=0);const x=L[i<0?L.length-1:i];if(!c.some(y=>y[1]===x[1]))c.push(x);x[0]=0}return c.map(x=>[x[1],x[2]])}
// ---------- küçük şehir sorunları
export const DERT=[
 {id:'dolmus',yol:1,ik:'otobus',ad:'Dolmuş yolda kaldı',m:'Yolcular indi, hep beraber itiyorlar. En arkadaki itmiyor.',d:'Çekici yolla',f:350,ok:'Dolmuş yürüdü. Arkaya doğru ilerleyelim!'},
 {id:'boru',yol:1,ik:'damla',ad:'Su borusu patladı',m:'Cadde fıskiyeli havuza döndü. Çocuklar memnun, araçlar değil.',d:'Boruyu onar',f:600,ok:'Boru onarıldı, çocuklar biraz bozuldu.'},
 {id:'cukur',yol:1,ik:'koni',ad:'Yolda çukur açıldı',m:'İçine kaçan top hâlen çıkarılamadı.',d:'Asfalt dök',f:450,ok:'Çukur kapandı. Top içeride kaldı.'},
 {id:'agac',yol:1,ik:'park',ad:'Yola ağaç devrildi',m:'Rüzgâr esti, ıhlamur yattı. Muhtar gölgesinde oturuyor.',d:'Ağacı kaldır',f:400,ok:'Yol açıldı, yerine iki fidan dikildi.'},
 {id:'konvoy',yol:1,ik:'yuz',ad:'Düğün konvoyu yolu kapattı',m:'Zarf vermeden geçiş yok, davul da hızlandı.',d:'Zarf ver',f:250,ok:'Yol açıldı. Allah mesut etsin!'},
 {id:'trafo',ik:'simsek',ad:'Trafo attı',m:'Sokak karanlıkta. Dizinin en heyecanlı yeriydi.',d:'Ekip yolla',f:500,ok:'Işıklar geldi, bütün sokak aynı anda “ooo” dedi.'},
 {id:'cop',ik:'yik',ad:'Çöpler toplanmadı',m:'Mahallenin kedileri durumdan memnun. Bir tek onlar.',d:'Kamyon yolla',f:300,ok:'Sokak tertemiz. Kediler dilekçe verdi.'},
 {id:'kedi',ik:'pati',ad:'Kedi çatıda kaldı',m:'Çıkmayı biliyor, inmeyi bilmiyor.',d:'Merdiven yolla',f:100,ok:'Kedi indi, teşekkür etmeden gitti.'},
];
export const KARDERT={id:'kar',yol:1,ik:'kar',ad:'Kar yolları kapattı',m:'Trafik ağırlaştı. Kardan adam kavşakta yön veriyor.',d:'Küreme aracı yolla',f:700,ok:'Yollar açıldı. Kardan adam görevden alındı.'};
