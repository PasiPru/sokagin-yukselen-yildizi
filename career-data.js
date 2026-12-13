(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.CareerData = api;
})(globalThis, function () {
  const CAREER_ARCHETYPES = {
    wonderkid: {
      name: "Akademinin Altın Çocuğu",
      story: "10 yaşından beri aynı tesisin kapısından giren, altyapı rekorları ve özel teknik raporla A takıma yükselmiş 17 yaşındaki proje oyuncusu.",
      traits: "Yüksek teknik beklenti · hızlı hücum gelişimi · hatalarda artan medya baskısı"
    },
    "lower-league-warrior": {
      name: "Çamurdan Çıkan İnatçı",
      story: "Sert deplasmanlarda ve zorlu zeminlerde süre alarak TFF 2. Lig'de kendini kanıtlamaya çalışan 17 yaşındaki mücadeleci oyuncu. Maaşı düşük ama rotasyon şansı ve ilk 11 yolu daha kısa.",
      traits: "Düşük maaş · daha fazla forma şansı · savaşçı ruhu · yüksek fiziksel direnç"
    },
    "broken-captain": {
      name: "Kırık Kaptan: Yarım Kalan Hesap",
      story: "16 yaşında kupa yarı finalinin 88. dakikasında ceza sahası girişindeki sert müdahaleyle ön çapraz bağ ve menisküsü yırtılan; 14 aylık tedaviden sonra 17 yaşında son dönüş şansını alan eski altyapı ve genç milli takım kaptanı.",
      traits: "64 OVR · sakatlık öncesi tavan 76 · kilitli 88–92 potansiyel · doktorun yüklenme sınırı"
    }
  };
  const ACHIEVEMENTS = [
    { id: "first-goal", title: "İlk gol", description: "Profesyonel kariyerinde ilk golünü attın.", icon: "⚽" },
    { id: "hundred-matches", title: "100. maç", description: "Kariyerinde 100 resmi maçın tamamladın.", icon: "💯" },
    { id: "derby-hattrick", title: "Derbi hat-trick", description: "Derbi maçında üç gol attın.", icon: "🔥" },
    { id: "return-to-roots", title: "Mahalleye dönüş", description: "Futbolculuk yolculuğunu başladığın yere geri taşıdın.", icon: "🏠" }
  ];
  return { CAREER_ARCHETYPES, ACHIEVEMENTS };
});
