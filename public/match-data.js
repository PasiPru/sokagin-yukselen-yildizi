(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.MatchData = api;
})(globalThis, function () {
const MATCH_SCENARIOS = {
  "Hücum": [
    { id: "forward-offside", title: "Ofsayt çizgisi", description: "Savunmanın arkasına sarktın. Bayrak kalkmadı ama stoper ensende; bir anlık karar.", choices: [{ title: "Deparı bas, kaleciyle karşı karşıya kal", description: "Yüksek gol ihtimali · ofsayt riski", effect: "finish" }, { title: "Topu yavaşlatıp arkadaşını bekle", description: "Takım oyununu seç · hücum yavaşlayabilir", effect: "pass" }] },
    { id: "forward-penalty", title: "{minute}. dakikada penaltı", description: "Skor eşit, top beyaz noktada. Tribün sustu, kaleci gözünü senden ayırmıyor.", condition: match => match.scoreFor === match.scoreAgainst, choices: [{ title: "Köşeye sert vur", description: "Net vuruş · kaleci çıkarabilir", effect: "power" }, { title: "Panenka dene", description: "Efsane olabilirsin · risk yüksek", effect: "panenka" }] },
    { id: "forward-marking", title: "Sert stoper markajı", description: "Stoper bütün maç formandan çekiyor, bir yandan da laf atıyor. Sinirine hakim ol.", choices: [{ title: "Oyuna odaklanıp bileğinle sıyrıl", description: "Temiz çözüm · efor ister", effect: "finish" }, { title: "Hakeme şikayet edip teması al", description: "Faul kazanma şansı · ritim kaybı", effect: "hold" }] },
    { id: "forward-volley", title: "Kalecinin boşalttığı kale", description: "Kanattan orta geldi, kaleci çizgide değil. Top önünde sekiyor.", choices: [{ title: "Gelişine vole vur", description: "Gol olursa tribün ayağa kalkar · isabet zor", effect: "power" }, { title: "Göğsünle indirip garanti oyna", description: "Kontrollü bitiriş · savunma yetişebilir", effect: "finish" }] },
    { id: "forward-selfish", title: "Kaleciyle karşı karşıya", description: "{opponent} savunmasının arkasına sarktın. Dakika {minute}, skor {scoreFor}-{scoreAgainst}; kaleciyle karşı karşıyasın ve yanında boş koşan arkadaşın var.", condition: match => match.minute >= 60 && match.minute <= 85, choices: [{ title: "Arkadaşına pası çıkar", description: "Asist fırsatı · şöhret paylaşılır", effect: "pass" }, { title: "Şutunu çek, sorumluluğu al", description: "Kahraman olabilirsin · kaçırırsan baskı artar", effect: "finish" }] },
    { id: "forward-longshot", title: "Kaleci önde yakalandı", description: "Kaleci ceza sahasından uzaklaştı, top ayağında. Uzaklardan denemek için fırsat.", choices: [{ title: "Orta sahadan füze çıkar", description: "Sürpriz gol · yüksek risk", effect: "power" }, { title: "Topu sürüp takımın gelmesini bekle", description: "Daha güvenli atak · savunma yerleşebilir", effect: "pass" }] },
    { id: "forward-mud", title: "Çamurlu zeminde vuruş", description: "Top ayağına geldi ama zemin kaygan. Vururken ayağın kayabilir.", choices: [{ title: "Bekletmeden sert vur", description: "Savunma hazırlıksız · şut kontrolü zor", effect: "power" }, { title: "Topu kontrol edip plase dene", description: "Daha isabetli · stoper yetişebilir", effect: "finish" }] },
    { id: "forward-taunt", title: "Stoperin lafı", description: "Rakip stoper 'daha çocuksun' diye söylenip duruyor. Cevabını sahada ver.", choices: [{ title: "Gül geç, çalımla sıyrıl", description: "Sokak Sihirbazı yeteneğin varsa bire bir bonusu alırsın", effect: "dribble" }, { title: "Tartışmaya girip gözünü korkut", description: "Tribün coşar · hakem kart çıkarabilir", effect: "hold" }] },
    { id: "forward-rebound", title: "Karambolde seken top", description: "Kaleci topu sektirdi, açı dar ve savunmacı çizgiye koşuyor. Bir dokunuşun var.", choices: [{ title: "Gelişine köşeye vur", description: "Hızlı karar · top direğe gidebilir", effect: "power" }, { title: "Kontrol edip ayağını düzelt", description: "Daha temiz vuruş · rakip araya girebilir", effect: "finish" }] },
    { id: "forward-counter", title: "Ellilik kontra", description: "Rakip kornerden döndü, önünde koca bir saha var ve arkandan biri yetişiyor.", choices: [{ title: "Son sürat kaleye koş", description: "Bire bir fırsatı · nefesini tüketir", effect: "finish" }, { title: "Yavaşlayıp kanada çıkar", description: "Takımı hücuma kat · savunma toparlanabilir", effect: "pass" }] },
    { id: "forward-header", title: "İki stoper arasında hava topu", description: "Orta altı pasa indi. İki uzun stoper omuz omuza bastırıyor.", choices: [{ title: "Aralarından sıyrılıp kafayı vur", description: "Gol şansı · faul riski", effect: "finish" }, { title: "Sırtı dönük topu arkadaşına indir", description: "Takım hücumu sürer · stoper kapabilir", effect: "pass" }] },
    { id: "forward-free-kick", title: "Frikik mesafesi uygun", description: "Ceza sahası önü, baraj kuruluyor. Topun başına geçmek için iyi bir an.", choices: [{ title: "Direkt kaleye vur", description: "Frikik Üstadı bonusu aktif olabilir", effect: "power" }, { title: "Barajın üstünden aşırt", description: "Teknik vuruş · kaleci hazır bekliyor", effect: "finish" }] }
  ],
  "Defans": [
    { id: "defender-handball-outside", title: "Ceza sahası dışı elle temas", description: "Top hızla geldi, elin doğal pozisyondan çıktı. Hakem serbest vuruş hakkını değerlendiriyor.", choices: [{ title: "Elin doğal konumdaydı, devama devam et", description: "Hakem toleransı · serbest vuruş riski düşük", effect: "handball_natural" }, { title: "Topu kasıtlı durdurmaya çalış", description: "Elle müdahale net · sarı kart riski", effect: "handball_outside" }] },
    { id: "defender-handball-inside", title: "Ceza sahasında elle müdahale", description: "Top serçe gibi kaleye giden rota değiştirdi. Hatanın ağırlığını ve kararı değerlendir.", choices: [{ title: "Kazara el ile temas", description: "Hakem toleransı · sarı kart veya penaltı olabilir", effect: "handball_inside" }, { title: "Bilerek topu elinle kapat", description: "Kasıtlı elle oynama · penaltı ve kırmızı kart riski", effect: "dogso_inside_red" }] },
    { id: "defender-dogso-outside", title: "Açık gol fırsatı — ceza sahası dışında", description: "Hücum oyuncusu kaleye yöneldi, sende son savunmacı rolü var. Hamleni seç.", choices: [{ title: "Topa odaklı kontrollü müdahale", description: "Serbest vuruş · kart riski düşük", effect: "handball_outside" }, { title: "Cesur son adam fauli", description: "DOGSO kırmızı kart · serbest vuruş", effect: "dogso_outside" }] },
    { id: "defender-dogso-inside", title: "Açık gol fırsatı — ceza sahası içinde", description: "Forvet kaleye açıyla girerken ceza sahasında müdahale gerekiyor.", choices: [{ title: "Topa odaklı müdahale", description: "Makul hareket · penaltı + sarı kart olasılığı", effect: "dogso_inside_yellow" }, { title: "Sert çekme veya itme", description: "Penaltı · kırmızı kart riski", effect: "dogso_inside_red" }] },
    { id: "defender-counter", title: "Son adam sensin", description: "Rakibin en hızlı forveti kontraya kalktı. Arkanda kimse yok; hamleni iyi seç.", choices: [{ title: "Zamanında kayarak müdahale et", description: "Topu alabilirsin · faul/kart riski", effect: "tackle" }, { title: "Geri koşup şut açısını kapat", description: "Daha kontrollü · forvet ceza sahasına girer", effect: "block" }] },
    { id: "defender-corner", title: "Son dakika korneri", description: "Skor üstünlüğü sende, ceza sahası kalabalık. Top havada sana doğru geliyor.", condition: match => match.minute >= 80 && match.scoreFor > match.scoreAgainst, choices: [{ title: "Kafayla taca uzaklaştır", description: "Tehlikeyi kes · korner yenileyebilirler", effect: "block" }, { title: "Göğsünle kaleciye indir", description: "Oyunu kur · hata yaparsan tehlike büyür", effect: "save" }] },
    { id: "defender-offside", title: "Ofsayt çizgisi kumarı", description: "Rakip forvet hızla üstüne geliyor, orta saha geriye yetişemedi.", choices: [{ title: "Arkadaşlara çık diye bağırıp öne bas", description: "Ofsayta düşürebilirsin · biri geride kalabilir", effect: "block" }, { title: "Geri kaçıp forveti kovala", description: "Güvenli savunma · fiziksel efor ister", effect: "tackle" }] },
    { id: "defender-goalline", title: "Çizgiden çıkarma", description: "Kaleci geçildi, top kaleye doğru süzülüyor. Yetişmek için son bir depar.", choices: [{ title: "Kendini siper edip topu çıkar", description: "Takımı kurtarabilirsin · çarpışma riski", effect: "block" }, { title: "Kayarak ayağınla uzaklaştır", description: "Hızlı müdahale · top ters seke bilir", effect: "tackle" }] },
    { id: "defender-turnover", title: "Ceza sahası önünde top kaybı", description: "Ayağındaki topu kaptırdın; rakip bomboş kaleye yönelecek gibi.", choices: [{ title: "Faul yapıp atağı hemen kes", description: "Golü önleyebilirsin · kart riski", effect: "tackle" }, { title: "Şut açısını kapatıp kaleciyi koru", description: "Disiplinli müdahale · rakip yine vurabilir", effect: "block" }] },
    { id: "defender-aerial", title: "Hava topu düellosu", description: "Rakip forvet senden uzun, her ortada kafayı vuruyor. Bu kez pozisyonunu al.", choices: [{ title: "Önüne geçip topa yüksel", description: "Topu temiz uzaklaştır · faul çalınabilir", effect: "block" }, { title: "Arkasında kalıp ikinci topu bekle", description: "Daha az risk · rakip ilk dokunuşu alabilir", effect: "hold" }] },
    { id: "defender-yellow", title: "Erken sarı kart", description: "İlk yarıda sarı gördün. Rakip kanat üstüne geliyor; sert girersen ikinci kart olabilir.", condition: match => match.minute <= 45 && match.yellowCardsThisMatch >= 1, choices: [{ title: "Ayakta kalıp pozisyonu kapat", description: "Kart riskini azalt · orta açabilir", effect: "block" }, { title: "Kayarak topa müdahale et", description: "Atağı bitirebilirsin · disiplin riski yüksek", effect: "tackle" }] },
    { id: "defender-backpass", title: "Kaleciye ters geri pas", description: "Geri pasın fazla sert kaçtı, kaleci önde. Top yavaşça kaleye doğru gidiyor.", choices: [{ title: "Depar atıp çizgiden çıkar", description: "Yetişirsen büyük kurtarış · kendi kalene gidebilir", effect: "block" }, { title: "Kaleciyi uyarıp açıyı kapat", description: "Takımı toparla · top çizgiye yaklaşabilir", effect: "save" }] },
    { id: "defender-winger", title: "Kanattaki çalım", description: "Rakip kanat iki kez üstünden geçti, tribün ses verdi. Sinirle değil akılla savun.", choices: [{ title: "Mesafeyi koruyup hamle anını bekle", description: "Dengeli savunma · orta gelebilir", effect: "block" }, { title: "Topa sertçe kay", description: "Atağı kesebilirsin · faul ihtimali", effect: "tackle" }] },
    { id: "defender-fatigue", title: "Yorgun bacaklar", description: "Bacakların ağırlaştı, rakip ceza sahasına yükleniyor.", choices: [{ title: "Merkezi kapatıp arkadaşını yönlendir", description: "Takım savunması · boşluk bırakma riski", effect: "block" }, { title: "Son bir deparla topa bas", description: "Tehlikeyi kes · yorgunluk artar", effect: "tackle" }] },
    { id: "defender-cover", title: "Kademeye gir", description: "Sağ bek ileri çıktı, onun koridoruna rakip kanat sarktı. Merkez de boş kalabilir.", choices: [{ title: "Sağa açılıp arkadaşını kapat", description: "Kanadı savun · merkezde boşluk doğabilir", effect: "block" }, { title: "Merkezi bırakma, kaleciyi yönlendir", description: "Ceza sahasını koru · orta açılabilir", effect: "save" }] },
    { id: "defender-last-block", title: "Son şut, kaleci yerde", description: "Seken top rakibin önüne düştü, kaleci yerde. Araya girmek için bir anın var.", condition: match => match.minute >= 80, choices: [{ title: "Kendini şutun önüne at", description: "Kahraman olabilirsin · çarpışma riski", effect: "block" }, { title: "Ayakta kalıp açıyı daralt", description: "Daha güvenli · şut yine kaleye gidebilir", effect: "tackle" }] }
  ],
  "Orta saha": [
    { id: "midfield-press", title: "İki kişilik pres", description: "Topu aldın ama iki rakip orta saha sırtına yapıştı. Bir saniyede karar ver.", choices: [{ title: "Tek pasla boştaki beke çıkar", description: "Topu koru · hücum yavaşlayabilir", effect: "pass" }, { title: "Çalımla baskıdan sıyrıl", description: "Takımı öne taşı · kaptırma riski", effect: "hold" }] },
    { id: "midfield-free-kick", title: "Tehlikeli frikik", description: "Kaleyi gören bir noktada frikik kazandınız. Takım arkadaşların topu sana bırakıyor.", choices: [{ title: "Barajın üstünden doksana as", description: "Ustalık vuruşu · auta gidebilir", effect: "power" }, { title: "Plaseyle köşeyi dene", description: "Kontrollü vuruş · baraja takılabilir", effect: "finish" }] },
    { id: "midfield-lead", title: "Skoru koru mu, farkı aç mı?", description: "Takımın {scoreFor}-{scoreAgainst} önde ve maçın son bölümü. Top ayağında, herkes senden işaret bekliyor.", condition: match => match.minute >= 75 && match.scoreFor > match.scoreAgainst, choices: [{ title: "Topu tutup oyunu soğut", description: "Takım nefes alır · taraftar sıkılabilir", effect: "hold" }, { title: "Hızlı hücumla farkı aç", description: "Maçı koparabilirsin · top kaybı tehlikeli", effect: "pass" }] },
    { id: "midfield-marking", title: "Sert markaj", description: "Rakibin orta sahası bütün maç ensende. Her temasta sinirini bozuyor.", choices: [{ title: "Vücudunu koyup faul al", description: "Atak kazan · topu kaybetme ihtimali", effect: "hold" }, { title: "Tek pasla markajdan çık", description: "Takım arkadaşını bul · pas araya girebilir", effect: "pass" }] },
    { id: "midfield-throughball", title: "Savunma arkasına kilit pas", description: "Kanattaki arkadaşın koşuya başladı, savunmada yarım saniyelik bir boşluk var.", choices: [{ title: "Araya cesur pası bırak", description: "Asist fırsatı · pas tutmazsa kontra", effect: "pass" }, { title: "Oyunu yana çevir", description: "Topu koru · rakip yerleşebilir", effect: "hold" }] },
    { id: "midfield-longshot", title: "Uzaklardan füze", description: "Rakip savunma geriye çekildi, kaleci de biraz önde. Kaleyi cepheden görüyorsun.", choices: [{ title: "30 metreden sert vur", description: "Muazzam gol olabilir · isabet zor", effect: "power" }, { title: "Çalımla ceza sahasına gir", description: "Daha iyi açı bul · topu kaptırabilirsin", effect: "finish" }] },
    { id: "midfield-burden", title: "Takımın yükü sende", description: "Herkes topu sana veriyor. Yoruldun ama hücumun düğmesi hâlâ sende.", choices: [{ title: "Dişini sıkıp kilit pası ara", description: "Sorumluluk al · hata riski artar", effect: "pass" }, { title: "Topu güvenli biçimde geriye ver", description: "Nefeslen · hücum temposu düşer", effect: "hold" }] },
    { id: "midfield-referee", title: "Hakem düdüğü çalmadı", description: "Orta sahada net faulü görmedi, üstüne sana sarı gösterdi. İtiraz etmek üzeresin.", choices: [{ title: "Sakin kalıp oyuna dön", description: "Disiplinini koru · hoca memnun", effect: "hold" }, { title: "İtiraz edip takımı ateşle", description: "Tepki gösterebilirsin · kart riski", effect: "pass" }] },
    { id: "midfield-teammate", title: "Boştaki arkadaşın", description: "Takım arkadaşın bomboş koşuyor ama kaleyi de görebiliyorsun. Karar senin.", choices: [{ title: "Pas ver, takım golünü bulsun", description: "Asist ihtimali · takım uyumu artar", effect: "pass" }, { title: "Şut çekip sorumluluğu al", description: "Gol atarsan kahramansın · kaçarsa baskı", effect: "power" }] },
    { id: "midfield-tempo", title: "Maçın ritmi yükseldi", description: "Oyun bir o kaleye bir bu kaleye gidiyor. Nefesin daraldı, kafan dağılmaya başladı.", choices: [{ title: "Topu tutup tempoyu düşür", description: "Takıma zaman kazandır", effect: "hold" }, { title: "Hızlı hücuma pası at", description: "Rakibi hazırlıksız yakala · efor ister", effect: "pass" }] },
    { id: "midfield-lowblock", title: "Rakip otobüsü çekti", description: "Ceza sahası önü kapalı, hocan kenardan uzaktan dene diye bağırıyor.", choices: [{ title: "Kaleyi uzaktan yokla", description: "Savunmayı şaşırt · şut dışarı gidebilir", effect: "power" }, { title: "Dar alanda duvar pası yap", description: "İçeri sızma fırsatı · pas araya girebilir", effect: "pass" }] },
    { id: "midfield-counter", title: "Topu kaptın, alan var", description: "Rakibin hücumu kesildi. Önünde boş alan, kanatlarda iki arkadaşın koşuyor.", choices: [{ title: "Hücumcunun önüne ara pas bırak", description: "Kontra fırsatı · top kaybı riski", effect: "pass" }, { title: "Topu saklayıp takımı çıkar", description: "Daha kontrollü oyun", effect: "hold" }] }
  ],
  "Kaleci": [
    { id: "keeper-outside-handball", title: "Ceza sahası dışında elle oyuna müdahale", description: "Top geldi, ceza sahası çizgisini aşmış ve kendini kurtarmak için elini kullandın.", choices: [{ title: "El çarpması doğal değildi", description: "Serbest vuruş, sarı kart riski", effect: "handball_outside" }, { title: "Yerden topa oyunla müdahale", description: "Hakem toleransı · doğal temas", effect: "handball_natural" }] },
    { id: "keeper-one-on-one", title: "Forvetle göz göze", description: "Rakip ceza sahasına girdi, kalbi kulağında atıyor. Açıyı kapatman gerek.", choices: [{ title: "Üzerine çıkıp açıyı daralt", description: "Forveti acele ettir · çalım yiyebilirsin", effect: "sweep" }, { title: "Çizgide kalıp refleksine güven", description: "Şutu bekle · köşeye bırakabilir", effect: "save" }] },
    { id: "keeper-longshot", title: "Uzaktan sert şut", description: "Top falso alarak üzerine geliyor. Eldivenlerin terli, nasıl kontrol edeceksin?", choices: [{ title: "Tokatlayıp kornere çel", description: "Güvenli uzaklaştırma · korner", effect: "save" }, { title: "Göğsüne alıp oyunu başlat", description: "Hızlı kontrol · top elinden kaçabilir", effect: "hold" }] },
    { id: "keeper-penalty", title: "Penaltı noktasında golcü", description: "Rakibin en golcü oyuncusu beyaz noktada. Son ana kadar bekleyecek misin?", choices: [{ title: "Köşeyi seçip erkenden atla", description: "Tahminin tutarsa kurtarış · ters köşe riski", effect: "sweep" }, { title: "Vuruş anını bekle", description: "Refleks kurtarışı · geç kalabilirsin", effect: "save" }] },
    { id: "keeper-corner", title: "Kornerde ceza sahası kalabalık", description: "Beş kişi yükseliyor, top altı pasın üzerine falsoyla iniyor.", choices: [{ title: "Çift yumrukla en uzağa gönder", description: "Tehlikeyi uzaklaştır · yumruk boşa gidebilir", effect: "sweep" }, { title: "Yükselip topu göğsüne al", description: "Atağı bitir · rakip faul yapabilir", effect: "save" }] },
    { id: "keeper-counter", title: "Hızlı kontra fırsatı", description: "Topu havada kaptın. Kanattaki arkadaşın bomboş koşuyor, savunma yerleşmedi.", choices: [{ title: "Elinle hızlı degaj yap", description: "Kontra başlat · pası kaçırabilirsin", effect: "pass" }, { title: "Stoperlere verip oyunu soğut", description: "Topu koru · hızlı fırsat kaçar", effect: "hold" }] },
    { id: "keeper-outside", title: "Ceza sahası dışında karar", description: "Forvet arkaya sarktı, sen de öndesin. Ayağınla çıkarsan yetişebilirsin.", choices: [{ title: "Öne çıkıp ayağınla müdahale et", description: "Atağı erken kes · zamanlama hatası riskli", effect: "sweep" }, { title: "Geri çekilip kaleyi koru", description: "Daha güvenli · forvet şut açısı bulabilir", effect: "save" }] },
    { id: "keeper-concentration", title: "Uzun süre top gelmedi", description: "Uzun süre işin düşmedi, şimdi {minute}. dakikada rakip akın etti. Konsantrasyonunu topla.", condition: match => match.minute >= 60, choices: [{ title: "Savunmayı yönlendirip pozisyon al", description: "Takımı toparla · şuta hazırlıklı ol", effect: "save" }, { title: "Öne çıkıp topu kap", description: "Atak başlamadan bitir · arkana aşırabilir", effect: "sweep" }] },
    { id: "keeper-tribune", title: "Deplasman tribünü", description: "Kale arkasından bağırışlar geliyor, biri yabancı madde attı. Gözünü oyundan ayırma.", choices: [{ title: "Duymazdan gelip oyuna odaklan", description: "Soğukkanlı kurtarış", effect: "save" }, { title: "Tribüne dönüp karşılık ver", description: "Takım coşabilir · konsantrasyon dağılır", effect: "hold" }] },
    { id: "keeper-rebound", title: "Direkten dönen top", description: "Şut direğe çarpıp sırtına değdi, top hâlâ kale çizgisinde sekiyor.", choices: [{ title: "Yere uzanıp topu çizgiden al", description: "Kurtarış şansı · topu içeri itebilirsin", effect: "save" }, { title: "Ayakla kornere uzaklaştır", description: "Hızlı müdahale · seken top tehlikeli", effect: "sweep" }] },
    { id: "keeper-backpass", title: "Zor geri pas", description: "Stoper sert ve havadan geri pas attı. Top üstüne geliyor, elini kullanamazsın.", choices: [{ title: "Göğüsle kontrol edip taça vur", description: "Kurala uygun · komik seke bilir", effect: "hold" }, { title: "Kafayla uzaklaştır", description: "Tehlikeyi kes · rakibe gidebilir", effect: "sweep" }] },
    { id: "keeper-cross", title: "Yan top kabusu", description: "Kanattan falsoyla orta geldi, forvetler altı pas içinde birbirine girmiş.", choices: [{ title: "Çıkıp yumrukla topu uzaklaştır", description: "Tehlikeyi bitir · boşa çıkma riski", effect: "sweep" }, { title: "Çizgide kalıp savunmayı bekle", description: "Pozisyonunu koru · rakip kafa vurabilir", effect: "save" }] },
    { id: "keeper-last-save", title: "{minute}. dakikada kritik şut", description: "{scoreFor}-{scoreAgainst} öndesiniz. Rakip röveşata çıkardı, top köşeye doğru süzülüyor.", condition: match => match.minute >= 80 && match.scoreFor > match.scoreAgainst, choices: [{ title: "Parmak ucunla kornere çel", description: "Maçı kurtarabilirsin · tam uzanman gerek", effect: "save" }, { title: "Açıyı kapatıp çizgide kal", description: "Pozisyon al · top köşeye gidebilir", effect: "sweep" }] }
  ]
};
const EXTRA_MATCH_SCENARIOS = {
  "Hücum": [
    { id: "forward-corner-rebound", title: "Kornerden seken top", description: "Savunma ortayı uzaklaştıramadı; top altı pasın önünde sekiyor.", choices: [{ title: "Gelişine sert vur", description: "Hızlı şut · kalabalık savunma araya girebilir", effect: "power" }, { title: "Boştaki arkadaşına çıkar", description: "Daha net fırsat · pas açısı dar", effect: "pass" }] },
    { id: "forward-keeper-spill", title: "Kaleciden dönen top", description: "Kaleci ilk şutu sektirdi, top önünde kaldı. Savunma çizgiye yetişmeye çalışıyor.", choices: [{ title: "Seken topa dokun", description: "Çabuk bitir · kaleci tekrar uzanabilir", effect: "finish" }, { title: "Topu saklayıp köşeyi değiştir", description: "Savunmayı yatır · müdahale gelebilir", effect: "dribble" }] },
    { id: "forward-cutback", title: "Penaltı noktasına yerden pas", description: "Kanat çizgiye indi ve geriye çıkardı. Vuruş için bir anın var.", choices: [{ title: "Tek dokunuşla kaleye vur", description: "Net bitiriş · kaleci açıyı kapatıyor", effect: "finish" }, { title: "Yanındaki arkadaşını gör", description: "Asist fırsatı · savunma pas yolunda", effect: "pass" }] }
  ],
  "Defans": [
    { id: "defender-corner-rebound", title: "Kornerden dönen ikinci top", description: "İlk kafa vuruşu ceza sahası dışına sekti. Rakip gelişine şut hazırlığında.", choices: [{ title: "Şutun önüne gir", description: "Tehlikeyi kes · top tekrar seke bilir", effect: "block" }, { title: "Şut çekene baskı yap", description: "Vuruşu boz · geç kalırsan faul riski", effect: "tackle" }] },
    { id: "defender-two-on-one", title: "İki hücumcuya karşı kaldın", description: "Kontrada iki rakip ceza sahasına ilerliyor, kaleci senden yönlendirme bekliyor.", choices: [{ title: "Pas yolunu kapat", description: "Gol pasını önle · şut açılabilir", effect: "block" }, { title: "Top süren oyuncuya çık", description: "Atağı erken kes · çalım yiyebilirsin", effect: "tackle" }] },
    { id: "defender-cutback", title: "Geriye çıkarılan orta", description: "Rakip kanat çizgiye indi, yerden pası penaltı noktasına gönderdi.", choices: [{ title: "Şut yoluna kapan", description: "Kaleyi koru · seken top tehlikeli", effect: "block" }, { title: "Pası kesmek için öne çık", description: "Araya girebilirsin · zamanlama önemli", effect: "tackle" }] }
  ],
  "Orta saha": [
    { id: "midfield-second-ball", title: "Ceza sahası dışında seken top", description: "Korner savunmadan döndü, top önünde boş kaldı ve herkes senden karar bekliyor.", choices: [{ title: "Gelişine kaleyi dene", description: "Sürpriz şut · isabet zor", effect: "power" }, { title: "Topu kanada aktar", description: "Hücum sürer · savunma yerleşebilir", effect: "pass" }] },
    { id: "midfield-counterpress", title: "Topu kaybettin, baskı başladı", description: "Pasın rakibe gitti ve rakip hızlı hücuma kalkıyor. Takım arkadaşların geride yakalandı.", choices: [{ title: "Hemen karşı pres yap", description: "Topu geri al · faul riski", effect: "tackle" }, { title: "Geri koşup pas kanalını kapat", description: "Kontrayı yavaşlat · alan bırakabilirsin", effect: "block" }] },
    { id: "midfield-switch", title: "Uzak kanat boş kaldı", description: "Rakip savunma bir tarafa yığıldı; ters kanattaki arkadaşın boş alana koşuyor.", choices: [{ title: "Uzun çapraz pası gönder", description: "Savunmayı eksik yakala · pasın boyu riskli", effect: "pass" }, { title: "Topu ayağında tutup yaklaş", description: "Kontrollü hücum · baskı artabilir", effect: "hold" }] }
  ],
  "Kaleci": [
    { id: "keeper-corner-rebound", title: "Kornerden seken top", description: "İlk kafa vuruşu kalabalıktan sekti ve çizgiye doğru yöneldi.", choices: [{ title: "Yere kapanıp topu kontrol et", description: "Oyunu durdur · rakip ayağını uzatabilir", effect: "save" }, { title: "Ayakla tehlikeden uzaklaştır", description: "Hızlı müdahale · top rakipte kalabilir", effect: "sweep" }] },
    { id: "keeper-low-cross", title: "Yerden kesilen orta", description: "Kanattan sert yerden pas altı pasa doğru gidiyor; forvet dokunmaya hazırlanıyor.", choices: [{ title: "Öne çıkıp topu kap", description: "Atak biter · forvetle çarpışma riski", effect: "sweep" }, { title: "Çizgide kalıp şuta kapan", description: "Refleksine güven · yakın mesafe şutu", effect: "save" }] },
    { id: "keeper-deflection", title: "Savunmadan yön değiştiren şut", description: "Şut stoperin ayağına çarpıp yön değiştirdi. Dengen bozuldu, top köşeye gidiyor.", choices: [{ title: "Ters ayağınla uzan", description: "Kurtarış şansı · topu sektirebilirsin", effect: "save" }, { title: "Açıyı kapatıp topu yumrukla", description: "Tehlikeyi uzaklaştır · rakip tekrar vurabilir", effect: "sweep" }] }
  ]
};
Object.keys(EXTRA_MATCH_SCENARIOS).forEach(role => MATCH_SCENARIOS[role].push(...EXTRA_MATCH_SCENARIOS[role]));
const ADDITIONAL_MATCH_SCENARIOS = {
  "Hücum": [
    { id: "forward-teammate-link", title: "{teammate} koşunu gördü", description: "{teammate}, savunma arkasına hareketlendiğini fark etti. Aranızdaki uyum hücumu hızlandırabilir.", condition: match => match.teamChemistry >= 68, weight: match => 1 + (match.teamChemistry - 68) / 18, choices: [{ title: "Ara pası bırak", description: "Koşuyu zamanla · pas araya girebilir", effect: "pass" }, { title: "Duvar pasını başlat", description: "Hızlı ver-kaç · savunma kapanabilir", effect: "pass" }, { title: "Topu taşıyıp alan aç", description: "Sorumluluk al · topu kaybedebilirsin", effect: "dribble" }] },
    { id: "forward-box-entry", title: "Ceza sahasına giriş", description: "Rakip savunmanın arasından ceza alanına girdin; takım arkadaşların farklı noktalara koşuyor.", choices: [{ title: "Şut çek", description: "Pozisyonu bitir · kaleci açıyı kapatıyor", effect: "finish" }, { title: "Boş arkadaşına pas ver", description: "Asist fırsatı · pas yolu dar", effect: "pass" }, { title: "Çalımla savunmacıyı geç", description: "Daha net açı ara · topu kaptırabilirsin", effect: "dribble" }, { title: "Geriye çıkar", description: "Hücum yeniden kurulsun · tempo düşebilir", effect: "hold" }] },
    { id: "forward-one-on-one-angle", title: "Kaleci açıyı kapatıyor", description: "Kaleci üzerine çıktı; yanında destek koşusu var ve vuruş penceresi daralıyor.", choices: [{ title: "Uzak köşeye vur", description: "Erken bitiriş · kaleci uzanabilir", effect: "finish" }, { title: "Aşırtma dene", description: "Kaleciyi geç · vuruş hassasiyeti ister", effect: "power" }, { title: "Yanındaki oyuncuya çıkar", description: "Daha boş kale fırsatı · pası kesebilirler", effect: "pass" }, { title: "Bir dokunuş daha yaklaş", description: "Kaleciye karar verdir · müdahale gelebilir", effect: "dribble" }] },
    { id: "forward-wing-cross", title: "Kanatta orta fırsatı", description: "Çizgide boş kaldın; forvet ön direğe, bir takım arkadaşın arka direğe koşuyor.", choices: [{ title: "Ön direğe orta", description: "Hızlı bitiriş fırsatı · savunma araya girebilir", effect: "pass" }, { title: "Arka direğe yüksek top", description: "Eşleşme avantajı · orta uzun kaçabilir", effect: "pass" }, { title: "Yerden geriye çıkar", description: "Penaltı noktası boş · pası kesebilirler", effect: "pass" }, { title: "Çizgiye kadar ilerle", description: "Daha iyi açı bul · topu kaptırma riski", effect: "dribble" }] },
    { id: "forward-late-trailing", title: "Son bölümde gol arayışı", description: "{minute}. dakikada takımın geride. Hücumda boşluk var; kararın maçın temposunu değiştirebilir.", condition: match => match.minute >= 75 && match.scoreFor < match.scoreAgainst, weight: match => 1 + Math.min(1, (match.minute - 75) / 10), choices: [{ title: "Hemen şut dene", description: "Gol için risk al · isabet zor", effect: "power" }, { title: "Ceza sahasına koş", description: "Pas iste · savunma seni takip edebilir", effect: "finish" }, { title: "Kanada açılıp orta hazırla", description: "Hücum genişlesin · top kaybı riski", effect: "pass" }, { title: "Güvenli pasla atağı kur", description: "Takım yerleşsin · zaman azalıyor", effect: "hold" }] },
    { id: "forward-late-leading", title: "Öndeyken doğru tercih", description: "{minute}. dakikada takımın önde. Rakip baskıya çıkarken top ayağına geldi.", condition: match => match.minute >= 78 && match.scoreFor > match.scoreAgainst, choices: [{ title: "Topu koru", description: "Takıma nefes aldır · baskı sürebilir", effect: "hold" }, { title: "Güvenli pas ver", description: "Topa sahip ol · pas araya girebilir", effect: "pass" }, { title: "Kontraya çık", description: "Maçı koparabilirsin · top kaybı tehlikeli", effect: "dribble" }] },
    { id: "forward-final-attack", title: "Maçın son hücumu", description: "{minute}. dakikada top hücum bölgesinde. Hakem oyunu hemen bitirmedi; bir karar daha var.", condition: match => match.minute >= 88, weight: match => match.scoreFor <= match.scoreAgainst ? 2 : 1, choices: [{ title: "Şut çek", description: "Fırsatı şimdi değerlendir · savunma kapanıyor", effect: "power" }, { title: "Ortayı gönder", description: "Takım arkadaşların ceza sahasında · top uzaklaştırılabilir", effect: "pass" }, { title: "Ara pas dene", description: "Savunma arkasına sız · pası kesebilirler", effect: "pass" }, { title: "Topu sakla", description: "Son hücumu koru · zaman tükeniyor", effect: "hold" }] },
    { id: "forward-rebound-decision", title: "Seken top önünde", description: "İlk vuruş kaleciden döndü; savunma çizgiye yetişmeden ikinci kararını vermelisin.", choices: [{ title: "Gelişine vur", description: "Hızlı bitiriş · kontrol zor", effect: "power" }, { title: "Topu kontrol et", description: "Daha temiz açı · savunma yaklaşabilir", effect: "finish" }, { title: "Boş arkadaşına bırak", description: "Takım golü fırsatı · pas açısı dar", effect: "pass" }] },
    { id: "forward-teammate-missed", title: "Takım arkadaşın net fırsatı kaçırdı", description: "Takım arkadaşın pozisyonu değerlendiremedi. Tepkin takımın moralini ve sonraki hücumu etkileyebilir.", choices: [{ title: "Moral verip yeniden pas iste", description: "Takım uyumunu koru · oyuna odaklan", effect: "pass", teamReaction: "support" }, { title: "Sessiz kalıp pozisyon al", description: "Tartışmayı uzatma · yeni hücuma hazırlan", effect: "hold", teamReaction: "neutral" }, { title: "Sitem edip sorumluluk al", description: "Hücum yükünü üstlen · takım uyumu gerilebilir", effect: "dribble", teamReaction: "criticize" }] },
    { id: "forward-score-level", title: "Beraberlikte maçın kararı", description: "Skor eşit ve hücum için alan buldun. Son bölümde doğru risk sonucu belirleyebilir.", condition: match => match.minute >= 70 && match.scoreFor === match.scoreAgainst, choices: [{ title: "Riskli hücum başlat", description: "Galibiyet fırsatı · kontra riski", effect: "dribble" }, { title: "Şansını şutla dene", description: "Golü ara · isabet zor", effect: "power" }, { title: "Takım arkadaşını bekle", description: "Daha fazla destek · savunma yerleşebilir", effect: "pass" }, { title: "Topu güvenli tut", description: "Beraberliği koru · hücum yavaşlar", effect: "hold" }] }
  ],
  "Orta saha": [
    { id: "midfield-teammate-call", title: "{teammate} pas için seslendi", description: "{teammate} boş alana çıktı. Rakip orta saha da pas yolunu kapatmaya çalışıyor.", choices: [{ title: "Tek pasla bul", description: "Tempoyu koru · pas araya girebilir", effect: "pass" }, { title: "Duvar pası dene", description: "Savunma çizgisini aş · riskli bağlantı", effect: "pass" }, { title: "Topu kontrol edip bekle", description: "Daha iyi seçenek ara · baskı artabilir", effect: "hold" }, { title: "Uzun top gönder", description: "Savunma arkasına oyna · isabet zor", effect: "pass" }] },
    { id: "midfield-space-run", title: "Savunma arkasında boşluk", description: "Rakip çizgisi öne çıktı; hücum arkadaşın boş alana koşuyor.", choices: [{ title: "Ara pas at", description: "Koşuyu yakala · pası kesebilirler", effect: "pass" }, { title: "Uzun top gönder", description: "Hızlı hücum · top kontrolü zor", effect: "pass" }, { title: "Kendin boşluğa ilerle", description: "Alan kazan · rakip yetişebilir", effect: "dribble" }, { title: "Oyunu kanada çevir", description: "Baskıyı aş · takım arkadaşın hazır olmalı", effect: "pass" }] },
    { id: "midfield-win-ball", title: "Rakip pasında hata yaptı", description: "Rakip oyuncu topu ayağından açtı ve orta alanda topu kazanma fırsatı doğdu.", choices: [{ title: "Araya girip topu kap", description: "Hücum başlat · müdahale zamanlaması önemli", effect: "tackle" }, { title: "Topu güvenli pasla çıkar", description: "Sahipliği koru · pas baskı altında", effect: "pass" }, { title: "İleri taşı", description: "Kontra başlat · top kaybı olabilir", effect: "dribble" }] },
    { id: "midfield-physical-duel", title: "Orta alanda omuz omuza", description: "Rakip oyuncu topa seninle aynı anda uzandı. Fiziksel güç ve karar anı belirleyici.", choices: [{ title: "Gücünü kullanıp topu koru", description: "Faul alabilirsin · topu kaybetme riski", effect: "hold" }, { title: "Topu takım arkadaşına bırak", description: "Güvenli çözüm · rakip araya girebilir", effect: "pass" }, { title: "Rakibi geçmeye çalış", description: "Hücum alanı aç · çalım riski", effect: "dribble" }] },
    { id: "midfield-late-trailing", title: "Gerideyken oyunu hızlandır", description: "{minute}. dakikada takımın geride. Hoca daha fazla ileri çıkmanı işaret ediyor.", condition: match => match.minute >= 72 && match.scoreFor < match.scoreAgainst, weight: match => 1 + Math.min(1, (match.minute - 72) / 12), choices: [{ title: "Öne riskli pas gönder", description: "Gol fırsatı yarat · kontra riski", effect: "pass" }, { title: "Uzaktan şut dene", description: "Savunmayı hazırlıksız yakala · isabet zor", effect: "power" }, { title: "Takımı ileri taşı", description: "Baskıyı artır · enerji harcarsın", effect: "dribble" }, { title: "Topu güvenli dolaştır", description: "Hücumu kur · zaman azalıyor", effect: "hold" }] },
    { id: "midfield-late-leading", title: "Öndeyken tempoyu ayarla", description: "{minute}. dakikada takımın üstün. Rakip önde baskı kurarken topu sen aldın.", condition: match => match.minute >= 78 && match.scoreFor > match.scoreAgainst, choices: [{ title: "Topu sakla", description: "Rakibin temposunu kes · faul alabilirsin", effect: "hold" }, { title: "Güvenli pasla oyunu sürdür", description: "Topa sahip ol · baskı altında pas", effect: "pass" }, { title: "Kontra için dikine oyna", description: "Farkı açma fırsatı · top kaybı riski", effect: "pass" }] },
    { id: "midfield-tie-late", title: "Beraberlikte son karar", description: "{minute}. dakikada skor eşit. Takım arkadaşların hem güvenli pas hem de hücum koşusu bekliyor.", condition: match => match.minute >= 85 && match.scoreFor === match.scoreAgainst, choices: [{ title: "Son hücumu başlat", description: "Galibiyeti ara · top kaybında kontra", effect: "pass" }, { title: "Şut fırsatı bul", description: "Maçı çözebilirsin · uzaktan isabet zor", effect: "power" }, { title: "Topu koruyup beraberliği al", description: "Düşük risk · tribün daha fazlasını isteyebilir", effect: "hold" }] },
    { id: "midfield-turnover-recover", title: "Top kaybının hemen ardından", description: "Pasın rakibe gitti. Rakip kontra başlamadan topu geri kazanmak veya geri koşmak gerekiyor.", choices: [{ title: "Karşı pres yap", description: "Topu hemen kazan · faul ve yorgunluk riski", effect: "tackle" }, { title: "Pas yolunu kapat", description: "Kontrayı yavaşlat · rakip şut açısı bulabilir", effect: "block" }, { title: "Geri koşup pozisyon al", description: "Savunmayı toparla · rakip ilerleyebilir", effect: "hold" }] },
    { id: "midfield-teammate-shot", title: "Takım arkadaşın şuta hazırlanıyor", description: "Takım arkadaşın kaleye döndü. Senin koşun savunmacıyı çekebilir veya seken topa ulaşabilir.", choices: [{ title: "Boş alana kaç", description: "Pas veya seken topa hazır ol", effect: "finish" }, { title: "Geriye destek ver", description: "Top kaybında güvence sağla", effect: "hold" }, { title: "Savunmacıyı üzerine çek", description: "Şut alanı aç · savunma seni takip etmeyebilir", effect: "dribble" }, { title: "Ceza sahasına gir", description: "Seken top fırsatı · kontra riski", effect: "finish" }] },
    { id: "midfield-derby-pressure", title: "Derbide tribün baskısı", description: "Tribünler her pasında tepki veriyor. Rakip orta saha seni hataya zorlamak için yaklaşıyor.", condition: match => match.derby, weight: 1.6, choices: [{ title: "Sakin tek pas yap", description: "Oyunu basitleştir · baskı sürer", effect: "pass" }, { title: "Rakibi geçip tribünü sustur", description: "Takımı ateşle · top kaybı riski", effect: "dribble" }, { title: "Takım arkadaşlarını yönlendir", description: "Uyumu kullan · pas temposu düşebilir", effect: "hold" }] }
  ],
  "Defans": [
    { id: "defender-opponent-cross", title: "Rakip kanattan orta açıyor", description: "Rakip kanat çizgiye indi. Ceza sahasında forvetler eşleşme arıyor.", choices: [{ title: "Ortayı engelle", description: "Kaynağında kes · çalım yeme riski", effect: "tackle" }, { title: "Forveti takip et", description: "Kafa vuruşunu zorlaştır · orta çıkabilir", effect: "block" }, { title: "Ceza sahasına dön", description: "Alanı koru · rakip ikinci topu alabilir", effect: "hold" }] },
    { id: "defender-cross-in-air", title: "Orta ceza sahasına indi", description: "Top havadan sana ve rakip forvete doğru geliyor; kalecin de çıkış için hazırlanıyor.", choices: [{ title: "Kafa ile uzaklaştır", description: "Tehlikeyi kes · faul çalınabilir", effect: "block" }, { title: "Topu kontrol et", description: "Takım hücumunu başlat · rakip baskı yapıyor", effect: "hold" }, { title: "Kaleciye bırakıp eşleşmeyi koru", description: "Kaleci topu alabilir · iletişim önemli", effect: "save" }] },
    { id: "defender-yellow-counter", title: "Sarı kartla kontra savunması", description: "Sarı kartın var ve rakip hızlı atağa çıktı. Sert müdahale ikinci sarı tehlikesi taşıyor.", condition: match => match.yellowCardsThisMatch >= 1, weight: 2, choices: [{ title: "Geri çekilip şut açısını kapat", description: "Kart riskini azalt · rakip ilerleyebilir", effect: "block" }, { title: "Rakibi takip et", description: "Koşu yolunu kapat · efor ister", effect: "hold" }, { title: "Topa müdahale et", description: "Atağı hemen kes · ikinci sarı riski", effect: "tackle" }] },
    { id: "defender-close-down", title: "Rakip oyuncu üzerine geliyor", description: "Rakip topu kontrol edip sana doğru ilerliyor. Takım arkadaşın kademe için yaklaşıyor.", choices: [{ title: "Pres yap", description: "Hatasını zorla · arkanda boşluk kalabilir", effect: "tackle" }, { title: "Geri çekilip yönlendir", description: "Şut açısını daralt · orta açabilir", effect: "block" }, { title: "Takım arkadaşını bekle", description: "İkili savunma kur · rakip pas verebilir", effect: "hold" }] },
    { id: "defender-tackle-feint", title: "Rakip çalım deniyor", description: "Rakip oyuncu ağırlık merkezini değiştirip seni geçmeye çalışıyor.", choices: [{ title: "Zamanında müdahale et", description: "Topu kazan · faul riski", effect: "tackle" }, { title: "Geri çekil ve çizgiyi koru", description: "Çalım alanını daralt · orta ihtimali", effect: "block" }, { title: "Pas yolunu kapat", description: "Takım arkadaşını koru · rakip şut bulabilir", effect: "hold" }] },
    { id: "defender-injury-warning", title: "Mücadele sonrası ağrı", description: "Bacağında hafif ağrı hissettin. Yüksek efor sakatlık riskini artırabilir.", condition: match => match.minute >= 55 && match.playerResilience < 70, weight: match => 1 + Math.max(0, 70 - match.playerResilience) / 20, choices: [{ title: "Daha güvenli oyna", description: "Eforu düşür · rakip boşluk bulabilir", effect: "block", injuryRiskDelta: -0.025 }, { title: "Devam et, hocaya işaret ver", description: "Takımını uyar · ağrı artabilir", effect: "hold", injuryRiskDelta: 0 }, { title: "Mücadeleye tam gir", description: "Atağı kesebilirsin · sakatlık riski yükselir", effect: "tackle", injuryRiskDelta: 0.035 }] },
    { id: "defender-late-trailing", title: "Gerideyken savunmadan hücuma", description: "{minute}. dakikada takımın geride. Topu kazandığında ileri çıkmak için alan var.", condition: match => match.minute >= 75 && match.scoreFor < match.scoreAgainst, choices: [{ title: "Dikine pasla atağı başlat", description: "Gol fırsatı yarat · kontra riski", effect: "pass" }, { title: "Topu sürerek orta sahayı geç", description: "Takımı öne taşı · top kaybı riski", effect: "dribble" }, { title: "Savunma görevinde kal", description: "Yeni golü önle · takımın hücum desteği azalır", effect: "block" }] },
    { id: "defender-late-leading", title: "Öndeyken savunma disiplini", description: "{minute}. dakikada takımın önde. Rakip ceza sahasına adam yığarken önünde karar anı.", condition: match => match.minute >= 78 && match.scoreFor > match.scoreAgainst, choices: [{ title: "Topu güvenli uzaklaştır", description: "Tehlikeyi bitir · top rakipte kalabilir", effect: "block" }, { title: "Pas yolunu kapat", description: "Hücumun yönünü değiştir · şut gelebilir", effect: "hold" }, { title: "Topu kazanıp kontra başlat", description: "Maçı koparabilirsin · müdahale riski", effect: "tackle" }] },
    { id: "defender-teammate-mistake", title: "Takım arkadaşın topu kaybetti", description: "Stoperin kontrolü açıldı ve rakip topa yaklaştı. Kademeye girmen gerekiyor.", choices: [{ title: "Rakibin önünü kapat", description: "Şut açısını daralt · pas seçeneği kalabilir", effect: "block" }, { title: "Topa müdahale et", description: "Hemen kazan · faul riski", effect: "tackle" }, { title: "Kaleciye bırakıp alanı koru", description: "Güvenli karar · iletişim önemli", effect: "hold" }] },
    { id: "defender-final-seconds", title: "Son saniyelerde ceza sahası baskısı", description: "{minute}. dakikada rakip son hücumunu yapıyor. Savunma çizgisinde bir anlık boşluk oluştu.", condition: match => match.minute >= 88, weight: match => match.scoreFor < match.scoreAgainst ? 2 : 1, choices: [{ title: "Şutun önüne kapan", description: "Golü önle · seken top tehlikeli", effect: "block" }, { title: "Forveti takip et", description: "Vuruş alanını daralt · orta gelebilir", effect: "hold" }, { title: "Topa sert müdahale et", description: "Atağı bitir · kart ve faul riski", effect: "tackle" }] }
  ],
  "Kaleci": [
    { id: "keeper-distribution", title: "Kaleciden gelen top", description: "Savunmanın baskı altında geri pası sana geldi. Rakip önde pres yapıyor.", choices: [{ title: "Kısa pasla beki bul", description: "Topu koru · pres araya girebilir", effect: "pass" }, { title: "Uzun top gönder", description: "Baskıyı aş · top rakipte kalabilir", effect: "pass" }, { title: "Topu taşıyıp presi üzerine çek", description: "Boş alan aç · top kaybı tehlikeli", effect: "dribble" }, { title: "Geri pasla oyunu sakinleştir", description: "Güvenli seçenek · baskı devam edebilir", effect: "hold" }] },
    { id: "keeper-cross-choice", title: "Rakip korner kullanıyor", description: "Ceza sahası kalabalık; top yakın direğe doğru yükseliyor.", choices: [{ title: "Yakın direğe çık", description: "Topu al veya yumrukla uzaklaştır · zamanlama önemli", effect: "sweep" }, { title: "Adamını takip et", description: "Şuta hazır ol · kafa vuruşu gelebilir", effect: "save" }, { title: "Kaleciyi koru diye bağır", description: "Savunmayı yönlendir · iletişim gecikebilir", effect: "hold" }] },
    { id: "keeper-rebound-choice", title: "Kurtarıştan seken top", description: "İlk şutu çıkardın ama top rakibin önüne düştü; yeniden pozisyon alman gerekiyor.", choices: [{ title: "Yere kapanıp topu kontrol et", description: "Oyunu durdur · rakip ayağını uzatabilir", effect: "save" }, { title: "Ayağınla uzaklaştır", description: "Tehlikeyi kes · top rakipte kalabilir", effect: "sweep" }, { title: "Açıyı kapatıp ikinci şutu bekle", description: "Refleksine güven · vuruş gelebilir", effect: "save" }] },
    { id: "keeper-teammate-backpass", title: "Stoperden baskı altında geri pas", description: "Rakip forvet hızla yaklaşıyor. Kısa pas mı, uzun degaj mı karar vermelisin.", choices: [{ title: "Beke kısa pas ver", description: "Kontrollü çıkış · pas yolu kapalı olabilir", effect: "pass" }, { title: "Uzun degajla kontrayı başlat", description: "Rakip yerleşmeden çık · isabet riski", effect: "pass" }, { title: "Topu tutup savunmayı yerleştir", description: "Oyunu yavaşlat · rakip presi sürer", effect: "hold" }] },
    { id: "keeper-one-on-one-late", title: "Son bölümde bire bir", description: "{minute}. dakikada rakip forvet kaleciyle karşı karşıya. Takımın skoru korumaya çalışıyor.", condition: match => match.minute >= 75 && match.scoreFor >= match.scoreAgainst, weight: match => match.scoreFor > match.scoreAgainst ? 1.5 : 1, choices: [{ title: "Üzerine çıkıp açıyı daralt", description: "Şut açısını kapat · aşırtma riski", effect: "sweep" }, { title: "Çizgide kalıp şutu bekle", description: "Refleks kurtarışı · köşe açık kalabilir", effect: "save" }, { title: "Savunmayı yönlendir", description: "Forveti baskıla · karar gecikebilir", effect: "hold" }] },
    { id: "keeper-opponent-goal-pressure", title: "Gol sonrası hızlı başlama", description: "Rakip gol buldu ve takımın oyunu hemen başlatmak istiyor. Hızlı dağıtım yeni hücum açabilir.", condition: match => match.scoreFor < match.scoreAgainst, weight: match => 1 + Math.min(1, match.scoreAgainst - match.scoreFor), choices: [{ title: "Hızlı degajla hücuma çık", description: "Rakip yerleşmeden oyna · top kaybı riski", effect: "pass" }, { title: "Kısa pasla oyunu kur", description: "Topa sahip ol · baskı gelebilir", effect: "pass" }, { title: "Takımı sakinleştirip bekle", description: "Savunma yerleşsin · zaman azalıyor", effect: "hold" }] },
    { id: "keeper-final-save", title: "Maçın son şutu", description: "{minute}. dakikada rakip son kez kaleni yokluyor. Bu kurtarış maç sonucunu belirleyebilir.", condition: match => match.minute >= 88, weight: match => match.scoreFor <= match.scoreAgainst ? 2 : 1, choices: [{ title: "Köşeye uzan", description: "Kurtarışla maçı tut · topu sektirebilirsin", effect: "save" }, { title: "Öne çıkıp açıyı kapat", description: "Şutu daralt · aşırtma riski", effect: "sweep" }, { title: "Savunmayı yönlendirip pozisyon al", description: "Şutu karşıla · gecikme olabilir", effect: "hold" }] },
    { id: "keeper-high-ball", title: "Yüksek top kaleye iniyor", description: "Rakip uzun topu ceza sahasına gönderdi. Forvet ve stoper hava topuna yükseliyor.", choices: [{ title: "Çıkıp topu al", description: "Hücum biter · çarpışma riski", effect: "sweep" }, { title: "Çizgide kalıp kafa vuruşunu bekle", description: "Refleksine güven · yakın mesafe şutu", effect: "save" }, { title: "Savunmayı topa yönlendir", description: "Eşleşmeyi düzelt · top seke bilir", effect: "hold" }] },
    { id: "keeper-team-ahead", title: "Öndeyken oyunu soğut", description: "{minute}. dakikada takımın önde. Topu kontrol ettin; hızlı hücum mu, güvenli dağıtım mı?", condition: match => match.minute >= 78 && match.scoreFor > match.scoreAgainst, choices: [{ title: "Topu tut ve zamanı yönet", description: "Takımın yerleşsin · taraftar bekleyebilir", effect: "hold" }, { title: "Güvenli kısa pas", description: "Topa sahip ol · pres riski", effect: "pass" }, { title: "Kontraya uzun top", description: "Maçı koparabilirsin · top rakibe gidebilir", effect: "pass" }] },
    { id: "keeper-team-behind", title: "Gerideyken kaleci de hücumda", description: "{minute}. dakikada takımın geride. Savunma uzun top bekliyor ve zaman hızla tükeniyor.", condition: match => match.minute >= 85 && match.scoreFor < match.scoreAgainst, choices: [{ title: "Uzun topu ceza sahasına gönder", description: "Son hücuma destek ver · top kontrolü zor", effect: "pass" }, { title: "Hızlı kısa pasla oyunu başlat", description: "Topu çabuk dolaştır · rakip pres yapıyor", effect: "pass" }, { title: "Takımı ileri çağır", description: "Herkesi hücuma gönder · kontra riski büyür", effect: "hold" }] }
  ]
};
Object.keys(ADDITIONAL_MATCH_SCENARIOS).forEach(role => MATCH_SCENARIOS[role].push(...ADDITIONAL_MATCH_SCENARIOS[role]));
const TEAMMATE_INTERACTION_SCENARIOS = {
  "Hücum": [
    { id: "mate-forward-feet", title: "{teammate} ayağına pas istiyor", description: "{teammate} sana elini kaldırdı; baskı gelmeden ayağına oynamanı bekliyor.", weight: match => 1 + Math.max(0, (match.playerPassing || 50) - 50) / 80, choices: [{ title: "Ayağına pas ver", description: "Güvenli bağlantı · baskı altında kontrol edebilir", effect: "pass", passType: "feet" }, { title: "Verkaç başlat", description: "Savunma arkasına hızla sız · zamanlama ister", effect: "pass", passType: "wall" }, { title: "Kendin devam et", description: "Sorumluluğu al · arkadaşın boşa çıkabilir", effect: "dribble", teammateResponse: "ignored" }, { title: "Geriye oyna", description: "Topu koru · hücum yeniden kurulsun", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-forward-through-run", title: "{teammate} savunma arkasına koşuyor", description: "{teammate} stoperlerin arasından sarktı ve senden ara pas bekliyor.", weight: match => 1 + Math.max(0, (match.playerVision || 50) - 50) / 70 + Math.max(0, (match.teammateBond || 50) - 50) / 100 + (match.decisionHistory?.some(item => item.passType === "through" && item.success) ? 0.65 : 0), choices: [{ title: "Ara pası gönder", description: "Koşuyu yakala · pası kesebilirler", effect: "pass", passType: "through" }, { title: "Uzun topu savunma arkasına bırak", description: "Hızlı hücum · top kontrolü zor", effect: "pass", passType: "long" }, { title: "Ayağına oyna", description: "Topu saklamasını sağla · hücum yavaşlayabilir", effect: "pass", passType: "feet" }, { title: "Kendin ilerle", description: "Alanı kullan · koşu boşa çıkabilir", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-forward-decoy", title: "{teammate} sana alan açtı", description: "{teammate} iki savunmacıyı üzerine çekti; önünde boş koridor oluştu.", choices: [{ title: "Boşluğa gir", description: "Şut veya pas açısı kazan · savunma yetişebilir", effect: "dribble" }, { title: "Topu {teammate}'ye geri bırak", description: "Savunma dengesini boz · pas yolu dar", effect: "pass", passType: "wall" }, { title: "Şut dene", description: "Alanı hemen değerlendir · isabet zor", effect: "power" }, { title: "Diğer kanada aç", description: "Savunmayı genişlet · pas mesafesi uzun", effect: "pass", passType: "switch" }] },
    { id: "mate-forward-overlap", title: "Kanat oyuncun bindirme yaptı", description: "{teammate} dış koridordan hızla bindiriyor ve önüne pas bekliyor.", condition: match => match.playerRole === "Hücum" || match.playerRole === "Orta saha", weight: match => match.mentality === "attack" ? 1.8 : 1, choices: [{ title: "Önüne pas bırak", description: "Bindirmeyi değerlendir · pası kesebilirler", effect: "pass", passType: "through" }, { title: "Ayağına oyna", description: "Topu çizgide tutsun · baskı gelebilir", effect: "pass", passType: "feet" }, { title: "İçeri kat et", description: "Savunmayı üzerine çek · top kaybı riski", effect: "dribble" }, { title: "Kendin devam et", description: "Hücum sende kalsın · bindirme boşa çıkar", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-forward-diagonal", title: "{teammate} çapraz koşuya çıktı", description: "{teammate} kanattan içeri doğru çapraz koşuyor; stoperin arkasında kısa süreli boşluk var.", choices: [{ title: "Ara pasla koşuyu bul", description: "Savunma çizgisini aş · görüş ve zamanlama ister", effect: "pass", passType: "through" }, { title: "Yerden önüne bırak", description: "Kontrollü hücum · savunmacı araya girebilir", effect: "pass", passType: "feet" }, { title: "Topu diğer kanada aktar", description: "Alan değiştir · pas uzun ve riskli", effect: "pass", passType: "switch" }, { title: "Topu sakla", description: "Daha iyi anı bekle · koşu sona erebilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-forward-cross-request", title: "{teammate} orta bekliyor", description: "{teammate} ceza sahasında pozisyon aldı ve ortayı işaret ediyor.", condition: match => match.minute >= 15, weight: match => match.mentality === "attack" || match.scoreFor < match.scoreAgainst ? 1.6 : 1, choices: [{ title: "Ön direğe orta aç", description: "Koşuyu yakala · savunma uzaklaştırabilir", effect: "pass", passType: "cross" }, { title: "Yerden sert pas çıkar", description: "Forvetin önüne oyna · pas yolu dar", effect: "pass", passType: "cutback" }, { title: "Geriye çıkar", description: "Şut açısını yeniden kur · tempo düşebilir", effect: "pass", passType: "layoff" }, { title: "Ceza sahasına kendin gir", description: "Ek hücumcu ol · topu kaptırma riski", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-forward-near-post", title: "{teammate} ön direğe koşuyor", description: "{teammate} savunmacının önüne geçti ve ön direğe doğru hızlandı.", choices: [{ title: "Ön direğe kes", description: "Hızlı vuruş fırsatı · orta isabeti önemli", effect: "pass", passType: "cross" }, { title: "Yerden önüne çıkar", description: "Savunma arkasına pas · topa yetişemeyebilir", effect: "pass", passType: "cutback" }, { title: "Arka direğe gönder", description: "Savunmayı şaşırt · koşu yönü değişmeli", effect: "pass", passType: "cross" }, { title: "Ortayı ertele", description: "Daha iyi açı bul · savunma yerleşebilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-forward-far-post", title: "{teammate} arka direkte boş", description: "{teammate} arka direğe sarktı; rakip savunma top tarafına yığıldı.", choices: [{ title: "Arka direğe yüksek orta", description: "Boş koşuyu bul · top fazla açılabilir", effect: "pass", passType: "cross" }, { title: "Yerden geriye çıkar", description: "Penaltı noktasına oyna · savunmacı araya girebilir", effect: "pass", passType: "cutback" }, { title: "Şut açısını kendin yarat", description: "Kaleyi dene · savunma kapanıyor", effect: "dribble" }, { title: "Topu geriye ver", description: "Hücum yeniden kurulsun · fırsat kaybolabilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-forward-shot-lane", title: "{teammate} şut için boşluk buldu", description: "{teammate} ceza sahası çizgisinde şut pozisyonuna girdi ve topu bekliyor.", choices: [{ title: "Şutuna pas ver", description: "Vuruş açısı hazır · pası bloklayabilirler", effect: "pass", passType: "shot-assist" }, { title: "Bir-iki yapıp savunmayı geç", description: "Verkaçla daha net açı ara · zamanlama ister", effect: "pass", passType: "wall" }, { title: "Şutu kendin çek", description: "Sorumluluk al · takım arkadaşın boşa çıkabilir", effect: "power", teammateResponse: "ignored" }, { title: "Geriye çıkar", description: "Daha iyi açı için bekle · savunma yerleşebilir", effect: "hold" }] },
    { id: "mate-forward-under-press", title: "{teammate} baskıda güvenli seçenek", description: "Rakip üzerine gelirken {teammate} yakında boş kaldı ve tek paslık çıkış sundu.", weight: match => match.opponentTactic === "high-press" ? 2 : 1, choices: [{ title: "Tek pasla güvene çık", description: "Baskıyı kır · pası kesebilirler", effect: "pass", passType: "one-touch" }, { title: "Verkaçla presi aş", description: "Baskı hattını geç · riskli bağlantı", effect: "pass", passType: "wall" }, { title: "Topu koru", description: "Faul alabilirsin · baskı sürebilir", effect: "hold" }, { title: "Rakibi çalımla geç", description: "Alan kazan · top kaybı riski yüksek", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-forward-counter", title: "{teammate} hızlı hücum için top istiyor", description: "{teammate} rakip savunma yerleşmeden ileri koştu ve hızlı pas talep ediyor.", condition: match => match.opponentTactic === "counter" || match.scoreFor <= match.scoreAgainst, weight: match => match.scoreFor < match.scoreAgainst ? 1.8 : 1.2, choices: [{ title: "Önüne uzun top gönder", description: "Kontrayı hızlandır · pasın boyu riskli", effect: "pass", passType: "long" }, { title: "Ara pasla koşuyu yakala", description: "Savunma arkasına oyna · zamanlama ister", effect: "pass", passType: "through" }, { title: "Topu taşıyıp destek bekle", description: "Hücumda sayıyı artır · rakip geri dönebilir", effect: "dribble" }, { title: "Hücum temposunu düşür", description: "Topu koru · fırsat kapanabilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-forward-layoff", title: "{teammate} topu sana geri bırakıyor", description: "{teammate} sırtı dönük topu aldı ve gelişine sana geri çıkardı.", choices: [{ title: "Tek pasla devam et", description: "Savunma yerleşmeden oyna · isabet ister", effect: "pass", passType: "one-touch" }, { title: "Duvar pasını tamamla", description: "Hemen koşuya çık · rakip araya girebilir", effect: "pass", passType: "wall" }, { title: "Şut için dön", description: "Vuruş fırsatı · savunmacı yaklaşabilir", effect: "power" }, { title: "Topu saklayıp bekle", description: "Takım yerleşsin · tempo düşer", effect: "hold" }] }
  ],
  "Orta saha": [
    { id: "mate-midfield-feet", title: "{teammate} ayağına oynamanı istiyor", description: "{teammate} kendini boşa çıkardı ve topu ayağına bekliyor.", choices: [{ title: "Ayağına kısa pas ver", description: "Topu koru · rakip hemen baskı yapabilir", effect: "pass", passType: "feet" }, { title: "Tek pasla verkaç yap", description: "Hızlı kombinasyon · pas riski var", effect: "pass", passType: "wall" }, { title: "Topu ona bırakıp boşluğa koş", description: "İleri bağlantı kur · topu kaybedebilirsin", effect: "pass", passType: "one-touch" }, { title: "Kendin devam et", description: "Alanı kullan · takım arkadaşın bekliyor", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-midfield-through", title: "{teammate} ara pas bekliyor", description: "{teammate} stoperle bek arasındaki boşluğu gördü ve savunma arkasına hareketlendi.", weight: match => 1 + Math.max(0, (match.playerVision || 50) - 50) / 60 + (match.decisionHistory?.some(item => item.passType === "through" && item.success) ? 0.65 : 0), choices: [{ title: "Ara pası gönder", description: "Koşuyu yakala · savunma çizgiyi bozabilir", effect: "pass", passType: "through" }, { title: "Uzun top at", description: "Tek pasla tehlike yarat · kontrol zor", effect: "pass", passType: "long" }, { title: "Ayağına bırak", description: "Topu saklamasını sağla · hücum yavaşlar", effect: "pass", passType: "feet" }, { title: "Geriye dön", description: "Topa sahip ol · koşu sona erebilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-midfield-wall", title: "{teammate} verkaç istiyor", description: "{teammate} yanına yaklaştı, tek pasla savunma hattını aşmak için hazır.", weight: match => 1 + Math.max(0, (match.teamChemistry || 50) - 50) / 40, choices: [{ title: "Verkaça katıl", description: "Savunma arkasına sız · zamanlama önemli", effect: "pass", passType: "wall" }, { title: "Topu ona bırak", description: "Oyunu {teammate} yönetsin · rakip baskı yapabilir", effect: "pass", passType: "feet" }, { title: "Başka kanada oyna", description: "Presi aş · pas mesafesi uzun", effect: "pass", passType: "switch" }, { title: "Kendin ilerle", description: "Sorumluluğu al · verkaç fırsatı kaybolur", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-midfield-switch", title: "{teammate} kanatta boş kaldı", description: "{teammate} geniş alanda elini kaldırdı; rakip savunma diğer kanada yığılmış durumda.", choices: [{ title: "Oyunu kanada aç", description: "Baskıdan çık · uzun pas isabet ister", effect: "pass", passType: "switch" }, { title: "Önüne uzun pas bırak", description: "Bindirmeyi hızlandır · pas arkaya kaçabilir", effect: "pass", passType: "through" }, { title: "Topu taşıyıp yaklaş", description: "Daha kısa pas açısı bul · baskı artabilir", effect: "dribble" }, { title: "Merkezde geri oyna", description: "Topu tut · kanat koşusu boşa çıkabilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-midfield-long-ball", title: "{teammate} uzun top talep ediyor", description: "{teammate} rakip savunmanın arkasında eşleşme buldu ve uzun top için işaret verdi.", choices: [{ title: "Uzun top gönder", description: "Hızlı hücum · hava topu mücadelesi var", effect: "pass", passType: "long" }, { title: "Yerden ara pas dene", description: "Daha kontrollü · pas yolu kapanabilir", effect: "pass", passType: "through" }, { title: "Ayağına kısa pas ver", description: "Topu koru · hücum temposu düşer", effect: "pass", passType: "feet" }, { title: "Topu sakla ve bekle", description: "Daha iyi açı ara · rakip baskısı artar", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-midfield-safe-outlet", title: "{teammate} güvenli pas seçeneği", description: "İki rakip seni sıkıştırırken {teammate} geriye yaklaşıp temiz bir çıkış yolu açtı.", condition: match => match.opponentTactic === "high-press", weight: match => match.playerEnergy < 35 ? 2 : 1.4, choices: [{ title: "Güvenli kısa pas", description: "Baskıyı aş · pası kesebilirler", effect: "pass", passType: "safe" }, { title: "Tek pasla oyunu çevir", description: "Pres yönünü değiştir · pas isabeti önemli", effect: "pass", passType: "one-touch" }, { title: "Topu koruyup faul al", description: "Takıma nefes kazandır · top kaybı riski", effect: "hold" }, { title: "Baskıyı çalımla kır", description: "Hızlı çıkış · top kaybı tehlikeli", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-midfield-one-touch", title: "{teammate} tek pas istiyor", description: "{teammate} sana doğru döndü ve top gelmeden tek pasla geri oynayacağını gösterdi.", choices: [{ title: "Tek pas yap", description: "Tempoyu koru · açı dar", effect: "pass", passType: "one-touch" }, { title: "Duvar pasına gir", description: "Savunma çizgisini aş · uyum önemli", effect: "pass", passType: "wall" }, { title: "Topu kontrol et", description: "Kararı kendin ver · rakip yaklaşabilir", effect: "hold" }, { title: "İleri taşı", description: "Boşluğu kullan · pas talebi karşılıksız kalır", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-midfield-hold", title: "{teammate} topu bekletmeni söylüyor", description: "{teammate} elini aşağı indirerek tempoyu düşürmeni ve takımın yerleşmesini istedi.", condition: match => match.scoreFor > match.scoreAgainst && match.minute >= 65, weight: match => match.scoreFor > match.scoreAgainst ? 1.8 : 1, choices: [{ title: "Topu tut ve oyunu yavaşlat", description: "Takım nefes alır · rakip baskısı sürebilir", effect: "hold" }, { title: "Güvenli pasla sahipliği koru", description: "Temposu kontrollü hücum · pas araya girebilir", effect: "pass", passType: "safe" }, { title: "Hızlı kontra başlat", description: "Farkı açma fırsatı · top kaybı riski", effect: "pass", passType: "through" }, { title: "Kendin hızlan", description: "Rakibi eksilt · skoru koruma planı bozulabilir", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-midfield-counter", title: "{teammate} kontra için top istiyor", description: "{teammate} rakip savunma dengesizken ileri koşuya çıktı ve hemen pas talep etti.", condition: match => match.scoreFor <= match.scoreAgainst || match.opponentTactic === "high-press", weight: match => match.scoreFor < match.scoreAgainst ? 2 : 1.3, choices: [{ title: "Önüne pas bırak", description: "Kontrayı hızlandır · pası kesebilirler", effect: "pass", passType: "through" }, { title: "Uzun top gönder", description: "Savunma arkasına çabuk çık · isabet zor", effect: "pass", passType: "long" }, { title: "Topu sürerek destek ol", description: "Hücumda sayıyı artır · enerji harcarsın", effect: "dribble" }, { title: "Hücumun hızını kes", description: "Topu koru · fırsat kaybolabilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-midfield-return", title: "{teammate} topu sana geri bırakıyor", description: "{teammate} baskıyı üzerine çekip topu sana çıkardı; önünde boş pas kanalı var.", choices: [{ title: "Tek pasla başka oyuncuyu bul", description: "Baskıyı aş · karar süresi kısa", effect: "pass", passType: "one-touch" }, { title: "Verkaçla ilerle", description: "Hücum çizgisine yaklaş · pas riski", effect: "pass", passType: "wall" }, { title: "Şut fırsatını değerlendir", description: "Alan buldun · vuruş zor", effect: "power" }, { title: "Topu geriye taşı", description: "Sahipliği koru · tempo düşer", effect: "hold" }] },
    { id: "mate-midfield-gap-alert", title: "{teammate} rakipteki boşluğu fark etti", description: "{teammate} rakip savunmanın açıldığını gösteriyor; hücum hattında kısa süreli bir boşluk var.", weight: match => match.playerVision >= 70 || match.playerRating >= 75 ? 1.7 : 1, choices: [{ title: "Boşluğa ara pas at", description: "Koşuyu başlat · pas kesilebilir", effect: "pass", passType: "through" }, { title: "Kanada aktar", description: "Savunmayı genişlet · pas mesafesi uzun", effect: "pass", passType: "switch" }, { title: "Topu taşıyıp boşluğa gir", description: "Fırsatı kendin kullan · rakip yetişebilir", effect: "dribble" }, { title: "Geri pasla yeniden kur", description: "Daha güvenli oyun · boşluk kapanabilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-midfield-defend", title: "{teammate} geri dönmeni istiyor", description: "Rakip kontra tehdidi yaratırken {teammate} savunma dengesini kurman için seslendi.", condition: match => match.scoreFor > match.scoreAgainst || match.opponentTactic === "counter", weight: match => match.scoreFor > match.scoreAgainst ? 1.8 : 1.3, choices: [{ title: "Geri koşup savunmaya yardım et", description: "Kontrayı yavaşlat · hücum desteğin azalır", effect: "block" }, { title: "Pas yolunu kapat", description: "Takım arkadaşını koru · rakip şut bulabilir", effect: "tackle" }, { title: "Topu kazanıp hücumu sürdür", description: "İki yönlü oyun · faul riski", effect: "tackle" }, { title: "İleri pozisyonunu koru", description: "Kontraya hazır kal · arkadaşın desteksiz kalır", effect: "hold", teammateResponse: "ignored" }] }
  ],
  "Defans": [
    { id: "mate-defender-overlap", title: "{teammate} bek bindirmesi yaptı", description: "{teammate} savunmadan çıkıp kanat boyunca bindirdi ve önüne pas istedi.", choices: [{ title: "Kanada pas ver", description: "Bindirmeyi değerlendir · rakip araya girebilir", effect: "pass", passType: "switch" }, { title: "Önüne ara pas bırak", description: "Koşu yoluna oyna · zamanlama önemli", effect: "pass", passType: "through" }, { title: "İçeri kat ederek alan aç", description: "Savunmayı üzerine çek · top kaybı riski", effect: "dribble" }, { title: "Geriye oyna", description: "Savunma yerleşsin · bindirme sona erer", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-defender-safe-pass", title: "{teammate} baskı altında çıkış sunuyor", description: "Rakip pres yaparken {teammate} yakına gelip güvenli pas seçeneği oldu.", condition: match => match.opponentTactic === "high-press", choices: [{ title: "Tek pasla çık", description: "Presi kır · pas araya girebilir", effect: "pass", passType: "safe" }, { title: "Topu ona bırakıp boşa çık", description: "İkinci pas için açıl · rakip takip edebilir", effect: "pass", passType: "one-touch" }, { title: "Uzun top gönder", description: "Pres hattını aş · top rakipte kalabilir", effect: "pass", passType: "long" }, { title: "Topu koruyup bekle", description: "Takım yerleşsin · baskı sürer", effect: "hold" }] },
    { id: "mate-defender-long-ball", title: "{teammate} uzun top için koştu", description: "{teammate} ileri hatta boşluğa hareketlendi; savunmadan uzun pasla çıkış imkânı var.", choices: [{ title: "Uzun topu gönder", description: "Presi aş · top kontrolü zor", effect: "pass", passType: "long" }, { title: "Yerden ara pas at", description: "Hızlı hücum · pas yolu dar", effect: "pass", passType: "through" }, { title: "Güvenli kısa pas", description: "Topu koru · ileri koşu boşa çıkabilir", effect: "pass", passType: "safe" }, { title: "Savunma çizgisinde kal", description: "Risksiz oyun · hücum gecikir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-defender-recycle", title: "{teammate} geri pas istiyor", description: "{teammate} baskıdan uzak bir açıya çıktı ve topu geriye bırakmanı istedi.", choices: [{ title: "Geri pas ver", description: "Sahipliği koru · rakip yeniden baskı kurabilir", effect: "pass", passType: "safe" }, { title: "Tek pasla oyunu değiştir", description: "Baskı yönünü kır · isabet önemli", effect: "pass", passType: "switch" }, { title: "Topu taşıyarak presi çek", description: "Takım arkadaşına alan aç · top kaybı riski", effect: "dribble" }, { title: "İleriye riskli oyna", description: "Hızlı çıkış · pas kesilirse kontra", effect: "pass", passType: "through" }] },
    { id: "mate-defender-gap-alert", title: "{teammate} savunma boşluğunu gösteriyor", description: "{teammate} rakibin arka tarafında boşluk fark etti ve ileri çıkman için işaret verdi.", choices: [{ title: "Boşluğa pas gönder", description: "Kontra başlat · pas kesilebilir", effect: "pass", passType: "through" }, { title: "Kanat değiştir", description: "Rakibin dengesini boz · uzun pas riski", effect: "pass", passType: "switch" }, { title: "Topu sürerek baskıyı kır", description: "Orta sahaya çık · top kaybı olabilir", effect: "dribble" }, { title: "Geri dönüp çizgiyi koru", description: "Savunma güvenliği · hücum fırsatı azalır", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-defender-cover", title: "{teammate} kademeye çağırıyor", description: "{teammate} rakip koşuyu takip ediyor ve senden geriye gelip savunma dengesini tamamlamanı istedi.", condition: match => match.opponentTactic === "counter" || match.scoreFor > match.scoreAgainst, choices: [{ title: "Geri koşup alanı kapat", description: "Kontrayı yavaşlat · efor harcarsın", effect: "block" }, { title: "Rakibin pas yoluna gir", description: "Atağı kes · zamanlama önemli", effect: "tackle" }, { title: "Topu takım arkadaşına bırak", description: "Pozisyon paylaşımı · iletişim gerekli", effect: "hold" }, { title: "İleri çıkışını sürdür", description: "Hücumda kal · savunma eksik kalabilir", effect: "dribble", teammateResponse: "ignored" }] },
    { id: "mate-defender-switch", title: "{teammate} diğer kanada açıldı", description: "{teammate} ters kanatta boş kaldı ve savunma baskısını değiştirmek için pas istedi.", choices: [{ title: "Oyunu uzun pasla çevir", description: "Boş alanı kullan · pas mesafesi riskli", effect: "pass", passType: "switch" }, { title: "Kısa pasla güvenli çık", description: "Topu koru · hücum yavaşlar", effect: "pass", passType: "safe" }, { title: "Önüne dikine pas at", description: "Hızlı ilerle · rakip araya girebilir", effect: "pass", passType: "through" }, { title: "Topu sakla", description: "Savunmayı bekle · kanat koşusu biter", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-defender-run-behind", title: "{teammate} rakip arkasına sarktı", description: "{teammate} öne çıkan rakip bekin arkasında boşluk buldu ve pas için koşusunu gösterdi.", choices: [{ title: "Ara pası gönder", description: "Savunma arkasını değerlendir · pas açısı dar", effect: "pass", passType: "through" }, { title: "Uzun top at", description: "Koşuyu çabuk yakala · top kontrolü zor", effect: "pass", passType: "long" }, { title: "Ayağına pas ver", description: "Topu korusun · rakip baskıya gelebilir", effect: "pass", passType: "feet" }, { title: "Pozisyonunu koru", description: "Savunma güvenliği · koşu boşa çıkabilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-defender-press-cover", title: "{teammate} pres desteği istiyor", description: "{teammate} rakip top taşıyıcısına baskı yapıyor ve pas kanalını kapatman için seslendi.", choices: [{ title: "Pas yolunu kapat", description: "Takım presini tamamla · rakip başka yöne dönebilir", effect: "block" }, { title: "İkili baskıya katıl", description: "Topu kazanma şansı · faul riski", effect: "tackle" }, { title: "Top kazanılırsa ileri pas hazırla", description: "Kontraya çık · savunma dengesini koru", effect: "pass", passType: "through" }, { title: "Pozisyonunu koru", description: "Arka alanı tut · takım arkadaşın yalnız kalabilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-defender-cross-support", title: "{teammate} ortayı bekliyor", description: "{teammate} ceza sahası kenarında yükseldi ve orta ya da yerden pas için işaret verdi.", condition: match => match.mentality === "attack" || match.scoreFor < match.scoreAgainst, choices: [{ title: "Yüksek orta gönder", description: "Hava topu fırsatı · savunma uzaklaştırabilir", effect: "pass", passType: "cross" }, { title: "Yerden sert pas çıkar", description: "Hızlı hücum · pas yolu kapalı olabilir", effect: "pass", passType: "cutback" }, { title: "Geriye çıkarıp şut aç", description: "Daha net vuruş alanı · rakip yaklaşır", effect: "pass", passType: "layoff" }, { title: "Geri dönüp savunmayı koru", description: "Kontrayı önle · hücum desteği azalır", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-defender-one-touch", title: "{teammate} tek pasla çıkmak istiyor", description: "{teammate} rakip baskı hattının arkasına yerleşti ve tek paslık bağlantı kurdu.", condition: match => match.opponentTactic === "high-press", choices: [{ title: "Tek pasla topu aktar", description: "Presi kır · pas isabeti önemli", effect: "pass", passType: "one-touch" }, { title: "Duvar pasına gir", description: "Baskı arkasına çık · uyum önemli", effect: "pass", passType: "wall" }, { title: "Güvenli geri pas ver", description: "Topu tut · rakip tekrar yaklaşabilir", effect: "pass", passType: "safe" }, { title: "Bire birde baskıyı aş", description: "Alan aç · savunmada boşluk bırakma riski", effect: "dribble" }] }
  ],
  "Kaleci": [
    { id: "mate-keeper-short-outlet", title: "{teammate} kısa pas için boş", description: "{teammate} baskıdan uzak bir açıya açıldı ve kısa pasla oyunu başlatmanı bekliyor.", condition: match => match.opponentTactic === "high-press", choices: [{ title: "Kısa pasla bul", description: "Topu koru · rakip presi kapatabilir", effect: "pass", passType: "safe" }, { title: "Tek pasla kanada çıkar", description: "Baskı yönünü değiştir · pas isabeti önemli", effect: "pass", passType: "one-touch" }, { title: "Topu tutup savunmayı yerleştir", description: "Riski azalt · hücum yavaşlar", effect: "hold" }, { title: "Uzun degaj yap", description: "Presi aş · top rakipte kalabilir", effect: "pass", passType: "long" }] },
    { id: "mate-keeper-long-run", title: "{teammate} uzun topa koşuyor", description: "{teammate} rakip savunmanın arkasına hareketlendi ve uzun top için elini kaldırdı.", choices: [{ title: "Uzun degajla koşuyu bul", description: "Kontra başlat · top kontrolü zor", effect: "pass", passType: "long" }, { title: "Yerden ara pas gönder", description: "Daha hassas çıkış · rakip araya girebilir", effect: "pass", passType: "through" }, { title: "Ayağına kısa pas ver", description: "Sahipliği koru · tempo düşebilir", effect: "pass", passType: "feet" }, { title: "Topu tut ve bekle", description: "Takımı öne çıkar · koşu sona erebilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-keeper-backpass", title: "{teammate} geri pası sana bıraktı", description: "{teammate} baskı altında topu geriye çıkardı; rakip forvet hızla üzerine geliyor.", choices: [{ title: "Tek pasla geri ver", description: "Baskıyı aş · zamanlama önemli", effect: "pass", passType: "one-touch" }, { title: "Kanada güvenli oyna", description: "Pres yönünü değiştir · pas kesilebilir", effect: "pass", passType: "switch" }, { title: "Uzun top ile oyunu başlat", description: "Baskıyı aş · top kaybı ihtimali", effect: "pass", passType: "long" }, { title: "Topu tutup presi üzerine çek", description: "Arkadaşına alan aç · risk büyüyebilir", effect: "hold" }] },
    { id: "mate-keeper-wing-switch", title: "{teammate} kanatta boş kaldı", description: "{teammate} geniş alana açıldı; rakip takım merkezde baskı kuruyor.", choices: [{ title: "Kanada uzun pas", description: "Baskıdan çık · isabetli dağıtım ister", effect: "pass", passType: "switch" }, { title: "Önüne uzun top gönder", description: "Hücum başlat · hava topu mücadelesi var", effect: "pass", passType: "long" }, { title: "Stoperine kısa oyna", description: "Kontrollü başlangıç · pres devam eder", effect: "pass", passType: "safe" }, { title: "Oyunu yavaşlat", description: "Takımın yerleşsin · kontra fırsatı kaçabilir", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-keeper-counter", title: "{teammate} kontra için koşuya çıktı", description: "{teammate} rakip takım ileri çıkmışken hızla boş alana koştu ve senden top bekliyor.", condition: match => match.scoreFor <= match.scoreAgainst || match.opponentTactic === "high-press", choices: [{ title: "Hızlı uzun top at", description: "Kontrayı başlat · topu kontrol etmek zor", effect: "pass", passType: "long" }, { title: "Ara pasla öne çıkar", description: "Koşuyu yakala · rakip geri yetişebilir", effect: "pass", passType: "through" }, { title: "Topu kısa pasla çıkar", description: "Kontrollü hücum · tempo düşebilir", effect: "pass", passType: "safe" }, { title: "Savunmanın yerleşmesini bekle", description: "Riski azalt · hızlı fırsat sona erer", effect: "hold", teammateResponse: "ignored" }] },
    { id: "mate-keeper-slow-down", title: "{teammate} oyunu yavaşlatmanı istiyor", description: "{teammate} takımın öne geçtiğini hatırlatıp topa sahip olmanı ve acele etmemenizi istedi.", condition: match => match.scoreFor > match.scoreAgainst && match.minute >= 65, weight: match => match.scoreFor > match.scoreAgainst ? 2 : 1, choices: [{ title: "Topu tut ve zamanı yönet", description: "Takım nefes alsın · rakip baskı yapabilir", effect: "hold" }, { title: "Güvenli kısa pas", description: "Sahipliği koru · pas araya girebilir", effect: "pass", passType: "safe" }, { title: "Hızlı kontra başlat", description: "Farkı açma fırsatı · top kaybı riski", effect: "pass", passType: "through" }, { title: "Uzun degaj yap", description: "Baskıyı aş · takım henüz yerleşmedi", effect: "pass", passType: "long" }] },
    { id: "mate-keeper-defensive-help", title: "{teammate} savunma için seni uyarıyor", description: "{teammate} rakibin kontra koşusunu gördü ve savunma çizgisini koruman için seslendi.", condition: match => match.opponentTactic === "counter" || match.scoreFor > match.scoreAgainst, choices: [{ title: "Savunmayı yönlendir", description: "Takım arkadaşların yerleşsin · rakip ilerleyebilir", effect: "hold" }, { title: "Hızlıca topu dağıt", description: "Kontrayı kes · pas isabeti önemli", effect: "pass", passType: "safe" }, { title: "Topu ileri taşı", description: "Hücum başlat · kaleden uzaklaşırsın", effect: "dribble" }, { title: "Uzun topu hemen gönder", description: "Rakip dengesizken çık · top kaybı riski", effect: "pass", passType: "long" }] },
    { id: "mate-keeper-one-touch", title: "{teammate} tek pasla çıkış istiyor", description: "{teammate} ceza sahası dışında boşa çıktı ve baskı gelmeden topu tek pasla bekliyor.", choices: [{ title: "Tek pasla oyna", description: "Hızlı çıkış · pası kesebilirler", effect: "pass", passType: "one-touch" }, { title: "Ayağına güvenli pas ver", description: "Topu saklasın · rakip baskı yapabilir", effect: "pass", passType: "feet" }, { title: "Uzun topa yönel", description: "Presi aş · kontrol zor", effect: "pass", passType: "long" }, { title: "Topu beklet", description: "Takım yerleşsin · rakip yaklaşır", effect: "hold", teammateResponse: "ignored" }] }
  ]
};
Object.keys(TEAMMATE_INTERACTION_SCENARIOS).forEach(role => {
  MATCH_SCENARIOS[role].push(...TEAMMATE_INTERACTION_SCENARIOS[role].map(scenario => ({
    ...scenario,
    teamInteraction: true
  })));
});
const SCENARIO_NARRATIVE_VARIANTS = [
  { title: "Akış değişiyor", description: "{teammate} pas seçeneği sunuyor; rakibin {opponentPosition} pozisyonu kapatmak için yaklaşıyor." },
  { title: "Yeni karar anı", description: "{player} için bu pozisyonun zorluğu {challenge} seviyesinde. Takım uyumu %{teamChemistry}." }
];
Object.keys(MATCH_SCENARIOS).forEach(role => {
  const originals = [...MATCH_SCENARIOS[role]];
  const variants = originals.flatMap(scenario => SCENARIO_NARRATIVE_VARIANTS.map((variant, index) => ({
    ...scenario,
    id: `${scenario.id}-narrative-${index + 1}`,
    sourceId: scenario.sourceId || scenario.id,
    title: `${variant.title} · ${scenario.title}`,
    description: `${scenario.description} ${variant.description}`
  })));
  MATCH_SCENARIOS[role].push(...variants);
});
const LOW_ENERGY_SCENARIOS = [
  { id: "low-energy-mistouch", title: "Yorgunlukta kötü kontrol", description: "Enerjin düştü ve top ayağından açıldı. Rakip baskıya geliyor.", choices: [{ title: "Güvenli pasla riski azalt", description: "Topu koru · hücum yavaşlayabilir", effect: "hold" }, { title: "Son bir deparla topa yetiş", description: "Atağı sürdürebilirsin · hata riski yüksek", effect: "tackle" }] },
  { id: "low-energy-cramp", title: "Bacaklarda kramp", description: "Yorgunluk bacaklarını kilitliyor; rakip boşluğu fark etti.", choices: [{ title: "Pozisyonunu koru", description: "Daha az efor · rakip pas bulabilir", effect: "block" }, { title: "Topa hamle yap", description: "Tehlikeyi kes · geç kalabilirsin", effect: "tackle" }] },
  { id: "low-energy-lost-ball", title: "Yorgunlukta top kaybı", description: "İlk kontrolün ağır kaldı ve rakip araya girdi.", choices: [{ title: "Geri basıp şut yolunu kapat", description: "Takım savunmasına yardım et", effect: "block" }, { title: "Topu hemen geri kazanmaya çalış", description: "Pres fırsatı · faul ihtimali", effect: "tackle" }] },
  { id: "low-energy-last-pass", title: "Son enerjinle karar anı", description: "Top sende ama nefesin tükendi; yanındaki arkadaşın boş alana koşuyor.", choices: [{ title: "Tek pasla arkadaşını bul", description: "Yükü paylaş · pas araya girebilir", effect: "pass" }, { title: "Topu tutup oyunu yavaşlat", description: "Takıma nefes aldır · baskı sürebilir", effect: "hold" }] }
];
function expectedTeammateInteractionCount(context = {}) {
  const value = (key, fallback = 50) => Number.isFinite(Number(context[key])) ? Number(context[key]) : fallback;
  const skill = key => Math.max(0, Math.min(100, value(key)));
  const minutes = Math.max(0, Math.min(90, value("minutesAvailable", 90)));
  const scoreDifference = value("scoreDifference", 0);
  const previous = Array.isArray(context.previousDecisions) ? context.previousDecisions.slice(-6) : [];
  const completedPasses = previous.filter(item => item.effect === "pass" && item.success).length;
  const failedPasses = previous.filter(item => item.effect === "pass" && !item.success).length;
  const ignoredTeammates = previous.filter(item => item.teammateResponse === "ignored").length;
  const role = String(context.role || "");
  let expected = 8.5 +
    (skill("playerPassing") - 50) * 0.025 +
    (skill("playerVision") - 50) * 0.018 +
    (skill("playerDribbling") - 50) * 0.008 +
    (skill("playerShooting") - 50) * 0.005 +
    (skill("playerDefense") - 50) * 0.005 +
    (skill("playerPhysical") - 50) * 0.004 +
    (skill("playerRating") - 65) * 0.018 +
    (skill("teamChemistry") - 50) * 0.025 +
    (skill("teammateBond") - 50) * 0.018 +
    (skill("coachTrust") - 50) * 0.008 +
    (skill("playerForm") - 50) * 0.008 +
    (skill("opponentDefense") - 60) * 0.012 +
    (skill("playerEnergy") - 60) * 0.008 -
    Math.max(0, value("playerFatigue") - 50) * 0.012;
  if (role === "Hücum") expected += 0.45;
  else if (role === "Orta saha") expected += 0.7;
  else if (role === "Defans") expected += 0.25;
  else if (role === "Kaleci") expected -= 0.6;
  if (scoreDifference < 0) expected += 1.25 + Math.min(1, Math.abs(scoreDifference) * 0.2);
  if (scoreDifference > 0) expected -= Math.min(0.9, scoreDifference * 0.22);
  if (minutes <= 15 && scoreDifference < 0) expected += 0.8;
  if (context.mentality === "attack") expected += 1.1;
  else if (context.mentality === "controlled") expected += 0.45;
  else if (context.mentality === "defend") expected -= 0.55;
  if (/gegenpress|high.?press/i.test(String(context.teamTactic || ""))) expected += 0.45;
  else if (/possession|short.?pass/i.test(String(context.teamTactic || ""))) expected += 0.55;
  else if (/counter|direct/i.test(String(context.teamTactic || ""))) expected += 0.35;
  if (context.opponentTactic === "high-press") expected += 0.8;
  else if (context.opponentTactic === "counter") expected += 0.45;
  if (completedPasses >= 2) expected += 0.65;
  if (failedPasses >= 2) expected += 0.55;
  if (ignoredTeammates >= 2) expected += 0.4;
  const participation = Math.max(0.15, minutes / 90);
  return Math.max(3, Math.min(16, expected * participation));
}
function sampleTeammateInteractionCount(context = {}, random = Math.random) {
  const sample = Number(random());
  const variation = (Number.isFinite(sample) ? Math.max(0, Math.min(1, sample)) : 0.5) * 4 - 2;
  return Math.max(3, Math.min(16, Math.round(expectedTeammateInteractionCount(context) + variation)));
}
const MAX_RECENT_HIGHLIGHTS = Object.values(MATCH_SCENARIOS).reduce((total, scenarios) => total + scenarios.length, LOW_ENERGY_SCENARIOS.length) - 1;
const ISTANBUL_TEAMS = ["Güngören Gençlik", "Gaziosmanpaşa Spor", "Kadıköy Yıldızları", "Üsküdar Mahalle FK", "Bağcılar Atletik", "Küçükçekmece SK", "Kartal Gençlik", "Esenyurt Birlik"];
const CITY_TEAMS = {
  Ankara: ["Keçiören Yıldız", "Ankara Mahalle FK", "Mamak Gençlik", "Çankaya Spor"],
  İzmir: ["Karşıyaka Mahalle", "Bornova Gençlik", "Buca Yıldızları", "Konak Spor"],
  Bursa: ["Osmangazi FK", "Nilüfer Gençlik", "Yıldırım Atletik"],
  Adana: ["Seyhan Yıldız", "Çukurova Gençlik", "Adana Mahalle FK"],
  Trabzon: ["Ortahisar Gençlik", "Trabzon Mahalle", "Akçaabat Yıldız"],
  Antalya: ["Muratpaşa Gençlik", "Konyaaltı Spor", "Antalya Mahalle FK"],
  Aydın: ["Efeler Gençlik", "Aydın Mahalle FK", "Söke Yıldızları"],
  Nazilli: ["Nazilli Gençlik", "Sümer Spor", "Nazilli Mahalle FK"]
};
const POSITION_ROLES = {
  "Kaleci": "Kaleci", "Sağ Bek": "Defans", "Sol Bek": "Defans", "Stoper": "Defans",
  "Sağ Kanat Bek": "Defans", "Sol Kanat Bek": "Defans",
  "Ön Libero": "Orta saha",
  "Merkez Orta Saha": "Orta saha", "Ofansif Orta Saha": "Orta saha",
  "Sağ Kanat": "Hücum", "Sol Kanat": "Hücum", "Santrafor": "Hücum", "İkinci Forvet": "Hücum"
};
function contextualMatchChoices(choices, match, role) {
  const contextualChoices = choices.map(choice => ({ ...choice }));
  if (!match || match.minute < 80) return contextualChoices;

  let contextChoice = null;
  if (match.scoreFor < match.scoreAgainst) {
    contextChoice = role === "Kaleci"
      ? { title: "Son bölüm: hızlı degajla atağı başlat", description: "Gol gerekiyor; dikine dağıtım riskli ama hızlı.", effect: "pass" }
      : role === "Defans"
        ? { title: "Son bölüm: dikine pasla hücumu başlat", description: "Takımın gol arıyor; pas araya girerse kontra yiyebilirsiniz.", effect: "pass" }
        : { title: "Son bölüm: kaleyi hemen dene", description: "Gol gerekiyor; riskli şutla fırsat ara.", effect: "power" };
  } else if (match.scoreFor > match.scoreAgainst) {
    contextChoice = {
      title: "Son bölüm: topu tutup skoru koru",
      description: "Gereksiz risk alma; topa sahip olup zamanı tüket.",
      effect: "hold"
    };
  }
  if (!contextChoice) return contextualChoices;

  const existingIndex = contextualChoices.findIndex(choice => choice.effect === contextChoice.effect);
  if (existingIndex < 0) contextualChoices.push(contextChoice);
  else contextualChoices[existingIndex] = { ...contextualChoices[existingIndex], ...contextChoice };
  return contextualChoices;
}
function createMatchFollowUp(effect, successful, role, context = {}) {
  const chainDepth = Math.max(0, Number(context.chainDepth) || 0);
  if (chainDepth >= 2) return null;
  const nextChainDepth = chainDepth + 1;
  if (successful && effect === "pass" && context.teammateInteraction) {
    const passType = context.passType || "feet";
    const followUps = {
      through: {
        id: "chain-teammate-break",
        title: `${context.teammateName || "Takım arkadaşın"} savunma arkasına kaçtı`,
        description: `${context.teammateName || "Takım arkadaşın"} pasını aldı ve koşusunu sürdürdü. Savunmanın arkasında yeni karar anı var.`,
        choices: [
          { title: "Kaleciyle karşı karşıya kal", description: "Pozisyonu bitir · kaleci açıyı kapatıyor", effect: "finish" },
          { title: "Boştaki oyuncuya çıkar", description: "Asist fırsatı · pası kesebilirler", effect: "pass" },
          { title: "Topu saklayıp yaklaş", description: "Daha iyi açı bul · savunmacı yetişebilir", effect: "hold" }
        ]
      },
      long: {
        id: "chain-teammate-long-ball",
        title: "Uzun top takım arkadaşına ulaştı",
        description: `${context.teammateName || "Takım arkadaşın"} uzun topu kontrol etti; rakip savunma geri koşuyor.`,
        choices: [
          { title: "Önüne tekrar pas gönder", description: "Hücum hızını koru · pas riski var", effect: "pass" },
          { title: "Şut fırsatı ara", description: "Savunma yerleşmeden vur · isabet zor", effect: "power" },
          { title: "Topu koruyup destek bekle", description: "Takım hücuma katılsın · tempo düşebilir", effect: "hold" }
        ]
      },
      wall: {
        id: "chain-teammate-wall",
        title: `${context.teammateName || "Takım arkadaşın"} verkaç için geri döndü`,
        description: `${context.teammateName || "Takım arkadaşın"} topu tek dokunuşla önüne bıraktı; savunma çizgisi açıldı.`,
        choices: [
          { title: "Verkaçı tamamla", description: "Boşluğa koş · pası kesebilirler", effect: "pass" },
          { title: "Topu sürerek ceza alanına gir", description: "Açılan koridoru kullan · müdahale gelebilir", effect: "dribble" },
          { title: "Şut çek", description: "Savunma henüz toparlanmadı · açı dar", effect: "power" }
        ]
      },
      cross: {
        id: "chain-teammate-cross",
        title: "Orta takım arkadaşına ulaştı",
        description: `${context.teammateName || "Takım arkadaşın"} ortayı karşıladı; seken top ve ikinci hücum için pozisyon al.`,
        choices: [
          { title: "Seken topa vur", description: "Hızlı bitir · kaleci yeniden uzanabilir", effect: "power" },
          { title: "Topu tekrar ceza sahasına çıkar", description: "Hücum devam etsin · savunma araya girebilir", effect: "pass" },
          { title: "Geriye çıkarıp açı bul", description: "Daha kontrollü vuruş · rakip yaklaşabilir", effect: "hold" }
        ]
      },
      switch: {
        id: "chain-teammate-switch",
        title: "Kanat değişimi boşluk yarattı",
        description: `${context.teammateName || "Takım arkadaşın"} ters kanatta topu aldı; bindirme ve çapraz koşular başladı.`,
        choices: [
          { title: "Önüne ara pas bırak", description: "Yeni koridordan ilerle · pası kesebilirler", effect: "pass" },
          { title: "Topu taşıyıp içeri kat et", description: "Savunmayı üzerine çek · top kaybı riski", effect: "dribble" },
          { title: "Ortayı ceza sahasına gönder", description: "Takım arkadaşların koşuyor · orta isabeti önemli", effect: "pass" }
        ]
      }
    };
    const followUp = followUps[passType === "through" ? "through" :
      passType === "long" ? "long" :
        passType === "wall" || passType === "one-touch" ? "wall" :
          passType === "cross" || passType === "cutback" || passType === "shot-assist" ? "cross" :
            passType === "switch" ? "switch" : null];
    if (followUp) {
      return { ...followUp, eventType: "teammate", chainDepth: nextChainDepth };
    }
  }
  if (successful && context.goalScored) {
    return {
      id: "chain-after-goal",
      title: "Golün ardından yeni karar",
      description: "Takım arkadaşların kutluyor ama rakip hemen oyuna dönüyor. Takımı ileri mi çağıracaksın, oyunu mu sakinleştireceksin?",
      chainDepth: nextChainDepth,
      choices: [
        { title: "Baskıyı sürdür", description: "Rakip dağılmışken yeni hücum ara", effect: "pass" },
        { title: "Takımı toparla", description: "Skoru ve enerjiyi yönet", effect: "hold" }
      ]
    };
  }
  if (successful && ["pass", "dribble"].includes(effect) && Number(context.teamChemistry) >= 75) {
    return {
      id: "chain-chemistry",
      title: `${context.teammateName || "Takım arkadaşın"} ile özel kombinasyon`,
      description: `${context.teammateName || "Takım arkadaşın"} koşunu önceden sezdi. Yüksek takım uyumu sayesinde savunma yerleşmeden yeni bir fırsat doğdu.`,
      chainDepth: nextChainDepth,
      choices: [
        { title: "Duvar pasını tamamla", description: "Ver-kaç ile savunma arkasına sız", effect: "pass" },
        { title: "Boş alana ara pası gönder", description: "Koşuyu yakala · pası kesebilirler", effect: "pass" },
        { title: "Topu taşıyıp alanı kullan", description: "Sorumluluk al · ikinci savunmacı gelebilir", effect: "dribble" }
      ]
    };
  }
  if (!successful && ["power", "finish", "panenka"].includes(effect) &&
      /kurtardı|direğ|sekti/i.test(String(context.result || "")) && role !== "Kaleci") {
    return {
      id: "chain-rebound",
      title: "Şut sonrası seken top",
      description: "Kaleciden veya direkten dönen top tekrar oyunda. Savunma yerleşmeden yeni karar vermen gerekiyor.",
      chainDepth: nextChainDepth,
      choices: [
        { title: "Seken topa yeniden vur", description: "Hızlı bitir · kaleci toparlanabilir", effect: "power" },
        { title: "Boştaki takım arkadaşına bırak", description: "Daha net açı ara · pas yolu dar", effect: "pass" },
        { title: "Topu kontrol edip hücumu sürdür", description: "Daha güvenli · savunma yaklaşabilir", effect: "hold" }
      ]
    };
  }
  if (successful && effect === "pass" && role !== "Kaleci") {
    return {
      id: "chain-pass",
      title: "Pasın hücumu açtı",
      description: "Takım arkadaşın pasını kontrol etti ve savunma yerleşmeden yeni fırsat doğdu.",
      chainDepth: nextChainDepth,
      choices: [
        { title: "Şutla pozisyonu bitir", description: "Fırsatı değerlendir · kaleci hazır olabilir", effect: "finish" },
        { title: "Bir pas daha ver", description: "Daha net fırsat ara · savunma yetişebilir", effect: "pass" }
      ]
    };
  }
  if (successful && effect === "dribble") {
    return {
      id: "chain-dribble",
      title: "Çalımla savunma çizgisini geçtin",
      description: "Önünde boş alan açıldı; şut çekebilir veya arkadaşını görebilirsin.",
      chainDepth: nextChainDepth,
      choices: [
        { title: "Açılan alandan şut çek", description: "Gol fırsatı · şut riski", effect: "power" },
        { title: "Boş koşuya pas ver", description: "Asist fırsatı · pas araya girebilir", effect: "pass" }
      ]
    };
  }
  if (successful && ["block", "tackle"].includes(effect)) {
    return {
      id: "chain-counter",
      title: "Topu kazandın, kontra fırsatı doğdu",
      description: "Rakip hücumdayken top takımına geçti; şimdi hızlı çıkabilir veya topu koruyabilirsin.",
      chainDepth: nextChainDepth,
      choices: [
        { title: "Hızlı pasla kontraya çık", description: "Rakip hazırlıksız · pas riski var", effect: "pass" },
        { title: "Topu koruyup takımı çıkar", description: "Daha güvenli · tempo düşebilir", effect: "hold" }
      ]
    };
  }
  if (!successful && ["pass", "dribble"].includes(effect)) {
    return {
      id: "chain-turnover",
      title: "Rakip topu kazandı",
      description: "Top kaybının ardından rakip hızla hücuma çıkıyor; takımın savunmaya dönmeli.",
      chainDepth: nextChainDepth,
      choices: role === "Kaleci"
        ? [
          { title: "Öne çıkıp açıyı daralt", description: "Forveti acele ettir · aşırtma riski", effect: "sweep" },
          { title: "Çizgide kalıp şutu bekle", description: "Refleksine güven · köşeye vurabilir", effect: "save" }
        ]
        : [
          { title: "Şut yolunu kapat", description: "Tehlikeyi yavaşlat · pas seçeneği açık kalabilir", effect: "block" },
          { title: "Topa baskı yap", description: "Hemen geri kazan · faul riski", effect: "tackle" }
        ]
    };
  }
  return null;
}
const DEFENSIVE_POSITIONS = new Set(["Kaleci", "Sağ Bek", "Sol Bek", "Stoper"]);
const MIDFIELD_POSITIONS = new Set(["Ön Libero", "Merkez Orta Saha", "Ofansif Orta Saha"]);
const ATTACKING_POSITIONS = new Set(["Sağ Kanat", "Sol Kanat", "Santrafor"]);
const COOLDOWN_ACTIVITIES = new Set(["cafe", "work", "social", "study", "friends"]);
const INJURY_SAFE_ACTIVITIES = new Set(["balanced", "recovery", "cafe", "work", "social", "study", "skills", "friends"]);
const TEAM_NAME_POOL = [
  "Kerem Şahin", "Arda Kılıç", "Emre Demir", "Deniz Kaya", "Caner Aydın",
  "Luca Bianchi", "Marco Romano", "Enzo Costa", "Mateo Silva", "Tiago Ribeiro",
  "Noah Meyer", "Leon Wagner", "Ethan Clarke", "Oscar Jensen", "Leo Martin",
  "Mert Aksoy", "Efe Can", "Berk Yılmaz", "Ozan Kaya", "Ali Demir",
  "Rafael Santos", "Jules Moreau", "Nico Bauer", "David Kowalski", "Ryan Taylor",
  "Milan Petrovic", "Dario Novak", "Pablo Herrera", "Santiago Ruiz", "Felix Andersson"
];
const TRAINING_FOCI = [
  { id: "dribbling", label: "Çalım & hız", stat: "speed", description: "Bire bir ve hızlanma" },
  { id: "passing", label: "Pas & oyun görüşü", stat: "mental", description: "Pas kararları ve oyun okuma" },
  { id: "finishing", label: "Şut & bitiricilik", stat: "skill", description: "Teknik ve gol vuruşu" },
  { id: "physical", label: "Fizik & savunma", stat: "resilience", description: "Müdahale ve fiziksel direnç" }
];
const PLAN_LIBRARY = [
  { id: "balanced", name: "Dengeli hafta", icon: "◷", desc: "Antrenman, dinlenme ve sosyal hayat arasında sağlam bir denge.", effects: ["Yetenek +1", "Form +1", "Yorgunluk +4"], skill: 1, morale: 2, fatigue: 4, money: 0, stress: -1 },
  { id: "training", name: "Çılgın antrenman", icon: "↗", desc: "Ekstra idmanla gelişimini hızlandır; stamina ve direncini tüketip yük biriktir.", effects: ["Yetenek +3", "Yorgunluk +15", "Stamina −10 · Direnç −4"], skill: 3, morale: -1, fatigue: 15, money: 0, stress: 3, injury: 0.012 },
  { id: "recovery", name: "Aktif dinlenme", icon: "⌁", desc: "Antrenman yükünü sıfırla; stamina ve fiziksel direncini toparla.", effects: ["Yorgunluk −12", "Stamina +12", "Direnç +3"], skill: 0, morale: 1, fatigue: -12, money: 0, stress: -3 },
  { id: "cafe", name: "Semt kahvesi", icon: "☕", desc: "Mahalleyle bağ kur, kafanı dağıt. İleride yeni kapılar açılabilir.", effects: ["Moral +5", "Stres −8", "Kelebek etkisi"], skill: 0, morale: 5, fatigue: 1, money: -20, stress: -8, event: "cafe" },
  { id: "work", name: "Esnafta çıraklık", icon: "⌂", desc: "Mahalle esnafına yardım et; harçlık ve güzel bir tanışıklık kazan.", effects: ["Para +₺350", "Uyum +2", "Yorgunluk +5"], skill: 0, morale: 1, fatigue: 5, money: 350, stress: -1, event: "work" },
  { id: "social", name: "Gece kaçamağı & paylaşım", icon: "◎", desc: "Sosyal medya etkileşimi artar; antrenman ve form düşüşünü göze al.", effects: ["Şöhret +6", "Moral +3", "Form düşer"], skill: 0, morale: 3, fatigue: 8, money: -80, stress: 3, fame: 6, risk: "night" },
  { id: "street", name: "İddialı sokak maçı", icon: "⚽", desc: "Mahalle maçında hünerlerini göster; kazanç ve sakatlık riski var.", effects: ["Kazanç şansı", "Yorgunluk +8", "Daha riskli"], skill: 1, morale: 2, fatigue: 8, money: 0, stress: 1, risk: "street" },
  { id: "study", name: "Okul & aile zamanı", icon: "⌂", desc: "Derslerini ve aile bağlarını ihmal etme; stresini hafiflet.", effects: ["Aile/Okul +4", "Stres −6", "Moral +2"], skill: 0, morale: 2, fatigue: -2, money: 0, stress: -6, family: 4 },
  { id: "skills", name: "Teknik bireysel çalışma", icon: "✳", desc: "Mevkine özel teknik idman; yoğun antrenmandan hafif ama fiziksel yükü var.", effects: ["Yetenek +2", "Stamina −5 · Direnç −2"], skill: 2, morale: 0, fatigue: 7, money: 0, stress: 1, injury: 0.004 },
  { id: "friends", name: "Takım arkadaşlarıyla buluş", icon: "♧", desc: "Takım içi uyumunu artır, birlikte daha iyi oyna.", effects: ["Takım uyumu +5", "Moral +2", "Stres −3"], skill: 0, morale: 2, fatigue: 0, money: -30, stress: -3, chem: 5 }
];
function createTeamRoster(teamName, season = 1) {
  const normalized = String(teamName || "Takım").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("tr");
  let seed = 2166136261;
  for (const character of normalized) {
    seed ^= character.charCodeAt(0);
    seed = Math.imul(seed, 16777619);
  }
  const random = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let sample = seed;
    sample = Math.imul(sample ^ (sample >>> 15), sample | 1);
    sample ^= sample + Math.imul(sample ^ (sample >>> 7), sample | 61);
    return ((sample ^ (sample >>> 14)) >>> 0) / 4294967296;
  };
  const pool = [...TEAM_NAME_POOL];
  const positions = ["Kaleci", "Stoper", "Forvet"];
  return positions.map((position, index) => {
    const nameIndex = Math.floor(random() * pool.length);
    const name = pool.splice(nameIndex, 1)[0];
    return {
      name,
      position,
      club: String(teamName || "Takım"),
      bond: 55 + Math.floor(random() * 16),
      season: Math.max(1, Number(season) || 1)
    };
  });
}
  return {
    MATCH_SCENARIOS,
    EXTRA_MATCH_SCENARIOS,
    TEAMMATE_INTERACTION_SCENARIOS,
    LOW_ENERGY_SCENARIOS,
    MAX_RECENT_HIGHLIGHTS,
    ISTANBUL_TEAMS,
    CITY_TEAMS,
    POSITION_ROLES,
    contextualMatchChoices,
    createMatchFollowUp,
    expectedTeammateInteractionCount,
    sampleTeammateInteractionCount,
    DEFENSIVE_POSITIONS,
    MIDFIELD_POSITIONS,
    ATTACKING_POSITIONS,
    COOLDOWN_ACTIVITIES,
    INJURY_SAFE_ACTIVITIES,
    TRAINING_FOCI,
    PLAN_LIBRARY,
    TEAM_NAME_POOL,
    createTeamRoster
  };
});
