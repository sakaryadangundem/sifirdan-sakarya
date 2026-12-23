// Oyunun değişmeyen verileri. Nüfuslar: TÜİK ADNKS, 31 Aralık 2025.
import{YER,EKYAPI}from'./yer.js';
export const ILCELER=[
 {id:'adapazari',ad:'Adapazarı',hedef:284006,bon:{tic:1.25},bonAd:'Çarşı canlı: ticaret geliri +%25',tanit:'Ovanın kalbi. Doğusundan Sakarya Nehri akar, batısında Çark Suyu.',simge:['carkcad','gar','orhancami']},
 {id:'akyazi',ad:'Akyazı',hedef:99561,bon:{turizm:1.4},bonAd:'Kaplıca bölgesi: turizm +%40',tanit:'Keremali Dağı’nın eteğinde, Kuzuluk kaplıcalarıyla ünlü.',simge:['kaplica','yayla']},
 {id:'arifiye',ad:'Arifiye',hedef:55589,bon:{san:1.3},bonAd:'Sanayi geliri +%30',tanit:'Rayların ve yolların buluştuğu yer. Bir ucu Sapanca Gölü’nde.',simge:['otofab','gar']},
 {id:'erenler',ad:'Erenler',hedef:92549,bon:{san:1.15,tic:1.15},bonAd:'Sanayi ve ticaret +%15',tanit:'Nehrin iki yakasına yayılan düz ova.',simge:['kiyipark','stadyum2']},
 {id:'ferizli',ad:'Ferizli',hedef:36015,bon:{san:1.25},bonAd:'Sanayi geliri +%25',tanit:'Nehir burada Karadeniz’e doğru kıvrılır.',simge:['osb','kiyipark']},
 {id:'geyve',ad:'Geyve',hedef:51708,bon:{tar:1.6},bonAd:'Ayva diyarı: tarım +%60',tanit:'Nehir boğazının girişinde, tarihi II. Bayezid Köprüsü’nün yanında.',simge:['ayva','gar']},
 {id:'hendek',ad:'Hendek',hedef:93990,bon:{san:1.2,tar:1.2},bonAd:'Sanayi ve fındık +%20',tanit:'Çam Dağı’nın önünde, ormanla çevrili vadi.',simge:['osb','yayla']},
 {id:'karapurcek',ad:'Karapürçek',hedef:13734,bon:{tar:1.3},bonAd:'Tarım geliri +%30',tanit:'Dört yanı orman, sakin bir ilçe.',simge:['yayla','ayva']},
 {id:'karasu',ad:'Karasu',hedef:75887,bon:{turizm:1.5},bonAd:'Uzun kumsal: turizm +%50',tanit:'Sakarya Nehri’nin Karadeniz’e döküldüğü yer.',simge:['liman','plaj','longoz']},
 {id:'kaynarca',ad:'Kaynarca',hedef:25440,bon:{tar:1.5},bonAd:'Tarım geliri +%50',tanit:'Geniş tarlaların ortasında yüksekçe bir düzlük.',simge:['ayva','longoz']},
 {id:'kocaali',ad:'Kocaali',hedef:24966,bon:{turizm:1.3,tar:1.2},bonAd:'Turizm +%30, fındık +%20',tanit:'Fındık bahçeleri denize kadar iner.',simge:['plaj','yayla']},
 {id:'pamukova',ad:'Pamukova',hedef:31536,bon:{tar:1.6},bonAd:'Bereketli ova: tarım +%60',tanit:'Nehrin suladığı meyve bahçeleri.',simge:['ayva','gar']},
 {id:'sapanca',ad:'Sapanca',hedef:47505,bon:{turizm:1.7},bonAd:'Göl kıyısı: turizm +%70',tanit:'Önünde Sapanca Gölü, arkasında Samanlı Dağları.',simge:['bungalov','kiyipark','gar']},
 {id:'serdivan',ad:'Serdivan',hedef:168855,bon:{tic:1.3},bonAd:'Öğrenci şehri: ticaret +%30',tanit:'Göle bakan tepeler ve 1.500 yıllık Beşköprü.',simge:['universite','kiyipark']},
 {id:'sogutlu',ad:'Söğütlü',hedef:15288,bon:{tar:1.4},bonAd:'Tarım geliri +%40',tanit:'Akgöl’ün komşusu, verimli topraklar.',simge:['akgol','ayva']},
 {id:'tarakli',ad:'Taraklı',hedef:7064,bon:{turizm:1.8},bonAd:'Sakin şehir: turizm +%80',tanit:'Ahşap Osmanlı evleriyle dağların arasında.',simge:['taraklievi','yayla']},
];
export const ILLER=`İstanbul 15754053;Ankara 5910320;İzmir 4504185;Bursa 3263011;Antalya 2777677;Konya 2343409;Adana 2283609;Şanlıurfa 2265800;Gaziantep 2222415;Kocaeli 2161171;Mersin 1956428;Diyarbakır 1852356;Hatay 1577531;Manisa 1477756;Kayseri 1458991;Samsun 1392403;Balıkesir 1284517;Tekirdağ 1208441;Aydın 1172107;Kahramanmaraş 1146278;Van 1112013;Muğla 1099547;Denizli 1060975;Eskişehir 927956;Mardin 903576;Trabzon 823323;Ordu 768087;Malatya 755854;Afyonkarahisar 751808;Erzurum 736877;Batman 662626;Sivas 631401;Adıyaman 617821;Tokat 614141;Elazığ 605678;Zonguldak 585203;Çanakkale 573976;Şırnak 573666;Kütahya 570478;Osmaniye 564123;Çorum 519590;Ağrı 491489;Giresun 455074;Isparta 445303;Aksaray 441136;Edirne 422438;Düzce 415622;Yozgat 413208;Muş 389127;Kastamonu 379934;Kırklareli 379595;Niğde 374492;Uşak 374405;Bitlis 360423;Rize 346947;Amasya 342242;Siirt 332369;Bolu 327173;Nevşehir 320150;Yalova 311635;Kırıkkale 282830;Bingöl 282299;Hakkari 279681;Burdur 277226;Kars 268991;Karaman 262355;Karabük 249614;Kırşehir 242777;Erzincan 239625;Bilecik 228995;Sinop 225848;Bartın 206663;Iğdır 205071;Çankırı 200549;Artvin 167531;Kilis 157363;Gümüşhane 138807;Ardahan 90392;Tunceli 85083;Bayburt 82836`.split(';').map(s=>{const i=s.lastIndexOf(' ');return{ad:s.slice(0,i),n:+s.slice(i+1)}});
export const GERCEK=1123693;
export const KOMSU={Kocaeli:1.6,Düzce:1.6,Bilecik:1.4,Bolu:1.3,Bursa:1.1,İstanbul:1.0};

// Yapılar. w×h hücre, fiyat ₺, gider ₺/ay, ac: açılacağı ilçe nüfusu
// kapsam: r yarıçapındaki evlere hizmet. guc/su: kaç kişiye yeter.
export const YAPI={
 yol:{ad:'Yol',f:40,kat:'yol',ikon:'yol',acik:'Parmağını sürükleyerek çiz. Evler yola yakın olmalı.'},
 konut:{ad:'Konut',f:60,kat:'bolge',b:1,ikon:'ev',renk:0x35d06a,acik:'Alanı boya, evler kendiliğinden yükselir.'},
 ticaret:{ad:'Çarşı',f:90,kat:'bolge',b:2,ikon:'carsi',renk:0x2f8dff,ac:0,acik:'Dükkânlar iş ve vergi getirir.'},
 sanayi:{ad:'Sanayi',f:110,kat:'bolge',b:3,ikon:'fabrika',renk:0xffc42e,ac:0,acik:'Çok iş, ama hava kirletir. Evlerden uzağa kur.'},
 tarim:{ad:'Tarla',f:45,kat:'bolge',b:4,ikon:'tarla',renk:0xb6e05a,acik:'Temiz ve ucuz iş. Bazı ilçelerde çok kazandırır.'},
 ruzgar:{ad:'Rüzgâr gülü',f:2200,g:24,w:1,h:1,kat:'alt',ikon:'ruzgar',guc:1200,acik:'1.200 kişilik temiz elektrik.'},
 gunes:{ad:'Güneş tarlası',f:11000,g:90,w:2,h:2,kat:'alt',ikon:'gunes',guc:7000,ac:1500,acik:'7.000 kişilik temiz elektrik.'},
 santral:{ad:'Doğalgaz santrali',f:90000,g:900,w:3,h:3,kat:'alt',ikon:'santral',guc:80000,kir:9,ac:12000,acik:'80.000 kişilik elektrik, çevresini kirletir.'},
 kuyu:{ad:'Su kuyusu',f:1500,g:16,w:1,h:1,kat:'alt',ikon:'su',su:1200,acik:'1.200 kişiye su.'},
 depo:{ad:'Su kulesi',f:9500,g:80,w:1,h:1,kat:'alt',ikon:'kule',su:7000,ac:1500,acik:'7.000 kişiye su.'},
 aritma:{ad:'Su arıtma',f:78000,g:760,w:3,h:2,kat:'alt',ikon:'aritma',su:80000,ac:12000,acik:'80.000 kişiye temiz su.'},
 saglik:{ad:'Sağlık ocağı',f:3200,g:45,w:1,h:1,kat:'hizmet',ikon:'saglik',kap:'sag',r:9,ac:150,acik:'Yakındaki evlere sağlık hizmeti.'},
 okul:{ad:'Okul',f:4200,g:60,w:2,h:2,kat:'hizmet',ikon:'okul',kap:'okul',r:11,ac:250,acik:'Yakındaki çocuklar okula gider.'},
 park:{ad:'Park',f:600,g:9,w:1,h:1,kat:'hizmet',ikon:'park',kap:'park',r:5,acik:'Bir ağaç gölgesi, bir bank. Mutluluğun en ucuzu.'},
 cami:{ad:'Cami',f:3600,g:20,w:2,h:2,kat:'hizmet',ikon:'cami',kap:'kul',r:9,ac:200,acik:'Mahallenin buluşma yeri.'},
 karakol:{ad:'Karakol',f:5200,g:70,w:1,h:1,kat:'hizmet',ikon:'polis',kap:'guv',r:12,ac:800,acik:'Mahalle güvende olur.'},
 itfaiye:{ad:'İtfaiye',f:7800,g:90,w:2,h:1,kat:'hizmet',ikon:'itfaiye',kap:'itf',r:15,ac:1200,acik:'Sel ve fırtınada hasarı yarıya indirir.'},
 kentpark:{ad:'Kent parkı',f:14000,g:110,w:3,h:3,kat:'hizmet',ikon:'park',kap:'park',r:12,ac:2500,acik:'Göletli büyük park, geniş alana huzur verir.'},
 terminal:{ad:'Otobüs garajı',f:16000,g:150,w:2,h:2,kat:'hizmet',ikon:'otobus',trafik:9000,ac:3000,acik:'Trafiği rahatlatır.'},
 hastane:{ad:'Hastane',f:52000,g:620,w:3,h:3,kat:'hizmet',ikon:'saglik',kap:'sag',r:24,ac:7000,acik:'Büyük bir alanın sağlık ihtiyacını karşılar.'},
 lise:{ad:'Lise',f:26000,g:260,w:3,h:2,kat:'hizmet',ikon:'okul',kap:'lise',r:18,ac:5000,acik:'Apartmanların yükselmesi için gerekir.'},
 stadyum:{ad:'Stadyum',f:120000,g:900,w:4,h:4,kat:'hizmet',ikon:'top',kap:'kul',r:26,ac:10000,acik:'Maç günleri şehir yeşil siyaha bürünür.',stad:1},
 // simge yapılar: her biri kendi ilçesinde, bir kez
 carkcad:{ad:'Çark Caddesi',f:18000,g:60,w:7,h:2,kat:'simge',ikon:'carsi',kap:'kul',r:16,turizm:260,ac:1200,acik:'Adapazarı’nın kalbi: araçsız cadde, dükkânlar, çınarlar.'},
 gar:{ad:'Tren garı',f:12000,g:90,w:3,h:2,kat:'simge',ikon:'tren',trafik:12000,turizm:90,ac:800,acik:'Tren göç getirir, trafiği azaltır.',goc:.05},
 orhancami:{ad:'Orhan Camii',f:22000,g:60,w:3,h:3,kat:'simge',ikon:'cami',kap:'kul',r:22,turizm:140,ac:4000,acik:'Kubbesiz, tek minareli tarihi cami.'},
 kaplica:{ad:'Kuzuluk kaplıcaları',f:20000,g:120,w:3,h:3,kat:'simge',ikon:'su',turizm:420,ac:1000,acik:'Şifalı sıcak su turist çeker.'},
 yayla:{ad:'Yayla evleri',f:8000,g:30,w:3,h:2,kat:'simge',ikon:'ev',turizm:170,ac:400,acik:'Orman kenarında ahşap evler.'},
 otofab:{ad:'Otomobil fabrikası',f:85000,g:500,w:5,h:3,kat:'simge',ikon:'fabrika',is:4200,kir:5,ac:5000,acik:'4.200 kişilik iş kapısı.'},
 kiyipark:{ad:'Kıyı parkı',f:9000,g:50,w:4,h:2,kat:'simge',ikon:'park',kap:'park',r:13,turizm:120,ac:600,kiyi:1,acik:'Su kenarına kurulur: yürüyüş yolu ve kafeler.'},
 stadyum2:{ad:'Spor kompleksi',f:24000,g:160,w:3,h:3,kat:'simge',ikon:'top',kap:'kul',r:18,ac:2500,acik:'Sahalar, yüzme havuzu ve koşu yolu.'},
 osb:{ad:'Organize sanayi',f:60000,g:420,w:5,h:4,kat:'simge',ikon:'fabrika',is:3600,kir:4,ac:3000,acik:'3.600 kişilik planlı sanayi bölgesi.'},
 ayva:{ad:'Ayva ve meyve hali',f:9000,g:40,w:3,h:2,kat:'simge',ikon:'tarla',is:260,tarK:.25,ac:500,acik:'Tarla gelirini %25 artırır.'},
 liman:{ad:'Karasu Limanı',f:95000,g:520,w:5,h:3,kat:'simge',ikon:'gemi',is:2600,sanK:.25,ac:6000,kiyi:1,acik:'Deniz kıyısına kurulur. Sanayi geliri +%25.'},
 plaj:{ad:'Plaj',f:7000,g:40,w:5,h:2,kat:'simge',ikon:'semsiye',turizm:380,ac:400,kiyi:1,acik:'Kumsala şemsiyeler. Yazın çok kazandırır.',yaz:1},
 longoz:{ad:'Longoz seyir yolu',f:12000,g:40,w:3,h:3,kat:'simge',ikon:'park',turizm:260,kap:'park',r:10,ac:900,acik:'Su basar ormanın içinde ahşap yürüyüş yolu.'},
 bungalov:{ad:'Göl bungalovları',f:14000,g:80,w:4,h:2,kat:'simge',ikon:'ev',turizm:520,ac:500,kiyi:1,acik:'Göle sıfır tatil evleri.'},
 universite:{ad:'Sakarya Üniversitesi',f:70000,g:640,w:5,h:4,kat:'simge',ikon:'okul',kap:'lise',r:40,is:1800,goc:.12,ac:4000,acik:'Öğrenci akını: göç +%12.'},
 akgol:{ad:'Akgöl tabiat parkı',f:9000,g:40,w:3,h:3,kat:'simge',ikon:'park',kap:'park',r:12,turizm:240,ac:500,acik:'Gölet, ahşap iskele ve söğütler.'},
 taraklievi:{ad:'Taraklı evleri',f:6500,g:30,w:4,h:3,kat:'simge',ikon:'ev',kap:'kul',r:14,turizm:460,ac:300,acik:'Restore edilmiş ahşap Osmanlı konakları.'},
};
// gerçek yerler: yapılar ve ilçelere dağılımı yer.js'ten gelir (kayıt kodları bozulmasın diye sona eklenir)
Object.assign(YAPI,EKYAPI);
// dükkânlar ve trafik yapıları. tic: çarşı işi, nese: doğrudan mutluluk, azalt: [yarıçap, trafik çarpanı], yolda: yolun üstüne kurulur
Object.assign(YAPI,{
 islama:{ad:'Islama köfteci',f:1800,g:18,w:1,h:1,kat:'dukkan',tic:16,turizm:14,ac:60,acik:'Ekmek et suyuna, köfte ızgaraya. Önünde hep sıra var.'},
 kabakci:{ad:'Kabak tatlıcısı',f:1600,g:15,w:1,h:1,kat:'dukkan',tic:12,turizm:12,ac:60,acik:'Üstüne ceviz, yanına tahin. Kimse tek dilimle kalkmaz.'},
 firin:{ad:'Taş fırın',f:1400,g:14,w:1,h:1,kat:'dukkan',tic:13,ac:30,acik:'Sabah altıda bütün mahalle sıcak ekmek kokar.'},
 bakkal:{ad:'Bakkal',f:1100,g:10,w:1,h:1,kat:'dukkan',tic:11,ac:20,acik:'Veresiye defteri kalın, sahibi güler yüzlü.'},
 kahve:{ad:'Kıraathane',f:1500,g:14,w:1,h:1,kat:'dukkan',tic:10,kap:'kul',r:6,ac:120,acik:'Çay demli, sohbet uzun. Memleket burada kurtarılıyor.'},
 berber:{ad:'Berber',f:1300,g:12,w:1,h:1,kat:'dukkan',tic:9,ac:150,acik:'Üstten az al dedin, yine kısa kesti.'},
 dondurma:{ad:'Dondurmacı',f:1700,g:15,w:1,h:1,kat:'dukkan',tic:12,turizm:14,ac:220,acik:'Kışın da açık. İnat bu.'},
 findikci:{ad:'Fındıkçı',f:1700,g:15,w:1,h:1,kat:'dukkan',tic:13,turizm:10,ac:260,acik:'Tadına bakmak serbest, yarım kilo yemek değil.'},
 balikci:{ad:'Balıkçı',f:1900,g:18,w:1,h:1,kat:'dukkan',tic:15,ac:320,acik:'Karasu’dan sabah geldi, öğlene kalmaz.'},
 eczane:{ad:'Eczane',f:2400,g:22,w:1,h:1,kat:'dukkan',tic:12,kap:'sag',r:5,ac:420,acik:'Yakındaki evlere biraz sağlık hizmeti.'},
 caybahce:{ad:'Çay bahçesi',f:3200,g:26,w:2,h:1,kat:'dukkan',tic:14,turizm:22,kap:'park',r:7,ac:300,acik:'Ağaç altı, semaver ve çekirdek.'},
 kitapci:{ad:'Kitapçı',f:2200,g:18,w:1,h:1,kat:'dukkan',tic:10,kap:'kul',r:6,ac:520,acik:'Okul listesi eylülde, sessizlik her zaman.'},
 pazar:{ad:'Semt pazarı',f:6500,g:48,w:3,h:2,kat:'dukkan',tic:70,turizm:20,ac:600,acik:'“Gel abla geeel!” Domatesin iyisi alttadır.'},
 halisaha:{ad:'Halı saha',f:7000,g:45,w:2,h:2,kat:'dukkan',tic:10,kap:'kul',r:9,ac:700,acik:'Saat 21.00’e bir adam eksik, kaleci aranıyor.'},
 benzinlik:{ad:'Benzin istasyonu',f:8000,g:55,w:2,h:2,kat:'dukkan',tic:45,ac:900,acik:'Depoyu doldur, camı da siliver.'},
 kutuphane:{ad:'Kütüphane',f:9000,g:70,w:2,h:1,kat:'dukkan',kap:'kul',r:13,nese:.5,ac:1200,acik:'Sınav haftası boş masa bulana ödül.'},
 dugun:{ad:'Düğün salonu',f:12000,g:80,w:3,h:2,kat:'dukkan',tic:55,turizm:35,ac:1500,acik:'Takı töreni uzun, halay daha uzun.'},
 sinema:{ad:'Sinema',f:14000,g:95,w:2,h:2,kat:'dukkan',tic:45,turizm:30,kap:'kul',r:12,ac:1800,acik:'Mısır biletten pahalı, yine de alınır.'},
 havuz:{ad:'Yüzme havuzu',f:18000,g:130,w:3,h:2,kat:'dukkan',turizm:110,kap:'park',r:10,ac:2200,acik:'Kaydıraktan son bir kere daha, söz.'},
 lunapark:{ad:'Lunapark',f:32000,g:210,w:4,h:3,kat:'dukkan',turizm:240,kap:'kul',r:15,ac:3500,acik:'Dönme dolabın tepesinden bütün ilçe görünür.'},
 belediye:{ad:'Belediye binası',f:18000,g:120,w:3,h:2,kat:'hizmet',is:120,nese:3,tek:1,ac:1000,acik:'Başkanlık koltuğu senin. Her ilçeye bir tane: mutluluk +3.'},
 avm:{ad:'AVM',f:60000,g:420,w:4,h:3,kat:'dukkan',tic:420,turizm:120,ac:8000,acik:'Bakıp çıkacaktık, üç poşetle döndük.'},
 durak:{ad:'Dolmuş durağı',f:1600,g:14,w:1,h:1,kat:'yol',azalt:[6,.86],ac:200,acik:'Çevredeki trafiği %14 azaltır.'},
 otopark:{ad:'Katlı otopark',f:9000,g:60,w:2,h:2,kat:'yol',azalt:[8,.78],ac:1200,acik:'Yol kenarına park bitince çevrede trafik %22 azalır.'},
 ustgecit:{ad:'Üst geçit',f:2600,g:12,w:1,h:1,kat:'yol',yolda:1,azalt:[5,.72],ac:300,acik:'Yayalar yukarıdan, arabalar aşağıdan. Düz yolun üstüne kur, çevrede trafik %28 azalsın.'},
 isik:{ad:'Trafik ışığı',f:900,g:8,w:1,h:1,kat:'yol',yolda:2,azalt:[4,.8],ac:120,acik:'Kavşağa kurulur. Çevrede trafik %20 azalır.'},
 kavsak:{ad:'Köprülü kavşak',f:16000,g:70,w:1,h:1,kat:'yol',yolda:3,azalt:[9,.5],ac:2500,acik:'Kavşağa kurulur, iki yanında üçer parça düz yol ister. Çevrede trafik yarıya iner.'},
});
for(const k of['terminal'])Object.assign(YAPI[k],{kat:'yol',azalt:[12,.76],acik:'Geniş bir çevrede trafiği %24 azaltır.'});YAPI.terminal.ad='Otogar';YAPI.stadyum.gizli=1;YAPI.stadyum.ad='İlçe stadı';
for(const y of YER){const d=ILCELER.find(d=>d.id===y.i);if(YAPI[y.k]&&!d.simge.includes(y.k))d.simge.push(y.k)}
export const yerBul=(k,id)=>YER.find(y=>y.k===k&&y.i===id);
export const yapiAd=(k,id)=>(yerBul(k,id)||YAPI[k]).ad;
export const yapiBilgi=(k,id)=>{const y=yerBul(k,id);return y?y.b:YAPI[k].acik};
export const TUR=Object.keys(YAPI).filter(k=>YAPI[k].w);            // grid kodu = 20+indeks
export const KAP=['sag','okul','lise','park','kul','guv','itf'];
export const PROJE=[
 {id:'set',ad:'Taşkın setleri',f:60000,ac:3000,ikon:'su',acik:'Sel hasarı bütün ilçelerde %70 azalır.'},
 {id:'adatren',ad:'Ada Treni',f:140000,ac:10000,ikon:'tren',acik:'Trafik her yerde azalır, göç +%6.'},
 {id:'donusum',ad:'Kentsel dönüşüm',f:220000,ac:20000,ikon:'apartman',acik:'Eski binalar yenilenir: mutluluk +4, fırtına hasarı %65 azalır.'},
 {id:'yol',ad:'Kuzey çevre yolu',f:350000,ac:40000,ikon:'yol',acik:'Ticaret ve sanayi geliri +%12.'},
 {id:'sehirh',ad:'Şehir hastanesi',f:600000,ac:80000,ikon:'saglik',acik:'Bütün ilçelerde mutluluk +5.'},
 {id:'tekno',ad:'Teknokent',f:1000000,ac:150000,ikon:'gunes',acik:'Ticaret geliri +%25.'},
 {id:'metro',ad:'Raylı sistem',f:2400000,ac:300000,ikon:'tren',acik:'Trafik sorunu biter, göç +%10.'},
];
export const SEVIYE=[[0,'Köy'],[500,'Belde'],[2500,'Kasaba'],[10000,'İlçe merkezi'],[40000,'Şehir'],[120000,'Büyükşehir']];
