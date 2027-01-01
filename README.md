# Sokağın Yükselen Yıldızı

## Çalıştırma, test ve dağıtım

- Yerel başlatma: `npm start`
- Yerel adres: `http://127.0.0.1:4173`
- Kontroller: `npm run check`
- Netlify dağıtımında yalnızca oyun için üretilen `public/` klasörü yayınlanır; `feedback` formu Netlify Forms tarafından işlenir.
- Oyun çevrimdışı kullanım için servis çalışanı ve statik uygulama önbelleği kaydeder.
- `netlify.toml`, uygulamayı kendi kaynağıyla sınırlandıran temel güvenlik başlıklarını ve CSP'yi tanımlar.
- iOS ana ekran simgesi `assets/apple-touch-icon.png` dosyasından yüklenir.

## Başlatma

Önerilen başlatma: `npm start` komutunu çalıştırıp `http://127.0.0.1:4173` adresini güncel bir tarayıcıda aç. Kurulum veya ek paket gerekmez. `index.html` dosyasını doğrudan açmak temel oyunu çalıştırabilir ancak servis çalışanı ve çevrimdışı uygulama önbelleği için yerel sunucu kullanılmalıdır.
Bu sürümün aktif uygulaması `index.html`, `app.js`, `style.css` ve `assets/` altındaki görsellerin birlikte çalıştığı dış dosya sürümüdür. Mağazadaki her kramponun rengine, saya desenine ve kalite seviyesine göre ayrı çizimi; garajdaki otomobil ve motorların model tipine özgü gövde şekli, boya rengi ve trim detayları bulunur. Diğer ürün çizimleri yerel SVG varlıklarından yüklenir.

## Duyarlı arayüz

Tek arayüz, ekran genişliğine ve portre en-boy oranına göre uyarlanır. Geniş ekranda oyuncu durumu, maç ve telefon/sosyal akışı yan yana gösterilir; telefonda kartlar alt alta akar ve hızlı gezinme alt çubukta profil, maç, takvim ve sosyal akışı öne alır. Alt çubuk görünür ekranın altına sabitlenir; diğer sayfalar kaydırılabilir menüden erişilebilir. Kayıt kontrolleri ve güvenli alan boşlukları mobil düzende korunur. Görsel tema koyu lacivert ve mavi panelleri, açık metni, camgöbeği vurguları, altın para göstergelerini ve yeşil enerji göstergesini kullanır.

Maç ekranında telefon portre modunda dikey mini saha görünür. Maç sırasında taktik seçimleri alt gezinmenin hemen üstündeki sabit çubukta, kritik kararlar ise parmakla seçilebilen iki sütunlu butonlarda yer alır; kısa yatay ekranda maç özeti sıkıştırılır. Haftalık plan/maç başlangıcı/sonraki hafta eylemleri ekranda sabit ve erişilebilir tutulur. Metin ve dokunma hedefleri ekran boyutuna göre ölçeklenir. HTML viewport etiketi ve güvenli alan değerleri mobil ölçeklemeyi destekler.

Uygulama masaüstü, tablet ve telefonda görünür viewport'un tamamını kullanır. Sayfa dışı kaydırma kapalıdır; uzun oyun ekranları `#app` içinde, maç olay akışı ve menüler kendi panellerinde kayar. Geniş ekranda içerik alanı kullanılabilir genişliğe yayılır; küçük ekranda alt gezinme ve maç taktik çubuğu güvenli alanları gözeterek sabit kalır. Modallar görünür viewport'u aşmaz ve içerikleri gerektiğinde modal içinde kayar.

## Oynanış

Başlangıç hikâyesi kulüp rotasını da etkiler: Altın Çocuk için üst lig akademisi varsayılan öneridir; tesis seviyesi 4/5 ve hoca güveni yüksektir. Kırık Kaptan için ikinci kademe kulüp önerilir; tesis seviyesi daha sınırlıdır ama hoca güveni ilk 11 eşiğine daha yakındır. Üst lig seçilirse eski kulüpte, daha yüksek beklentili bir dönüş rotası açılır. Kulüp ve lig seçimi oyuncuda kalır; seçilen kademeye göre tesis seviyesi ve başlangıç desteği değişir.

1. 17 yaşındaki oyuncun için ad, mevki, forma numarası, kulüp ülkesi ve lig basamağını seç; Akademinin Altın Çocuğu, Çamurdan Çıkan İnatçı veya Kırık Kaptan başlangıcını belirle.
2. Haftalık planını uygula; sonra maç merkezinde maça çıkıp kritik anlarda karar ver.
3. Performans, moral, yorgunluk, enerji, takım uyumu ve kariyer ilerlemeni takip et.
4. Marketten krampon ve aksesuar al; gardırop ve yaşam ekranlarından ekipmanını/varlıklarını yönet.
5. Kariyer otomatik olarak tarayıcıda kaydedilir. Maç sonucu, hafta geçişi, plan seçimi, satın alma, karar kartı, hikâye seçimi, taktik değişimi ve sayfa kapatma gibi işlemlerden sonra aktif kayıt yuvası güncellenir. Kariyerler menüsünden 10 ayrı kayıt yuvasında yeni kariyer oluşturabilir, kayıtlar arasında geçiş yapabilir veya onaylayarak tek bir yuvayı silebilirsin. Ayarlar'dan 10 yuvanın tamamını JSON dosyası olarak dışa aktarabilir veya doğrulanmış bir yedeği içe aktarabilirsin; içe aktarma mevcut yuvaların tamamını değiştirir ve ayrıca onay ister. Tarayıcı destekliyorsa Ayarlar'dan kalıcı depolama isteği gönderebilirsin; bu istek onay garantisi vermez, bu nedenle indirilen yedeği ayrıca sakla. Bozuk kayıtlar menüyü ve yeni kariyer oluşturmayı engellemez; okunabilen yuvalar korunur, sorun arayüzde bildirilir ve bozuk yuva listesinin ham verisi üzerine yazılmadan önce yerel yedeğe alınır.
   Yedek hatırlatma her 10 haftada bir güvenlik haberinde görünür; Ayarlar'daki 5 kişilik oyun testi alanı sıkılma ve anlaşılmayan düğme notlarını tarayıcıda saklar.
6. Geri bildirim formunu Ayarlar ekranının altındaki bağlantıdan aç. Form gönderimi dağıtılmış Netlify sürümünde Netlify Forms üzerinden yapılır.

Kariyer profilinde kupa dolabı ilk gol, 100. maç, derbi hat-trick ve mahalleye dönüş başarılarını gösterir. Teknik direktörün adı, tarzı ve tutumu kariyer kaydında korunur; kötü sezon sonrası teknik kadro değişebilir. Aynı üç takım arkadaşı yıllar boyunca kalır, bağları maç sonuçlarına göre değişir ve pas başarısı/ilk 11 ihtimaliyle hikâye olaylarına etkide bulunur. Maç sesleri Ayarlar'dan kapatılabilir; gol ve düdük için kısa sesler çalar.

Takım arkadaşlarının isimleri kulübe göre deterministik biçimde sabitlenir. Aynı kulüpte her kariyerde aynı üç takım arkadaşı görünür; farklı kulüpler farklı isimler kullanır. Kulüp değiştiğinde kadro ismi otomatik olarak yeni kulübün sabit kadrosuna geçer.

Önemli hikâye, maç ve transfer kararları karar hafızasına kaydedilir. 4–20 hafta veya sonraki sezonlarda geri dönen olaylar, eski seçimi ve "12 hafta önce..." gibi neden açıklamasını gösterir. Sezon arşivi ve emeklilik ekranındaki "Seni buraya getiren kararlar" çizelgesi kararların kariyer yolunu nasıl etkilediğini görünür kılar. Kariyer verisi `career-data.js`, maç senaryoları/haftalık planlar `match-data.js`, lig simülasyonu `league-simulation.js`, kupa `cup-competition.js` ve yatırım `investment-simulation.js` modüllerinde ayrılmıştır.

Her başlangıç arketipi `career-data.js` içinde kendi senaryo profiline sahiptir: motivasyon, başlangıç baskısı, çevre bağları, erken kariyer olayı, gelişim ve scout ağırlıkları birbirinden ayrıdır. Erken hikâye kararları kalıcı bir kariyer yaklaşımı belirler; bu yaklaşım antrenman kazanımını, baskı altındaki soğukkanlılığı ve Kırık Kaptan için dönüş riskini küçük ölçekte etkiler. Maç reytingleri sonraki psikolojik baskı ve scout ilgisini günceller; bu değerler yeni hikâye olaylarının ağırlığına ve transfer tekliflerinin olasılığına geri beslenir. Güçlü performans otomatik teklif veya garanti başarı oluşturmaz. Her yeni kariyer senaryo ilerlemesini ve başlangıç ilişkilerini sıfırdan kurar; eski kayıtlar yeni alanlara şema yükseltmesiyle taşınır.

Canlı maçta atmosfer 50–95 arasında hesaplanır; derbi, kupa ve Avrupa maçlarında taraftar/medya baskısı artar. Maç sonunda performans, gol/asist, savunma ve cesaret kategorilerinden bir ödül verilir ve kariyer geçmişine kaydedilir. Takım arkadaşları maç boyunca pas, ara pas, verkaç, bindirme, orta, güvenli çıkış ve savunma desteği gibi farklı taleplerle oyuna katılır; etkileşimlerin sıklığı mevki, yetenekler, enerji, uyum, skor, taktik ve önceki kararlara göre değişir. Seçimlerin takım uyumunu ve ilgili takım arkadaşıyla bağı etkiler; başarılı pas türleri yeni koşu, verkaç, orta veya hücum zincirleri başlatabilir. Rakip takım tekrar edilen hareketleri hafızada tutar ve üçüncü tekrardan sonra o hareketin başarı ihtimalini düşürür. Aynı yaşta ve mevkiideki kariyer rakibiyle yapılan karşılaşmalar da oyuncunun üstünlüğünü veya rakibin adaptasyonunu etkiler.

Eski kulüplerin ilişkisi transfer geçmişinde saklanır; eski takıma karşı maçta taraftar alkış/ıslık/karma tepkisi, karşılaşma sayısı ve gol katkısı gösterilir. Dünya futbolu haftalık olaylarda rastgele transfer, teknik direktör değişikliği ve takım gelişimi üretir. Kariyer kırılma noktaları yaş ve performans koşullarında ihtimalli olarak açılır; ilk profesyonel maç, büyük kulüp teklifi, Avrupa'daki ilk maç ve kaptan yardımcısı eşiği kariyer zaman çizelgesine eklenir.

Kariyer kayıtları şema sürümü taşır. Eski kayıtlar yüklenirken sürüm yükseltilir; ilk yazma sırasında önceki ham kayıt `localStorage` içinde yedeklenir. Dışa aktarılan JSON yedeği format ve sürüm alanları taşır; içe aktarma bütün yuvaları kontrol eder, tanınmayan veya bozuk dosyayı uygulamaz. Uygulamanın tanımadığı daha yeni kayıt sürümleri yüklenmez ve üzerine yazılmaz.

Oyuncu yaşı her 52 oyun haftasında bir artar. Lig sezonu, lig formatının hafta sayısına göre tamamlanır; bu nedenle bir sezon her zaman bir oyun yılına eşit değildir.

Mevcut kariyer kurulumunda üç başlangıç vardır ve hepsi 17 yaşındadır: **Akademinin Altın Çocuğu** (63–69 OVR, 84–90 potansiyel) seçilen ülkedeki kulüplerden başlar; teknik antrenmanlarda gelişim bonusu ve yüksek beklenti baskısı taşır. **Çamurdan Çıkan İnatçı** (61–65 OVR) yalnızca Türkiye TFF 2. Lig'in Beyaz veya Kırmızı grubundan başlar; derbi/geride olunan maçlarda moral ve direnç bonusu, daha düşük maç yorgunluğu ve istikrarlı performansla açılan potansiyel kazanır. **Kırık Kaptan: Yarım Kalan Hesap** 64 OVR, sakatlık öncesi 76 tavanı ve 88–92 aralığında kilitli potansiyelle başlar; 16 yaşındaki ön çapraz bağ/menisküs sakatlığı ve 14 aylık tedavi geçmişi kariyer dosyasında görünür. Kondisyonu ve yorgunluk eşiği hassastır; yüksek yüklenme nüks riskini artırırken 90 dakikayı tamamlama, ilk gol/asist ve yüksek performans potansiyel tavanını kademeli açar. Bu üç başlangıcın arketip bilgisi profil ve çoklu kariyer kayıtlarında korunur. Ülke seçimleri: İngiltere **Premier League / EFL Championship**, İspanya **La Liga / Segunda División**, İtalya **Serie A / Serie B**, Almanya **Bundesliga / 2. Bundesliga** ve Fransa **Ligue 1 / Ligue 2** biçiminde görünür. Kariyer başlangıcında Türkiye dışındaki ülkelerde yalnızca ilk iki profesyonel kademe sunulur; üçüncü kademe seçeneği Türkiye TFF 2. Lig ile sınırlıdır. Wonderkid ve Kırık Kaptan başlangıçlarında oyuncu doğrudan ilk 11 yıldızı değildir: hoca güveni kadro rolünü belirler; güven, antrenman ve maç performansıyla yükselir. Kulüp/lig verileri ve fikstür ülke seçimine göre oluşturulur; takım adları ve şehir bilgileri oyun içi veri setinden gösterilir.

Profesyonel kariyerde Tribün Sesi haber motoru haftalık plan, dinlenme ve maç sonlarında 2–4 manşet üretir. Spor programları, yönetim ve transfer kulisi, VAR/PFDK, alt lig deplasmanları, altyapı scoutları ve arketipe özel oyuncu dosyaları haber havuzunda yer alır. Kullanılmış sabit manşetler tekrar gösterilmez; havuz tamamen tükendiğinde yeni haber döngüsü başlar. Son 100 haber, kategori ve sezon/hafta bilgisiyle kariyer kaydına yazılır ve Gündem Arşivi'nde görüntülenir. Maç performansı, sakatlık riski ve dönüş kilometre taşları haber dilini ve bazı küçük moral/stres etkilerini değiştirebilir.

Terfiler her evredeki maç reytinglerine göre değerlendirilir: amatör evrede 16 yaşında en az 6 maçla yetenek 50 veya şöhret 25; bölgesel evrede 17 yaşında en az 12 maç, 7,8 reyting ortalaması ve %80 hoca güveni; U19'dan A takıma 18 yaşında en az 10 maç, 7,3 ortalama, yetenek 65 ve %90 hoca güveni gerekir. Avrupa teklifleri 19 yaşından itibaren gelir.

Her sezonda düzenli forma, sezon ortalaması ve takım sıralaması için üç hedef bulunur. Forma hedefi tamamlandığında ödül hemen verilir; reyting ve ilk beş hedefleri sezon sonunda değerlendirilir. Sezon hedefleri ve tamamlanma sayısı kariyer kaydında korunur.

Sakatlık bulunmayan her haftada yenilenen dört farklı plan arasında yoğun antrenman, toparlanma ve sosyal hayat odağı bulunur; tek devam düğmesiyle de dinlenebilirsin. Antrenman yeteneği artırır ama stamina/direnci düşürür; arka arkaya yüklenmek sakatlık ihtimalini üstel biçimde yükseltir ve bu tahmini oran haftalık planda görünür. Dinlenme yükü sıfırlayıp fiziksel durumu toparlar; art arda sosyal haftalar ise antrenman kaynaklı sakatlık yükü oluşturmadan maç formunu ve başarı ihtimalini aşağı çeker. Böylece her hafta performans, sağlık ve sosyal hayat arasında seçim yaparsın. Yeni haftanın planları bir önceki haftanın seçeneklerini tekrar etmez. Lig fikstüründe yarış; bölgesel akademiden itibaren hoca güveni, reyting ve gelişim terfi şansını belirler. Maç mentalitesini değiştir ve mevkiye özel kritik anları yönet. Kritik an sayısı; takımların maç öncesi gücü, oyuncunun niteliği ve formu, enerji, taktik ve oynama süresine göre her maçta değişir; kesin toplam maç ekranında gösterilmez. Kritik anların dakikaları tekrarsızdır. Süreye bağlı enerji, yorgunluk ve reyting etkisi ilk 11/yedek oynama dakikalarını dikkate alır. Karar kartlarında, sonuç hesabıyla aynı başarı olasılığı gösterilir; şut ve asist ihtimalleri başarılı karardan sonraki koşullu oranlar olarak, savunma kararlarında ise başarısızlık sonrası gol riski ayrıca belirtilir. Bu oranlar tahmindir, garanti değildir. Karşılaşmanın tüm kritik olayları maç raporunda korunur. Kritik karar kartları koyu yeşil yüzey ve belirgin yeşil vurguyla gösterilir. Derbi/Avrupa maçlarından sonra basın sorularını yanıtla.

Profesyonel liglerde sezon içi eleme usulü Lig Kupası oynanır; kupa haftaları lig maçının yerine geçmez, ek maç olarak oynanır. Lig fikstürü ve puan tablosu ayrı kaydedilir. En üst ligde sezonu ilk dörtte bitiren takım, sonraki sezonda dört takımlı Avrupa Davet Kupası'na katılma hakkı kazanır. Kupa maçları enerji, yorgunluk, sakatlık ve ceza akışına dahildir. Lig kulüplerinin takım gücü sezon sonu sıralaması ve puan/maç performansına göre sınırlı biçimde gelişir veya geriler. Sezon arşivi son 20 sezonun maç, gol, asist, reyting, lig sonucu, kupalar ve kişisel başarılarını karşılaştırır. Transfer/kiralık teklif kartları haftalık maaşı, gol primini, beklenen kadro rolünü ve tahmini süreyi gösterir; kabul edilen sözleşme ücretleri uygulanır, beklenen oynama süresi garanti sayılmaz.

Maç öncesi hazırlık odasında yorgunluk, enerji, krampon bonusu ve ısınma durumunu tek bakışta gör. Dört taktikten birini seç: aşırı hücum, dengeli, kontrollü oyun veya defansif kapan. Kontrollü oyun top tutma/pas kararlarına destek verir ve hücum mentalitesinden daha az yorar. Haftalık plana dönme ve maça başlama düğmeleri aynı ekrandadır; seçtiğin taktik canlı maç sırasında da değiştirilebilir.

Kritik an dakikaları seçilen taktik ve maç enerjisine göre ağırlıklandırılır. Enerji maç ilerledikçe azalır; fiziksel direnç dakikalık tüketimi, eylem ve pas türünün eforu da her karardaki tüketimi etkiler. Canlı taktik değişikliği kalan dakikaları yeniden dağıtabilir. Oyuncu yedekse takımın ilk 65 dakikası özet olaylarla simüle edilir, ardından oyuncu oyuna girer. Kritik an kalmadığında maç raporu normal şekilde tamamlanır.

Takım simülasyonunda üretilen goller gerçekleştiği dakikada skora ve maç günlüğüne işlenir; maç sonunda önceden gösterilmemiş takım golü eklenmez.

Maçın son 10 dakikasında skor durumuna göre riskli hücum veya skoru koruma seçeneği sunulur; kanat bekleri savunma, ikinci forvet hücum senaryolarını kullanır. Başarılı pas, çalım ve savunma kararları bir sonraki kritik anda takip pozisyonu oluşturabilir. Çalım tek başına gol sayılmaz; açtığı yeni pozisyonda şut veya pas kararı verilir. Oyuncunun golü skora eklenirken bekleyen takım golünün yerini alır; simüle edilmiş takım skoru iki kez sayılmaz. Maç reytingi mevkiye göre şut, pas, çalım, müdahale, blok ve kurtarışları da hesaba katar; maç raporunda ilgili aksiyon istatistikleri gösterilir.

Maç olay havuzu oyuncu mevkiine göre ayrılır ve yüzlerce metin varyasyonu içerir. Takım arkadaşı etkileşimleri de her mevkiye özel çok sayıda farklı durumla maçın tamamına dağıtılır; seçenekler yalnızca anlatımı değil, pas türünü ve devamındaki oyun durumunu da değiştirir. Olay seçimi skor, dakika, enerji, taktik, takım uyumu, oyuncu formu/reytingi, rakip gücü ve önceki kararlara göre ağırlıklandırılır. Başarılı pas, çalım, şut ve savunma aksiyonları sonuca uygun yeni karar olayları başlatabilir; zincirler aynı maç anında birkaç aşamaya kadar devam eder. Maç raporu aksiyon istatistiklerini ve karar sonuçlarını kariyer reytingi, hoca güveni, takım uyumu ve şöhret akışına bağlar.

Karar kartları olayın ve maç durumunun önemine göre hızlı, normal veya özel olarak sınıflandırılır; kritik skor, penaltı ve son dakika anlarında daha fazla bağlam gösterilir. Olay dakikaları her maçta farklı aralıklara dağıtılır; skor ve maç türü son bölümdeki yoğunluğu etkiler. Son beş maçın ağırlıklı reyting ortalaması formu kademeli değiştirir; form da ilk 11 rolü ve scout tekliflerinin uygunluğuna yansır.

Akademinin Altın Çocuğu ve Kırık Kaptan başlangıçlarında kulüp ülkesi, lig ve kulüp seçilebilir: Türkiye havuzu Süper Lig ve 1. Lig'i; İngiltere, İspanya, İtalya, Almanya ve Fransa havuzları yalnızca ilk iki profesyonel kademeyi içerir. Üçüncü kademe başlangıcı yalnızca Türkiye TFF 2. Lig'de sunulur. Kırık Kaptan ayrıca Türkiye TFF 2. Lig'in Beyaz veya Kırmızı grubundan başlayabilir. Türkiye Süper Lig başlangıcında Galatasaray varsayılan seçilidir; oyuncu dilerse başka bir kulüp seçebilir. Çamurdan Çıkan İnatçı yalnızca TFF 2. Lig gruplarından takım seçer. Fikstür takım sayısına göre oluşturulur; kulüp listeleri oyun içi sabit veridir ve otomatik güncel sezon verisi olduğu iddia edilmez.

Başlangıç penceresi ekran yüksekliğini aşmaması için sınırlı ve gerektiğinde kaydırılabilir; form alanlarının aralıkları daraltılmıştır. Eski kariyer kayıtlarında bulunan akademi evreleri, kayıt uyumluluğu ve terfi akışları için korunur; yeni kariyer formunda ayrı akademi başlangıç seçeneği sunulmaz.

Haftalık akışta, kariyer koşullarına göre ağırlığı değişen interaktif hikâye olayları bulunur. Zayıf ayak ve duran top gelişimi, mevki değişikliği, hakem sicili ve dalış, hoca taktiği, sözleşme/kaptanlık, tesisler, medya, aile-arkadaş ilişkileri, sağlık ve beslenme gibi konularda seçim yap. Seçimlerin maç başarısını, kart riskini, hoca güvenini, toparlanmayı ve kariyer profilini etkiler. Son 12 hikâye kararı tekrar sıklığını sınırlar; yaş, sakatlık, takım ve profesyonellik koşulları nedeniyle her olay her kariyerde görünmeyebilir.

Sakatlıklar adale zorlanmasından nadir görülen ciddi sakatlıklara kadar çeşitlidir. Kulüp doktorunu bekleyebilir, ücretli fizyoterapiyle iyileşmeyi hızlandırabilir veya düşük kronikleşme riskiyle erken dönebilirsin. Spor psikoloğu, aile ziyareti ve mahalle desteği mental dayanıklılığı, morali ve sosyal bağları etkiler. Menajer; itibar ve hırsına göre sponsor ve sözleşme görüşmeleri yürütür. Maaş, gol primi, serbest kalma maddesi ve ilk 11 garantisi için pazarlık yapabilirsin.

Yüksek reytingle U17/U19 milli takım daveti alıp üç maçlık turnuvaya katılabilirsin. Kaptanlık takım konuşması avantajı verir; hava ve zemin, nadir kartlar, VAR açıklamaları ve düşük olasılıklı kiralık teklifler de maç/transfer akışına dahildir. Futbolcu kariyeri 35 yaşından itibaren emeklilik penceresine girer; oyuncu istediği sezon emekli olabilir, ancak en geç 40 yaşında futbolcu devamı kapanır. Kariyer arşivinde kaydet ve aktif yuva sil seçenekleri ayrı çalışır. Emeklilikte teknik direktörlük ya da yorumculuk rolü seçilir; teknik direktör olarak üç sezona kadar devam edip kariyer arşivini kaydedebilirsin.

Maç tecrübesiyle uzmanlıkları aç, piyasa değerini izle ve yüksek form/şöhretle Avrupa scout tekliflerini Lig & Scout ekranında yönet. Tribün Sesi'nde maç performansına göre yorum ve gündem haberlerini gör; ev/araç yatırımları moral ve stresini etkiler.

Market kataloğunda 250 krampon, 250 aksesuar ve özel seçilmiş krampon, sokak stili, bakım ve beslenme ürünleri bulunur. Satın alınan kramponların hız, pas, duran top, yorgunluk ve saha koşullarına bağlı sakatlık etkileri maçlara yansır; tek kullanımlık yiyecek ve bakım seansları kullanıldığında envanterden çıkar.

Yaşam ekranında ev/rezidans/villa, eğlence setleri ve bisiklet, motor, otomobil seçenekleri satın alınabilir. Ev ve araçların haftalık giderleri vardır; araç değiştirirken takas değeri düşülür. Motor sahibi oyuncu haftada bir kurye vardiyası yapabilir veya vlog paylaşabilir; vardiya yorgunluk ve küçük kaza riski taşır. Diyetisyen programı dört hafta boyunca toparlanmayı destekler.

Yaşam ve garaj içindeki **Yatırımlarım** bölümünde kiralık daire/dükkân, işletme payı ve kariyerin ilerleyen döneminde futbol akademisi alınabilir. Her yatırımın risk seviyesi, fiyatı, haftalık gelir/bakımı ve satış bekleme süresi gösterilir. Portföy haftalık dalgalanır; piyasa haberleri varlıkları etkileyebilir ve kayıp ihtimali vardır. Net servet nakit, yatırım, sahip olunan konut, araç ve diğer varlıkları borçtan düşerek hesaplar. Sponsorluk imza ve haftalık gelirinin seçtiğin %0–75 oranı orta riskli fona aktarılabilir. Emeklilikte teknik direktörlük sezonları ve “Bir yıl geçir” seçeneği yatırımlarını güncellemeye devam eder.

Yeterli maç ve görünürlük kazanan oyunculara ara sıra Nike, adidas, PUMA veya Proteinocean adlı oyun içi marka iş birliği teklifleri gelebilir. Bunlar kurgu oyun mekanikleridir, gerçek veya resmî sponsorluk ilişkisi değildir. Teklif kabul edilirse ürün, imza ödemesi ve sınırlı süreli haftalık gelir sağlar; reddedilirse yeni teklif öncesi bekleme süresi uygulanır. Profesyonel lig haberleri kariyer bu seviyeye ulaşınca açılır.

Kariyer ekranının kenar çubuğundan kaydı istediğin zaman elle yenileyebilir, 10 kayıt yuvasını yönetebilir veya onay vererek yalnızca aktif kariyerini silebilirsin. Ayarlar ekranı tüm kariyer yuvaları için JSON dışa/içe aktarma ve tarayıcı destekliyorsa kalıcı depolama isteği sunar. Oyun ayrıca ilerlemeni otomatik kaydeder; eski tek-kayıt dosyaları ilk yuvaya taşınır.

Antrenman veya teknik çalışma planını seçince çalım/hız, pas/oyun görüşü, şut/bitiricilik ya da fizik/savunma odağı belirleyebilirsin. Yoğun çalışma daha fazla gelişim sağlar; seçilen odak maçta kullanılan ilgili oyuncu niteliğini de artırır.

Canlı maçlarda takımın momentumunu ve oyuncunun maç içi özgüvenini takip edebilirsin. Takım golleri ve kararlar bu değerleri küçük adımlarla değiştirir; özgüven kararları ve şutları sınırlı ölçüde etkiler, momentum ise gol ihtimaline katkı verir. Şut ve asist olasılıkları oyuncu niteliği, form, kondisyon, pozisyon kalitesi ve rakip savunmayla birlikte hesaplanır; stres ve moralin katkısı maç baskısına, oyuncunun soğukkanlılığına ve kişiliğine göre değişir. Teknik direktör güveni ve taraftar desteği küçük bir katkı sunarken, medya/tribün baskısı yüksek stresin etkisini artırabilir. Önceki maçların etkisi sonraki karşılaşmaya küçük bir güven aktarımıyla yansır; hiçbir psikolojik durum golü garanti etmez.

Maçtan önce tam karar akışı, otomatik simülasyon veya seçili kritik anlar arasında seçim yapılabilir. Otomatik mod oyuncunun olasılıklarına göre karar verir; kritik an modunda ara pozisyonlar otomatik çözülür. Canlı maçta karar düğmeleri momentum ve özgüven göstergelerinin üzerinde, daha kısa skor alanının hemen altında görünür.

Tam oynama ve kritik an modlarında maç saati hız seçimine göre saniyelerle ilerler; normal olaylar canlı akışta görünür, kritik kararlar planlanan dakikanın içindeki rastgele saniyelerde saati durdurur. Hızlı simülasyon maç raporunu anında üretir. Takım adlarının altında yalnızca şehir adı gösterilir.

## Küresel Lig Piramidi ve Coğrafya Vizyonu

> **Durum:** Bu bölüm gelecek geliştirme tasarımını tanımlar; aşağıdaki dünya çapındaki ligler ve coğrafi seçimlerin tamamı mevcut oynanabilir özellikler değildir. Kulüp, lig ve marka adları oyun içi tanımlama amacıyla kullanılır; oyun ilgili kulüp, lig veya markalarca resmî olarak onaylanmamış ya da desteklenmemiştir.

### Amaç

Kariyer yolculuğunu Türkiye'deki mahalle ve alt liglerden Avrupa'nın üst düzey liglerine uzatmak; oyuncunun yalnızca lig seçmesini değil, geldiği ülke ve yerel çevreyi de kariyerinin parçası hâline getirmek. Yeni seçenekler mevcut çevrimdışı çalışma biçimini, yerel kayıtları ve ortak sabit arayüz temasını korumalıdır.

### Kariyer ve lig basamakları

1. **Sokak ve amatör futbol (15–16):** Türkiye mahalleleri, Avrupa banliyöleri ve diğer başlangıç bölgelerinde sokak maçları, yerel saygınlık ve ilk scout fırsatları.
2. **Ulusal alt ligler ve profesyonel geçiş (16–17):** Türkiye'de BAL ve TFF 3., 2. ve 1. Lig; hedef Avrupa ülkelerinde alt ligler ve U17/U19 akademileri. Hoca güveni, lisans, tesis koşulları ve sakatlık yönetimi öne çıkar.
3. **Ulusal zirve (17–18):** Süper Lig veya seçilen ülkedeki üst ligde A takım ve ilk 11 mücadelesi.
4. **Küresel sahne (19+):** Başarı, piyasa değeri ve scout ilgisiyle ülke değiştirip üst düzey liglere ve uluslararası kupalara ilerleme.

### Türkiye profesyonel lig piramidi

Türkiye kariyeri için hedef, mahalle/amatör basamağından Süper Lig'e kadar birbirine bağlı dört profesyonel kademede ilerlemektir:

1. **TFF 3. Lig:** İlk profesyonel sözleşme ve üst düzey fiziksel mücadele. Bozuk zemin, mütevazı tesisler, yakın tribün baskısı ve yüksek sakatlık riski bu kademenin ayırt edici unsurlarıdır. Grup sayısı tasarım notlarında üç ve dört olarak farklı geçtiğinden sezon verisinden belirlenmeli, koda sabitlenmemelidir. Hoca güveni, oyuncunun forma ve kariyer devamlılığı için önem taşır.
2. **TFF 2. Lig:** Beyaz ve Kırmızı gruplar; daha uzun deplasmanlar, yerel basın ve taraftar baskısı. Oyuncu için bölgesel transferler, menajer ilgisi ve maaş/maç primi dengesi öne çıkar. Oyundaki Çamurdan Çıkan İnatçı başlangıcı 17 yaşında, 61–65 OVR aralığında; Kırık Kaptan ise 64 OVR ile bu kademeden başlayabilir. 2026–2027 kulüpleri grup fikstürlerine ayrılır ve ligden çekilen Altınordu seçilemez. Bu lig seviyesi Akademinin Altın Çocuğu başlangıcında sunulmaz.
3. **Trendyol 1. Lig:** Süper Lig'e yükselme yarışının son eşiği. Şampiyonluk, doğrudan yükselme ve play-off hedefleri; daha yoğun medya, yönetim ve scout ilgisiyle birlikte ele alınır.
4. **Trendyol Süper Lig:** Ulusal zirve; derbiler, yüksek beklenti, sponsorluk ve milli takım/Avrupa scout ağına erişim.

Grup yapısı, takım sayıları, fikstür, yükselme ve düşme kontenjanları sezon verisinden okunmalıdır; farklı sezonların formatı kod içine sabitlenmemelidir. Oyuncunun takımı dışındaki kulüplerin sezon sonuçları da simüle edilmeli, böylece kariyer boyunca yükselme ve düşme yalnızca oyuncunun maçına bağlı kalmamalıdır. Alt lig şampiyonluğu veya play-off başarısı yükselme yolu açarken, ligde kalma mücadelesi ve kulüp tercihi kariyer riskini belirler.

Lig etkileri ayırt edilebilir fakat dengelenmiş olmalıdır. TFF 3. Lig'de bozuk/çamurlu zemin ve fiziksel mücadele temel risk etmenleridir; tasarımın başlangıç hedefi, uygun zemin koşullarında sakatlık olasılığını referans profile göre **göreli %35'e kadar artırmak** ve bunu oyun testleriyle ayarlamaktır. Üst liglerde daha iyi/hibrid zemin, hız ve teknik kararların etkisini artırabilir. Tesis, taraftar tutkusu, prestij, seyahat yükü, maaş ve prim düzeyleri kulüp verisine bağlı olmalı; gerçek para veya lisans verisi gibi sunulmamalıdır.

**Veri hedefi:** Her sezon için dört kademenin kulüp ve grup kayıtları; kulüp konumu, lig/grup kimliği, tesis seviyesi, taraftar tutku katsayısı ve oyun içi prestij puanı. Tam kadro verisi eklenecekse sezonu ve doğrulanabilir/kullanımı uygun veri kaynağı tanımlanmalıdır. Terfi/düşme, fikstür ve puan durumu aynı sezon tanımından üretilmelidir.

### Oyun içi takvim ve zaman sistemi

Takvim, futbol sezonunu Temmuz'daki hazırlık döneminden Mayıs/Haziran'daki sezon sonuna taşır. Liglerin hafta sayısı, kupa maçları ve milli takım araları seçilen sezon formatından üretilmelidir; mevcut oyundaki 38 haftalık düzen her gerçek ligin formatı gibi kabul edilmemelidir.

- **Haziran–Temmuz — sezon öncesi:** Kamp ve kondisyon hazırlığı, sözleşme görüşmeleri ve yaz transfer dönemi.
- **Ağustos–Mayıs — lig dönemi:** Lig/kupa fikstürü, maç haftası planı, basın ve maç sonrası toparlanma. Takvime göre haftada bir, yoğun dönemlerde iki maç olabilir.
- **Ocak — ara transfer:** Sezon ortası teklifleri, kiralık seçenekleri ve sözleşme görüşmeleri.
- **Mayıs/Haziran — sezon sonu:** Ödüller, piyasa değeri güncellemesi, tatil veya bireysel gelişim dönemi.
- **Milli takım araları:** U17, U19 ve Ümit Milli davetleriyle uyumlu haftalarda lig fikstürü duraklatılabilir.

Resmî transfer teklifleri ve kulüp değişiklikleri yalnızca Ocak ve Haziran pencerelerinde değerlendirilir. Haftalık antrenman yükü ile dinlenme tercihleri yorgunluk ve sakatlık riskini etkiler; takvim, oyuncunun toparlanma ve tedavi süreçlerini de göstermelidir.

Örnek haftalık akış:

| Gün | Gündüz | Akşam |
| --- | --- | --- |
| Pazartesi | Maç analizi, fizyoterapi kontrolü | Dinlenme veya sosyal zaman |
| Salı | Taktik ve duran top çalışması | Bireysel şut/pas gelişimi |
| Çarşamba | Çift kale ve hoca değerlendirmesi | Röportaj veya topluluk etkinliği |
| Perşembe | Hafif kondisyon ve taktik prova | Dinlenme ve aile zamanı |
| Cuma | Son taktik hazırlık ve basın | Maç kampı ve erken dinlenme |
| Cumartesi | Isınma ve maç önü kararları | Fikstüre bağlı maç |
| Pazar | Maç değerlendirmesi | Serbest zaman |

Bu tablo günlerin anlatı akışıdır; oyuncuya her gün ek bir aktivite seçtirmez. Haftalık plan ekranındaki **dört farklı seçilebilir plan** kuralı korunur; yoğunluk, dinlenme ve maç takvimi bu planların sonuçlarını etkiler.

Avrupa'nın beş büyük lig hedefi:

- **İngiltere — Premier League:** tempo, fiziksel mücadele ve yoğun medya baskısı.
- **İspanya — La Liga:** teknik kapasite, pas oyunu ve bire bir hücum.
- **İtalya — Serie A:** taktik disiplin, savunma organizasyonu ve karar kalitesi.
- **Almanya — Bundesliga:** yüksek tempo, önde baskı ve gençlere fırsat.
- **Fransa — Ligue 1:** atletizm, hız ve genç oyuncu gelişimi.

### Lig ve kulüp verisi için örnekler

Aşağıdaki kulüpler tasarım notundaki örneklerdir; eksiksiz veya belirli bir sezonun doğrulanmış katılımcı listesi olarak kullanılmamalıdır. Sezon verisi, lig üyeliğini ve grup dağılımını belirler; transfer ve sezon geçişinde aynı sabit kulüp kimlikleri korunur.

- **Türkiye:** Süper Lig örnekleri: Galatasaray, Fenerbahçe, Beşiktaş, Trabzonspor, Başakşehir, Samsunspor, Antalyaspor, Alanyaspor, Konyaspor, Gaziantep FK, Kayserispor, Çaykur Rizespor, Adana Demirspor, Eyüpspor ve Bodrum FK. Alt lig örnekleri: Bursaspor, Iğdır FK, Mardin 1969 Spor, Batman Petrolspor, Ankara Keçiörengücü, Esenler Erokspor, Muğlaspor, Ümraniyespor, Sarıyer, Vanspor FK, Bandırmaspor, Pendikspor, Manisa FK, Fatih Karagümrük, Boluspor, Sivasspor, İstanbulspor; TFF 2. Lig'den Altınordu, Kastamonuspor, İnegölspor, İskenderunspor, Menemen FK, Fethiyespor, Somaspor, Kırklarelispor, Karacabey Belediyespor ve Ankara Demirspor; TFF 3. Lig'den Fatsa Belediyespor, Pazarspor, Düzcespor, Zonguldakspor, Orduspor 1967, Kuşadasıspor ve Efeler 09 SFK.
- **İngiltere:** Premier League örnekleri Arsenal, Manchester City, Liverpool, Chelsea, Brighton, Tottenham, Aston Villa, Newcastle United, Manchester United, West Ham United, Everton, Crystal Palace ve Fulham; Championship örnekleri Leeds United, Burnley, Sheffield United, Watford, Norwich City ve West Bromwich.
- **İspanya:** La Liga örnekleri Real Madrid, Barcelona, Atlético Madrid, Athletic Bilbao, Real Sociedad, Villarreal, Real Betis, Sevilla ve Valencia; Segunda División örnekleri Eibar, Real Zaragoza, Granada, Almería, Elche ve Levante.
- **İtalya:** Serie A örnekleri Inter, AC Milan, Juventus, Napoli, Atalanta, Roma, Lazio, Fiorentina ve Bologna; Serie B örnekleri Sampdoria, Sassuolo, Palermo, Pisa, Cremonese ve Spezia.
- **Almanya:** Bundesliga örnekleri Bayern München, Bayer Leverkusen, Borussia Dortmund, RB Leipzig, Eintracht Frankfurt, Stuttgart ve Freiburg; 2. Bundesliga örnekleri Schalke 04, Hertha Berlin, Hamburg, Köln, Hannover 96, Kaiserslautern ve Nürnberg.
- **Fransa:** Ligue 1 örnekleri Paris Saint-Germain, Monaco, Marseille, Lille, Lyon, Nice ve Lens; Ligue 2 örnekleri Saint-Étienne, Bordeaux, Paris FC, Auxerre ve Troyes.

İlk genişleme için ülke hedefleri Türkiye, İngiltere, İspanya, İtalya, Fransa, Almanya, Brezilya ve Arjantin'dir. Her ülkenin lig basamakları ve yaş grupları kendi futbol yapısına göre tanımlanmalıdır; bu liste, her ülkenin tüm liglerinin şimdiden oyunda bulunduğu anlamına gelmez.

### Başlangıç coğrafyası

Kariyer oluşturma akışında mevcut profesyonel başlangıç seçenekleri Türkiye'de Süper Lig, 1. Lig ve TFF 2. Lig'i; Türkiye dışındaki ülkelerde ise yalnızca en üst iki profesyonel kademeyi sunar. Kariyer oluşturma akışının gelecek hedefi kademeli bir seçim sunmaktır: **ülke → il/eyalet veya bölge → şehir → ilçe/semt → mahalle/kasaba**.

Seçilen köken, başlangıç atmosferine ve oynanışa yansır: tesis ve scout erişimi, rekabet yoğunluğu, zemin ve hava koşulları, yerel kültür ve ilk gelişim fırsatları. Taşra başlangıcı daha kısıtlı imkânlar karşılığında keşfedilme hikâyeleri sunabilir; büyük şehir başlangıcı daha güçlü scout erişimiyle daha yoğun rekabet getirebilir. Bu etkiler kariyere başlamadan önce anlaşılır biçimde gösterilmeli ve yalnızca kozmetik seçimler olmamalıdır.

### Avrupa'da ülke bazlı başlangıç kültürleri

İlk Avrupa kapsamı beş büyük lig ülkesi için yerel başlangıç bölgelerini ve alt lig basamaklarını birbirine bağlamalıdır. Aşağıdaki yerler atmosfer ve içerik tasarım örnekleridir; her şehrin ve kulübün yerel veri kaydı ayrıca doğrulanmalıdır.

- **İngiltere:** Mevcut başlangıç havuzunda Premier League ve EFL Championship bulunur. National League, League Two ve League One yalnızca gelecek kapsam tasarımında anılır; oynanabilir başlangıç kademeleri değildir. Londra'da Brixton, Tottenham, Peckham ve Camden; ayrıca Salford/Manchester, Merseyside/Liverpool, Birmingham ve Leeds.
- **İspanya:** Bölgesel liglerden Tercera Federación, Segunda Federación, Primera Federación ve Segunda División üzerinden La Liga'ya yükselme. Madrid'de Vallecas ve Carabanchel; Barselona'da El Raval ve L'Hospitalet; ayrıca Sevilla, Valencia ve Málaga. Güneşli meydanlar, dar alan ve duvar pası; teknik beceri ile top kontrolü öne çıkar.
- **İtalya:** Eccellenza ve Serie D'den Serie C, Serie B ve Serie A'ya ilerleme. Milano banliyöleri, Napoli'deki Quartieri Spagnoli, Roma mahalleleri ve Torino'nun işçi semtleri. Taktik farkındalık, dar alan kararları ve yerel kulüp bağlılığı ön plana çıkar.
- **Almanya:** Oberliga/Regionalliga'dan 3. Liga ve 2. Bundesliga üzerinden Bundesliga'ya yükselme. Ruhr bölgesinde Dortmund, Essen ve Gelsenkirchen; Berlin'de Kreuzberg ve Neukölln; ayrıca Frankfurt ve Münih. Kafes sahaları, çok kültürlü mahalleler ve tempolu oyun atmosferi.
- **Fransa:** Bölgesel liglerden National 3, National 2 ve National üzerinden Ligue 2'ye, ardından Ligue 1'e ilerleme. Île-de-France'da Bondy ve Saint-Denis; ayrıca Marsilya'nın liman çevresi ve Lyon banliyöleri. Beton sahalar, bire bir hücum, hız ve atletizm kültürü.

Lig adları ve basamak sırası sezon/ülke federasyonu verisine göre tutulmalıdır; takım sayıları ve terfi kuralları değiştiğinde oyun verisi güncellenmeli, kariyer mantığı sabit kulüp kimlikleriyle çalışmaya devam etmelidir.

### Coğrafya etkileri ve yerel scout ağı

Ülke, şehir ve semt seçimi başlangıç niteliklerini tek başına otomatik belirlemek yerine, oyuncuya gösterilen dengeli bir **köken profili** üretmelidir. Örneğin İngiltere profili fiziksel direnç ve soğuk/ıslak saha koşullarını; İspanya profili teknik ve top kontrolünü; İtalya profili taktik farkındalığı; Almanya profili tempo ve dayanıklılığı; Fransa profili hız ve bire bir hücumu öne çıkarabilir. Bu etkiler başlangıçta anlaşılır, ölçülü ve sonradan geliştirilebilir olmalıdır.

Seçilen ilçedeki amatör ve akademi kulüplerinin scout erişimi, başlangıç fırsatlarını ve ilk deneme davetlerini belirlemelidir. Büyük şehirler daha yoğun rekabet ve daha geniş scout ağı; küçük kasaba ve mahalleler daha sınırlı tesis fakat keşfedilme hikâyesi sunabilir. Amsterdam veya başka ülkeler eklendiğinde onların saha kültürü ve özellikleri de ayrı yerel profil olarak tanımlanmalıdır; şehir isimleri başka bir ülkenin havuzuna karıştırılmamalıdır.

### Kulüp verisi, transfer ve lig karakteri

Küresel kulüp havuzu, takımları dil bağımlı görünen adlardan değil sabit kimliklerden takip etmelidir. Her kayıt en az ülke, idari bölge, şehir, ilçe, lig, kademe ve sezon bilgilerini taşımalıdır; tesis ve taraftar katsayıları eklenecekse aynı kayıt modelinde tanımlanmalıdır. Böylece yerel dildeki takım etiketi değişse bile fikstür, puan durumu ve transfer geçmişi aynı kulübe bağlı kalır.

Transfer ağı, Türkiye'den Avrupa'ya doğrudan geçişi ve Avrupa alt liglerinden üst liglere yükselişi desteklemelidir. Teklifler oyuncu performansı, yaşı, itibarı, pozisyon ihtiyacı ve kulübün seviyesiyle gerekçelendirilmelidir. Lig karakteri de gelişim ve maç kararlarına uygulanabilir, ölçülü zorluk çarpanlarıyla yansıtılmalıdır; örneğin tempo, fiziksel mücadele, zemin veya taktik baskı ülkeye ve kademeye göre değişebilir.

Gerçek kulüp ve lig kapsamı eklenirken sezonu belli, doğrulanabilir ve kullanımı uygun bir veri kaynağı gerekir. Takım adları kulübün ülkesine göre gösterilebilir; arayüz dili ve temel tema ise kullanıcılar arasında tutarlı kalmalıdır.

### Aşamalı teslim ve doğrulama

1. Ülkeler, idari bölgeler, lig kademeleri ve kulüpler için sürümlenebilir yerel veri şemasını kur.
2. Ülke ve yerleşim seçimini başlangıç ekranına bağla; her seçimin kulüp havuzunu ve köken profilini doğru belirlediğini doğrula.
3. Önce seçilen ülkelerde lig fikstürü, puan durumu, terfi/düşme ve sezon geçişlerini tamamla; ardından veri kapsamını genişlet.
4. Transfer ağı ve liglere özgü oynanış etkilerini ekle; eski kayıtların varsayılan değerlerle açılmasını ve yeni alanların çevrimdışı kaydedilmesini sağla.

Her aşamada dahil edilen kulüplerin konum ve lig bilgilerinin tutarlılığı, fikstür ve puan tablosu bütünlüğü, yerel adların doğru eşleşmesi, mevcut kayıtların korunması ve mobil görünüm sınanmalıdır.

**Mevcut kapsam:** Oyun bugün Türkiye/Asya/Avrupa başlangıç bölgeleri ve sınırlı yerel kulüp havuzlarıyla çalışır. Mevcut oyun havuzundaki 207 kulüp için konum gösterimi vardır; bu, gerçek dünyadaki tüm ülkelerin eksiksiz ve sezon bazlı kulüp kadrolarının, beş büyük ligin, Avrupa'daki ülke/şehir/mahalle başlangıçlarının veya ülke/il/ilçe/mahalle seçim zincirinin tamamının uygulandığı anlamına gelmez.
