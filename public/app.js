"use strict";

const POSITIONS = [
  "Santrafor", "Kaleci", "Sağ Bek", "Sol Bek", "Stoper",
  "Ön Libero", "Merkez Orta Saha", "Ofansif Orta Saha", "Sağ Kanat", "Sol Kanat"
];
const REGION_LOCATIONS = {
  turkey: [
    { city: "İstanbul", country: "Türkiye", neighborhoods: ["Bağcılar", "Esenyurt", "Gültepe", "Kadıköy · Moda", "Fatih · Çarşamba", "Güngören", "Üsküdar"], surface: "Yoğun şehir dokusu ve scout rekabeti", surfaceType: "asphalt" },
    { city: "Ankara", country: "Türkiye", neighborhoods: ["Keçiören", "Mamak", "Çankaya", "Yenimahalle"], surface: "Sert iklim ve tozlu mahalle sahaları", surfaceType: "dust" },
    { city: "İzmir", country: "Türkiye", neighborhoods: ["Tınaztepe", "Tepecik", "Bornova", "Buca", "Karşıyaka"], surface: "Ege futbol kültürü ve sahil mahalleleri", surfaceType: "asphalt" },
    { city: "Bursa", country: "Türkiye", neighborhoods: ["Osmangazi", "Nilüfer", "Yıldırım", "İnegöl"], surface: "Sanayi mahalleleri ve ateşli semt kültürü", surfaceType: "asphalt" },
    { city: "Adana", country: "Türkiye", neighborhoods: ["Seyhan", "Çukurova", "Yüreğir", "Kiremithane"], surface: "Çukurova sıcağı ve beton saha kültürü", surfaceType: "dust" },
    { city: "Trabzon", country: "Türkiye", neighborhoods: ["Ortahisar", "Akçaabat", "Yomra", "Of"], surface: "Karadeniz yokuşları ve yağışlı saha", surfaceType: "mud" },
    { city: "Antalya", country: "Türkiye", neighborhoods: ["Muratpaşa", "Konyaaltı", "Kepez", "Manavgat"], surface: "Sıcak hava ve açık semt sahaları", surfaceType: "school" },
    { city: "Gaziantep", country: "Türkiye", neighborhoods: ["Şahinbey", "Şehitkamil", "Oğuzeli"], surface: "Anadolu futbol ekolü ve sert zemin", surfaceType: "dust" },
    { city: "Eskişehir", country: "Türkiye", neighborhoods: ["Odunpazarı", "Tepebaşı", "Çarşı"], surface: "Soğuk hava ve mahalle sahaları", surfaceType: "school" },
    { city: "Samsun", country: "Türkiye", neighborhoods: ["İlkadım", "Atakum", "Canik"], surface: "Rüzgârlı kıyı sahaları ve köklü futbol kültürü", surfaceType: "mud" },
    { city: "Aydın", country: "Türkiye", neighborhoods: ["Efeler", "Çeştepe", "Söke", "Germencik"], surface: "Zeytinlikler arasında kasaba sahaları", surfaceType: "dust" },
    { city: "Nazilli", country: "Türkiye", neighborhoods: ["Merkez", "İsabeyli", "Sümer"], surface: "Samimi Ege kasabası ve açık saha", surfaceType: "dust" }
  ],
  asia: [
    { city: "Tokyo", country: "Japonya", neighborhoods: ["Shibuya", "Suginami", "Setagaya"], surface: "Gökdelenler arasında sıkışık beton saha", surfaceType: "asphalt" },
    { city: "Seul", country: "Güney Kore", neighborhoods: ["Mapo-gu", "Gangseo-gu", "Songpa"], surface: "Metro yanı beton saha", surfaceType: "school" },
    { city: "Almatı", country: "Kazakistan", neighborhoods: ["Alatau", "Auezov", "Medeu"], surface: "Sert beton saha ve değişken hava", surfaceType: "mud" },
    { city: "Mumbai", country: "Hindistan", neighborhoods: ["Dharavi", "Bandra", "Andheri"], surface: "Kalabalık mahalle arası sert zemin", surfaceType: "dust" }
  ],
  europe: [
    { city: "Paris", country: "Fransa", neighborhoods: ["Saint-Denis", "Belleville", "Aubervilliers"], surface: "Demir kafesli cage saha", surfaceType: "asphalt" },
    { city: "Londra", country: "Birleşik Krallık", neighborhoods: ["Hackney", "Southwark", "Brixton"], surface: "Beton toplu konut arası saha", surfaceType: "mud" },
    { city: "Amsterdam", country: "Hollanda", neighborhoods: ["Noord", "Zuidoost", "Oost"], surface: "Kanal kenarı küçük halı saha", surfaceType: "school" },
    { city: "Berlin", country: "Almanya", neighborhoods: ["Kreuzberg", "Neukölln", "Wedding"], surface: "Kafes saha ve soğuk sentetik zemin", surfaceType: "mud" }
  ]
};
const STREET_SURFACES = {
  asphalt: {
    label: "Asfalt & Beton Kafesler", matchSurface: "Sert asfalt / beton zemin",
    description: "Dar sokaklar, okul asfaltı ve demir kafesli sahalar.",
    effects: "Çeviklik +2 · Teknik +2 · Sakatlık riski %20 artar",
    skill: 2, speed: 2, energy: 0, fatigue: 0, matchBonus: 0, injuryMultiplier: 1.2
  },
  dust: {
    label: "Tozlu Toprak Tarlalar", matchSurface: "Tozlu, sekmesi düzensiz toprak",
    description: "Taş kale direkleri ve topun yön değiştirdiği toprak saha.",
    effects: "Dayanıklılık +5 · Mücadele avantajı",
    skill: 0, speed: 0, energy: 5, fatigue: -2, matchBonus: 0.01, injuryMultiplier: 1
  },
  mud: {
    label: "Çamurlu Banliyö Sahaları", matchSurface: "Islak, çamurlu zemin",
    description: "Yağmur, balçık ve kayarak mücadele gerektiren antrenmanlar.",
    effects: "Dayanıklılık +3 · Mücadele avantajı · Sakatlık riski %10 artar",
    skill: 0, speed: 0, energy: 3, fatigue: -1, matchBonus: 0.015, injuryMultiplier: 1.1
  },
  school: {
    label: "Okul Bahçesi / Beton Arası", matchSurface: "Dengeli okul bahçesi zemini",
    description: "Fileleri yırtık kalelerle klasik, dengeli mahalle futbolu.",
    effects: "Dengeli başlangıç · Ek özellik etkisi yok",
    skill: 0, speed: 0, energy: 0, fatigue: 0, matchBonus: 0, injuryMultiplier: 1
  }
};
const REGION_PROFILES = {
  turkey: { name: "Türkiye", culture: "Mahalle esnafı, semt büyükleri ve amatör kulüp seçmeleri", streetGroups: ["semt takımı", "mahalle ekibi"], rules: ["İlk golü atan kazanır", "İki taş kale; auta giden topu saha kenarı belirler"] },
  asia: { name: "Asya", culture: "Okul çıkışı buluşmaları, metro altı sahaları ve yerel akademi scoutları", streetGroups: ["okul takımı", "mahalle ekibi"], rules: ["İlk golü atan kazanır", "Üç pas yapmadan şut yok"] },
  europe: { name: "Avrupa", culture: "Banliyö kafes sahaları, yerel futbol grupları ve kulüp akademisi scoutları", streetGroups: ["kafes saha ekibi", "yerel sokak takımı"], rules: ["Kafes saha: top dışarı çıkmaz", "İlk golü atan kazanır"] }
};
const PROFESSIONAL_CLUBS = {
  İstanbul: ["Galatasaray", "Fenerbahçe", "Beşiktaş", "Başakşehir", "Kasımpaşa"],
  Ankara: ["Gençlerbirliği", "Ankaragücü", "Keçiörengücü"],
  İzmir: ["Göztepe", "Altay", "Karşıyaka"],
  Bursa: ["Bursaspor"],
  Adana: ["Adanaspor", "Adana Demirspor"],
  Trabzon: ["Trabzonspor"],
  Antalya: ["Antalyaspor"],
  Gaziantep: ["Gaziantep FK"],
  Eskişehir: ["Eskişehirspor"],
  Samsun: ["Samsunspor"],
  Aydın: ["Nazillispor", "Aydınspor 1923"],
  Nazilli: ["Nazillispor"],
  Tokyo: ["FC Tokyo", "Tokyo Verdy", "Kawasaki Frontale"],
  Seul: ["FC Seoul", "Suwon FC", "Incheon United"],
  Almatı: ["Kairat Almaty"],
  Mumbai: ["Mumbai City FC"],
  Paris: ["Paris FC", "Paris Saint-Germain"],
  Londra: ["Arsenal", "Chelsea", "Tottenham Hotspur", "Fulham"],
  Amsterdam: ["Ajax", "FC Utrecht"],
  Berlin: ["Hertha BSC", "Union Berlin"]
};
const CLUB_LEAGUE_DATA = {
  "Türkiye": {
    region: "turkey", divisions: [
      { tier: 4, name: "Trendyol Süper Lig", cities: {
        Antalya: ["Alanyaspor"], Diyarbakır: ["Amed SK"], İstanbul: ["Beşiktaş", "Eyüpspor", "Fenerbahçe", "Galatasaray", "İstanbul Başakşehir", "Kasımpaşa"],
        Rize: ["Çaykur Rizespor"], Çorum: ["Çorum FK"], Erzurum: ["Erzurumspor FK"], Gaziantep: ["Gaziantep FK"],
        Ankara: ["Gençlerbirliği"], İzmir: ["Göztepe"], Kocaeli: ["Kocaelispor"], Konya: ["Konyaspor"],
        Samsun: ["Samsunspor"], Trabzon: ["Trabzonspor"]
      }},
      { tier: 3, name: "Trendyol 1. Lig", cities: {
        Ankara: ["Ankara Keçiörengücü"], Antalya: ["Antalyaspor"], Bandırma: ["Bandırmaspor"], Batman: ["Batman Petrolspor"],
        Bodrum: ["Bodrum FK"], Bolu: ["Boluspor"], Bursa: ["Bursaspor"], İstanbul: ["Esenler Erokspor", "Fatih Karagümrük", "İstanbulspor", "Pendikspor", "Sarıyer", "Ümraniyespor"],
        Iğdır: ["Iğdır FK"], Kayseri: ["Kayserispor"], Manisa: ["Manisa FK"], Mardin: ["Mardin 1969 Spor"],
        Muğla: ["Muğlaspor"], Sivas: ["Sivasspor"], Van: ["Vanspor FK"]
      }},
      { tier: 2, name: "Nesine 2. Lig", groups: [
        { name: "Beyaz Grup", teams: [
          ["68 Aksaray Belediyespor", "Aksaray"], ["Adana Demirspor", "Adana"], ["Aliağa FK", "Aliağa"],
          ["Ankaraspor", "Ankara"], ["Arnavutköy Belediyespor", "Arnavutköy"], ["Çorluspor 1947", "Çorlu"],
          ["Elazığspor", "Elazığ"], ["Erbaaspor", "Erbaa"], ["GMG Kastamonuspor", "Kastamonu"],
          ["Güzide Gebzespor", "Gebze"], ["Hatayspor", "Hatay"], ["Isparta 32 Spor", "Isparta"],
          ["İnegöl Kafkasspor", "İnegöl"], ["Menemen FK", "Menemen"], ["Muş Spor Kulübü", "Muş"],
          ["Sebat Gençlik Spor", "Akçaabat"], ["Somaspor", "Soma"], ["Şanlıurfaspor", "Şanlıurfa"]
        ]},
        { name: "Kırmızı Grup", teams: [
          ["12 Bingölspor", "Bingöl"], ["1461 Trabzon FK", "Trabzon"], ["24 Erzincanspor", "Erzincan"],
          ["52 Orduspor FK", "Ordu"], ["Adana 01 FK", "Adana"], ["Ankara Demirspor", "Ankara"],
          ["Beyoğlu Yeni Çarşı FK", "İstanbul"], ["Fethiyespor", "Fethiye"], ["İnegölspor", "İnegöl"],
          ["İskenderunspor", "İskenderun"], ["Kahramanmaraş İstiklal Spor", "Kahramanmaraş"],
          ["Karacabey Belediyespor", "Karacabey"], ["Kırklarelispor", "Kırklareli"], ["Kütahyaspor", "Kütahya"],
          ["MKE Ankaragücü", "Ankara"], ["Serik Belediyespor", "Serik"]
        ], withdrawn: [["Altınordu", "İzmir"]]}
      ]}
    ]
  },
  "İngiltere": {
    region: "europe", divisions: [
      { tier: 4, name: "Premier League", cities: {
        London: ["Arsenal", "Chelsea", "Tottenham Hotspur", "Crystal Palace", "Fulham", "Brentford"], Manchester: ["Manchester City", "Manchester United"],
        Liverpool: ["Liverpool", "Everton"], Birmingham: ["Aston Villa"], "Newcastle upon Tyne": ["Newcastle United"], Brighton: ["Brighton & Hove Albion"],
        Nottingham: ["Nottingham Forest"], Bournemouth: ["AFC Bournemouth"], Coventry: ["Coventry City"], Hull: ["Hull City"], Ipswich: ["Ipswich Town"],
        Leeds: ["Leeds United"], Sunderland: ["Sunderland"]
      }},
      { tier: 3, name: "EFL Championship", cities: {
        Birmingham: ["Birmingham City"], Blackburn: ["Blackburn Rovers"], Bolton: ["Bolton Wanderers"], Bristol: ["Bristol City"], Burnley: ["Burnley"],
        Cardiff: ["Cardiff City"], London: ["Charlton Athletic", "Millwall", "Queens Park Rangers", "West Ham United"], Derby: ["Derby County"],
        Lincoln: ["Lincoln City"], Middlesbrough: ["Middlesbrough"], Norwich: ["Norwich City"], Portsmouth: ["Portsmouth"], Preston: ["Preston North End"],
        Sheffield: ["Sheffield United"], Southampton: ["Southampton"], "Stoke-on-Trent": ["Stoke City"], Swansea: ["Swansea City"], Watford: ["Watford"],
        "West Bromwich": ["West Bromwich Albion"], Wolverhampton: ["Wolverhampton Wanderers"], Wrexham: ["Wrexham"]
      }},
      { tier: 2, name: "EFL League One", cities: {} }
    ]
  },
  "İspanya": {
    region: "europe", divisions: [
      { tier: 4, name: "La Liga", cities: {
        Bilbao: ["Athletic Bilbao"], Madrid: ["Atlético Madrid", "CA Osasuna", "Rayo Vallecano", "Real Madrid", "Getafe CF"],
        Vigo: ["Celta Vigo"], "Vitoria-Gasteiz": ["Deportivo Alavés"], Coruña: ["Deportivo La Coruña"], Elche: ["Elche CF"],
        Barselona: ["Espanyol", "FC Barcelona"], Málaga: ["Málaga CF"], Santander: ["Racing Santander"], Sevilla: ["Real Betis", "Sevilla FC"],
        Valencia: ["Levante UD", "Valencia CF"], "San Sebastián": ["Real Sociedad"], Villarreal: ["Villarreal CF"]
      }},
      { tier: 3, name: "Segunda División", cities: {
        Ceuta: ["AD Ceuta FC"], Albacete: ["Albacete BP"], Burgos: ["Burgos CF"], Cádiz: ["Cádiz CF"], Castellón: ["CD Castellón"],
        Elda: ["CD Eldense"], Leganés: ["CD Leganés"], Tenerife: ["CD Tenerife"], Sabadell: ["CE Sabadell"], Vigo: ["Celta Fortuna (Celta Vigo B)"],
        Córdoba: ["Córdoba CF"], Andorra: ["FC Andorra"], Girona: ["Girona FC"], Granada: ["Granada CF"], Palma: ["RCD Mallorca"],
        Oviedo: ["Real Oviedo"], "San Sebastián": ["Real Sociedad B"], Valladolid: ["Real Valladolid"], Eibar: ["SD Eibar"],
        Gijón: ["Sporting Gijón"], Almería: ["UD Almería"], "Las Palmas": ["UD Las Palmas"]
      }},
      { tier: 2, name: "Primera Federación", cities: {} }
    ]
  },
  "İtalya": {
    region: "europe", divisions: [
      { tier: 4, name: "Serie A", cities: {
        Milano: ["AC Milan", "Inter Milan"], Roma: ["AS Roma", "Lazio"], Bergamo: ["Atalanta"], Bologna: ["Bologna"],
        Cagliari: ["Cagliari"], Como: ["Como"], Firenze: ["Fiorentina"], Frosinone: ["Frosinone"], Genova: ["Genoa"],
        Torino: ["Juventus", "Torino"], Napoli: ["Napoli"], Parma: ["Parma"], Sassuolo: ["Sassuolo"], Lecce: ["Lecce"],
        Monza: ["Monza"], Udine: ["Udinese"], Venezia: ["Venezia"]
      }},
      { tier: 3, name: "Serie B", cities: {
        Arezzo: ["Arezzo"], Ascoli: ["Ascoli"], Avellino: ["Avellino"], Benevento: ["Benevento"], Carrara: ["Carrarese"],
        Catanzaro: ["Catanzaro"], Cesena: ["Cesena"], Cremona: ["Cremonese"], Empoli: ["Empoli"], Verona: ["Hellas Verona"],
        "Castellammare di Stabia": ["Juve Stabia"], Mantova: ["Mantova"], Modena: ["Modena"], Padova: ["Padova"],
        Palermo: ["Palermo"], Pisa: ["Pisa"], Genova: ["Sampdoria"], Bolzano: ["Südtirol"], Vicenza: ["Vicenza"], "La Spezia": ["Virtus Entella"]
      }},
      { tier: 2, name: "Serie C", cities: {} }
    ]
  },
  "Almanya": {
    region: "europe", divisions: [
      { tier: 4, name: "Bundesliga", cities: {
        Köln: ["1. FC Köln"], Leverkusen: ["Bayer Leverkusen"], München: ["Bayern Münih"], Dortmund: ["Borussia Dortmund"],
        Mönchengladbach: ["Borussia Mönchengladbach"], Frankfurt: ["Eintracht Frankfurt"], Augsburg: ["FC Augsburg"],
        Hamburg: ["Hamburger SV"], Mainz: ["Mainz 05"], Leipzig: ["RB Leipzig"], Freiburg: ["SC Freiburg"],
        Paderborn: ["SC Paderborn 07"], Gelsenkirchen: ["Schalke 04"], Spiesen: ["SV Elversberg"], Sinsheim: ["TSG Hoffenheim"],
        Berlin: ["Union Berlin"], Stuttgart: ["VfB Stuttgart"], Bremen: ["Werder Bremen"]
      }},
      { tier: 3, name: "2. Bundesliga", cities: {
        Heidenheim: ["1. FC Heidenheim"], Kaiserslautern: ["1. FC Kaiserslautern"], Magdeburg: ["1. FC Magdeburg"],
        Nürnberg: ["1. FC Nürnberg"], Bielefeld: ["Arminia Bielefeld"], Dresden: ["Dynamo Dresden"],
        Braunschweig: ["Eintracht Braunschweig"], Cottbus: ["Energie Cottbus"], Hamburg: ["FC St. Pauli"],
        Fürth: ["Greuther Fürth"], Hannover: ["Hannover 96"], Berlin: ["Hertha BSC"], Kiel: ["Holstein Kiel"],
        Karlsruhe: ["Karlsruher SC"], Darmstadt: ["SV Darmstadt 98"], Bochum: ["VfL Bochum"], Osnabrück: ["VfL Osnabrück"], Wolfsburg: ["VfL Wolfsburg"]
      }},
      { tier: 2, name: "3. Liga", cities: {} }
    ]
  },
  "Fransa": {
    region: "europe", divisions: [
      { tier: 4, name: "Ligue 1", cities: {
        Auxerre: ["AJ Auxerre"], Angers: ["Angers SCO"], Monaco: ["AS Monaco"], Troyes: ["ESTAC Troyes"], Lorient: ["FC Lorient"],
        "Le Havre": ["Le Havre AC"], "Le Mans": ["Le Mans FC"], Lille: ["Lille OSC"], Nice: ["OGC Nice"],
        Marseille: ["Olympique de Marseille"], Lyon: ["Olympique Lyonnais"], Paris: ["Paris FC", "Paris Saint-Germain"],
        Lens: ["RC Lens"], Strasbourg: ["RC Strasbourg"], Brest: ["Stade Brestois"], Rennes: ["Stade Rennais"], Toulouse: ["Toulouse FC"]
      }},
      { tier: 3, name: "Ligue 2", cities: {
        Nancy: ["AS Nancy-Lorraine"], "Saint-Étienne": ["AS Saint-Étienne"], Clermont: ["Clermont Foot"], Dijon: ["Dijon FCO"],
        Guingamp: ["EA Guingamp"], Annecy: ["FC Annecy"], Metz: ["FC Metz"], Nantes: ["FC Nantes"], Sochaux: ["FC Sochaux"],
        Grenoble: ["Grenoble Foot 38"], Pau: ["Pau FC"], "Saint-Ouen": ["Red Star FC"], Rodez: ["Rodez AF"], Reims: ["Stade de Reims"],
        Laval: ["Stade Lavallois"], Boulogne: ["US Boulogne"], Dunkerque: ["USL Dunkerque"], Montpellier: ["Montpellier HSC"]
      }},
      { tier: 2, name: "Championnat National", cities: {} }
    ]
  },
  "Hollanda": {
    region: "europe", divisions: [
      { tier: 4, name: "Eredivisie", cities: {
        Amsterdam: ["Ajax", "AZ"], Arnhem: ["Vitesse"], Eindhoven: ["PSV"],
        Enschede: ["FC Twente"], Utrecht: ["FC Utrecht"], Alkmaar: ["AZ Alkmaar"],
        Nijmegen: ["NEC Nijmegen"], Groningen: ["FC Groningen"], Zwolle: ["PEC Zwolle"],
        Rotterdam: ["Feyenoord", "Sparta Rotterdam"], Breda: ["NAC Breda"],
        Tilburg: ["Willem II"], Heerenveen: ["SC Heerenveen"], "Deventer": ["Go Ahead Eagles"]
      }},
      { tier: 3, name: "Eerste Divisie", cities: {
        Volendam: ["FC Volendam"], Delft: ["ADO Den Haag"], Maastricht: ["MVV Maastricht"],
        Breda: ["NAC Breda"], Deventer: ["Go Ahead Eagles"], Almere: ["Almere City"],
        "Den Bosch": ["FC Den Bosch"], Eindhoven: ["Jong PSV"], Amsterdam: ["Jong Ajax"]
      }},
      { tier: 2, name: "Tweede Divisie", cities: {} }
    ]
  },
  "Portekiz": {
    region: "europe", divisions: [
      { tier: 4, name: "Primeira Liga", cities: {
        Lizbon: ["Sporting CP", "Benfica"], Porto: ["FC Porto"],
        Braga: ["SC Braga"], Guimarães: ["Vitória Guimarães"], Faro: ["SC Farense"],
        Aveiro: ["SC Beira-Mar"], Funchal: ["Maritimo"], Amadora: ["Estrela da Amadora"],
        "Vila Nova": ["Gil Vicente"], Alverca: ["FC Alverca"]
      }},
      { tier: 3, name: "Liga Portugal 2", cities: {
        Coimbra: ["Académica"], Setúbal: ["Vitória Setúbal"], Covilhã: ["SC Covilhã"],
        Barreiro: ["Barreirense"], Tavira: ["SC Olhanense"], Braga: ["SC Braga B"]
      }},
      { tier: 2, name: "Campeonato Nacional", cities: {} }
    ]
  }
};
const REGIONAL_ACADEMY_TEAMS_BY_COUNTRY = {
  "Türkiye": [
    ["Aydın Yıldızspor", "Aydın"], ["İncirliova Belediyespor", "İncirliova"], ["Sökespor", "Söke"],
    ["Kuşadasıspor", "Kuşadası"], ["Nazillispor U17", "Nazilli"], ["Altınordu U17", "İzmir"],
    ["Bucaspor 1928 U17", "İzmir"], ["Menemen FK U17", "Menemen"], ["Manisa FK U17", "Manisa"],
    ["İzmir Çoruhlu FK", "İzmir"], ["Maltepespor", "İstanbul"], ["Vefa Spor", "İstanbul"],
    ["Bağcılar SK", "İstanbul"], ["Alibeyköyspor", "İstanbul"], ["Beyoğlu Yeni Çarşı U17", "İstanbul"],
    ["Silivrispor U17", "Silivri"], ["Sarıyer U17", "İstanbul"], ["İznikspor", "İznik"],
    ["Kestel Çilekspor", "Kestel"], ["Gölcükspor", "Gölcük"], ["Darıca Gençlerbirliği", "Darıca"],
    ["Keçiören Belediyesi Bağlumspor", "Ankara"], ["Çankırı FK", "Çankırı"], ["Eskişehir Demirspor", "Eskişehir"],
    ["Fatsa Belediyespor U17", "Fatsa"], ["Çarşambaspor", "Çarşamba"], ["Manavgat Belediyespor", "Manavgat"],
    ["Korkuteli Belediyespor", "Korkuteli"], ["Onikişubat SK", "Kahramanmaraş"]
  ],
  "İngiltere": [
    ["Millwall U17", "London"], ["QPR U17", "London"], ["Luton Town U17", "Luton"],
    ["Plymouth Argyle U17", "Plymouth"], ["Dulwich Hamlet", "London"], ["Salford City U17", "Salford"]
  ],
  "İspanya": [
    ["Rayo Vallecano U17", "Madrid"], ["Getafe U17", "Getafe"], ["Leganés U17", "Leganés"],
    ["Málaga U17", "Málaga"], ["Deportivo La Coruña U17", "La Coruña"]
  ],
  "İtalya": [
    ["Palermo U17", "Palermo"], ["Bari U17", "Bari"], ["Brescia U17", "Brescia"],
    ["Juve Stabia U17", "Castellammare di Stabia"], ["Cesena U17", "Cesena"]
  ],
  "Almanya": [
    ["St. Pauli U17", "Hamburg"], ["Bochum U17", "Bochum"], ["Kaiserslautern U17", "Kaiserslautern"],
    ["Nürnberg U17", "Nürnberg"], ["Preußen Münster U17", "Münster"]
  ],
  "Fransa": [
    ["Paris FC U17", "Paris"], ["Red Star FC U17", "Saint-Ouen"], ["Caen U17", "Caen"],
    ["Auxerre U17", "Auxerre"], ["Le Havre U17", "Le Havre"]
  ]
};
const ELITE_YOUTH_TEAMS_BY_COUNTRY = {
  "Türkiye": {
    U19: [
      ["Galatasaray U19", "İstanbul"], ["Fenerbahçe U19", "İstanbul"], ["Beşiktaş U19", "İstanbul"],
      ["Başakşehir U19", "İstanbul"], ["Kasımpaşa U19", "İstanbul"], ["Eyüpspor U19", "İstanbul"],
      ["İstanbulspor U19", "İstanbul"], ["Fatih Karagümrük U19", "İstanbul"], ["Trabzonspor U19", "Trabzon"],
      ["Bursaspor U19", "Bursa"], ["Samsunspor U19", "Samsun"], ["Konyaspor U19", "Konya"],
      ["Antalyaspor U19", "Antalya"], ["Alanyaspor U19", "Alanya"], ["Göztepe U19", "İzmir"],
      ["Gençlerbirliği U19", "Ankara"], ["Sivasspor U19", "Sivas"], ["Adana Demirspor U19", "Adana"]
    ]
  },
  "İngiltere": {
    U21: [
      ["Manchester City U21", "Manchester"], ["Arsenal U21", "London"], ["Chelsea U21", "London"],
      ["Liverpool U21", "Liverpool"], ["Manchester United U21", "Manchester"], ["Tottenham Hotspur U21", "London"],
      ["Brighton U21", "Brighton"], ["West Ham United U21", "London"]
    ]
  },
  "İspanya": {
    U21: [
      ["Real Madrid Castilla U21", "Madrid"], ["Barcelona Atlètic U21", "Barcelona"],
      ["Real Sociedad B U21", "San Sebastián"], ["Villarreal B U21", "Villarreal"],
      ["Athletic Bilbao B (Bilbao Athletic) U21", "Bilbao"], ["Valencia Mestalla U21", "Valencia"]
    ]
  },
  "İtalya": {
    U19: [
      ["Inter Primavera U19", "Milano"], ["AC Milan Primavera U19", "Milano"],
      ["AS Roma Primavera U19", "Roma"], ["Fiorentina Primavera U19", "Firenze"],
      ["Torino Primavera U19", "Torino"]
    ],
    U21: [
      ["Milan Futuro U21", "Milano"], ["Juventus Next Gen U21", "Torino"], ["Atalanta U23", "Bergamo"]
    ]
  },
  "Almanya": {
    U19: [
      ["Borussia Dortmund U19", "Dortmund"], ["Bayern Munich U19", "München"],
      ["Bayer Leverkusen U19", "Leverkusen"], ["St. Pauli U19", "Hamburg"], ["Bochum U19", "Bochum"],
      ["Kaiserslautern U19", "Kaiserslautern"], ["Nürnberg U19", "Nürnberg"], ["Preußen Münster U19", "Münster"]
    ],
    U21: [
      ["Borussia Dortmund II U21", "Dortmund"], ["Bayern Munich II U21", "München"],
      ["VfB Stuttgart II U21", "Stuttgart"], ["Schalke 04 II U21", "Gelsenkirchen"],
      ["Hertha Berlin II U21", "Berlin"]
    ]
  },
  "Fransa": {
    U19: [
      ["PSG U19", "Paris"], ["Olympique Lyonnais U19", "Lyon"], ["AS Monaco U19", "Monaco"],
      ["Stade Rennais B U19", "Rennes"], ["Lille OSC B U19", "Lille"],
      ["Olympique de Marseille B U19", "Marseille"]
    ],
    U21: [["Olympique Lyonnais B U21", "Lyon"]]
  }
};
const LEAGUE_FORMAT_DATA = {
  "Türkiye": [
    { tier: 4, name: "Trendyol Süper Lig", teams: 18, rounds: 34, promoted: 0, relegated: 3 },
    { tier: 3, name: "Trendyol 1. Lig", teams: 20, rounds: 38, promoted: 3, relegated: 4 },
    { tier: 2, name: "Nesine 2. Lig / 3. Lig", teams: 54, rounds: 34, promoted: 6, relegated: 12 },
    { tier: 1, name: "Nesine 3. Lig", teams: 54, rounds: 34, promoted: 6, relegated: 12 }
  ],
  "İngiltere": [
    { tier: 4, name: "Premier League", teams: 20, rounds: 38, promoted: 0, relegated: 3 },
    { tier: 3, name: "EFL Championship", teams: 24, rounds: 46, promoted: 3, relegated: 3 },
    { tier: 2, name: "EFL League One", teams: 24, rounds: 46, promoted: 3, relegated: 4 },
    { tier: 1, name: "EFL League Two", teams: 24, rounds: 46, promoted: 4, relegated: 2 }
  ],
  "İspanya": [
    { tier: 4, name: "La Liga", teams: 20, rounds: 38, promoted: 0, relegated: 3 },
    { tier: 3, name: "Segunda División", teams: 22, rounds: 42, promoted: 3, relegated: 4 },
    { tier: 2, name: "Primera Federación", teams: 40, rounds: 38, promoted: 4, relegated: 10 },
    { tier: 1, name: "Segunda Federación", teams: 40, rounds: 38, promoted: 4, relegated: 10 }
  ],
  "İtalya": [
    { tier: 4, name: "Serie A", teams: 20, rounds: 38, promoted: 0, relegated: 3 },
    { tier: 3, name: "Serie B", teams: 20, rounds: 38, promoted: 3, relegated: 3 },
    { tier: 2, name: "Serie C", teams: 60, rounds: 38, promoted: 4, relegated: 4 },
    { tier: 1, name: "Serie D", teams: 54, rounds: 38, promoted: 4, relegated: 4 }
  ],
  "Almanya": [
    { tier: 4, name: "Bundesliga", teams: 18, rounds: 34, promoted: 0, relegated: 3 },
    { tier: 3, name: "2. Bundesliga", teams: 18, rounds: 34, promoted: 3, relegated: 3 },
    { tier: 2, name: "3. Liga", teams: 20, rounds: 38, promoted: 3, relegated: 4 },
    { tier: 1, name: "Regionalliga", teams: 18, rounds: 34, promoted: 2, relegated: 4 }
  ],
  "Fransa": [
    { tier: 4, name: "Ligue 1", teams: 18, rounds: 34, promoted: 0, relegated: 3 },
    { tier: 3, name: "Ligue 2", teams: 18, rounds: 34, promoted: 3, relegated: 3 },
    { tier: 2, name: "Championnat National", teams: 18, rounds: 34, promoted: 3, relegated: 3 },
    { tier: 1, name: "National 1", teams: 18, rounds: 34, promoted: 3, relegated: 3 }
  ],
  "Hollanda": [
    { tier: 4, name: "Eredivisie", teams: 18, rounds: 34, promoted: 0, relegated: 3 },
    { tier: 3, name: "Eerste Divisie", teams: 20, rounds: 38, promoted: 3, relegated: 2 },
    { tier: 2, name: "Tweede Divisie", teams: 18, rounds: 34, promoted: 2, relegated: 2 },
    { tier: 1, name: "Topklasse", teams: 18, rounds: 34, promoted: 2, relegated: 2 }
  ],
  "Portekiz": [
    { tier: 4, name: "Primeira Liga", teams: 18, rounds: 34, promoted: 0, relegated: 3 },
    { tier: 3, name: "Liga Portugal 2", teams: 18, rounds: 34, promoted: 3, relegated: 3 },
    { tier: 2, name: "Campeonato Nacional", teams: 18, rounds: 34, promoted: 3, relegated: 3 },
    { tier: 1, name: "Liga 3", teams: 20, rounds: 38, promoted: 3, relegated: 3 }
  ]
};
const EXPANDED_ACADEMY_ROSTERS = {
  "Türkiye": {
    regional: [
      "Beşiktaş","Fenerbahçe","Galatasaray","İstanbul Başakşehir","Kasımpaşa","Eyüpspor","Fatih Karagümrük","İstanbulspor","Pendikspor","Ümraniyespor","Esenler Erokspor","Sarıyer","Bursaspor","Kocaelispor","Sakaryaspor","Altınordu","Göztepe","Karşıyaka","Bucaspor 1928","Trabzonspor","Samsunspor","Gençlerbirliği","Ankaragücü","Konyaspor","Antalyaspor","Alanyaspor","Adana Demirspor","Gaziantep FK"
    ].map(name => [name + " U16", ""])
  },
  "İngiltere": {
    regional: ["Blackpool","Bradford City","Burton Albion","Carlisle United","Chesterfield","Crewe Alexandra","Doncaster Rovers","Lincoln City","Mansfield Town","Notts County","Port Vale","Rotherham United","Wrexham","AFC Wimbledon","Bristol Rovers","Cambridge United","Colchester United","Exeter City","Leyton Orient","Luton Town","Northampton Town","Oxford United","Peterborough United","Plymouth Argyle","Portsmouth","Swindon Town","Wycombe Wanderers"].map(name => [name + " U17", ""])
  },
  "İspanya": {
    regional: ["Real Madrid Juvenil B","FC Barcelona Juvenil B","Atlético Madrid Juvenil B","Athletic Bilbao Juvenil B","Real Sociedad B","Valencia Juvenil B","Villarreal Juvenil B","Sevilla Juvenil B","Real Betis Juvenil B","Espanyol B","Celta Vigo B","Deportivo La Coruña B"].map(name => [name, ""])
  },
  "İtalya": {
    U19: ["Bologna","Juventus","Torino","Parma","Sassuolo","AC Milan","Inter","Atalanta","Napoli","AS Roma","Lazio","Fiorentina","Empoli","Lecce","Palermo","Cagliari","Udinese","Genoa"].map(name => [name + " U19", ""]),
    U21: ["Juventus Next Gen","Milan Futuro","Atalanta U23","Torino B","Roma B","Napoli B"].map(name => [name, ""])
  },
  "Almanya": {
    U19: ["Bayern Münih","Borussia Dortmund","Bayer Leverkusen","RB Leipzig","VfB Stuttgart","Eintracht Frankfurt","Schalke 04","Hertha Berlin","Borussia Mönchengladbach","SC Freiburg","VfL Wolfsburg","Werder Bremen","1. FC Köln","Hamburger SV","Mainz 05","FC Augsburg","VfL Bochum","FC Nürnberg"].map(name => [name + " U19", ""]),
    U21: ["Borussia Dortmund II","Bayern Münih II","VfB Stuttgart II","Schalke 04 II","Hertha Berlin II","Nürnberg II","Bochum II"].map(name => [name, ""])
  },
  "Fransa": {
    U19: ["Paris Saint-Germain","Olympique Lyonnais","AS Monaco","Olympique Marseille","Stade Rennais","RC Lens","Lille OSC","FC Nantes","Toulouse FC","OGC Nice","AJ Auxerre","Montpellier HSC","RC Strasbourg","Stade de Reims","AS Saint-Étienne","FC Metz","Le Havre AC","Angers SCO","Stade Brestois","FC Lorient","EA Guingamp","Paris FC","FC Sochaux","Troyes AC"].map(name => [name + " U19", ""]),
    U21: ["Olympique Lyonnais B","Paris FC B","AS Monaco B","Rennes B","Lens B","Nantes B"].map(name => [name, ""])
  }
};
function academyTeamBaseName(teamName) {
  return String(teamName).replace(/\s+U(?:16|17|19|20|21|23)$/, "").trim();
}
const ACADEMY_TEAM_DETAILS_BY_NAME = Object.create(null);
Object.entries(REGIONAL_ACADEMY_TEAMS_BY_COUNTRY).forEach(([country, teams]) => {
  teams.forEach(([name, city]) => {
    ACADEMY_TEAM_DETAILS_BY_NAME[academyTeamBaseName(name)] = { country, city };
  });
});
Object.entries(ELITE_YOUTH_TEAMS_BY_COUNTRY).forEach(([country, divisions]) => {
  Object.values(divisions).flat().forEach(([name, city]) => {
    ACADEMY_TEAM_DETAILS_BY_NAME[academyTeamBaseName(name)] = { country, city };
  });
});
function academyTeamsForCountry(country, stage, division) {
  if (stage === "regional") {
    const base = (REGIONAL_ACADEMY_TEAMS_BY_COUNTRY[country] || []).map(([name]) => name);
    const extra = (EXPANDED_ACADEMY_ROSTERS[country]?.regional || []).map(([name]) => name);
    return [...new Set([...base, ...extra])].map(name =>
      `${academyTeamBaseName(name)} ${division}`
    );
  }
  const teams = ELITE_YOUTH_TEAMS_BY_COUNTRY[country];
  const elite = teams && teams[division] ? teams[division].map(([name]) => name) : [];
  const extra = (EXPANDED_ACADEMY_ROSTERS[country]?.[division] || []).map(([name]) => name);
  return [...new Set([...elite, ...extra])];
}
function academyDivisionsForCountry(country) {
  const divisions = ELITE_YOUTH_TEAMS_BY_COUNTRY[country];
  return divisions ? Object.keys(divisions) : [];
}
const CLUBS_IN_DIVISION_CACHE = new WeakMap();
function clubsInDivision(division) {
  if (!division || typeof division !== "object") return [];
  if (CLUBS_IN_DIVISION_CACHE.has(division)) return CLUBS_IN_DIVISION_CACHE.get(division);
  const clubs = division.groups
    ? division.groups.flatMap(group => group.teams.map(([name, city]) => ({ name, city, group: group.name })))
    : Object.entries(division.cities || {}).flatMap(([city, names]) =>
      (Array.isArray(names) ? names : []).map(name => ({ name, city })));
  CLUBS_IN_DIVISION_CACHE.set(division, clubs);
  return clubs;
}
const CLUB_DETAILS_BY_NAME = Object.create(null);
const CLUBS_BY_COUNTRY_CACHE = new Map();
Object.entries(CLUB_LEAGUE_DATA).forEach(([country, data]) => {
  data.divisions.forEach(division => clubsInDivision(division).forEach(club => {
    CLUB_DETAILS_BY_NAME[club.name] = { ...club, country, region: data.region, tier: division.tier, league: division.name };
  }));
});
function clubsInCountry(country) {
  if (!CLUBS_BY_COUNTRY_CACHE.has(country)) {
    const data = CLUB_LEAGUE_DATA[country];
    CLUBS_BY_COUNTRY_CACHE.set(country, data ? data.divisions.flatMap(clubsInDivision) : []);
  }
  return CLUBS_BY_COUNTRY_CACHE.get(country);
}
const LOCAL_AMATEUR_TEAMS = [
  "Aydın Amatör Spor", "Semt Gençlik Gücü", "Çarşıspor", "İstanbul Mahalle FK", "Ankara Mahalle FK",
  "İzmir Amatör Spor", "Bursa Amatör Spor", "Adana Mahalle FK", "Trabzon Semt Spor", "Antalya Mahalle FK",
  "Gaziantep Gençlik", "Eskişehir Amatör Spor", "Samsun Semt Spor", "Kartal Gençlik", "Kadıköy Yıldızları",
  "Güngören Gençlik", "Bağcılar Atletik", "Mamak Gençlik", "Bornova Gençlik", "Nilüfer Gençlik"
];
const REGIONAL_ACADEMY_CLUBS = [
  "Nazillispor", "İnegölspor", "Aydınspor 1923", "Eskişehirspor", "Ankara Demirspor",
  "Karşıyaka", "Altay", "Bursaspor", "Adanaspor", "Adana Demirspor",
  "Trabzonspor", "Antalyaspor", "Gaziantep FK", "Samsunspor", "Keçiörengücü",
  "Kasımpaşa", "Başakşehir", "Gençlerbirliği", "Ankaragücü", "Göztepe"
];
const REGIONAL_CLUB_BY_CITY = {
  İstanbul: "İstanbulspor", Ankara: "Ankara Demirspor", İzmir: "Karşıyaka", Bursa: "İnegölspor",
  Adana: "Adanaspor", Trabzon: "Trabzonspor", Antalya: "Antalyaspor", Gaziantep: "Gaziantep FK",
  Eskişehir: "Eskişehirspor", Samsun: "Samsunspor", Aydın: "Nazillispor", Nazilli: "Nazillispor",
  Tokyo: "Tokyo United", Seul: "Seoul E-Land", Almatı: "Kairat Academy", Mumbai: "Mumbai City",
  Paris: "Red Star FC", Londra: "Leyton Orient", Amsterdam: "FC Volendam", Berlin: "Viktoria Berlin"
};
const ASIAN_AMATEUR_TEAMS = ["Tokyo Street FC", "Shibuya Gençlik", "Seul Metro Spor", "Mapo Mahalle FK", "Almatı Gençlik", "Mumbai Sokak Spor", "Suginami United", "Songpa Atletik", "Setagaya United", "Gangseo Gençlik", "Auezov Atletik", "Bandra FC", "Tokyo Metro Spor", "Seoul Tigers", "Medeu United", "Andheri Gençlik", "Yokohama Street FC", "Incheon Mahalle", "Astana Gençlik", "Dharavi United"];
const EUROPEAN_AMATEUR_TEAMS = ["Paris Cage FC", "Saint-Denis Gençlik", "Hackney United", "Brixton Athletic", "Amsterdam Canal FC", "Noord Sokak Spor", "Berlin Cage Club", "Kreuzberg Gençlik", "Belleville United", "Aubervilliers FC", "Southwark Athletic", "Zuidoost Gençlik", "Oost United", "Neukölln FC", "Wedding Atletik", "Paris Banlieue Spor", "London Cage FC", "Canal Side United", "Berlin Street FC", "Hackney Gençlik"];
const ASIAN_REGIONAL_CLUBS = ["Tokyo United", "Seoul E-Land", "Kairat Academy", "Mumbai City", "FC Tokyo", "FC Seoul", "Kairat Almaty", "Suwon FC", "Tokyo Verdy", "Incheon United", "Almatı Gençlik", "Mumbai United", "Yokohama FC", "Urawa Red Diamonds", "Jeonbuk Motors", "Pune City", "Nagoya Grampus", "Gangwon FC", "Astana FC", "Hyderabad FC"];
const EUROPEAN_REGIONAL_CLUBS = ["Red Star FC", "Leyton Orient", "FC Volendam", "Viktoria Berlin", "Paris FC", "Arsenal", "Ajax", "Hertha BSC", "Chelsea", "Tottenham Hotspur", "PSG", "Fulham", "Union Berlin", "Monaco", "Lyon", "Stuttgart", "Brighton", "PSV", "Anderlecht", "Sporting CP"];
const CAREER_STAGES = [
  { id: "u19", title: "Altyapı wonderkid & A takım", ages: "17–18", league: "Profesyonel A takım kadrosu" },
  { id: "international", title: "Uluslararası sahne & Avrupa", ages: "19–20", league: "Avrupa profesyonel ligi" },
  { id: "breakthrough", title: "Patlama sahnesi · kendini göster", ages: "21–23", league: "Kariyerini zirveye taşıma" }
];
const YOUTH_TEAMS = [
  "Galatasaray", "Fenerbahçe", "Beşiktaş", "Başakşehir", "Kasımpaşa", "Gençlerbirliği",
  "Ankaragücü", "Keçiörengücü", "Göztepe", "Altay", "Karşıyaka", "Bursaspor",
  "Adanaspor", "Adana Demirspor", "Trabzonspor", "Antalyaspor", "Gaziantep FK",
  "Eskişehirspor", "Samsunspor", "Kayserispor", "Nazillispor", "Aydınspor 1923"
].map(club => `${club} U19`);
const ASIAN_YOUTH_TEAMS = ["FC Tokyo", "Tokyo Verdy", "Kawasaki Frontale", "FC Seoul", "Suwon FC", "Incheon United", "Kairat Almaty", "Astana FC", "Mumbai City FC", "Hyderabad FC", "Urawa Red Diamonds", "Yokohama FC", "Jeonbuk Motors", "Pune City", "Nagoya Grampus", "Gangwon FC", "Seoul E-Land", "Tokyo United", "Almatı Gençlik", "Mumbai United"].map(club => `${club} U19`);
const EUROPEAN_YOUTH_TEAMS = [
  "Ajax U21", "Sporting CP U21", "Sevilla Atlético", "Atalanta U23", "PSV U21",
  "Benfica B", "Porto B", "Real Sociedad B", "Villarreal B", "Girona B", "Lyon U21",
  "Monaco U21", "Club Brugge U21", "Anderlecht U21", "Basel U21", "Salzburg U21",
  "Dortmund U21", "Stuttgart U21", "Arsenal U21", "Brighton U21"
];
const EUROPEAN_CLUBS = ["Ajax", "Sporting CP", "Sevilla", "Atalanta"];
const SAVE_KEY = "sokagin-yukselen-yildizi-save";
const SAVE_SLOTS_KEY = "sokagin-yukselen-yildizi-slots";
const SAVE_SLOTS_REVISION_KEY = "sokagin-yukselen-yildizi-slots-revision";
const SAVE_SLOT_KEY_PREFIX = "sokagin-yukselen-yildizi-slot-";
const SAVE_BACKUP_FORMAT = "sokagin-yukselen-yildizi-backup";
const CORRUPT_SAVE_BACKUP_KEY = "sokagin-yukselen-yildizi-corrupt-slots-backup";
const SAVE_MIGRATION_BACKUP_KEY = "sokagin-yukselen-yildizi-migration-backup";
const REDUCE_MOTION_KEY = "sokagin-yukselen-yildizi-reduce-motion";
const ACTIVE_SLOT_KEY = "sokagin-yukselen-yildizi-active-slot";
const SAVE_SLOT_COUNT = 10;
const SAVE_SCHEMA_VERSION = 5;
const EMERGENCY_LOAN_BALANCE_LIMIT = 250;
const AVERAGE_PENALTY_CONVERSION_RATE = 0.76;
const PLAYER_PENALTY_CONVERSION_RATE = 0.76;
const GOALLINE_SAVE_CHANCE = 0.72;
const CLUB_HOME_BY_NAME = {
  "Galatasaray": ["Türkiye", "İstanbul", "Sarıyer"], "Fenerbahçe": ["Türkiye", "İstanbul", "Kadıköy"],
  "Beşiktaş": ["Türkiye", "İstanbul", "Beşiktaş"], "Başakşehir": ["Türkiye", "İstanbul", "Başakşehir"],
  "Kasımpaşa": ["Türkiye", "İstanbul", "Beyoğlu"], "İstanbulspor": ["Türkiye", "İstanbul", "Zeytinburnu"],
  "Gençlerbirliği": ["Türkiye", "Ankara", "Çankaya"], "Ankaragücü": ["Türkiye", "Ankara", "Yenimahalle"],
  "Keçiörengücü": ["Türkiye", "Ankara", "Keçiören"], "Ankara Demirspor": ["Türkiye", "Ankara", "Çankaya"],
  "Göztepe": ["Türkiye", "İzmir", "Konak"], "Altay": ["Türkiye", "İzmir", "Konak"],
  "Karşıyaka": ["Türkiye", "İzmir", "Karşıyaka"], "Bursaspor": ["Türkiye", "Bursa", "Osmangazi"],
  "İnegölspor": ["Türkiye", "Bursa", "İnegöl"], "Adanaspor": ["Türkiye", "Adana", "Seyhan"],
  "Adana Demirspor": ["Türkiye", "Adana", "Seyhan"], "Trabzonspor": ["Türkiye", "Trabzon", "Ortahisar"],
  "Antalyaspor": ["Türkiye", "Antalya", "Muratpaşa"], "Gaziantep FK": ["Türkiye", "Gaziantep", "Şahinbey"],
  "Eskişehirspor": ["Türkiye", "Eskişehir", "Odunpazarı"], "Samsunspor": ["Türkiye", "Samsun", "İlkadım"],
  "Kayserispor": ["Türkiye", "Kayseri", "Kocasinan"], "Nazillispor": ["Türkiye", "Aydın", "Nazilli"],
  "Aydınspor 1923": ["Türkiye", "Aydın", "Efeler"], "Aydın Amatör Spor": ["Türkiye", "Aydın", "Efeler"],
  "Konak Spor": ["Türkiye", "İzmir", "Konak"], "Semt Gençlik Gücü": ["Türkiye", "İstanbul", "Beyoğlu"],
  "Çarşıspor": ["Türkiye", "İstanbul", "Beşiktaş"],
  "FC Tokyo": ["Japonya", "Tokyo", "Chōfu"], "Tokyo Verdy": ["Japonya", "Tokyo", "Inagi"],
  "Kawasaki Frontale": ["Japonya", "Kawasaki", "Nakahara"], "Tokyo United": ["Japonya", "Tokyo", "Bunkyō"],
  "Yokohama FC": ["Japonya", "Yokohama", "Hodogaya"], "Urawa Red Diamonds": ["Japonya", "Saitama", "Urawa"],
  "Nagoya Grampus": ["Japonya", "Nagoya", "Minato"], "FC Seoul": ["Güney Kore", "Seul", "Mapo-gu"],
  "Tokyo Street FC": ["Japonya", "Tokyo", "Shibuya"], "Shibuya Gençlik": ["Japonya", "Tokyo", "Shibuya"],
  "Suginami United": ["Japonya", "Tokyo", "Suginami"], "Setagaya United": ["Japonya", "Tokyo", "Setagaya"],
  "Tokyo Metro Spor": ["Japonya", "Tokyo", "Chiyoda"], "Yokohama Street FC": ["Japonya", "Yokohama", "Naka"],
  "Suwon FC": ["Güney Kore", "Suwon", "Paldal-gu"], "Incheon United": ["Güney Kore", "Incheon", "Jung-gu"],
  "Seoul E-Land": ["Güney Kore", "Seul", "Songpa-gu"], "Jeonbuk Motors": ["Güney Kore", "Jeonju", "Deokjin-gu"],
  "Gangwon FC": ["Güney Kore", "Chuncheon", "Songam-dong"], "Seul Metro Spor": ["Güney Kore", "Seul", "Mapo-gu"],
  "Mapo Mahalle FK": ["Güney Kore", "Seul", "Mapo-gu"], "Songpa Atletik": ["Güney Kore", "Seul", "Songpa-gu"],
  "Gangseo Gençlik": ["Güney Kore", "Seul", "Gangseo-gu"], "Seoul Tigers": ["Güney Kore", "Seul", "Yongsan-gu"],
  "Incheon Mahalle": ["Güney Kore", "Incheon", "Jung-gu"], "Kairat Academy": ["Kazakistan", "Almatı", "Bostandyk"],
  "Kairat Almaty": ["Kazakistan", "Almatı", "Bostandyk"], "Astana FC": ["Kazakistan", "Astana", "Saryarka"],
  "Almatı Gençlik": ["Kazakistan", "Almatı", "Bostandyk"],
  "Auezov Atletik": ["Kazakistan", "Almatı", "Auezov"], "Medeu United": ["Kazakistan", "Almatı", "Medeu"],
  "Astana Gençlik": ["Kazakistan", "Astana", "Saryarka"], "Mumbai City FC": ["Hindistan", "Mumbai", "Andheri"],
  "Mumbai City": ["Hindistan", "Mumbai", "Andheri"], "Mumbai Sokak Spor": ["Hindistan", "Mumbai", "Dharavi"],
  "Mumbai United": ["Hindistan", "Mumbai", "Bandra"], "Pune City": ["Hindistan", "Pune", "Shivajinagar"],
  "Hyderabad FC": ["Hindistan", "Haydarabad", "Gachibowli"], "Bandra FC": ["Hindistan", "Mumbai", "Bandra"],
  "Andheri Gençlik": ["Hindistan", "Mumbai", "Andheri"], "Dharavi United": ["Hindistan", "Mumbai", "Dharavi"],
  "Paris FC": ["Fransa", "Paris", "13e arrondissement"], "Paris Saint-Germain": ["Fransa", "Paris", "16e arrondissement"],
  "PSG": ["Fransa", "Paris", "16e arrondissement"], "Red Star FC": ["Fransa", "Saint-Ouen", "Garibaldi"],
  "Saint-Denis Gençlik": ["Fransa", "Saint-Denis", "Saint-Denis"],
  "Aubervilliers FC": ["Fransa", "Aubervilliers", "Aubervilliers"],
  "Monaco": ["Monako", "Monako", "Fontvieille"], "Lyon": ["Fransa", "Lyon", "Décines-Charpieu"],
  "Arsenal": ["Birleşik Krallık", "Londra", "Islington"], "Chelsea": ["Birleşik Krallık", "Londra", "Fulham"],
  "Tottenham Hotspur": ["Birleşik Krallık", "Londra", "Tottenham"], "Fulham": ["Birleşik Krallık", "Londra", "Fulham"],
  "Leyton Orient": ["Birleşik Krallık", "Londra", "Leyton"], "Brighton": ["Birleşik Krallık", "Brighton", "Falmer"],
  "Hackney United": ["Birleşik Krallık", "Londra", "Hackney"], "Brixton Athletic": ["Birleşik Krallık", "Londra", "Brixton"],
  "Southwark Athletic": ["Birleşik Krallık", "Londra", "Southwark"], "London Cage FC": ["Birleşik Krallık", "Londra", "Hackney"],
  "Hackney Gençlik": ["Birleşik Krallık", "Londra", "Hackney"],
  "Ajax": ["Hollanda", "Amsterdam", "Zuidoost"], "FC Utrecht": ["Hollanda", "Utrecht", "Utrecht-Zuid"],
  "FC Volendam": ["Hollanda", "Volendam", "Volendam"], "PSV": ["Hollanda", "Eindhoven", "Strijp"],
  "Noord Sokak Spor": ["Hollanda", "Amsterdam", "Noord"], "Zuidoost Gençlik": ["Hollanda", "Amsterdam", "Zuidoost"],
  "Oost United": ["Hollanda", "Amsterdam", "Oost"], "Amsterdam Canal FC": ["Hollanda", "Amsterdam", "Centrum"],
  "Canal Side United": ["Hollanda", "Amsterdam", "Centrum"],
  "Hertha BSC": ["Almanya", "Berlin", "Charlottenburg-Wilmersdorf"], "Union Berlin": ["Almanya", "Berlin", "Köpenick"],
  "Viktoria Berlin": ["Almanya", "Berlin", "Lichterfelde"], "Stuttgart": ["Almanya", "Stuttgart", "Bad Cannstatt"],
  "Dortmund": ["Almanya", "Dortmund", "Innenstadt-West"], "Berlin Cage Club": ["Almanya", "Berlin", "Kreuzberg"],
  "Berlin Street FC": ["Almanya", "Berlin", "Kreuzberg"], "Neukölln FC": ["Almanya", "Berlin", "Neukölln"],
  "Wedding Atletik": ["Almanya", "Berlin", "Wedding"], "Kreuzberg Gençlik": ["Almanya", "Berlin", "Kreuzberg"],
  "Sevilla Atlético": ["İspanya", "Sevilla", "Nervión"],
  "Sevilla": ["İspanya", "Sevilla", "Nervión"], "Real Sociedad": ["İspanya", "San Sebastián", "Anoeta"],
  "Villarreal": ["İspanya", "Villarreal", "Villarreal"], "Girona": ["İspanya", "Girona", "Montilivi"],
  "Atalanta": ["İtalya", "Bergamo", "Borgo Santa Caterina"], "Sporting CP": ["Portekiz", "Lizbon", "Alvalade"],
  "Benfica": ["Portekiz", "Lizbon", "São Domingos de Benfica"], "Porto": ["Portekiz", "Porto", "Campanhã"],
  "Anderlecht": ["Belçika", "Brüksel", "Anderlecht"], "Club Brugge": ["Belçika", "Brugge", "Sint-Andries"],
  "Basel": ["İsviçre", "Basel", "Sankt Jakob"], "Salzburg": ["Avusturya", "Salzburg", "Wals-Siezenheim"]
};
const TEAM_NAME_LABELS = {
  "FC Tokyo": "FC東京", "Tokyo Verdy": "東京ヴェルディ", "Kawasaki Frontale": "川崎フロンターレ",
  "Tokyo United": "東京ユナイテッド", "Yokohama FC": "横浜FC", "Urawa Red Diamonds": "浦和レッズ",
  "Nagoya Grampus": "名古屋グランパス", "Tokyo Street FC": "東京ストリートFC",
  "Shibuya Gençlik": "渋谷ユース", "Suginami United": "杉並ユナイテッド", "Setagaya United": "世田谷ユナイテッド",
  "Tokyo Metro Spor": "東京メトロSC", "Yokohama Street FC": "横浜ストリートFC",
  "FC Seoul": "FC서울", "Suwon FC": "수원FC", "Incheon United": "인천 유나이티드",
  "Seoul E-Land": "서울 이랜드", "Jeonbuk Motors": "전북 현대", "Gangwon FC": "강원FC",
  "Seul Metro Spor": "서울 메트로 SC", "Mapo Mahalle FK": "마포 동네 FC", "Songpa Atletik": "송파 애슬레틱",
  "Gangseo Gençlik": "강서 유스", "Seoul Tigers": "서울 타이거즈", "Incheon Mahalle": "인천 동네 FC",
  "Kairat Academy": "Қайрат академиясы", "Kairat Almaty": "Қайрат Алматы", "Astana FC": "Астана ФК",
  "Almatı Gençlik": "Алматы Жастар", "Auezov Atletik": "Әуезов Атлетик",
  "Medeu United": "Медеу Юнайтед", "Astana Gençlik": "Астана Жастар",
  "Mumbai City FC": "मुंबई सिटी एफसी", "Mumbai City": "मुंबई सिटी", "Mumbai United": "मुंबई यूनाइटेड",
  "Pune City": "पुणे सिटी", "Hyderabad FC": "हैदराबाद एफसी", "Mumbai Sokak Spor": "मुंबई स्ट्रीट क्लब",
  "Bandra FC": "बांद्रा एफसी", "Andheri Gençlik": "अंधेरी युवा", "Dharavi United": "धारावी यूनाइटेड",
  "Paris Cage FC": "Paris Cage FC", "Saint-Denis Gençlik": "Saint-Denis Jeunes", "Belleville United": "Belleville Union",
  "Aubervilliers FC": "Aubervilliers FC", "Paris Banlieue Spor": "Paris Banlieue FC",
  "Hackney United": "Hackney United", "Brixton Athletic": "Brixton Athletic", "Southwark Athletic": "Southwark Athletic",
  "London Cage FC": "London Cage FC", "Hackney Gençlik": "Hackney Youth",
  "Amsterdam Canal FC": "Amsterdamse Kanaal FC", "Noord Sokak Spor": "Noord Straat FC",
  "Zuidoost Gençlik": "Zuidoost Jeugd", "Oost United": "Oost United", "Canal Side United": "Kanaalzijde United",
  "Berlin Cage Club": "Berliner Käfig-Club", "Kreuzberg Gençlik": "Kreuzberg Jugend",
  "Neukölln FC": "Neukölln FC", "Wedding Atletik": "Wedding Athletik", "Berlin Street FC": "Berliner Straßen-FC"
};
const TEAM_LOCATION_HINTS = [
  { words: ["Kadıköy", "Fenerbahçe"], home: ["Türkiye", "İstanbul", "Kadıköy"] },
  { words: ["Üsküdar"], home: ["Türkiye", "İstanbul", "Üsküdar"] },
  { words: ["Bağcılar"], home: ["Türkiye", "İstanbul", "Bağcılar"] },
  { words: ["Küçükçekmece"], home: ["Türkiye", "İstanbul", "Küçükçekmece"] },
  { words: ["Kartal"], home: ["Türkiye", "İstanbul", "Kartal"] },
  { words: ["Esenyurt"], home: ["Türkiye", "İstanbul", "Esenyurt"] },
  { words: ["Güngören"], home: ["Türkiye", "İstanbul", "Güngören"] },
  { words: ["Gaziosmanpaşa"], home: ["Türkiye", "İstanbul", "Gaziosmanpaşa"] },
  { words: ["İstanbul", "Boğaz", "Marmara", "Anadolu"], home: ["Türkiye", "İstanbul", "Merkez"] },
  { words: ["Keçiören"], home: ["Türkiye", "Ankara", "Keçiören"] },
  { words: ["Mamak"], home: ["Türkiye", "Ankara", "Mamak"] },
  { words: ["Çankaya"], home: ["Türkiye", "Ankara", "Çankaya"] },
  { words: ["Ankara"], home: ["Türkiye", "Ankara", "Merkez"] },
  { words: ["Bornova"], home: ["Türkiye", "İzmir", "Bornova"] },
  { words: ["Buca"], home: ["Türkiye", "İzmir", "Buca"] },
  { words: ["Karşıyaka"], home: ["Türkiye", "İzmir", "Karşıyaka"] },
  { words: ["İzmir"], home: ["Türkiye", "İzmir", "Konak"] },
  { words: ["Bursa", "Nilüfer", "Osmangazi", "Yıldırım"], home: ["Türkiye", "Bursa", "Osmangazi"] },
  { words: ["Adana", "Seyhan", "Çukurova", "Yüreğir"], home: ["Türkiye", "Adana", "Seyhan"] },
  { words: ["Trabzon", "Ortahisar", "Akçaabat"], home: ["Türkiye", "Trabzon", "Ortahisar"] },
  { words: ["Antalya", "Muratpaşa", "Konyaaltı"], home: ["Türkiye", "Antalya", "Muratpaşa"] },
  { words: ["Gaziantep", "Şahinbey", "Şehitkamil"], home: ["Türkiye", "Gaziantep", "Şahinbey"] },
  { words: ["Eskişehir", "Odunpazarı"], home: ["Türkiye", "Eskişehir", "Odunpazarı"] },
  { words: ["Samsun", "İlkadım", "Atakum"], home: ["Türkiye", "Samsun", "İlkadım"] },
  { words: ["Aydın", "Nazilli"], home: ["Türkiye", "Aydın", "Nazilli"] },
  { words: ["Tokyo", "Shibuya", "Suginami", "Setagaya"], home: ["Japonya", "Tokyo", "Shibuya"] },
  { words: ["Yokohama"], home: ["Japonya", "Yokohama", "Naka"] },
  { words: ["Nagoya"], home: ["Japonya", "Nagoya", "Minato"] },
  { words: ["Urawa", "Saitama"], home: ["Japonya", "Saitama", "Urawa"] },
  { words: ["Seul", "Seoul", "Mapo", "Songpa"], home: ["Güney Kore", "Seul", "Mapo-gu"] },
  { words: ["Gangseo"], home: ["Güney Kore", "Seul", "Gangseo-gu"] },
  { words: ["Suwon"], home: ["Güney Kore", "Suwon", "Paldal-gu"] },
  { words: ["Incheon"], home: ["Güney Kore", "Incheon", "Jung-gu"] },
  { words: ["Jeonbuk", "Jeonju"], home: ["Güney Kore", "Jeonju", "Deokjin-gu"] },
  { words: ["Gangwon"], home: ["Güney Kore", "Chuncheon", "Songam-dong"] },
  { words: ["Almatı", "Almaty", "Auezov", "Medeu"], home: ["Kazakistan", "Almatı", "Bostandyk"] },
  { words: ["Astana"], home: ["Kazakistan", "Astana", "Saryarka"] },
  { words: ["Mumbai", "Bandra", "Andheri", "Dharavi"], home: ["Hindistan", "Mumbai", "Andheri"] },
  { words: ["Pune"], home: ["Hindistan", "Pune", "Shivajinagar"] },
  { words: ["Hyderabad"], home: ["Hindistan", "Haydarabad", "Gachibowli"] },
  { words: ["Paris", "Saint-Denis", "Belleville", "Aubervilliers"], home: ["Fransa", "Paris", "Saint-Denis"] },
  { words: ["Monaco"], home: ["Monako", "Monako", "Fontvieille"] },
  { words: ["Lyon"], home: ["Fransa", "Lyon", "Décines-Charpieu"] },
  { words: ["Hackney", "Brixton", "Southwark", "London", "Londra", "Leyton"], home: ["Birleşik Krallık", "Londra", "Hackney"] },
  { words: ["Brighton"], home: ["Birleşik Krallık", "Brighton", "Falmer"] },
  { words: ["Amsterdam", "Noord", "Zuidoost", "Oost", "Canal"], home: ["Hollanda", "Amsterdam", "Zuidoost"] },
  { words: ["Utrecht"], home: ["Hollanda", "Utrecht", "Utrecht-Zuid"] },
  { words: ["Volendam"], home: ["Hollanda", "Volendam", "Volendam"] },
  { words: ["PSV", "Eindhoven"], home: ["Hollanda", "Eindhoven", "Strijp"] },
  { words: ["Berlin", "Kreuzberg", "Neukölln", "Wedding"], home: ["Almanya", "Berlin", "Kreuzberg"] },
  { words: ["Stuttgart"], home: ["Almanya", "Stuttgart", "Bad Cannstatt"] },
  { words: ["Dortmund"], home: ["Almanya", "Dortmund", "Innenstadt-West"] },
  { words: ["Sevilla"], home: ["İspanya", "Sevilla", "Nervión"] },
  { words: ["Real Sociedad"], home: ["İspanya", "San Sebastián", "Anoeta"] },
  { words: ["Villarreal"], home: ["İspanya", "Villarreal", "Villarreal"] },
  { words: ["Girona"], home: ["İspanya", "Girona", "Montilivi"] },
  { words: ["Atalanta"], home: ["İtalya", "Bergamo", "Borgo Santa Caterina"] },
  { words: ["Sporting", "Benfica"], home: ["Portekiz", "Lizbon", "Alvalade"] },
  { words: ["Porto"], home: ["Portekiz", "Porto", "Campanhã"] },
  { words: ["Anderlecht", "Brussels", "Brüksel"], home: ["Belçika", "Brüksel", "Anderlecht"] },
  { words: ["Club Brugge", "Brugge"], home: ["Belçika", "Brugge", "Sint-Andries"] },
  { words: ["Basel"], home: ["İsviçre", "Basel", "Sankt Jakob"] },
  { words: ["Salzburg"], home: ["Avusturya", "Salzburg", "Wals-Siezenheim"] }
];
const PLAYER_PERKS = [
  { id: "free-kick", name: "Frikik Üstadı", unlockAt: 5, desc: "Gol vuruşu kararlarında başarı şansı +%20." },
  { id: "speed", name: "Hız Canavarı", unlockAt: 10, desc: "Savunma arkası koşularda başarı şansı +%15." },
  { id: "pressure", name: "Baskıya Dayanıklı", unlockAt: 15, desc: "Derbilerde karar ve reyting baskısı azalır." },
  { id: "street-magic", name: "Sokak Sihirbazı", unlockAt: 8, desc: "Bire birlerde çalım ve tribün etkisi artar." },
  { id: "poacher", name: "Ceza Sahası Canavarı", unlockAt: 12, desc: "Gol fırsatlarında sezgi ve bitiricilik bonusu." }
];
const MATCH_SCENARIOS = window.MatchData.MATCH_SCENARIOS;
const LOW_ENERGY_SCENARIOS = window.MatchData.LOW_ENERGY_SCENARIOS;
const EXTRA_MATCH_SCENARIOS = window.MatchData.EXTRA_MATCH_SCENARIOS;
const MAX_RECENT_HIGHLIGHTS = window.MatchData.MAX_RECENT_HIGHLIGHTS;
const ISTANBUL_TEAMS = window.MatchData.ISTANBUL_TEAMS;
const CITY_TEAMS = window.MatchData.CITY_TEAMS;
const POSITION_ROLES = window.MatchData.POSITION_ROLES;
const DEFENSIVE_POSITIONS = window.MatchData.DEFENSIVE_POSITIONS;
const MIDFIELD_POSITIONS = window.MatchData.MIDFIELD_POSITIONS;
const ATTACKING_POSITIONS = window.MatchData.ATTACKING_POSITIONS;
const COOLDOWN_ACTIVITIES = window.MatchData.COOLDOWN_ACTIVITIES;
const INJURY_SAFE_ACTIVITIES = window.MatchData.INJURY_SAFE_ACTIVITIES;
const TRAINING_FOCI = window.MatchData.TRAINING_FOCI;
const PLAN_LIBRARY = window.MatchData.PLAN_LIBRARY;
const createTeamRoster = window.MatchData.createTeamRoster;
const STORY_EVENTS = [
  { id: "weak-foot", title: "Zayıf ayağın için özel çalışma", description: "Antrenör sol ayağını neredeyse hiç kullanmadığını fark etti. Bireysel çalışma için zaman ayırabilirsin.", choices: [{ title: "Özel seanslara yazıl", description: "Yetenek ve yorgunluk dengesi", changes: { skill: 2, fatigue: 4 }, traits: { weakFoot: 1 } }, { title: "Güçlü ayağına odaklan", description: "Kısa vadede daha az yük", changes: { skill: 1, morale: 1 } }] },
  { id: "position-evolution", title: "Mevkiini yeniden keşfet", description: "Hızın biraz gerilese de oyun görüşün arttı. Hoca başka bir rolde daha etkili olabileceğini düşünüyor.", choices: [{ title: "Oyun kurucu rolünü dene", description: "Mevkin Ofansif Orta Saha olur", changes: { skill: 1, coachTrust: 3 }, set: { position: "Ofansif Orta Saha" } }, { title: "Merkezde iki yönlü oyna", description: "Mevkin Merkez Orta Saha olur", changes: { chem: 3, coachTrust: 2 }, set: { position: "Merkez Orta Saha" } }] },
  { id: "referee-psychology", title: "Hakemin göz hapsindesin", description: "Geçen maçtaki itirazların hakemin aklında. Bu kez küçük temaslarda bile düdük sana karşı çalınabilir.", requirements: ["pro"], choices: [{ title: "Sakin ve saygılı kal", description: "Hakem sicilini düzelt", changes: { mental: 2, coachTrust: 2 }, traits: { refereeRespect: 2 } }, { title: "Teması abartıp penaltı ara", description: "Dalış becerisi artar, itibar riski var", changes: { fame: 1, fanLove: -2 }, traits: { divingSkill: 1, refereeRespect: -2 } }] },
  { id: "tactical-fit", title: "Hocanın baskı sistemi", description: "Hoca önde Gegenpressing istiyor ama yoğun tempo kondisyonunu zorluyor. Sisteme uyum sağlamak ya da rolünü konuşmak gerek.", requirements: ["academy"], choices: [{ title: "Kondisyonunu artırıp sisteme uy", description: "Yorgunluk karşılığında taktik uyum", changes: { coachTrust: 4, fatigue: 7 }, traits: { tacticalFit: 2, coachTactic: "Gegenpressing" } }, { title: "Daha dengeli rol iste", description: "Moral ve uyum kazan, hocanın güveni hafif düşebilir", changes: { morale: 2, coachTrust: -2 }, traits: { tacticalFit: -1, coachTactic: "Dengeli" } }] },
  { id: "set-piece-style", title: "Duran topun imzası", description: "Frikik antrenmanında kendine özgü bir vuruş geliştirme fırsatın var.", choices: [{ title: "Knuckleball çalış", description: "Riskli ama güçlü vuruş", changes: { skill: 1, fatigue: 2 }, traits: { setPieceSkill: 2, freeKickStyle: "Knuckleball" } }, { title: "Falsolu plase çalış", description: "Teknik ve kontrollü vuruş", changes: { skill: 2 }, traits: { setPieceSkill: 1, freeKickStyle: "Falsolu plase" } }] },
  { id: "first-contract", title: "İlk profesyonel sözleşme", description: "İlk sözleşme masasında temsilcin yanında değil. Teklifteki düşük ücret ve maddeleri dikkatle değerlendir.", requirements: ["pro"], choices: [{ title: "Hemen imzala", description: "Kısa vadede güvence, pazarlık gücü azalır", changes: { morale: 2, money: 150 }, traits: { contractAwareness: -1 } }, { title: "Maddeleri sorup pazarlık et", description: "Beklenti yükselt, yönetimle gerilim riski", changes: { coachTrust: -1, presidentOpinion: -2 }, traits: { contractAwareness: 1 }, set: { releaseClause: 5000000 } }] },
  { id: "poor-facilities", title: "Tesisler yetersiz", description: "Ağırlık salonu ve toparlanma imkânı kısıtlı. Kendi imkânlarınla çalışmak mı, kulüpten iyileştirme istemek mi?", requirements: ["pro"], choices: [{ title: "Mahalle salonunda çalış", description: "Küçük masrafla gelişime devam et", changes: { money: -80, skill: 1, fatigue: 2 }, traits: { facilityLevel: 1 } }, { title: "Yönetimden tesis talep et", description: "Yönetim kabul ederse imkânlar artar", changes: { presidentOpinion: -1 }, traits: { facilityLevel: 1 } }] },
  { id: "nepotism", title: "Forma için adalet sınavı", description: "Yönetimden bir yakının kadroda önüne geçirildi. Cevabını sahada mı vereceksin, hocayla mı konuşacaksın?", requirements: ["academy"], choices: [{ title: "Antrenmanda iki kat çalış", description: "Yorgunluk artar, hoca güveni yükselir", changes: { skill: 2, fatigue: 5, coachTrust: 3 }, traits: { resilience: 1 } }, { title: "Hocayla sakin biçimde konuş", description: "Moral ve mental dayanıklılık", changes: { mental: 2, coachTrust: 1 }, traits: { resilience: 1 } }] },
  { id: "national-choice", title: "Milli takım tercihi", description: "Köklerinle bağın olan başka bir ülkenin altyapısından da davet ihtimali doğdu. Milli forma konusunda karar vermelisin.", requirements: ["young"], choices: [{ title: "Doğduğun ülkeyi seç", description: "Mevcut milli takım uygunluğunu koru", changes: { morale: 2, family: 2 }, traits: { nationalChoice: "Doğduğu ülke" } }, { title: "Aile köklerinin ülkesini seç", description: "Alternatif milli takım uygunluğunu seç", changes: { stress: 2, family: -1 }, traits: { nationalChoice: "Aile kökleri" } }] },
  { id: "boot-sponsor", title: "İlk kişisel krampon anlaşması", description: "Yerel spor mağazası sana özel krampon teklif ediyor. Küçük sponsorlukla mı başlayacaksın, özel üretim mi isteyeceksin?", requirements: ["pro"], choices: [{ title: "Yerel anlaşmayı kabul et", description: "Bir miktar gelir ve görünürlük", changes: { money: 250, fame: 2 }, traits: { bootSponsor: "Yerel mağaza" } }, { title: "Kendi tasarımını talep et", description: "Şöhret artar, anlaşma garanti değil", changes: { fame: 3, stress: 1 }, traits: { bootSponsor: "Özel tasarım" } }] },
  { id: "injury-fear", title: "Sakatlık sonrası psikolojik blokaj", description: "Ağır bir sakatlıktan sonra ikili mücadeleye girerken yeniden sakatlanma korkusu yaşıyorsun.", requirements: ["injury-history"], choices: [{ title: "Psikolog ve kontrollü rehabilitasyon", description: "Mental toparlanma, gelişim zaman alır", changes: { mental: 5, stress: -3 }, traits: { injuryConfidence: 2 } }, { title: "Korkunu bastırıp hemen yüklen", description: "Yüksek efor ve sakatlık riski", changes: { morale: 2, fatigue: 6 }, traits: { injuryConfidence: -1 }, set: { injuryRisk: true } }] },
  { id: "cold-match", title: "Buz gibi deplasman", description: "Kar ve buz altındaki deplasmanda kasların sertleşti. Maç sonrası sıcak duş ve toparlanma imkânı da kısıtlı.", requirements: ["pro"], choices: [{ title: "Isınmayı uzat ve katmanlı hazırlan", description: "Yorgunluk pahasına sakatlık riskini azalt", changes: { fatigue: 3, energy: 2 }, traits: { coldReadiness: 1 } }, { title: "Ritüelini bozma, maça çık", description: "Mental direnç kazan, fiziksel yük artar", changes: { mental: 2, fatigue: 5 } }] },
  { id: "diet-discipline", title: "Diyetisyenle yeni düzen", description: "Mahalle lezzetlerinden profesyonel beslenme programına geçiyorsun. Disiplin tartıda da takip edilecek.", requirements: ["pro"], choices: [{ title: "Programı uygula", description: "Kondisyon ve mental güç", changes: { speed: 1, energy: 3, morale: -1 }, traits: { nutrition: 2 } }, { title: "Haftada bir kaçamak iste", description: "Moral korunur, disiplin düşebilir", changes: { morale: 2, coachTrust: -1 }, traits: { nutrition: -1 } }] },
  { id: "bonus-debt", title: "Primler borçlara gitti", description: "Maç primlerini esnaf borçlarına ve ani harcamalara verdin; ay sonuna harçlıksız girdin.", choices: [{ title: "Bütçe yapıp borçlarını kapat", description: "Stres azalır, birikimden harca", changes: { money: -200, stress: -3 }, traits: { financialLiteracy: 1 } }, { title: "Bir sonraki prime kadar idare et", description: "Kısa vadede para sende kalır", changes: { money: 100, stress: 3 }, traits: { financialLiteracy: -1 } }] },
  { id: "retirement-plan", title: "Futbol sonrası için ilk adım", description: "Kariyerinin son döneminde futbol okulunu, antrenörlük kursunu veya yorumculuğu düşünüyorsun.", requirements: ["senior"], choices: [{ title: "Teknik direktörlük kursuna başla", description: "Futbol sonrası kariyerine hazırlan", changes: { money: -150, mental: 2 }, traits: { retirementPlan: "Teknik direktörlük" } }, { title: "Mahalle futbol okulunu kur", description: "Köklerine yatırım, masrafı var", changes: { money: -250, family: 3, fame: 2 }, traits: { retirementPlan: "Futbol okulu" } }] },
  { id: "captain-armband", title: "Pazubendin ağır geliyor", description: "Kıdemli oyuncular ayrıldı; genç yaşında kaptan oldun. Takım gerideyken tribünü sakinleştirmen bekleniyor.", requirements: ["captain"], choices: [{ title: "Taraftara sakin ol işareti yap", description: "Liderlik ve mental dayanıklılık", changes: { mental: 3, fanLove: 2 }, traits: { leadership: 1 } }, { title: "Takımı öne çağırıp baskı kur", description: "Oyuncuları ateşle, stres artar", changes: { chem: 3, stress: 2 }, traits: { leadership: 1 } }] },
  { id: "stoper-mind-game", title: "Stoperin psikolojik savaşı", description: "Sert rakip stoper arkadan itiyor ve laf atıyor. Sinirlenip oyundan düşebilir ya da sahada cevap verebilirsin.", requirements: ["pro"], choices: [{ title: "Çalımla sahada cevap ver", description: "Yetenek ve moral kazan", changes: { skill: 1, morale: 2 }, traits: { resilience: 1 } }, { title: "Tartışmaya gir", description: "Hoca güveni ve kart sicili riski", changes: { coachTrust: -2, stress: 3, yellowCards: 1 } }] },
  { id: "super-sub", title: "Süper yedek rolü", description: "Hoca seni yine son 15 dakika için hazırlıyor. İsyan etmek ya da sınırlı sürede formayı kazanmak arasında seçim yap.", requirements: ["pro"], choices: [{ title: "Rolünü kabul edip hazır ol", description: "Hoca güveni ve ilk 11 şansı", changes: { coachTrust: 3, mental: 1 }, traits: { starterStatus: "Super yedek" } }, { title: "İlk 11 talebini açıkça ilet", description: "Özgüven, fakat güven kaybı olabilir", changes: { morale: 2, coachTrust: -3 }, traits: { starterStatus: "İlk 11 talebi" } }] },
  { id: "own-goal", title: "Kendi kalene golün yükü", description: "Deplasmanda talihsiz bir geri pas kendi kalene gitti. Mahallede konuşulacak ama sonraki maçta toparlanma şansın var.", choices: [{ title: "Hatanın sorumluluğunu al", description: "Mental dayanıklılık ve hoca güveni", changes: { mental: 3, coachTrust: 2 }, traits: { ownGoalRecovery: 1 } }, { title: "Eleştirilerden uzaklaş", description: "Stres düşer, takım uyumu etkilenir", changes: { stress: -2, chem: -2 }, traits: { ownGoalRecovery: -1 } }] },
  { id: "president-dressing-room", title: "Başkan soyunma odasında", description: "Dört maçlık galibiyetsiz serinin ardından başkan devre arasında soyunma odasına girdi. Takımın tepkisi sana bakıyor.", requirements: ["pro"], choices: [{ title: "Takımı sakinleştirip oyuna dön", description: "Uyum ve mental güç", changes: { chem: 3, mental: 2, presidentOpinion: 1 } }, { title: "Başkana oyuncuları rahat bırakmasını söyle", description: "Takım desteği, yönetimle gerilim", changes: { chem: 2, presidentOpinion: -4, stress: 2 } }] },
  { id: "water-cut", title: "Tesiste sıcak su kesildi", description: "Alt lig tesislerinde su ve toparlanma imkânı kısıtlı; antrenman sonrası rahatlamak zor.", requirements: ["pro"], choices: [{ title: "Kulüp yönetimine çözüm öner", description: "Tesis iyileştirme talebi", changes: { presidentOpinion: 2, morale: 1 }, traits: { facilityLevel: 1 } }, { title: "Kendi toparlanma rutinini kur", description: "Küçük masraf, fiziksel toparlanma", changes: { money: -50, fatigue: -2 }, traits: { facilityLevel: 1 } }] },
  { id: "supporters-leader", title: "Tribün lideriyle yüz yüze", description: "Kötü sonuçlar sonrası taraftar grubu tesislere geldi. Semtin tribün lideri takımdan açıklama bekliyor.", requirements: ["pro"], choices: [{ title: "Kahvede taraftarla konuş", description: "Taraftar sevgisi artar, stres de yükselebilir", changes: { fanLove: 4, stress: 2 }, traits: { communityTies: 1 } }, { title: "Takım adına sakin açıklama yap", description: "Profesyonellik ve güven", changes: { fanLove: 2, mental: 1 }, traits: { communityTies: 1 } }] },
  { id: "foreign-quota", title: "Yabancı kontenjanı", description: "Yabancı oyuncu statün yüzünden kadro kuralı ilk 11 şansını etkileyebilir. Statünü netleştirmek için kulüple görüş.", requirements: ["pro"], choices: [{ title: "Yerli statüsü için evrakları tamamla", description: "Bekleme ve bürokrasi yükü", changes: { stress: 1, coachTrust: 2 }, traits: { foreignStatus: "Yerli statüsü" } }, { title: "Rekabeti kabul edip formayı kazan", description: "Yetenek ve mental güç", changes: { skill: 1, mental: 2 }, traits: { foreignStatus: "Yabancı oyuncu" } }] },
  { id: "shirt-number", title: "Forma numarası el değiştirebilir", description: "Yeni yıldız yıllardır taşıdığın numarayı istedi. İnat mı edeceksin, yeni numarayla yeni sayfa mı açacaksın?", requirements: ["pro"], choices: [{ title: "99 numarayı seç", description: "Yeni imza numaran", changes: { morale: 2, fame: 1 }, traits: { shirtNumber: 99 } }, { title: "Kulüple numaranı korumak için konuş", description: "Liderlik ve yönetimle pazarlık", changes: { presidentOpinion: -1, mental: 1 } }] },
  { id: "local-tv", title: "Yerel kanalda canlı röportaj", description: "İlçe televizyonu seni canlı yayına bağladı. Amatör sunucunun sorusu hazırlıksız yakaladı.", choices: [{ title: "Mahalleni ve takımını anlat", description: "Yerel şöhret ve aile bağı", changes: { fame: 2, family: 2 } }, { title: "Kısa, profesyonel yanıt ver", description: "Stres kontrolü ve hoca güveni", changes: { stress: -1, coachTrust: 1 } }] },
  { id: "street-fashion", title: "Mahallenin stil ikonu", description: "Yeni kıyafetlerinle sokakta gençler seni örnek almaya başladı; imza ve fotoğraf isteyenler var.", requirements: ["pro"], choices: [{ title: "Gençlerle ilgilen, imza dağıt", description: "Mahalle bağı ve taraftar sevgisi", changes: { family: 2, fanLove: 3 }, traits: { styleFollowing: 1 } }, { title: "Özel alanını koru", description: "Stres azalır, popülerlik yavaşlar", changes: { stress: -2, fame: -1 } }] },
  { id: "false-rumor", title: "Asılsız transfer dedikodusu", description: "Sosyal medyada büyük kulüplerin seni izlediği yazıyor ama resmi teklif yok. Haber odağını dağıtabilir.", choices: [{ title: "Habere değil sahaya odaklan", description: "Mental dayanıklılık ve performans", changes: { mental: 2, coachTrust: 2 } }, { title: "Dedikoduyu paylaşarak heyecanı büyüt", description: "Takipçi ve şöhret, stres de artar", changes: { fame: 2, mediaFollowers: 60, stress: 3 } }] },
  { id: "family-home", title: "Eve dönünce hâlâ evlat", description: "Büyük kulüpte oynasan da annen kramponları koridora bırakmamanı söylüyor. Bu küçük gerçeklik sana iyi gelebilir.", choices: [{ title: "Gülüp ev işlerine yardım et", description: "Aile ve mental destek", changes: { family: 4, stress: -2, morale: 2 } }, { title: "Kamptan yorgun olduğunu söyle", description: "Dinlen, aile bağı biraz zayıflar", changes: { fatigue: -2, family: -1 } }] },
  { id: "old-friends", title: "Eski mahalle arkadaşlarınla mesafe", description: "Kamplar ve deplasmanlar yüzünden eski arkadaşlarınla daha az görüşüyorsun. Bağı korumak için zaman ayırabilirsin.", choices: [{ title: "Mahalleye uğrayıp buluş", description: "Sosyal bağ ve moral artar", changes: { family: 2, morale: 3, money: -40 }, traits: { friendBond: 5 } }, { title: "Kariyerine öncelik ver", description: "Hedefe odaklan, özlem ve stres artar", changes: { skill: 1, stress: 2 }, traits: { friendBond: -4 } }] },
  { id: "training-injury", title: "Takım arkadaşının sert müdahalesi", description: "Antrenman rekabetinde takım arkadaşın kontrolsüz kaydı. Sakatlık ihtimali var, takım içi konuşma gerekli.", requirements: ["academy"], choices: [{ title: "Doktor kontrolüne git ve sakin konuş", description: "Kendini koru, takım uyumu sürsün", changes: { chem: 2, stress: -1 } }, { title: "Ağrıyı saklayıp devam et", description: "Kısa vadede antrenman sürer, risk büyür", changes: { morale: 1, fatigue: 5 }, set: { injuryRisk: true } }] },
  { id: "match-insomnia", title: "Derbi öncesi uykusuzluk", description: "Final gecesi heyecandan uyuyamadın; kafanda kaçan goller ve yapacağın hatalar dönüp duruyor.", requirements: ["pro"], choices: [{ title: "Nefes egzersizi ve erken dinlenme", description: "Stres azalır, mental güç korunur", changes: { stress: -3, mental: 2, energy: 2 } }, { title: "Uykusuzluğu kahveyle bastır", description: "Enerji kısa süre artar, stres yükselir", changes: { energy: 3, stress: 3, fatigue: 2 } }] },
  { id: "wonderkid-pressure", title: "Wonderkid etiketi", description: "Basın seni geleceğin yıldızı ilan etti. Beklentiler büyüdükçe sahaya çıkarken ayakların ağırlaşıyor.", requirements: ["young", "pro"], choices: [{ title: "Kendi hedefini belirle, etiketi boş ver", description: "Mental ve stres kontrolü", changes: { mental: 3, stress: -2 } }, { title: "Beklentiyi motivasyona çevir", description: "Yetenek ve şöhret, baskı da artar", changes: { skill: 2, fame: 2, stress: 3 } }] },
  { id: "late-night-food", title: "Gece yarısı gizli kaçamak", description: "Diyetisyene görünmeden mahalle büfesinden ağır bir şeyler yedin. Sabah antrenmanında miden rahatsız olabilir.", requirements: ["pro"], choices: [{ title: "Diyetisyene dürüstçe anlat", description: "Disiplin ve toparlanma", changes: { coachTrust: 2, stress: -1 }, traits: { nutrition: 1 } }, { title: "Sakla ve antrenmana çık", description: "Moral korunur, enerji ve disiplin düşebilir", changes: { morale: 1, energy: -3, coachTrust: -2 }, traits: { nutrition: -1 } }] },
  { id: "roots-return", title: "Başladığın mahalleye dönüş", description: "Kariyerinin son çemberinde çocukluğunun kulübü seni bedelsiz geri çağırıyor. Futbolu başladığın topraklarda bitirme fırsatı.", requirements: ["senior"], choices: [{ title: "Mahalle kulübüne dön", description: "Kariyerini köklerinde tamamla", changes: { morale: 5, family: 5, fame: 2 }, traits: { returnToRoots: true }, set: { returnToRoots: true } }, { title: "Profesyonel sahnede kal", description: "Bir sezon daha yarış, baskı sürer", changes: { coachTrust: 2, stress: 1 } }] },
  { id: "broken-captain-load", title: "Doktorun dönüş protokolü", description: "Kulüp doktoru ACL ve menisküs dönüşünde yük sınırını hatırlatıyor. Yoğun antrenman ritmi hızlandırabilir ama nüks riskini artırır.", requirements: ["broken-captain"], choices: [{ title: "Kademeli yük ve toparlanma", description: "Özgüven ve istikrar kazan; gelişim yavaşlar", changes: { fatigue: -4, energy: 3, mental: 2, morale: 1 }, traits: { injuryConfidence: 2, workloadLimit: 4 }, scenarioPath: "controlled-return" }, { title: "Acele edip çift idman yap", description: "Yetenek ve hoca güveni; yorgunluk ve nüks riski artar", changes: { skill: 2, fatigue: 8, coachTrust: 3 }, traits: { injuryConfidence: -2, injuryRisk: true, workloadLimit: -4 }, scenarioPath: "early-risk" }] },
  { id: "broken-captain-doubt", title: "İkili mücadelede tereddüt", description: "Yüksek tempolu bir anda eski sakatlığın aklına geldi. Doktor kontrollü temas öneriyor; takım arkadaşların sahada cesaretini görmek istiyor.", requirements: ["broken-captain"], choices: [{ title: "Doğru anı bekle, güvenle oyna", description: "Soğukkanlılık ve kontrollü özgüven", changes: { mental: 2, stress: -2, coachTrust: 1 }, traits: { injuryConfidence: 1 }, scenarioPath: "controlled-return" }, { title: "Her topa sert gir", description: "Tribün alkışı ve mücadele; fiziksel zorlanma riski", changes: { morale: 2, fatigue: 5, fanLove: 2 }, traits: { injuryRisk: true }, scenarioPath: "early-risk" }] },
  { id: "wonderkid-expectations", title: "A takımda kredi süresi", description: "Teknik heyetin desteği yüksek ama her hatan manşet oluyor. İlk aylarda sabır mı isteyeceksin, beklentiyi hemen mi karşılayacaksın?", requirements: ["wonderkid"], choices: [{ title: "Sürece ve antrenmana odaklan", description: "Teknik gelişim bonusu ve stres kontrolü", changes: { skill: 2, mental: 2, stress: -1 }, traits: { coachTactic: "Gelişim odaklı" }, scenarioPath: "steady-development" }, { title: "Büyük söz ver, büyük oyna", description: "Taraftar desteği; kötü maçlarda beklenti baskısı artar", changes: { morale: 2, fame: 2, stress: 3, fanLove: 2 }, scenarioPath: "public-challenge" }] },
  { id: "warrior-cup-night", title: "Kupa gecesinde direnç sınavı", description: "Alt lig deplasmanında skor geride ve zemin ağır. Takım enerjini bekliyor; mücadeleyle öne çıkabilir ya da doğru anı kollayabilirsin.", requirements: ["lower-league-warrior"], choices: [{ title: "Presi sürdür ve mücadele et", description: "Savaşçı ruhu ve tribün desteği; yorgunluk artar", changes: { morale: 3, fanLove: 2, fatigue: 4, mental: 1 }, traits: { leadership: 1 } }, { title: "Enerjini koru, pas kanalını kapat", description: "Taktik uyum ve maç sonu direnci", changes: { chem: 2, energy: 2, coachTrust: 2 }, traits: { tacticalFit: 1 } }] },
  { id: "teammate-legacy", title: "Yılların takım arkadaşı", description: "Aynı kadroda uzun süre kalan arkadaşın, gelecekteki kariyerin için seninle ortak bir yol teklif ediyor.", requirements: ["teammate-bond"], choices: [{ title: "Beraber yeni bir sezon hedefle", description: "Uyum ve forma şansı artar", changes: { chem: 4, coachTrust: 2 }, traits: { friendBond: 4 } }, { title: "Bireysel hedefini öncelikle", description: "Yetenek artar, takım bağı hafif zayıflar", changes: { skill: 2, chem: -2 }, traits: { friendBond: -2 } }, { title: "Sözleşme görüşmesinde birlikte hareket et", description: "Liderlik ve yönetim desteği", changes: { presidentOpinion: 2, mental: 2 }, traits: { leadership: 1 } }] },
  { id: "family-followup", title: "Aile desteğinin bedeli", description: "Birkaç hafta önce aileyle verdiğin kararın sonuçlandı. Hem yakınların hem kariyer hedeflerin bu görüşmeden etkilenecek.", choices: [{ title: "Aileyle daha fazla zaman ayır", description: "Aile bağını güçlendir, antrenman zamanı kaybı", changes: { family: 4, skill: -1, morale: 2 }, traits: { friendBond: 3 } }, { title: "Kariyere odaklanmayı şeffafça açıkla", description: "Stres azalsa da aile bağında mesafe", changes: { stress: -2, coachTrust: 1, family: -2 }, traits: { friendBond: -2 } }, { title: "Dengeli haftalık plan öner", description: "Orta yol; moral ve uyum dengede", changes: { family: 1, chem: 1, morale: 1 } }] },
  { id: "press-followup", title: "Basın açıklamasının yankısı", description: "Verdiğin röportajın haftalar sonra kulüp içinde tartışılıyor. Teknik heyet, sponsorlar veya taraftarlar farklı beklentilerde.", choices: [{ title: "Röportajın sorumluluğunu al", description: "İtibar iyileşir, baskı artar", changes: { mental: 2, fame: 2, stress: 2 }, traits: { leadership: 1 } }, { title: "Şaşırtıcı açıklamayla gündemi değiştir", description: "Şöhret artar ama hoca güveni düşebilir", changes: { fame: 4, coachTrust: -3, stress: 1 } }, { title: "Menajerle ortak açıklama hazırla", description: "Düşük riskli ve dengeli çözüm", changes: { presidentOpinion: 2, stress: -1, mediaFollowers: 30 } }] },
  { id: "club-followup", title: "Takım içi sözün sınanıyor", description: "Önceki soyunma odası kararının ardından takım arkadaşların senin kararlılık seviyeni ölçüyor.", choices: [{ title: "Liderliği örnek davranışla sürdür", description: "Uyum ve hoca güveni artar", changes: { chem: 4, coachTrust: 3, fatigue: 2 }, traits: { leadership: 2 } }, { title: "Küçük bir adımla geri çekil", description: "Stres azalır, liderlik algısı düşer", changes: { stress: -3, chem: -2 }, traits: { leadership: -1 } }, { title: "Takımla açık toplantı yap", description: "Riskli ama uyumu ciddi biçimde güçlendirebilir", changes: { chem: 5, stress: 3, mental: 1 }, traits: { leadership: 1 } }] },
  { id: "injury-followup", title: "Sakatlığı saklamanın sonucu", description: "Haftalar önce ağrını saklamıştın. Şimdi doktor, hoca ve takımın aynı soruyu soruyor.", choices: [{ title: "İyileşme planını açıkça kabul et", description: "Sağlık öncelikli, forma şansı geç açılır", changes: { mental: 2, fatigue: -4, coachTrust: -1 }, traits: { injuryConfidence: 2 } }, { title: "Kontrollü şekilde sahaya dön", description: "Forma şansı hızlı, nüks riski var", changes: { morale: 2, fatigue: 5, coachTrust: 2 }, traits: { injuryRisk: true } }, { title: "İkinci görüş iste", description: "Daha güvenli ama karar gecikir", changes: { stress: -1, presidentOpinion: -1 } }] },
  { id: "friend-followup", title: "Eski arkadaşın basına konuşuyor", description: "İhmal ettiğin eski arkadaşın, kariyer yolculuğunun değişimini bir spor programında anlatıyor.", choices: [{ title: "Açıkça özür dile ve buluş", description: "Aile bağın ve moralin güçlenir", changes: { family: 3, morale: 2, stress: -1 }, traits: { friendBond: 5 } }, { title: "Sözünü savunup kariyere odaklan", description: "Hoca güveni artabilir, çevre bağı azalır", changes: { coachTrust: 2, family: -2 }, traits: { friendBond: -3 } }, { title: "Menajerle ortak açıklama yap", description: "Düşük riskli, medya baskısı dengelenir", changes: { fame: 1, stress: -2, mediaFollowers: 20 } }] },
  { id: "contract-followup", title: "İlk sözleşmenin büyük teklif üzerindeki etkisi", description: "Büyük teklif masasında ilk sözleşmedeki düşük serbest kalma bedeli yeniden gündemde.", choices: [{ title: "Kulüple yeni madde pazarlığı aç", description: "Yönetimle gerilim, transfer şansı artar", changes: { presidentOpinion: -3, coachTrust: 1 }, traits: { contractAwareness: 2 } }, { title: "Mevcut kulüpte kalıp değeri büyüt", description: "Güven ve forma şansı artar", changes: { coachTrust: 3, morale: 2 } }, { title: "Menajere tam yetki ver", description: "Hızlı çözüm, kontrolü kaybedebilirsin", changes: { stress: -2, fame: 1 }, traits: { contractAwareness: -1 } }] },
  { id: "referee-followup", title: "Hakem suçlamanın büyük maç sonucu", description: "Önceki hakem eleştirilerin önemli maçta disiplin kararıyla geri dönüyor.", choices: [{ title: "Sorumluluğu kabul et ve sakin kal", description: "Disiplin cezası hafifler", changes: { mental: 2, coachTrust: 2 }, traits: { refereeRespect: 2 } }, { title: "Kararı yeniden tartış", description: "Taraftar desteği artar, ceza riski yükselir", changes: { fanLove: 3, stress: 3 }, traits: { refereeRespect: -2 } }, { title: "Kulüp hukukuna başvur", description: "Yönetim desteği, uzun bekleme", changes: { presidentOpinion: 2, stress: 1 } }] },
  { id: "boot-followup", title: "İlk krampon anlaşmasının ikincil etkisi", description: "İlk sponsor anlaşmanın yıllar sonra genç oyunculara örnek gösteriliyor.", choices: [{ title: "Gençlere kendi hikâyeni anlat", description: "Taraftar sevgisi ve liderlik artar", changes: { fanLove: 3, mental: 2 }, traits: { leadership: 1 } }, { title: "Yeni anlaşma için pazarlık yap", description: "Gelir ve şöhret artar, baskı da yükselir", changes: { money: 500, fame: 3, stress: 2 } }, { title: "Markayı reddedip bağımsız kal", description: "İtibar kazanır, gelir kaybolur", changes: { money: -300, presidentOpinion: 1 }, traits: { contractAwareness: 1 } }] },
  { id: "captain-followup", title: "Kaptanlık kararının takımla yüzleşmesi", description: "Kaptanlıkta verdiğin liderlik kararı, aynı kadroda kalan oyuncuların güvenini yeniden sınıyor.", choices: [{ title: "Takım toplantısını sen yönlendir", description: "Uyum ve liderlik artar", changes: { chem: 4, coachTrust: 2 }, traits: { leadership: 2 } }, { title: "Pazubendi yaşlı oyuncuya bırak", description: "Moral dengesi, liderlik algısı düşer", changes: { morale: 1, chem: -1 }, traits: { leadership: -1 } }, { title: "Bireysel sorumluluk planı kur", description: "Stres azalır, forma şansı artar", changes: { mental: 2, coachTrust: 1, stress: -2 } }] },
  { id: "training-followup", title: "Zayıf ayağa yapılan yatırım", description: "Zayıf ayağını geliştirmek için verdiğin karar, kritik maçta yeni bir fırsat yaratıyor.", choices: [{ title: "Zayıf ayakla şut dene", description: "Yüksek risk, teknik gelişim", changes: { skill: 2, stress: 2 }, traits: { weakFoot: 1 } }, { title: "Güçlü ayağını kullan", description: "Güvenli çözüm, gelişim yavaşlar", changes: { morale: 1, coachTrust: 1 } }, { title: "Pasla takım arkadaşını öne çıkar", description: "Uyum artar, asist ihtimali yükselir", changes: { chem: 3, mental: 1 } }] },
  { id: "warrior-opportunity", title: "Dakikalarını sahada kazan", description: "Teknik ekip, önündeki maçlarda daha fazla sorumluluk alabileceğini düşünüyor. Bu şansın devamı, maç içindeki kararlarına ve istikrarına bağlı.", requirements: ["lower-league-warrior"], choices: [{ title: "Daha fazla süre iste", description: "Hoca güveni artar; maç yükünü daha iyi yönetmen gerekir", changes: { coachTrust: 3, morale: 1, fatigue: 2 }, scenarioPath: "earn-minutes" }, { title: "Takım oyununa yatırım yap", description: "Uyum ve oyun bilgisi gelişir; scoutların ilgisi zamanla oluşur", changes: { chem: 3, mental: 2, fatigue: -1 }, traits: { tacticalFit: 1 }, scenarioPath: "study-system" }] }
];
const PAGES = {
  dashboard: "GENEL BAKIŞ", week: "HAFTALIK PLAN", match: "MAÇ MERKEZİ",
  league: "LİG & SCOUT", shop: "MARKET", wardrobe: "GARDIROP", life: "YAŞAM & GARAJ", media: "TRİBÜN SESİ",
  retired: "KARİYER ARŞİVİ"
};
const PAGE_TITLES = {
  dashboard: ["Kariyerine hoş geldin", "Her haftanın bir hikâyesi, her maçın bir fırsatı var."],
  week: ["Bu hafta nasıl geçecek?", "Planını seç; kararların ileriki haftalarda yeniden karşına çıkabilir."],
  match: ["Maç günü", "Performansın, hazırlığın ve kritik anlardaki tercihlerin sonucu belirler."],
  shop: ["Mahalle marketi", "İhtiyacını seç, kalitesine göre alışveriş yap. Maç alanından ayrı."],
  wardrobe: ["Sahaya kendi tarzınla çık", "Günlük stilin ve maç ekipmanın ayrı ayrı yönetilir."],
  life: ["Sahayı aşan bir hayat", "Kariyer seviyene göre evini, arabanı ve geleceğini kur."],
  media: ["Tribünün gözü üzerinde", "Yerel haberler profesyonel lige çıktığında başlar."],
  league: ["Lig yarışı ve scout raporları", "Fikstürünü, puan durumunu, hoca güvenini ve transfer fırsatlarını takip et."],
  retired: ["Kariyer arşivin", "Sahadaki yolculuğunu ve futbol sonrası seçtiğin yeni rolü incele."]
};
const ITEM_LABELS = ["Sokak", "Akademi", "Hız", "Kontrol", "Vuruş", "Çeviklik", "Tempo", "Kilit", "Yıldız", "Pro", "Klasik", "Grafit", "Neon", "Fırtına", "Ritim", "Sprint", "Usta", "Arena", "Vizyon", "Miras", "Turbo", "Kaptan", "Efsane", "Gece", "Yol"];
const COLOR_LABELS = ["Siyah", "Beyaz", "Lime", "Kırmızı", "Mavi", "Turuncu", "Mor", "Gümüş", "Yeşil", "Kömür"];
const BOOT_FINISHES = [
  { name: "kanvas dikişli", detail: "kontrast bağcıklar ve mat kauçuk burun" },
  { name: "mikrofiber hızlı kesim", detail: "yan panellerde çift katmanlı şeritler" },
  { name: "dokulu sentetik deri", detail: "kabartmalı kontrol bölgeleri ve ince dikiş hattı" },
  { name: "hafif örgü saya", detail: "nefes alan file paneller ve parlak topuk desteği" },
  { name: "klasik saha kesimi", detail: "kapalı dil, güçlendirilmiş topuk ve metalik bağcık halkaları" }
];
const BOOT_COLORWAYS = {
  Siyah: { upper: "#28303b", panel: "#111923", accent: "#b9c9d4", sole: "#d8dfe3" },
  Beyaz: { upper: "#edf0e9", panel: "#9daeb7", accent: "#223c56", sole: "#f7f4e9" },
  Lime: { upper: "#c5e93c", panel: "#477b34", accent: "#f1f3df", sole: "#202a32" },
  Kırmızı: { upper: "#d84b4c", panel: "#772d3b", accent: "#f3d9c4", sole: "#292b34" },
  Mavi: { upper: "#4289d2", panel: "#1d416d", accent: "#d5edff", sole: "#f0eee3" },
  Turuncu: { upper: "#ef8a37", panel: "#a34329", accent: "#f6e2b9", sole: "#263746" },
  Mor: { upper: "#9467c8", panel: "#4b326f", accent: "#f0d978", sole: "#292b39" },
  Gümüş: { upper: "#c2ccd2", panel: "#697d8b", accent: "#f7f4eb", sole: "#253440" },
  Yeşil: { upper: "#3ea477", panel: "#195743", accent: "#f0d06a", sole: "#1e2b32" },
  Kömür: { upper: "#505963", panel: "#252d36", accent: "#ed7c45", sole: "#d5d9d9" }
};
const ACCESSORY_LABELS = ["Kaptan bandı", "Taraftar atkısı", "Sokak şapkası", "Bileklik", "Spor çantası", "Kolye", "Bere", "Güneş gözlüğü", "Saat", "Çorap seti", "Şal", "Rozet"];
const SHOE_BRANDS = ["Nike", "adidas", "PUMA", "Mahalle Atölyesi", "Saha 34"];
const FEATURED_PRODUCTS = [
  { id: "boot-canvas", kind: "boot", brand: "Mahalle Atölyesi", name: "Krem kanvas · lacivert dikişli bez krampon", tier: 0, cost: 250, bonus: 0, mudSlipRisk: 1.35, description: "Krem bez saya, lacivert bağcık, güçlendirilmiş burun ve kalın gri kauçuk taban; çamurda tutuşu zayıf.", effectText: "Bonus yok · Çamurlu zeminde sakatlık riski artar" },
  { id: "boot-plastic", kind: "boot", brand: "Semt Pazarı", name: "Grafit-turuncu plastik dişli çakma krampon", tier: 0, cost: 700, bonus: 1, matchFatigue: 2, description: "Grafit plastik saya, parlak turuncu kalıplı dişler ve sert topuk; tutuş sağlar ama ayağı yorar.", effectText: "Maç sonu yorgunluk +2" },
  { id: "boot-leather", kind: "boot", brand: "Klasik Seri", name: "Siyah deri klasik krampon", tier: 2, cost: 6500, bonus: 3, passBonus: 0.07, description: "Siyah tam tahıl deri, ince bronz dikiş, krem bağcık ve dengeli koyu taban; pas kararlarında güven verir.", effectText: "Maç bonusu +3 · Pas başarısı +7%" },
  { id: "boot-puma-future", kind: "boot", brand: "PUMA", name: "PUMA Future oyun kurucu kramponu", tier: 2, cost: 9800, bonus: 3, passBonus: 0.08, description: "Esnek koyu saya, turkuaz destek şeritleri ve dengeli taban; pas kararlarında kontrol sağlar.", effectText: "Pas başarısı +%8 · Maç bonusu +3" },
  { id: "boot-speed", kind: "boot", brand: "Sprint Serisi", name: "Neon lime-siyah profesyonel hız kramponu", tier: 3, cost: 42000, bonus: 5, speedBonus: 0.15, purchaseEffects: { fame: 3, mediaFollowers: 75 }, description: "Neon lime örgü saya, siyah aerodinamik yan paneller, gümüş topuk kilidi ve hafif taban; sprintte avantaj sağlar.", effectText: "Hız aksiyonları +%15 · Şöhret +3" },
  { id: "boot-nike-mercurial", kind: "boot", brand: "Nike", name: "Kırmızı-siyah Mercurial Vapor hız kramponu", tier: 2, cost: 18500, bonus: 4, speedBonus: 0.08, description: "Canlı kırmızı mikrofiber saya, siyah diyagonal panel, beyaz bağcık ve ince çivili taban; ilk hızlanmayı destekler.", effectText: "Hız aksiyonları +%8 · Maç bonusu +4" },
  { id: "boot-adidas-f50", kind: "boot", brand: "adidas", name: "Kobalt-lime F50 çeviklik kramponu", tier: 3, cost: 36000, bonus: 5, speedBonus: 0.1, description: "Kobalt mavi hafif saya, lime topuk şeridi, delikli bağcık yatağı ve esnek sprint tabanı.", effectText: "Hız aksiyonları +%10 · Maç bonusu +5" },
  { id: "boot-nike-phantom", kind: "boot", brand: "Nike", name: "Gece moru-mavi Phantom GX kontrol kramponu", tier: 3, cost: 39000, bonus: 5, passBonus: 0.1, description: "Gece moru dokulu saya, mavi kontrol panelleri, kısa bağcık dili ve güçlendirilmiş topuk; top hakimiyetine odaklı.", effectText: "Pas başarısı +%10 · Maç bonusu +5" },
  { id: "boot-adidas-predator", kind: "boot", brand: "adidas", name: "Bordo-siyah Predator vuruş kramponu", tier: 3, cost: 41000, bonus: 5, setPieceBonus: 0.12, description: "Bordo sentetik saya, siyah vuruş bölgesi, altın dikiş çizgisi ve sabit taban; sert şutlara göre biçimlendirildi.", effectText: "Duran top başarısı +%12 · Maç bonusu +5" },
  { id: "boot-gold", kind: "boot", brand: "Yıldız Koleksiyonu", name: "Şampanya altın yıldız desenli özel krampon", tier: 4, cost: 250000, bonus: 2, purchaseEffects: { fame: 8, mediaFollowers: 250 }, description: "Şampanya altın kaplama saya, kabartma yıldız panelleri, siyah bağcık ve parlak metalik taban; koleksiyonluk tasarım.", effectText: "Şöhret +8 · Takipçi +250" },
  { id: "outfit-hoodie", kind: "outfit", brand: "Mahalle Stili", name: "Gri eşofman ve bol kapüşonlu", tier: 0, cost: 500, bonus: 0, purchaseEffects: { morale: 2 }, description: "Günlük kullanım için rahat ve sade mahalle kombini.", effectText: "Satın alırken moral +2" },
  { id: "outfit-street", kind: "outfit", brand: "Semt Koleksiyonu", name: "Şişme mont ve zincir kombini", tier: 1, cost: 3800, bonus: 0, purchaseEffects: { communityTies: 2, fanLove: 2 }, description: "Mahalle buluşmalarında daha görünür bir sokak tarzı.", effectText: "Mahalle bağı +2 · Taraftar sevgisi +2" },
  { id: "outfit-oversize", kind: "outfit", brand: "Sokak Modası", name: "Oversize tasarım ve sneaker kombini", tier: 2, cost: 18000, bonus: 0, purchaseEffects: { fame: 3, mediaFollowers: 100, styleFollowing: 1 }, description: "Sosyal medya ve günlük görünüm için iddialı tasarım.", effectText: "Şöhret +3 · Takipçi +100" },
  { id: "outfit-tracksuit", kind: "outfit", brand: "Saha Koleksiyonu", name: "Futbolcu eşofman takımı", tier: 1, cost: 4800, bonus: 0, purchaseEffects: { morale: 2, fanLove: 1 }, description: "Antrenman yolculukları ve günlük kullanım için sportif takım.", effectText: "Moral +2 · Taraftar sevgisi +1" },
  { id: "outfit-clean", kind: "outfit", brand: "Şehir Stili", name: "Minimalist clean-fit kombin", tier: 2, cost: 12500, bonus: 0, purchaseEffects: { fame: 2, mediaFollowers: 60, styleFollowing: 1 }, description: "Düz renkler ve sade kesimlerle kamera önünde özenli görünüm.", effectText: "Şöhret +2 · Takipçi +60" },
  { id: "outfit-luxury", kind: "outfit", brand: "Lüks Koleksiyon", name: "Lüks marka sokak giyim kombini", tier: 4, cost: 95000, bonus: 0, purchaseEffects: { fame: 5, mediaFollowers: 220, styleFollowing: 2 }, description: "Yüksek bütçeli moda yatırımı; performans değil imaj sağlar.", effectText: "Şöhret +5 · Takipçi +220" },
  { id: "outfit-suit", kind: "outfit", brand: "Klasik Terzi", name: "İtalyan kesim takım elbise", tier: 3, cost: 28000, bonus: 0, purchaseEffects: { coachTrust: 2, presidentOpinion: 2 }, description: "İmza günleri ve resmi davetler için profesyonel görünüm.", effectText: "Hoca güveni +2 · Yönetim görüşü +2" },
  { id: "grooming-barber", kind: "grooming", brand: "Mahalle Berberi", name: "Klasik berber tıraşı", tier: 0, cost: 250, bonus: 0, purchaseEffects: { morale: 1 }, description: "Klasik ve temiz görünüm; bakım rutinine küçük bir başlangıç.", effectText: "Satın alırken moral +1" },
  { id: "grooming-fade", kind: "grooming", brand: "Berber Stüdyosu", name: "Fade saç ve sakal tasarımı", tier: 1, cost: 1600, bonus: 0, purchaseEffects: { fame: 1, styleFollowing: 1 }, description: "Maç öncesi özgüven ve kamera karşısında özenli görünüm.", effectText: "Şöhret +1 · Tarz etkisi +1" },
  { id: "grooming-perfume", kind: "grooming", brand: "Kişisel Bakım", name: "Odunsu-baharatlı özel esans", tier: 2, cost: 5500, bonus: 0, purchaseEffects: { fame: 2, fanLove: 2 }, description: "Sosyal buluşmalar için özenli, kalıcı bir imza.", effectText: "Şöhret +2 · Taraftar sevgisi +2" },
  { id: "grooming-luxury-perfume", kind: "grooming", brand: "Premium Bakım", name: "Lüks sporcu parfümü", tier: 3, cost: 12500, bonus: 0, purchaseEffects: { fame: 3, fanLove: 2, styleFollowing: 1 }, description: "Özel davetlerde ve kamera önünde güçlü bir kişisel imaj.", effectText: "Şöhret +3 · Taraftar sevgisi +2" },
  { id: "grooming-massage", kind: "consumable", brand: "Sporcu Sağlığı", name: "Sporcu masajı ve fizyoterapi", tier: 1, cost: 900, bonus: 0, consumeEffects: { fatigue: -9, energy: 7 }, description: "Antrenman sonrası toparlanma için tek seanslık bakım.", effectText: "Yorgunluk −9 · Enerji +7" },
  { id: "food-kiosk", kind: "consumable", brand: "Mahalle Büfesi", name: "Islak hamburger ve kola", tier: 0, cost: 100, bonus: 0, consumeEffects: { energy: -3, fatigue: 3, morale: 2 }, description: "Ucuz ve keyifli; ağır öğün maç enerjisini düşürür.", effectText: "Enerji −3 · Yorgunluk +3 · Moral +2" },
  { id: "food-home", kind: "consumable", brand: "Esnaf Lokantası", name: "Ev yemeği: kuru-pilav", tier: 0, cost: 220, bonus: 0, consumeEffects: { energy: 6, fatigue: -2, morale: 1 }, description: "Doyurucu, dengeli bir öğün; maç öncesi toparlanmaya yardımcı.", effectText: "Enerji +6 · Yorgunluk −2" },
  { id: "food-simit", kind: "consumable", brand: "Mahalle Fırını", name: "Sokak simidi ve çay", tier: 0, cost: 70, bonus: 0, consumeEffects: { energy: 3, morale: 1 }, description: "Antrenman öncesi hızlı ve ekonomik atıştırmalık.", effectText: "Enerji +3 · Moral +1" },
  { id: "food-protein", kind: "consumable", brand: "Sporcu Beslenmesi", name: "Tiramisu aromalı protein içeceği", tier: 1, cost: 450, bonus: 0, consumeEffects: { energy: 8, fatigue: -1, skill: 1 }, description: "Antrenman sonrası toparlanma için tek kullanımlık destek.", effectText: "Enerji +8 · Yorgunluk −1 · Yetenek +1" },
  { id: "food-creatine", kind: "consumable", brand: "Sporcu Beslenmesi", name: "Kreatin ve BCAA destek paketi", tier: 2, cost: 850, bonus: 0, consumeEffects: { energy: 10, fatigue: -2, speed: 1 }, description: "Oyun içi, tek kullanımlık sporcu takviyesi; kalıcı stat artışı sınırlıdır.", effectText: "Enerji +10 · Yorgunluk −2 · Hız +1" }
];
function clamp(value, min = 0, max = 100) {
  if (!Number.isFinite(value)) return min;
  if (!Number.isFinite(min)) min = 0;
  if (!Number.isFinite(max)) max = 100;
  if (min > max) [min, max] = [max, min];
  return Math.max(min, Math.min(max, value));
}
function normalizeMatchStatistics(match) {
  if (!match) return;
  match.scoreFor = clamp(Number.isFinite(match.scoreFor) ? Math.floor(match.scoreFor) : 0, 0, 12);
  match.scoreAgainst = clamp(Number.isFinite(match.scoreAgainst) ? Math.floor(match.scoreAgainst) : 0, 0, 12);
  match.goals = clamp(Number.isFinite(match.goals) ? Math.floor(match.goals) : 0, 0, 6);
  match.assists = clamp(Number.isFinite(match.assists) ? Math.floor(match.assists) : 0, 0, 6);
  for (const key of ["passesAttempted", "passesCompleted", "passesFailed", "keyPasses", "shots", "shotsOnTarget", "dribblesAttempted", "dribblesCompleted", "dribblesFailed", "tacklesAttempted", "tacklesFailed", "blocks", "saves", "penaltiesSaved", "tackles", "interceptions"]) {
    match[key] = clamp(Number.isFinite(match[key]) ? Math.floor(match[key]) : 0, 0, 100);
  }
  match.assistMinutes = Array.isArray(match.assistMinutes) ? match.assistMinutes : [];
  match.goalMinutes = Array.isArray(match.goalMinutes) ? match.goalMinutes : [];
  match.goals = Math.min(match.goals, match.scoreFor);
  match.assists = Math.min(match.assists, match.scoreFor - match.goals);
  match.goals = Math.max(0, match.goals);
}
function incrementMatchStat(match, key) {
  const current = Number(match[key]);
  match[key] = clamp(Number.isFinite(current) ? Math.floor(current) + 1 : 1, 0, 100);
}
function scaledSkillGain(baseGain) {
  const skill = Number.isFinite(state.stats.skill) ? state.stats.skill : 0;
  const diminishingFactor = skill < 55 ? 0.45 : skill < 75 ? 0.2 : skill < 90 ? 0.08 : 0.03;
  return baseGain * diminishingFactor;
}
function skillPotentialCap() {
  const traits = state.storyTraits || {};
  return Number.isFinite(traits.potentialCap) ? Math.min(traits.potential, traits.potentialCap) : 100;
}
function applySkillGain(baseGain, multiplier = 1) {
  const gain = scaledSkillGain(baseGain) * multiplier;
  state.stats.skill = clamp(state.stats.skill + gain, 0, skillPotentialCap());
}
function plannedSkillGain(planId) {
  const plan = PLAN_LIBRARY.find(item => item.id === planId);
  if (!plan) return 0;
  const bonus = (state.start === "wonderkid" && ["training", "skills"].includes(planId) ? 1.2 : 1) *
    scenarioTrainingMultiplier();
  let gain = scaledSkillGain(plan.skill) * bonus;
  if (["training", "skills"].includes(planId)) {
    const focus = TRAINING_FOCI.find(item => item.id === state.trainingFocus) || TRAINING_FOCI[0];
    if (focus.stat === "skill") gain += scaledSkillGain(planId === "training" ? 2 : 1) * bonus;
  }
  return gain;
}
function randomInt(min, max) {
  const safeMin = Number.isFinite(min) ? Math.ceil(min) : 0;
  const safeMax = Number.isFinite(max) ? Math.floor(max) : safeMin;
  if (safeMax < safeMin) return safeMin;
  return Math.floor(gameRandom() * (safeMax - safeMin + 1)) + safeMin;
}
function availableWeeklyPlans() {
  const professional = state.pro || state.professionalAcademy;
  return PLAN_LIBRARY.filter(plan =>
    (!professional || !["work", "street", "study"].includes(plan.id)) &&
    (!state.injury || INJURY_SAFE_ACTIVITIES.has(plan.id))
  );
}
function gameRandom() {
  if (!state || !Number.isInteger(state.randomSeed)) return Math.random();
  let value = (state.randomSeed + 0x6d2b79f5) >>> 0;
  state.randomSeed = value;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
}
function shuffleArray(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = randomInt(0, index);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}
function moneyText(value) {
  if (!Number.isFinite(value)) {
    console.error("Geçersiz bakiye gösterilmeye çalışıldı:", value);
    return "₺—";
  }
  return "₺" + new Intl.NumberFormat("tr-TR").format(Math.round(value));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function makeCatalog() {
  const items = [...FEATURED_PRODUCTS];
  for (let i = 0; i < 250; i++) {
    const tier = Math.floor(i / 50);
    const quality = 1 + tier * 2 + (i % 5);
    const cost = [450, 1800, 6200, 18000, 38000][tier] + (i % 10) * [75, 180, 400, 900, 2400][tier];
    const colorIndex = Math.floor(i / 25) % COLOR_LABELS.length;
    const color = COLOR_LABELS[colorIndex];
    const finish = BOOT_FINISHES[i % BOOT_FINISHES.length];
    items.push({
      id: `boot-${i + 1}`, kind: "boot", brand: SHOE_BRANDS[(i + tier) % SHOE_BRANDS.length],
      name: `${ITEM_LABELS[i % ITEM_LABELS.length]} ${color} · ${finish.name} ${String(i + 1).padStart(3, "0")}`,
      tier, quality, cost, bonus: Math.max(1, Math.round(quality / 2)), color,
      description: `${color} tonlarında ${finish.name} saya, ${finish.detail}; ${tier >= 3 ? "hafif profesyonel taban ve çok yönlü kalıplanmış dişler" : "dayanıklı kauçuk taban ve dengeli kalıplanmış dişler"}.`
    });
  }
  for (let i = 0; i < 250; i++) {
    const tier = Math.floor(i / 50);
    const quality = 1 + tier * 2 + (i % 5);
    const cost = [150, 500, 1400, 4200, 10000][tier] + (i % 10) * [30, 65, 150, 300, 650][tier];
    items.push({
      id: `accessory-${i + 1}`, kind: "accessory", brand: "Saha Koleksiyonu",
      name: `${ACCESSORY_LABELS[i % ACCESSORY_LABELS.length]} · ${COLOR_LABELS[Math.floor(i / 12) % COLOR_LABELS.length]} ${String(i + 1).padStart(3, "0")}`,
      tier, quality, cost, bonus: Math.max(1, Math.round(quality / 3)), color: COLOR_LABELS[Math.floor(i / 12) % COLOR_LABELS.length]
    });
  }
  return items;
}
const CATALOG = makeCatalog();
const HOME_ASSETS = [
  { id: "room", name: "Mahalle odası", icon: "⌂", cost: 0, tier: 0, desc: "Aile evi. İlk kariyer günlerinde masraf yok.", bonus: "Aile bağı korunur", weeklyCost: 0, weeklyMood: 0, weeklyStress: 0 },
  { id: "flat", name: "Paylaşımlı daire", icon: "▦", cost: 18000, tier: 0, desc: "Depozito ve taşınma gideriyle takım arkadaşınla küçük bir daireye çık.", bonus: "Moral +3 · haftalık kira ₺350", weeklyCost: 350, weeklyMood: 1, weeklyStress: -1 },
  { id: "own-flat", name: "Kendi semt dairen", icon: "⌂", cost: 65000, tier: 1, desc: "Aileden ayrı, kendine ait bir düzen kur.", bonus: "Özgür alan · haftalık gider ₺180", weeklyCost: 180, weeklyMood: 1, weeklyStress: -2 },
  { id: "city-flat", name: "Şehir dairesi", icon: "⌂", cost: 78000, tier: 2, desc: "Profesyonel kariyerine uygun konfor.", bonus: "Moral +6 · haftalık kira ₺1.200", weeklyCost: 1200, weeklyMood: 2, weeklyStress: -2 },
  { id: "villa", name: "Modern villa", icon: "⌂", cost: 360000, tier: 4, desc: "Üst liglerde kendi düzenini kur.", bonus: "Moral +10 · haftalık gider ₺4.000", weeklyCost: 4000, weeklyMood: 3, weeklyStress: -3 },
  { id: "residence", name: "Şehir manzaralı lüks rezidans", icon: "⌂", cost: 480000, tier: 4, desc: "Üst düzey kariyer için merkezi ve konforlu bir yaşam alanı.", bonus: "Prestij · haftalık gider ₺2.500", weeklyCost: 2500, weeklyMood: 3, weeklyStress: -3 }
];
const VEHICLES = [
  { id: "worn-bike", name: "Yıpranmış bisiklet", icon: "🚲", cost: 0, tier: 0, desc: "Bedava ulaşım; yokuşta bacaklarını maçtan önce yorabilir.", bonus: "Maç öncesi enerji −6 · yorgunluk +3", type: "bike", weeklyCost: 0, matchEnergyDrain: 6, matchFatigue: 3 },
  { id: "modified-bike", name: "Korna ve koltuklu modifiye bisiklet", icon: "🚲", cost: 1500, tier: 0, desc: "Mahalle turu ve kısa mesafeler için eğlenceli bir yükseltme.", bonus: "Maç öncesi enerji −2 · yorgunluk +1", type: "bike", weeklyCost: 0, matchEnergyDrain: 2, matchFatigue: 1 },
  { id: "motor-commuter", name: "Kuba Çita tarzı 50cc commuter", icon: "🏍️", cost: 12000, tier: 1, desc: "Kompakt commuter gövde; kısa mesafe ve kurye vardiyası için pratik.", paint: { name: "mat antrasit, koyu kırmızı yan kapak ve krem reflektör", body: "#424a4d", shade: "#20272d", accent: "#bd4b43", trim: "#d1b987", glass: "#253945" }, bonus: "Kurye geliri ₺350 · bakım ₺180/hafta · düşük kaza riski", type: "motorcycle", weeklyCost: 180, deliveryReward: 350, crashRisk: 0.025, repairCost: 550 },
  { id: "motor-raider", name: "TVS Raider 125cc commuter", icon: "🏍️", cost: 24500, tier: 1, desc: "Ekonomik yakıt tüketimiyle idmana ve işe ulaşım.", paint: { name: "metallic yarış kırmızısı, grafit şasi ve altın ince şerit", body: "#c7423d", shade: "#762d31", accent: "#e5b34e", trim: "#aebac0", glass: "#203342" }, bonus: "Kurye geliri ₺420 · bakım ₺220/hafta", type: "motorcycle", weeklyCost: 220, deliveryReward: 420, crashRisk: 0.03, repairCost: 650 },
  { id: "motor-naked", name: "QJ Motor SRK 125 R / Bajaj NS125", icon: "🏍️", cost: 42000, tier: 2, desc: "Sportif görünüşlü genç motoru; vlog ve kurye işi için uygun.", paint: { name: "saten füme, elektrik turuncusu depo çizgisi ve siyah motor bloğu", body: "#505b63", shade: "#252d34", accent: "#f07832", trim: "#d6dbe0", glass: "#172d3a" }, bonus: "Kurye geliri ₺500 · vlog takipçisi +50 · bakım ₺350/hafta", type: "motorcycle", weeklyCost: 350, deliveryReward: 500, crashRisk: 0.04, repairCost: 900, vlogFollowers: 50 },
  { id: "motor-premium", name: "Yamaha MT-125 / Honda CB125R", icon: "🏍️", cost: 86000, tier: 3, desc: "Üst segment başlangıç motoru; karizma ve sosyal medya görünürlüğü.", paint: { name: "derin metalik mavi, gümüş depo panelleri ve turkuaz jant şeridi", body: "#246bb2", shade: "#153b69", accent: "#52d4c8", trim: "#e1e8ed", glass: "#142b42" }, bonus: "Kurye geliri ₺600 · vlog takipçisi +80 · bakım ₺550/hafta", type: "motorcycle", weeklyCost: 550, deliveryReward: 600, crashRisk: 0.045, repairCost: 1300, vlogFollowers: 80, purchaseEffects: { fame: 2, mediaFollowers: 80 } },
  { id: "tofas", name: "İkinci el Tofaş Şahin", icon: "🚘", cost: 18500, tier: 0, desc: "Köşeli klasik sedan; yaşı belli olsa da yağmurdan korur, bakım ister.", paint: { name: "solmuş fildişi, koyu kahve tampon ve krom çıta", body: "#d5c7a6", shade: "#86765e", accent: "#ab8951", trim: "#e3e1d8", glass: "#354b58" }, bonus: "Moral +2 · bakım ₺400/hafta", type: "car", weeklyCost: 400 },
  { id: "sport-car", name: "Spor otomobil", icon: "🏎️", cost: 280000, tier: 4, desc: "Alçak, geniş coupe gövde; ilk büyük sözleşmenin ardından dikkat çeker.", paint: { name: "metallic gece grafiti, zümrüt yan çizgi ve siyah jant", body: "#46505b", shade: "#1d2732", accent: "#13a77b", trim: "#c2d0d5", glass: "#17283a" }, bonus: "Şöhret +5 · bakım ₺1.800/hafta", type: "car", weeklyCost: 1800, purchaseEffects: { fame: 5, mediaFollowers: 200 } },
  { id: "bike", name: "Şehir bisikleti", icon: "🚲", cost: 2500, tier: 0, desc: "Mahallede pratik ve ekonomik.", bonus: "Ulaşım gideri yok", type: "bike", weeklyCost: 0 },
  { id: "used-car", name: "Temiz kullanılmış hatchback", icon: "🚗", cost: 42000, tier: 0, desc: "Kompakt beş kapılı gövde, şehir içi kullanım ve dengeli bagaj alanı.", paint: { name: "metalik gümüş, petrol mavisi tampon detayı ve koyu cam", body: "#bdc8ce", shade: "#778993", accent: "#347a9b", trim: "#e8eef0", glass: "#203746" }, bonus: "Moral +2 · bakım ₺250/hafta", type: "car", weeklyCost: 250 },
  { id: "sedan", name: "Sportif sedan", icon: "🚙", cost: 185000, tier: 2, desc: "Uzun aks aralığı, dört kapı ve dengeli sportif yol tutuşuyla üst liglerin yol arkadaşı.", paint: { name: "gece laciverti, bronz ince çıta ve açık gümüş jant", body: "#204866", shade: "#102b42", accent: "#c49a58", trim: "#d7e0e3", glass: "#142d42" }, bonus: "Şöhret +3 · bakım ₺900/hafta", type: "car", weeklyCost: 900 },
  { id: "electric", name: "Elektrikli GT", icon: "🏎", cost: 520000, tier: 4, desc: "Akıcı fastback silueti, kapalı ön yüz ve sessiz elektrikli performans.", paint: { name: "inci beyazı, turkuaz ışık şeridi ve koyu cam tavan", body: "#e3ecec", shade: "#a4bbc0", accent: "#42d5c6", trim: "#f9ffff", glass: "#203747" }, bonus: "Şöhret +6 · bakım ₺2.000/hafta", type: "car", weeklyCost: 2000 }
];
const SPONSOR_BRANDS = [
  { brand: "Nike", productId: "boot-nike-mercurial", weeklyIncome: 420, upfront: 1400, weeks: 8, minFame: 4, minMatches: 5 },
  { brand: "adidas", productId: "boot-adidas-f50", weeklyIncome: 500, upfront: 1700, weeks: 8, minFame: 10, minMatches: 6 },
  { brand: "PUMA", productId: "boot-puma-future", weeklyIncome: 350, upfront: 1000, weeks: 8, minFame: 0, minMatches: 5 },
  { brand: "Proteinocean", productId: "food-protein", weeklyIncome: 280, upfront: 800, weeks: 6, minFame: 0, minMatches: 4 }
];
const INVESTMENT_CATALOG = [
  { id: "small-rental", kind: "property", name: "Küçük kiralık daire", category: "residential", cost: 45000, weeklyIncome: 420, weeklyMaintenance: 110, risk: "low", sharePercent: 100, saleDelayWeeks: 2, saleFeeRate: 0.04, minAge: 18, minTier: 0, description: "Ulaşımı kolay, düzenli kiracı talebi olan başlangıç mülkü." },
  { id: "city-apartment", kind: "property", name: "Şehir içi kiralık daire", category: "residential", cost: 125000, weeklyIncome: 950, weeklyMaintenance: 270, risk: "medium", sharePercent: 100, saleDelayWeeks: 2, saleFeeRate: 0.05, minAge: 20, minTier: 1, description: "Değeri dalgalanabilir; kira geliri konut piyasasına bağlı." },
  { id: "commercial-shop", kind: "property", name: "Ticari dükkân", category: "commercial", cost: 280000, weeklyIncome: 1950, weeklyMaintenance: 650, risk: "medium", sharePercent: 100, saleDelayWeeks: 3, saleFeeRate: 0.07, minAge: 20, minTier: 2, description: "İşlek bölgede daha yüksek kira, daha yüksek bakım gideri." },
  { id: "local-cafe-share", kind: "business", name: "Mahalle kafesi · %20 ortaklık", category: "business", cost: 28000, weeklyIncome: 180, weeklyMaintenance: 0, risk: "high", sharePercent: 20, saleDelayWeeks: 1, saleFeeRate: 0.06, minAge: 18, minTier: 0, description: "Küçük sermayeyle ortak ol; işletme performansı değerini etkiler." },
  { id: "sports-gym-share", kind: "business", name: "Spor salonu · %20 ortaklık", category: "business", cost: 52000, weeklyIncome: 340, weeklyMaintenance: 0, risk: "medium", sharePercent: 20, saleDelayWeeks: 2, saleFeeRate: 0.06, minAge: 18, minTier: 1, description: "Düzenli üyelik geliri sağlar; büyüme ve giderler piyasa riskine açık." },
  { id: "sports-tech-share", kind: "business", name: "Spor teknolojisi girişimi · %15 ortaklık", category: "business", cost: 145000, weeklyIncome: 620, weeklyMaintenance: 0, risk: "high", sharePercent: 15, saleDelayWeeks: 3, saleFeeRate: 0.1, minAge: 20, minTier: 2, description: "Yüksek büyüme potansiyeli kadar sermaye kaybı riski de taşır." },
  { id: "football-academy", kind: "academy", name: "Kendi futbol akademin", category: "academy", cost: 420000, weeklyIncome: 2500, weeklyMaintenance: 1300, risk: "medium", sharePercent: 100, saleDelayWeeks: 4, saleFeeRate: 0.1, minAge: 24, minTier: 3, description: "Genç oyuncular yetiştir, kulüplere gönder ve futbol sonrası da gelir elde et.", retirementEligible: true }
];
const ENTERTAINMENT_ASSETS = [
  { id: "crt-console", name: "Tüp televizyon ve eski konsol", icon: "📺", cost: 2500, tier: 0, desc: "Mahalle odasında maçlardan sonra kafa dağıt.", bonus: "Moral +3 · haftalık moral +1", weeklyCost: 40, weeklyMood: 1, weeklyStress: -1 },
  { id: "gaming-setup", name: "Oyun bilgisayarı ve konsol seti", icon: "🎮", cost: 18000, tier: 1, desc: "Oyun geceleriyle maç stresini azalt; elektrik giderini unutma.", bonus: "Moral +6 · haftalık moral +2 · elektrik ₺100", weeklyCost: 100, weeklyMood: 2, weeklyStress: -2 },
  { id: "ps5-tv", name: "Yeni nesil konsol ve geniş ekran TV", icon: "🎮", cost: 36000, tier: 2, desc: "Arkadaşlarınla turnuva düzenleyip maç stresini at.", bonus: "Haftalık moral +3 · stres −3 · elektrik ₺160", weeklyCost: 160, weeklyMood: 3, weeklyStress: -3 }
];
function vehicleDetails(id) { return VEHICLES.find(vehicle => vehicle.id === id) || null; }

const CAREER_ARCHETYPES = window.CareerData.CAREER_ARCHETYPES;
const CAREER_SCENARIO_PROFILES = window.CareerData.CAREER_SCENARIO_PROFILES;
const ACHIEVEMENTS = window.CareerData.ACHIEVEMENTS;
const createScenarioState = window.CareerData.createScenarioState;
const normalizeScenarioState = window.CareerData.normalizeScenarioState;
const updateScenarioAfterMatch = window.CareerData.updateScenarioAfterMatch;
function activeCareerScenarioProfile() {
  return CAREER_SCENARIO_PROFILES[state.start] || CAREER_SCENARIO_PROFILES.wonderkid;
}
function activeCareerScenarioPath() {
  return activeCareerScenarioProfile().paths[state.careerScenario?.path] || {};
}
function scenarioTrainingMultiplier() {
  const profile = activeCareerScenarioProfile();
  return clamp(profile.trainingMultiplier + (activeCareerScenarioPath().trainingMultiplier || 0), 0.9, 1.1);
}
const NEWS_HEADLINES = [
  { id: "studio-three-years", category: "Spor Programı", title: "Gece masasında yine Avrupa hesabı", text: "Eski futbolcular genç oyuncuların gelişim takvimini tartışırken yorumcuların biri üç yıla Avrupa tahmini yaptı." },
  { id: "studio-old-days", category: "Spor Programı", title: "Eski kaptandan nostaljik kıyas", text: "Program yorumcusu, bugünün gençlerinin daha fazla maç ve daha az dinlenme arasında sıkıştığını söyledi." },
  { id: "studio-statistics", category: "Spor Programı", title: "İstatistikler stüdyoyu ikiye böldü", text: "Bir yorumcu pas yüzdesini öne çıkarırken diğeri kritik anlardaki doğru kararı daha değerli buldu." },
  { id: "board-backing", category: "Yönetim", title: "Başkan: Hocamızın arkasındayız", text: "Yönetim, son haftalardaki sonuçlara rağmen teknik heyete güven mesajı verdi." },
  { id: "transfer-paperwork", category: "Transfer Kulisi", title: "Son gün evrak telaşı", text: "Kulüp çevresinde kiralık ve bonservis görüşmelerinin son saatlere kadar sürdüğü konuşuluyor." },
  { id: "bonus-debate", category: "Yönetim", title: "Prim toplantısı uzadı", text: "Oyuncuların maç başı primleri ve sezon hedefleri üzerine yapılan görüşmede ortak noktaya varılmaya çalışılıyor." },
  { id: "ref-var-check", category: "Hakem · VAR", title: "VAR çizgisi tartışması yeniden gündemde", text: "Hafta sonundaki kritik pozisyon, spor programlarında ve taraftar hesaplarında uzun süre konuşuldu." },
  { id: "discipline-board", category: "Hakem · PFDK", title: "Disiplin kurulu kararları bekleniyor", text: "Tartışmalı kartların ardından kulüplerin kurul açıklamasını takip ettiği bildirildi." },
  { id: "fixture-pressure", category: "Lig Gündemi", title: "Fikstür sıkışıklığı teknik heyetleri düşündürüyor", text: "Peş peşe gelen maçlar, rotasyon ve oyuncu sağlığı tartışmalarını yeniden öne çıkardı." },
  { id: "away-bus", category: "Alt Lig", title: "Uzun deplasman yolculuğu başladı", text: "Alt lig ekipleri zorlu hava ve yol koşullarına rağmen maç öncesi hazırlıklarını sürdürüyor." },
  { id: "ground-condition", category: "Alt Lig", title: "Zemin şartları maç planını değiştirebilir", text: "Teknik ekipler, ağır sahada ikili mücadele ve enerji yönetiminin belirleyici olacağını düşünüyor." },
  { id: "academy-scout", category: "Altyapı", title: "Scoutlar gençlik maçlarında not tuttu", text: "Birden fazla kulübün gözlemcisi altyapı karşılaşmalarında genç oyuncuları takip etti." },
  { id: "cup-underdog", category: "Kupa", title: "Kupa haftasında sürpriz hesapları", text: "Alt lig temsilcileri, güçlü rakiplerine karşı disiplinli oyunla tur arayacak." },
  { id: "captaincy-talk", category: "Takım Gündemi", title: "Soyunma odasında liderlik konuşuluyor", text: "Takım içindeki genç ve deneyimli oyuncuların sorumluluk paylaşımı gündeme geldi." },
  { id: "press-conference", category: "Basın", title: "Basın toplantısında temkinli mesajlar", text: "Teknik heyet, sonuçtan bağımsız olarak oyuncuların gelişim ve toparlanma sürecine vurgu yaptı." },
  { id: "supporters-visit", category: "Tribün", title: "Taraftarlar antrenman tesisinde takıma destek verdi", text: "Tribünden gelen mesajlarda mücadele ve forma aidiyetinin önemine dikkat çekildi." },
  { id: "injury-management", category: "Sağlık Ekibi", title: "Kulüp doktorlarından yük uyarısı", text: "Sağlık ekipleri yoğun fikstürde uyku, toparlanma ve kademeli yük artışının önemini hatırlattı." },
  { id: "lower-league-rivalry", category: "Alt Lig", title: "Anadolu deplasmanında tribünler hazır", text: "Yerel rekabetin yüksek olduğu karşılaşma öncesi ev sahibi taraftarlar tribün çağrısı yaptı." },
  { id: "fan-rumour", category: "Transfer Kulisi", title: "Sosyal medyada doğrulanmamış iddia", text: "Taraftar hesaplarında dolaşan transfer söylentisi için kulüplerden resmi açıklama gelmedi." },
  { id: "training-load", category: "Sağlık Ekibi", title: "Kondisyon ekibi dinlenme planını güncelledi", text: "Antrenman yoğunluğu, oyuncuların yorgunluk ve maç yüküne göre yeniden değerlendiriliyor." },
  { id: "wonderkid-watch", category: "Kişisel Dosya", title: "Akademinin altın çocuğu mercek altında", text: "Altyapıdan gelen genç yeteneğin her dokunuşu beklenti ve sabır tartışmasını büyütüyor.", archetype: "wonderkid" },
  { id: "warrior-watch", category: "Kişisel Dosya", title: "Çamurdan çıkan inatçı üst lig radarında", text: "Zorlu deplasmanlarda gösterilen mücadele, üst kademe kulüplerinin scout raporlarına girdi.", archetype: "lower-league-warrior" },
  { id: "captain-return", category: "Kişisel Dosya", title: "Kırık Kaptan için dönüş takvimi başladı", text: "Eski genç milli kaptan, 14 aylık tedavi sonrası doktorun kontrollü yük sınırıyla yeniden ritim arıyor.", archetype: "broken-captain" },
  { id: "captain-doubt", category: "Kişisel Dosya", title: "Tribünde aynı soru: Eski gücüne dönecek mi?", text: "Kritik ikili mücadeleler ve kondisyon seviyesi, dönüş yapan kaptanın önündeki ilk sınavlar olacak.", archetype: "broken-captain" }
];

function freshState() {
  const careerSeed = (Date.now() ^ Math.floor(Math.random() * 0x100000000)) >>> 0;
  return {
    saveVersion: SAVE_SCHEMA_VERSION,
    player: null, page: "dashboard", week: 1, ageWeeks: 0, careerSeed, randomSeed: careerSeed, money: 1200, stats: { skill: 35, fatigue: 12, morale: 65, stress: 16, fame: 0, family: 70, chem: 50, energy: 88, mental: 70, speed: 50, streetRating: 15, resilience: 75, form: 72 },
    pro: false, proTier: 0, proMatches: 0, club: "", rival: "", position: "", city: "", originRegion: "turkey", neighborhood: "", streetSurface: "school", streetRule: "Profesyonel kulüp futbolu", start: "wonderkid", careerStage: "u19", personality: "Mütevazı", streetMatchRisk: false,
    professionalAcademy: false, academyDivision: "U19", firstTeam: false, coachTrust: 48, fanLove: 50, presidentOpinion: 50, mentality: "balanced",
    leagueKind: null, leagueCountry: "Türkiye", leagueGroup: null, season: 1, fixtures: [], standings: [], teamRatings: {}, competitions: [], europeanQualified: false, transferOffer: null,
    pendingPressConference: null, unlockedPerks: [], activePerk: null,
    contract: { salary: 0, goalBonus: 0, releaseClause: 0, negotiations: 0, lastNegotiationWeek: 0, starterGuaranteed: false },
    overall: 0, matches: 0, goals: 0, assists: 0, ratingTotal: 0, seasonStats: { matches: 0, goals: 0, assists: 0, ratingTotal: 0, saves: 0, cleanSheets: 0, penaltiesSaved: 0, tackles: 0, interceptions: 0, minutes: 0, yellowCards: 0, bestRating: 0, worstRating: 10, marketValueStart: 0, marketValueEnd: 0 }, stageMatches: 0, stageRatingTotal: 0, lastRating: null, lastResult: "Kariyerin başladı",
    inventory: [], equipped: { boot: null, accessory: null, outfit: null, grooming: null }, appearance: { street: "Mahalle stili", match: "Kulüp forması", grooming: "Klasik mahalle berberi" },
    home: null, car: null, entertainment: null, carCondition: 100, carMirrorBroken: false, deliveryShiftWeek: 0, motorVlogWeek: 0, dietitianWeeks: 0, consumableUseWeeks: {},
    debt: 0, debtWeeks: 0, postWeek: 0, supportCommunityWeek: 0, psychSessionWeek: 0, backupReminderWeek: 0, firstGuideDismissed: false, investments: { assets: [], history: [], realizedProfit: 0, sponsorAllocationPercent: 0, milestones: [], postCareerYears: 0, lastMarketNewsWeek: 0 }, injury: null, selectedPlan: null, lastPlan: null, planSkipped: false, trainingStreak: 0, trainingFocus: "dribbling", socialStreak: 0, planHistory: [],
    pendingEvents: [], recentNews: [], newsArchive: [], usedNews: [], recentComments: [], match: null, lastMatchStartingConfidence: null, matchPlayed: false, leagueMatchPlayed: false, cupMatchPlayed: false, matchPlayMode: "interactive", matchSpeed: "normal", eventCooldown: 0, firstGuideDismissed: false, rivalComparisonWeek: 0, careerRival: null, weekPlans: [], mediaFollowers: 0,
    agent: null, agentOffer: false, agentDeclined: false, marketValue: 0, sponsorIncome: 0, sponsorOffer: null, activeSponsor: null, sponsorCooldownUntil: 0,
    nationalInvite: null, nationalCaps: 0, nationalTournaments: 0,
    captain: false, captainTalkWeek: 0, yellowCards: 0, yellowCardsCareer: 0, suspensionMatches: 0, coachProfile: null, teammates: [], achievements: [], loanOffer: false, loan: null,
    chronicInjury: null, returnFear: false, familyVisitCooldown: 0, communitySupport: 0,
    recentMatchRatings: [], recentHighlightIds: [], recentHighlightSourceIds: [], recentLiveCommentaryTexts: [], recentLiveSurpriseCategories: [],
    storyEvent: null, storyHistory: [], pendingStoryFollowUps: [], decisionMemory: [],
    careerScenario: createScenarioState("wonderkid"),
    matchAwards: [], opponentMemory: {}, oldClubRelations: {}, clubHistory: [],
    careerMoments: [], careerRecords: {}, teamMorale: 55, fanReputation: 50, seasonStory: null,
    agentTrust: 55, teammateRivalries: {}, opponentRivalries: {}, careerGoalStreak: 0, careerLongestGoalStreak: 0,
    worldState: { nextEventWeek: 8, transfers: [], managerChanges: [], teamDevelopment: {} },
    careerBreakpoints: [],
    careerRival: null, rivalComparisonWeek: 0,
    storyTraits: { archetype: "wonderkid", careerStartRoute: "", weakFoot: 0, refereeRespect: 0, divingSkill: 0, tacticalFit: 0, coachTactic: "Dengeli", setPieceSkill: 0, freeKickStyle: "", facilityLevel: 1, leadership: 0, contractAwareness: 0, injuryConfidence: 0, injuryRisk: false, nutrition: 0, financialLiteracy: 0, friendBond: 60, retirementPlan: "", nationalChoice: "", bootSponsor: "", starterStatus: "Normal", foreignStatus: "Yerli statüsü", shirtNumber: 0, styleFollowing: 0, ownGoalRecovery: 0, communityTies: 0, coldReadiness: 0, returnToRoots: false, potential: 84, potentialCap: 84, potentialRange: "84–90", archetypeMilestones: [], gameVision: 0, composure: 0, passIQ: 0, setPieceIQ: 0, workloadLimit: 100 },
    careerRetired: false, careerArchived: false, retirementPromptSeason: 0, retirementRole: null, retirementReview: null, coachCareer: null,
    seasonHistory: [], seasonObjectives: [], seasonObjectivesSeason: 0
  };
}
let state = freshState();
let activeToast;
let shopFilter = "all";
let shopTierFilter = "all";
let shopSearch = "";
let shopVisibleCount = 48;
let shopSearchTimer = null;
let activeSlot = 0;
let saveSlotsWarning = "";
let corruptSaveRaw = null;
let matchClockTimer = null;
const MATCH_CLOCK_TICK_MS = 200;
const MATCH_CLOCK_SPEEDS = Object.freeze({ normal: 12, fast: 24, veryFast: 48 });
function playMatchCue(type = "goal") {
  if (localStorage.getItem("sokagin-match-sound") === "false") return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type === "whistle" ? "square" : "sine";
    oscillator.frequency.setValueAtTime(type === "whistle" ? 880 : 220, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(type === "whistle" ? 660 : 440, context.currentTime + 0.18);
    gain.gain.setValueAtTime(0.05, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.25);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.26);
  } catch (error) {
    console.warn("Maç ses çalınamadı:", error);
  }
}
let advanceWeekInProgress = false;
let autoSaveTimer = null;
let settingsReturnToWelcome = false;
let careerManagerReturnToWelcome = false;
let feedbackReturnToSettings = false;
let feedbackReturnToWelcome = false;
let pendingConfirmation = null;
let legacySaveRaw = null;
let lastSavedSlotsRaw = null;
let saveRevisionCounter = 0;
let slotStoreCorrupted = false;
let saveConflictNotified = false;
let lastRenderedSnapshot = null;
let lastStableStateSnapshot = null;
let runtimeRecoveryRequired = false;
let runtimeStateRecovered = false;

function openDialogExclusively(dialog, returnToWelcome = false) {
  if (!dialog) return;
  const settingsDialog = document.getElementById("settings-dialog");
  document.querySelectorAll("dialog[open]").forEach(openDialog => {
    if (openDialog === dialog) return;
    if (openDialog === settingsDialog) settingsReturnToWelcome = false;
    openDialog.close();
  });
  settingsReturnToWelcome = dialog === settingsDialog && returnToWelcome;
  if (!dialog.open) dialog.showModal();
}

function showConfirmationDialog({ title, message, confirmLabel, onConfirm }) {
  const dialog = document.getElementById("confirm-dialog");
  if (!dialog || dialog.open || typeof onConfirm !== "function") {
    throw new Error("Onay penceresi açılamadı.");
  }
  document.getElementById("confirm-title").textContent = title;
  document.getElementById("confirm-message").textContent = message;
  document.getElementById("confirm-accept").textContent = confirmLabel;
  pendingConfirmation = onConfirm;
  dialog.showModal();
}

function migrateSavedCareer(saved) {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return null;
  let version = saved.saveVersion === undefined ? 0 : saved.saveVersion;
  if (!Number.isInteger(version) || version < 0 || version > SAVE_SCHEMA_VERSION) return null;
  let migrated = { ...saved };
  while (version < SAVE_SCHEMA_VERSION) {
    if (version === 0) migrated = { ...migrated, saveVersion: 1 };
    else if (version === 1) migrated = {
      ...migrated,
      saveVersion: 2,
      ageWeeks: Number.isInteger(migrated.ageWeeks) ? migrated.ageWeeks : Math.max(0, ((migrated.week || 1) - 1) % 52),
      consumableUseWeeks: migrated.consumableUseWeeks && typeof migrated.consumableUseWeeks === "object"
        ? migrated.consumableUseWeeks
        : {}
    };
    else if (version === 2) migrated = { ...migrated, saveVersion: 3 };
    else if (version === 3) {
      const profileId = migrated.start || migrated.storyTraits?.archetype;
      migrated = {
        ...migrated,
        saveVersion: 4,
        careerScenario: {
          ...createScenarioState(profileId),
          initialContactsApplied: true
        }
      };
    }
    else if (version === 4) migrated = {
      ...migrated,
      saveVersion: 5,
      lastMatchStartingConfidence: [65, 70, 75, 80, 85].includes(migrated.lastMatchStartingConfidence)
        ? migrated.lastMatchStartingConfidence
        : null
    };
    else return null;
    version = migrated.saveVersion;
  }
  return migrated;
}

function saveSlotKey(index) {
  return `${SAVE_SLOT_KEY_PREFIX}${index}`;
}
function isValidSavedCareer(saved) {
  return Boolean(saved && typeof saved === "object" && !Array.isArray(saved) &&
    saved.player && typeof saved.player === "object" && !Array.isArray(saved.player) &&
    saved.stats && typeof saved.stats === "object" && !Array.isArray(saved.stats) &&
    Number.isFinite(saved.week) && saved.week >= 1);
}
function readSaveSlots() {
  corruptSaveRaw = null;
  legacySaveRaw = null;
  slotStoreCorrupted = false;
  saveSlotsWarning = "";
  let revision;
  try {
    revision = localStorage.getItem(SAVE_SLOTS_REVISION_KEY);
  } catch (error) {
    saveSlotsWarning = "Tarayıcı kayıt alanı okunamadı. Depolama izinlerini kontrol et.";
    slotStoreCorrupted = true;
    console.error("Kariyer kayıt sürümü okunamadı:", error);
    return Array(SAVE_SLOT_COUNT).fill(null);
  }
  if (revision !== null) {
    if (!revision || revision.length > 128) {
      corruptSaveRaw = revision;
      slotStoreCorrupted = true;
      saveSlotsWarning = "Kariyer kayıt sürümü geçersiz. Kayıtların üzerine yazılmadı.";
      console.error("Kariyer kayıt sürümü geçersiz biçimde.");
      return Array(SAVE_SLOT_COUNT).fill(null);
    }
    const slots = Array(SAVE_SLOT_COUNT).fill(null);
    for (let index = 0; index < SAVE_SLOT_COUNT; index++) {
      let raw;
      try {
        raw = localStorage.getItem(saveSlotKey(index));
      } catch (error) {
        saveSlotsWarning = "Tarayıcı kayıt yuvaları okunamadı. Depolama izinlerini kontrol et.";
        slotStoreCorrupted = true;
        console.error(`Kariyer ${index + 1} yuvası okunamadı:`, error);
        return slots;
      }
      if (raw === null) continue;
      try {
        const saved = JSON.parse(raw);
        if (isValidSavedCareer(saved)) {
          slots[index] = saved;
          if (saved.saveVersion === undefined || saved.saveVersion === 0) legacySaveRaw = raw;
        } else {
          corruptSaveRaw = raw;
          saveSlotsWarning = "Bir veya daha fazla kariyer kaydı bozuk. Sağlam kayıtlar korunuyor; bozuk verinin yedeği ilk yazımda alınacak.";
          console.error(`Kariyer ${index + 1} kaydı geçersiz biçimde; bu yuva boş gösteriliyor.`);
        }
      } catch (error) {
        corruptSaveRaw = raw;
        saveSlotsWarning = "Bir veya daha fazla kariyer kaydı bozuk. Sağlam kayıtlar korunuyor; bozuk verinin yedeği ilk yazımda alınacak.";
        console.error(`Kariyer ${index + 1} kaydı okunamadı:`, error);
      }
    }
    return slots;
  }

  let rawSlots;
  try {
    rawSlots = localStorage.getItem(SAVE_SLOTS_KEY);
  } catch (error) {
    saveSlotsWarning = "Tarayıcı kayıt alanı okunamadı. Depolama izinlerini kontrol et.";
    console.error("Eski kariyer kayıt yuvaları okunamadı:", error);
    return Array(SAVE_SLOT_COUNT).fill(null);
  }
  if (rawSlots) {
    try {
      const parsedSlots = JSON.parse(rawSlots);
      if (!Array.isArray(parsedSlots)) throw new Error("Kayıt yuvaları beklenen biçimde değil.");
      if (parsedSlots.some(saved => saved && typeof saved === "object" &&
          (saved.saveVersion === undefined || saved.saveVersion === 0))) {
        legacySaveRaw = rawSlots;
      }
      return Array.from({ length: SAVE_SLOT_COUNT }, (_, index) => {
        const saved = parsedSlots[index];
        if (saved == null) return null;
        if (isValidSavedCareer(saved)) return saved;
        corruptSaveRaw = rawSlots;
        saveSlotsWarning = "Bir veya daha fazla kariyer kaydı bozuk. Sağlam kayıtlar korunuyor; bozuk verinin yedeği ilk yazımda alınacak.";
        console.error(`Kariyer ${index + 1} kaydı geçersiz biçimde; bu yuva boş gösteriliyor.`);
        return null;
      });
    } catch (error) {
      corruptSaveRaw = rawSlots;
      saveSlotsWarning = "Kariyer kayıt listesi bozuk. Eski kayıt varsa kurtarılacak; yeni kayıt yazılırken bozuk verinin yedeği alınacak.";
      console.error("Bozuk kayıt yuvası verisi; eski kayıt kurtarılmaya çalışılıyor:", error);
      const fallbackSlots = Array(SAVE_SLOT_COUNT).fill(null);
      try {
        const legacySave = localStorage.getItem(SAVE_KEY);
        if (legacySave) {
          const parsedLegacy = JSON.parse(legacySave);
          if (isValidSavedCareer(parsedLegacy)) fallbackSlots[0] = parsedLegacy;
        }
      } catch (legacyError) {
        console.error("Eski tek-kayıt yedeği de okunamadı:", legacyError);
      }
      return fallbackSlots;
    }
  }
  const slots = Array(SAVE_SLOT_COUNT).fill(null);
  try {
    const legacySave = localStorage.getItem(SAVE_KEY);
    if (legacySave) {
      const parsedLegacy = JSON.parse(legacySave);
      if (isValidSavedCareer(parsedLegacy)) {
        slots[0] = parsedLegacy;
        legacySaveRaw = JSON.stringify({ legacySave });
      } else {
        saveSlotsWarning = "Eski kariyer kaydı bozuk; yeni bir kariyer başlatabilirsin.";
      }
    }
  } catch (error) {
    saveSlotsWarning = "Eski kariyer kaydı okunamadı; yeni bir kariyer başlatabilirsin.";
    console.error("Eski kariyer kaydı okunamadı:", error);
  }
  return slots;
}
function createSaveRevision() {
  if (window.crypto && typeof window.crypto.getRandomValues === "function") {
    const random = new Uint32Array(2);
    window.crypto.getRandomValues(random);
    return `${Date.now()}-${random[0].toString(36)}-${random[1].toString(36)}`;
  }
  saveRevisionCounter++;
  return `${Date.now()}-${saveRevisionCounter}`;
}
function writeSaveSlots(slots) {
  if (!Array.isArray(slots) || slots.length !== SAVE_SLOT_COUNT) {
    throw new Error("Kariyer yuvaları beklenen biçimde değil.");
  }
  if (slotStoreCorrupted) {
    throw new Error("Kayıt sürümü okunamadı; var olan kayıtların üzerine yazılmadı.");
  }
  if (corruptSaveRaw !== null &&
      !preserveBackupOnce(CORRUPT_SAVE_BACKUP_KEY, corruptSaveRaw, "Bozuk kayıt yedeği alınamadı")) {
    throw new Error("Bozuk kayıt yedeği alınamadı; kayıtların üzerine yazılmadı.");
  }
  if (legacySaveRaw !== null &&
      !preserveBackupOnce(SAVE_MIGRATION_BACKUP_KEY, legacySaveRaw, "Eski kayıt yedeği alınamadı")) {
    throw new Error("Eski kayıt yedeği alınamadı; kayıtların üzerine yazılmadı.");
  }
  const previousRevision = localStorage.getItem(SAVE_SLOTS_REVISION_KEY);
  const previousLegacySlots = previousRevision === null ? localStorage.getItem(SAVE_SLOTS_KEY) : null;
  if (previousLegacySlots !== null) {
    preserveBackupOnce(SAVE_MIGRATION_BACKUP_KEY, previousLegacySlots, "Eski kayıt yuvaları yedeği alınamadı");
  }
  const previousSlots = Array.from({ length: SAVE_SLOT_COUNT }, (_, index) =>
    localStorage.getItem(saveSlotKey(index))
  );
  const revision = createSaveRevision();
  try {
    slots.forEach((saved, index) => {
      const key = saveSlotKey(index);
      if (saved === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(saved));
    });
    localStorage.setItem(SAVE_SLOTS_REVISION_KEY, revision);
  } catch (error) {
    try {
      previousSlots.forEach((saved, index) => restoreSaveStorageValue(saveSlotKey(index), saved));
      restoreSaveStorageValue(SAVE_SLOTS_REVISION_KEY, previousRevision);
    } catch (restoreError) {
      console.error("Toplu kayıt yazımı başarısız oldu; önceki yuvaların tamamı geri yüklenemedi:", restoreError);
    }
    throw error;
  }
  lastSavedSlotsRaw = revision;
  corruptSaveRaw = null;
  legacySaveRaw = null;
}
function preserveBackupOnce(key, raw, message) {
  try {
    if (raw !== null && localStorage.getItem(key) === null) localStorage.setItem(key, raw);
    return true;
  } catch (error) {
    console.error(message, error);
    return false;
  }
}
function restoreState(parsed) {
  parsed = migrateSavedCareer(parsed);
  if (!parsed || !parsed.player || !parsed.stats || typeof parsed.week !== "number") {
    console.error("Kariyer kaydı desteklenmeyen sürümde veya geçersiz biçimde.");
    return false;
  }
  const defaults = freshState();
  const savedTraits = parsed.storyTraits && typeof parsed.storyTraits === "object" ? { ...parsed.storyTraits } : {};
  const archetype = Object.prototype.hasOwnProperty.call(CAREER_ARCHETYPES, parsed.start)
    ? parsed.start
    : Object.prototype.hasOwnProperty.call(CAREER_ARCHETYPES, savedTraits.archetype)
      ? savedTraits.archetype
      : "wonderkid";
  if (savedTraits.starterStatus === "Yedek / rotasyon") {
    savedTraits.starterStatus = archetype === "wonderkid" ? "İlk 11 başlangıcı" : "Yedek / rotasyon başlangıcı";
  }
  const savedStoryId = parsed.storyEvent && parsed.storyEvent.id;
  state = {
    ...defaults, ...parsed, start: archetype, stats: { ...defaults.stats, ...parsed.stats },
    investments: InvestmentSimulation.normalizePortfolio(parsed.investments),
    seasonStats: parsed.seasonStats && typeof parsed.seasonStats === "object"
      ? { ...defaults.seasonStats, ...parsed.seasonStats }
      : { ...defaults.seasonStats },
    equipped: { ...defaults.equipped, ...(parsed.equipped || {}) },
    appearance: { ...defaults.appearance, ...(parsed.appearance || {}) },
    leagueCountry: CLUB_LEAGUE_DATA[parsed.leagueCountry] ? parsed.leagueCountry :
      CLUB_LEAGUE_DATA[parsed.country] ? parsed.country :
      parsed.careerStage === "international" && parsed.pro ? null :
      CLUB_LEAGUE_DATA[parsed.player.country] ? parsed.player.country : null,
    contract: { ...defaults.contract, ...(parsed.contract || {}) },
    storyTraits: { ...defaults.storyTraits, ...savedTraits, archetype },
    careerScenario: normalizeScenarioState(parsed.careerScenario, archetype),
    storyEvent: STORY_EVENTS.find(event => event.id === savedStoryId) || null,
    storyHistory: Array.isArray(parsed.storyHistory) ? parsed.storyHistory.filter(id => STORY_EVENTS.some(event => event.id === id)) : [],
    careerStage: (!parsed.careerStage || parsed.careerStage === "amateur")
      ? "u19"
      : parsed.careerStage,
    stageMatches: Number.isInteger(parsed.stageMatches) ? parsed.stageMatches : parsed.matches || 0,
    stageRatingTotal: Number.isFinite(parsed.stageRatingTotal) ? parsed.stageRatingTotal : parsed.ratingTotal || 0,
    weekPlans: Array.isArray(parsed.weekPlans) ? parsed.weekPlans.slice(0, 4) : [],
    recentMatchRatings: Array.isArray(parsed.recentMatchRatings)
      ? parsed.recentMatchRatings.filter(rating => Number.isFinite(rating) && rating >= 4.5 && rating <= 10).slice(-5)
      : [],
    recentHighlightIds: Array.isArray(parsed.recentHighlightIds)
      ? parsed.recentHighlightIds.filter(id => typeof id === "string").slice(-MAX_RECENT_HIGHLIGHTS)
      : [],
    recentHighlightSourceIds: Array.isArray(parsed.recentHighlightSourceIds)
      ? parsed.recentHighlightSourceIds.filter(id => typeof id === "string").slice(-8)
      : [],
    recentLiveCommentaryTexts: Array.isArray(parsed.recentLiveCommentaryTexts)
      ? parsed.recentLiveCommentaryTexts.filter(text => typeof text === "string").slice(-24)
      : [],
    recentLiveSurpriseCategories: Array.isArray(parsed.recentLiveSurpriseCategories)
      ? parsed.recentLiveSurpriseCategories.filter(category => typeof category === "string").slice(-4)
      : [],
    seasonHistory: Array.isArray(parsed.seasonHistory)
      ? parsed.seasonHistory.filter(season => season && typeof season === "object" && !Array.isArray(season)).slice(-40)
      : []
  };
  if (!parsed.careerScenario) state.careerScenario.initialContactsApplied = true;
  state.trainingFocus = TRAINING_FOCI.some(focus => focus.id === parsed.trainingFocus)
    ? parsed.trainingFocus
    : defaults.trainingFocus;
  state.matchPlayMode = ["interactive", "simulate", "critical"].includes(parsed.matchPlayMode)
    ? parsed.matchPlayMode
    : defaults.matchPlayMode;
  state.matchSpeed = Object.prototype.hasOwnProperty.call(MATCH_CLOCK_SPEEDS, parsed.matchSpeed)
    ? parsed.matchSpeed
    : defaults.matchSpeed;
  state.week = Math.max(1, Number.isFinite(state.week) ? Math.floor(state.week) : 1);
  state.ageWeeks = Number.isInteger(state.ageWeeks) ? clamp(state.ageWeeks, 0, 51) : Math.max(0, (state.week - 1) % 52);
  state.randomSeed = Number.isInteger(state.randomSeed) ? state.randomSeed >>> 0 : defaults.randomSeed;
  state.careerSeed = Number.isInteger(parsed.careerSeed) ? parsed.careerSeed >>> 0 : state.randomSeed;
  state.consumableUseWeeks = state.consumableUseWeeks && typeof state.consumableUseWeeks === "object" &&
    !Array.isArray(state.consumableUseWeeks) ? state.consumableUseWeeks : {};
  state.season = Math.max(1, Number.isFinite(state.season) ? Math.floor(state.season) : 1);
  state.teamRatings = parsed.teamRatings && typeof parsed.teamRatings === "object" && !Array.isArray(parsed.teamRatings)
    ? Object.fromEntries(Object.entries(parsed.teamRatings).filter(([, rating]) =>
      Number.isFinite(rating) && rating >= 35 && rating <= 100))
    : {};
  state.competitions = Array.isArray(parsed.competitions) ? parsed.competitions.filter(competition =>
    competition && typeof competition.id === "string" && Array.isArray(competition.rounds) &&
    Number.isInteger(competition.currentRound) && competition.currentRound >= 0 &&
    competition.currentRound < competition.rounds.length &&
    competition.rounds.every(round => round && Array.isArray(round.fixtures))) : [];
  state.europeanQualified = Boolean(parsed.europeanQualified);
  state.loanOffer = parsed.loanOffer && typeof parsed.loanOffer === "object" && !Array.isArray(parsed.loanOffer)
    ? parsed.loanOffer
    : Boolean(parsed.loanOffer);
  state.leagueMatchPlayed = typeof parsed.leagueMatchPlayed === "boolean"
    ? parsed.leagueMatchPlayed
    : Boolean(parsed.matchPlayed && (!parsed.match || parsed.match.competition !== "cup"));
  state.cupMatchPlayed = typeof parsed.cupMatchPlayed === "boolean"
    ? parsed.cupMatchPlayed
    : Boolean(parsed.matchPlayed && parsed.match && parsed.match.competition === "cup");
  ["matches", "goals", "assists"].forEach(key => {
    state.seasonStats[key] = Math.max(0, Number.isFinite(state.seasonStats[key]) ? Math.floor(state.seasonStats[key]) : 0);
  });
  state.seasonStats.ratingTotal = Math.max(0, Number.isFinite(state.seasonStats.ratingTotal) ? state.seasonStats.ratingTotal : 0);
  state.player.age = Math.max(17, Math.min(40, Number.isFinite(state.player.age) ? Math.floor(state.player.age) : 17));
  state.money = Math.max(0, Number.isFinite(state.money) ? state.money : defaults.money);
  state.yellowCards = Math.max(0, Number.isFinite(state.yellowCards) ? Math.floor(state.yellowCards) : 0);
  state.yellowCardsCareer = Math.max(0, Number.isFinite(parsed.yellowCardsCareer) ? Math.floor(parsed.yellowCardsCareer) : state.yellowCards);
  state.decisionMemory = Array.isArray(parsed.decisionMemory)
    ? parsed.decisionMemory.filter(item => item && typeof item.title === "string").slice(0, 100)
    : [];
  state.matchAwards = Array.isArray(parsed.matchAwards)
    ? parsed.matchAwards.filter(item => item && typeof item.title === "string").slice(0, 100)
    : [];
  state.opponentMemory = parsed.opponentMemory && typeof parsed.opponentMemory === "object" &&
    !Array.isArray(parsed.opponentMemory) ? parsed.opponentMemory : {};
  state.oldClubRelations = parsed.oldClubRelations && typeof parsed.oldClubRelations === "object" &&
    !Array.isArray(parsed.oldClubRelations) ? parsed.oldClubRelations : {};
  state.clubHistory = Array.isArray(parsed.clubHistory)
    ? parsed.clubHistory.filter(item => typeof item === "string").slice(-20)
    : [];
  state.worldState = parsed.worldState && typeof parsed.worldState === "object"
    ? {
      nextEventWeek: Number.isFinite(parsed.worldState.nextEventWeek) ? parsed.worldState.nextEventWeek : 8,
      transfers: Array.isArray(parsed.worldState.transfers) ? parsed.worldState.transfers.slice(-20) : [],
      managerChanges: Array.isArray(parsed.worldState.managerChanges) ? parsed.worldState.managerChanges.slice(-20) : [],
      teamDevelopment: parsed.worldState.teamDevelopment && typeof parsed.worldState.teamDevelopment === "object"
        ? parsed.worldState.teamDevelopment : {}
    }
    : { nextEventWeek: 8, transfers: [], managerChanges: [], teamDevelopment: {} };
  state.careerBreakpoints = Array.isArray(parsed.careerBreakpoints)
    ? parsed.careerBreakpoints.filter(item => item && typeof item.id === "string").slice(-20)
    : [];
  state.coachProfile = parsed.coachProfile && typeof parsed.coachProfile === "object" ? parsed.coachProfile : null;
  state.storyTraits.potential = Number.isFinite(state.storyTraits.potential) ? clamp(state.storyTraits.potential) : defaults.storyTraits.potential;
  state.storyTraits.potentialCap = Number.isFinite(parsed.storyTraits?.potentialCap)
    ? clamp(parsed.storyTraits.potentialCap, 0, state.storyTraits.potential)
    : state.storyTraits.archetype === "broken-captain" ? 76 : state.storyTraits.potential;
  state.storyTraits.archetypeMilestones = Array.isArray(state.storyTraits.archetypeMilestones)
    ? state.storyTraits.archetypeMilestones.filter(item => typeof item === "string")
    : [];
  state.usedNews = Array.isArray(parsed.usedNews) ? parsed.usedNews.filter(item => typeof item === "string") : [];
  state.careerRival = parsed.careerRival && typeof parsed.careerRival === "object" &&
    typeof parsed.careerRival.name === "string" ? parsed.careerRival : null;
  state.rivalComparisonWeek = Number.isFinite(parsed.rivalComparisonWeek) ? parsed.rivalComparisonWeek : 0;
  state.newsArchive = Array.isArray(parsed.newsArchive)
    ? parsed.newsArchive.filter(item => item && typeof item.title === "string" && typeof item.text === "string").slice(0, 100)
    : [];
  Object.keys(state.stats).forEach(key => {
    state.stats[key] = clamp(Number.isFinite(state.stats[key]) ? Number(state.stats[key]) : defaults.stats[key] || 0);
  });
  [
    "fixtures", "standings", "pendingEvents", "recentNews", "newsArchive", "usedNews", "recentComments",
    "inventory", "unlockedPerks", "planHistory", "seasonHistory", "storyHistory", "pendingStoryFollowUps",
    "decisionMemory", "matchAwards", "clubHistory", "careerBreakpoints", "teammates", "achievements",
    "careerMoments"
  ].forEach(key => {
    if (!Array.isArray(state[key])) state[key] = [];
  });
  state.careerRecords = parsed.careerRecords && typeof parsed.careerRecords === "object" && !Array.isArray(parsed.careerRecords)
    ? parsed.careerRecords
    : {};
  state.teamMorale = Number.isFinite(parsed.teamMorale) ? clamp(parsed.teamMorale) : 55;
  state.fanReputation = Number.isFinite(parsed.fanReputation)
    ? clamp(parsed.fanReputation)
    : clamp(Number.isFinite(state.fanLove) ? state.fanLove : 50);
  state.seasonStory = parsed.seasonStory && typeof parsed.seasonStory === "object" ? parsed.seasonStory : null;
  state.agentTrust = Number.isFinite(parsed.agentTrust) ? clamp(parsed.agentTrust) : 55;
  state.teammateRivalries = parsed.teammateRivalries && typeof parsed.teammateRivalries === "object" ? parsed.teammateRivalries : {};
  state.opponentRivalries = parsed.opponentRivalries && typeof parsed.opponentRivalries === "object" ? parsed.opponentRivalries : {};
  state.careerGoalStreak = Math.max(0, Number(parsed.careerGoalStreak) || 0);
  state.careerLongestGoalStreak = Math.max(state.careerGoalStreak, Number(parsed.careerLongestGoalStreak) || 0);
  state.lastMatchStartingConfidence = [65, 70, 75, 80, 85].includes(parsed.lastMatchStartingConfidence)
    ? parsed.lastMatchStartingConfidence
    : null;
  state.match = parsed.match && typeof parsed.match === "object" ? parsed.match : null;
  if (state.match && Number.isFinite(state.match.confidence)) {
    state.match.confidence = Math.round(clamp(state.match.confidence));
  }
  if (state.match && state.match.phase === "live" && !Array.isArray(state.match.moments)) {
    state.match.moments = state.match.highlight ? [state.match.highlight.minute] : [];
    state.match.momentIndex = 0;
    state.match.lastEventMinute = 0;
    state.match.startingEnergy = state.stats.energy;
  }
  if (state.match && state.match.phase === "live") {
    const match = state.match;
    match.minute = Math.max(0, Math.min(90, Number.isFinite(match.minute) ? Math.floor(match.minute) : 0));
    match.second = Math.max(0, Math.min(59, Number.isFinite(match.second) ? Math.floor(match.second) : 0));
    match.clockSeconds = Number.isFinite(match.clockSeconds)
      ? Math.max(0, Math.min(90 * 60, Math.floor(match.clockSeconds)))
      : match.minute * 60 + match.second;
    match.minute = Math.floor(match.clockSeconds / 60);
    match.second = match.clockSeconds % 60;
    match.nextCommentaryMinute = Number.isInteger(match.nextCommentaryMinute)
      ? Math.max(match.minute, Math.min(90, match.nextCommentaryMinute))
      : Math.min(89, match.minute + 4);
    match.nextCommunicationMinute = Number.isInteger(match.nextCommunicationMinute)
      ? Math.max(match.minute, Math.min(90, match.nextCommunicationMinute))
      : Math.min(89, match.minute + randomInt(18, 28));
    match.momentSecondOffsets = Array.isArray(match.momentSecondOffsets)
      ? match.moments.map((_, index) => Math.max(0, Math.min(59, Number(match.momentSecondOffsets[index]) || 0)))
      : match.moments.map(() => 0);
    match.scoreFor = Math.max(0, Number.isFinite(match.scoreFor) ? Math.floor(match.scoreFor) : 0);
    match.scoreAgainst = Math.max(0, Number.isFinite(match.scoreAgainst) ? Math.floor(match.scoreAgainst) : 0);
    match.momentum = Number.isFinite(match.momentum) ? Math.max(-100, Math.min(100, match.momentum)) : 0;
    match.confidence = Number.isFinite(match.confidence) ? Math.round(clamp(match.confidence)) : 50;
    match.atmosphere = Number.isFinite(match.atmosphere) ? clamp(match.atmosphere, 0, 100) : calculateMatchAtmosphere(match);
    match.riskChoices = Math.max(0, Number.isFinite(match.riskChoices) ? Math.floor(match.riskChoices) : 0);
    match.rivalMemory = match.rivalMemory && typeof match.rivalMemory === "object" ? match.rivalMemory : null;
    match.oldClubRelation = match.oldClubRelation && typeof match.oldClubRelation === "object" ? match.oldClubRelation : null;
    match.playMode = ["interactive", "simulate", "critical"].includes(match.playMode) ? match.playMode : "interactive";
    match.decisionMomentIndices = Array.isArray(match.decisionMomentIndices)
      ? match.decisionMomentIndices.filter(index => Number.isInteger(index) && index >= 0 && index < match.moments.length)
      : match.moments.map((_, index) => index);
    match.goals = Math.max(0, Number.isFinite(match.goals) ? Math.floor(match.goals) : 0);
    match.assists = Math.max(0, Number.isFinite(match.assists) ? Math.floor(match.assists) : 0);
    match.log = Array.isArray(match.log) ? match.log : [];
    match.assistMinutes = Array.isArray(match.assistMinutes) ? match.assistMinutes : [];
    match.goalMinutes = Array.isArray(match.goalMinutes) ? match.goalMinutes : [];
    match.usedHighlightIds = Array.isArray(match.usedHighlightIds) ? match.usedHighlightIds : [];
    match.usedHighlightSourceIds = Array.isArray(match.usedHighlightSourceIds)
      ? match.usedHighlightSourceIds.filter(id => typeof id === "string")
      : [];
    normalizeMatchStatistics(match);
    match.pendingChain = match.pendingChain && Array.isArray(match.pendingChain.choices)
      ? match.pendingChain
      : null;
    match.decisionHistory = Array.isArray(match.decisionHistory) ? match.decisionHistory.slice(-8) : [];
    match.teammateInteractionStats = match.teammateInteractionStats &&
      typeof match.teammateInteractionStats === "object" && !Array.isArray(match.teammateInteractionStats)
      ? match.teammateInteractionStats
      : {};
    match.momentTypes = Array.isArray(match.momentTypes) && match.momentTypes.length === match.moments.length
      ? match.momentTypes.map(type => type === "teammate" ? "teammate" : "critical")
      : Array(match.moments.length).fill("critical");
    match.teamChemistry = Number.isFinite(Number(match.teamChemistry)) ? clamp(match.teamChemistry) : teammateBondAverage();
    match.teammateName = typeof match.teammateName === "string" ? match.teammateName : "Takım arkadaşın";
    match.teammatePosition = typeof match.teammatePosition === "string" ? match.teammatePosition : "Forvet";
    match.teammateBond = Number.isFinite(Number(match.teammateBond)) ? clamp(match.teammateBond) : match.teamChemistry;
    match.playerRole = typeof match.playerRole === "string"
      ? match.playerRole
      : state.position === "Kaleci" ? "Kaleci" : POSITION_ROLES[state.position] || "Hücum";
    match.playerRating = Number.isFinite(Number(match.playerRating)) ? Number(match.playerRating) : state.stats.streetRating;
    if (match.playerRating > 0 && match.playerRating <= 10) match.playerRating *= 10;
    match.playerPassing = Number.isFinite(Number(match.playerPassing))
      ? clamp(match.playerPassing)
      : state.stats.mental * 0.4 + state.stats.skill * 0.2 + (Number(state.storyTraits.gameVision) || 0) * 0.2 + (Number(state.storyTraits.passIQ) || 0) * 0.2;
    match.playerVision = Number.isFinite(Number(match.playerVision))
      ? clamp(match.playerVision)
      : state.stats.mental * 0.5 + (Number(state.storyTraits.gameVision) || 0) * 0.5;
    match.playerDribbling = Number.isFinite(Number(match.playerDribbling))
      ? clamp(match.playerDribbling)
      : state.stats.speed * 0.55 + state.stats.skill * 0.45;
    match.playerShooting = Number.isFinite(Number(match.playerShooting)) ? clamp(match.playerShooting) : state.stats.skill;
    match.playerDefense = Number.isFinite(Number(match.playerDefense)) ? clamp(match.playerDefense) : state.stats.resilience;
    match.playerPhysical = Number.isFinite(Number(match.playerPhysical)) ? clamp(match.playerPhysical) : state.stats.resilience;
    match.opponentDefense = Number.isFinite(Number(match.opponentDefense))
      ? clamp(match.opponentDefense)
      : (Number(match.opponentStrength) || 60) * 0.78;
    match.teamTactic = typeof match.teamTactic === "string" ? match.teamTactic : "Dengeli";
    match.opponentPosition = typeof match.opponentPosition === "string" ? match.opponentPosition : "savunmacı";
    match.opponentTactic = ["high-press", "low-block", "counter", "balanced"].includes(match.opponentTactic)
      ? match.opponentTactic
      : "balanced";
    match.injuryRisk = Number.isFinite(Number(match.injuryRisk)) ? clamp(match.injuryRisk, 0, 0.18) : 0;
    match.teamInteractionCount = Number.isInteger(match.teamInteractionCount)
      ? Math.max(0, Math.min(16, match.teamInteractionCount))
      : match.momentTypes.filter(type => type === "teammate").length;
    match.criticalMomentCount = Number.isInteger(match.criticalMomentCount)
      ? Math.max(0, Math.min(7, match.criticalMomentCount))
      : match.moments.length - match.teamInteractionCount;
    match.startingRole = match.startingRole === "bench" ? "bench" : "starter";
    if (typeof match.pendingSubstitution !== "boolean") match.pendingSubstitution = false;
    if (typeof match.playerEntered !== "boolean") match.playerEntered = !match.pendingSubstitution;
    const savedLimit = Number.isInteger(match.maxCriticalMoments)
      ? match.maxCriticalMoments
      : match.moments.length;
    match.maxCriticalMoments = Math.max(0, Math.min(24, savedLimit));
    match.momentIndex = Math.max(0, Math.min(
      match.moments.length,
      Number.isInteger(match.momentIndex) ? match.momentIndex : 0
    ));
    if (!Number.isFinite(match.lastEventMinute)) match.lastEventMinute = 0;
    if (!Number.isFinite(match.startingEnergy)) match.startingEnergy = state.stats.energy;
    if (match.highlight && match.highlight.id) {
      if (!match.usedHighlightIds.includes(match.highlight.id)) match.usedHighlightIds.push(match.highlight.id);
      rememberMatchScenario(match.highlight);
    }
  }
  try {
    lastSavedSlotsRaw = localStorage.getItem(SAVE_SLOTS_REVISION_KEY);
    saveConflictNotified = false;
  } catch (error) {
    console.error("Kayıt yuvası sürümü doğrulanamadı:", error);
    saveConflictNotified = true;
  }
  ensureLivingCoachAndTeammates();
  return true;
}
function save() {
  clearTimeout(autoSaveTimer);
  autoSaveTimer = null;
  try {
    if (!state.player) return false;
    if (runtimeRecoveryRequired) return false;
    if (slotStoreCorrupted) {
      toast("Kayıt yuvaları okunamadı; kayıtların üzerine yazılmadı. Yedek içe aktar veya sayfayı yenile.");
      return false;
    }
    let storedRevision = localStorage.getItem(SAVE_SLOTS_REVISION_KEY);
    if (saveConflictNotified || storedRevision !== lastSavedSlotsRaw) {
      saveConflictNotified = true;
      toast("Kariyer başka bir sekmede değişti; bu sekmeden kayıt durduruldu. En son kaydı yeniden yükle.");
      return false;
    }
    if (storedRevision === null) {
      writeSaveSlots(readSaveSlots());
      storedRevision = localStorage.getItem(SAVE_SLOTS_REVISION_KEY);
    }
    if (storedRevision !== lastSavedSlotsRaw) {
      saveConflictNotified = true;
      toast("Kariyer başka bir sekmede değişti; bu sekmeden kayıt durduruldu. En son kaydı yeniden yükle.");
      return false;
    }
    const slotKey = saveSlotKey(activeSlot);
    const previousSlot = localStorage.getItem(slotKey);
    if (corruptSaveRaw !== null &&
        !preserveBackupOnce(CORRUPT_SAVE_BACKUP_KEY, corruptSaveRaw, "Bozuk kayıt yedeği alınamadı")) {
      throw new Error("Bozuk kayıt yedeği alınamadı; kayıtların üzerine yazılmadı.");
    }
    if (legacySaveRaw !== null &&
        !preserveBackupOnce(SAVE_MIGRATION_BACKUP_KEY, legacySaveRaw, "Eski kayıt yedeği alınamadı")) {
      throw new Error("Eski kayıt yedeği alınamadı; kayıtların üzerine yazılmadı.");
    }
    const revision = createSaveRevision();
    try {
      localStorage.setItem(slotKey, JSON.stringify({ ...state, saveVersion: SAVE_SCHEMA_VERSION }));
      localStorage.setItem(SAVE_SLOTS_REVISION_KEY, revision);
    } catch (error) {
      try {
        restoreSaveStorageValue(slotKey, previousSlot);
        restoreSaveStorageValue(SAVE_SLOTS_REVISION_KEY, storedRevision);
      } catch (restoreError) {
        console.error("Kariyer kaydı yazılamadı; önceki yuva geri yüklenemedi:", restoreError);
      }
      throw error;
    }
    lastSavedSlotsRaw = revision;
    corruptSaveRaw = null;
    legacySaveRaw = null;
    localStorage.setItem(ACTIVE_SLOT_KEY, String(activeSlot));
    lastRenderedSnapshot = JSON.stringify({ ...state, page: null });
    return true;
  } catch (error) {
    console.error("Kariyer kaydedilemedi:", error);
    toast("Kayıt yapılamadı. Tarayıcı depolama alanını kontrol et.");
    return false;
  }
}
function load() {
  try {
    const savedSlot = Number(localStorage.getItem(ACTIVE_SLOT_KEY));
    activeSlot = Number.isInteger(savedSlot) && savedSlot >= 0 && savedSlot < SAVE_SLOT_COUNT ? savedSlot : 0;
    const slots = readSaveSlots();
    lastSavedSlotsRaw = localStorage.getItem(SAVE_SLOTS_REVISION_KEY);
    saveConflictNotified = false;
    if (slots[activeSlot] && !restoreState(slots[activeSlot])) {
      toast("Kayıt sürümü uyumsuz veya dosya bozuk. Kayıt dosyan korunuyor.");
    }
  } catch (error) {
    console.error("Kariyer kaydı okunamadı:", error);
    toast("Kayıt okunamadı; yeni kariyer oluşturabilirsin.");
  }
}
function parseSaveBackup(backup) {
  if (!backup || typeof backup !== "object" || Array.isArray(backup) ||
      backup.format !== SAVE_BACKUP_FORMAT || backup.version !== 1) {
    throw new Error("Bu dosya tanınan bir kariyer yedeği değil.");
  }
  if (!Array.isArray(backup.slots) || backup.slots.length !== SAVE_SLOT_COUNT) {
    throw new Error(`Yedek dosyası ${SAVE_SLOT_COUNT} kariyer yuvasını içermeli.`);
  }
  const slots = backup.slots.map((saved, index) => {
    if (saved === null) return null;
    const migrated = migrateSavedCareer(saved);
    if (!migrated || !migrated.player || typeof migrated.player !== "object" ||
        Array.isArray(migrated.player) || !migrated.stats || typeof migrated.stats !== "object" ||
        Array.isArray(migrated.stats) || !Number.isFinite(migrated.week) || migrated.week < 1) {
      throw new Error(`Yedekteki Kariyer ${index + 1} geçersiz veya desteklenmeyen sürümde.`);
    }
    return migrated;
  });
  const selectedSlot = backup.activeSlot;
  if (!Number.isInteger(selectedSlot) || selectedSlot < 0 || selectedSlot >= SAVE_SLOT_COUNT) {
    throw new Error("Yedekteki aktif kariyer yuvası geçersiz.");
  }
  return { slots, activeSlot: selectedSlot };
}
function setSaveBackupStatus(message) {
  const status = document.getElementById("save-backup-status");
  if (status) status.textContent = message;
}
function exportSaveBackup() {
  if (state.player && !save()) {
    throw new Error("Önce aktif kariyer kaydedilmeli. Kayıt durumu çözüldükten sonra yeniden dene.");
  }
  saveSlotsWarning = "";
  const slots = readSaveSlots();
  if (saveSlotsWarning) throw new Error(`${saveSlotsWarning} Eksiksiz yedek oluşturulamadı.`);
  const backup = {
    format: SAVE_BACKUP_FORMAT,
    version: 1,
    exportedAt: new Date().toISOString(),
    activeSlot,
    slots
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sokagin-yukselen-yildizi-yedek-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
  setSaveBackupStatus("10 kariyer yuvasının yedeği JSON dosyası olarak indirildi.");
}
function restoreSaveStorageValue(key, value) {
  if (value === null) localStorage.removeItem(key);
  else localStorage.setItem(key, value);
}
function importSaveBackup(backup) {
  if (state.player && !save()) {
    toast("İçe aktarmadan önce aktif kariyer kaydedilemedi. Kayıt durumunu kontrol et.");
    setSaveBackupStatus("Aktif kariyer kaydedilemedi; içe aktarma yapılmadı.");
    return;
  }
  const previousActiveSlot = localStorage.getItem(ACTIVE_SLOT_KEY);
  const previousCorruptedFlag = slotStoreCorrupted;
  try {
    localStorage.setItem(ACTIVE_SLOT_KEY, String(backup.activeSlot));
    slotStoreCorrupted = false;
    writeSaveSlots(backup.slots);
  } catch (error) {
    try {
      restoreSaveStorageValue(ACTIVE_SLOT_KEY, previousActiveSlot);
    } catch (restoreError) {
      console.error("İçe aktarma sonrası önceki kayıtlar geri yüklenemedi:", restoreError);
    }
    slotStoreCorrupted = previousCorruptedFlag;
    throw error;
  }
  activeSlot = backup.activeSlot;
  lastSavedSlotsRaw = localStorage.getItem(SAVE_SLOTS_REVISION_KEY);
  saveConflictNotified = false;
  state = freshState();
  if (backup.slots[activeSlot]) restoreState(backup.slots[activeSlot]);
  renderCareerSlots();
  render();
  setSaveBackupStatus("Yedek içe aktarıldı. Kariyer yuvaları dosyadaki kayıtlarla değiştirildi.");
  toast("Kariyer yedeği içe aktarıldı.");
}
async function handleSaveBackupFile(file) {
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    setSaveBackupStatus("Yedek dosyası 5 MB sınırını aşıyor.");
    toast("Yedek dosyası çok büyük.");
    return;
  }
  try {
    const backup = parseSaveBackup(JSON.parse(await file.text()));
    setSaveBackupStatus("Yedek doğrulandı. İçe aktarmak mevcut 10 kayıt yuvasını değiştirir.");
    showConfirmationDialog({
      title: "Kariyer yedeğini içe aktar?",
      message: "Bu dosya mevcut 10 kariyer yuvasının tamamının yerine geçecek. Önce mevcut yedeğini indirmen önerilir.",
      confirmLabel: "Yedeği içe aktar",
      onConfirm: () => {
        try {
          importSaveBackup(backup);
        } catch (error) {
          console.error("Kariyer yedeği içe aktarılamadı:", error);
          setSaveBackupStatus("İçe aktarma başarısız oldu; tarayıcı depolama alanı kontrol edilmeli.");
          toast("Yedek içe aktarılamadı. Mevcut kayıtların korunup korunmadığını kontrol et.");
        }
      }
    });
  } catch (error) {
    console.error("Kariyer yedeği okunamadı:", error);
    setSaveBackupStatus(error instanceof Error ? error.message : "Yedek dosyası okunamadı.");
    toast("Geçerli bir kariyer yedeği seç.");
  }
}
async function requestPersistentStorage() {
  const storage = navigator.storage;
  if (!storage || typeof storage.persist !== "function") {
    setSaveBackupStatus("Bu tarayıcı kalıcı depolama isteğini desteklemiyor. JSON yedeğini düzenli indir.");
    return;
  }
  try {
    if (typeof storage.persisted === "function" && await storage.persisted()) {
      setSaveBackupStatus("Bu site için kalıcı depolama zaten etkin.");
      return;
    }
    const persisted = await storage.persist();
    setSaveBackupStatus(persisted
      ? "Tarayıcı bu site için kalıcı depolamayı etkinleştirdi."
      : "Tarayıcı kalıcı depolamayı onaylamadı. JSON yedeğini düzenli indir.");
  } catch (error) {
    console.error("Kalıcı depolama isteği başarısız oldu:", error);
    setSaveBackupStatus("Kalıcı depolama isteği başarısız oldu. JSON yedeğini düzenli indir.");
  }
}
function updateActiveSlotLabel() {
  const label = `${activeSlot + 1} / ${SAVE_SLOT_COUNT}`;
  const startLabel = document.getElementById("active-slot-label");
  if (startLabel) startLabel.textContent = label;
  const status = document.querySelector(".save-status");
  if (status) status.innerHTML = `<span class="status-dot"></span>Kayıt otomatik · ${label}`;
  const seasonLabel = document.getElementById("sidebar-season-label");
  if (seasonLabel) seasonLabel.textContent = `SEZON ${String(state.season || 1).padStart(2, "0")}`;
}
function renderCareerSlots() {
  const slots = readSaveSlots();
  const continueButton = document.getElementById("continue-career");
  if (continueButton) continueButton.disabled = !slots.some(slot => slot && slot.player);
  const slotsList = document.getElementById("career-slots-list");
  if (!slotsList) return;
  const warning = saveSlotsWarning
    ? `<p class="save-warning" role="status">${escapeHtml(saveSlotsWarning)}</p>`
    : "";
  slotsList.innerHTML = warning + slots.map((saved, index) => {
    const player = saved && saved.player;
    const active = index === activeSlot;
    const savedArchetype = saved && (CAREER_ARCHETYPES[saved.start] || CAREER_ARCHETYPES[saved.storyTraits?.archetype]);
    const description = player
      ? `${escapeHtml(player.name)} · ${escapeHtml(teamLabel(saved.club || "Kulüpsüz"))} · ${escapeHtml(savedArchetype?.name || "Kariyer")} · ${saved.week || 1}. hafta`
      : "Henüz kariyer oluşturulmadı";
    const actions = player
      ? `<div class="career-slot-actions"><button class="button button-secondary" data-slot-open="${index}">${active ? "Açık" : "Yükle"}</button><button class="button button-danger" data-slot-delete="${index}" aria-label="Kariyer ${index + 1} kaydını sil">Sil</button></div>`
      : `<button class="button button-primary" data-slot-open="${index}">Yeni kariyer</button>`;
    return `<article class="career-slot ${active ? "active" : ""}"><div class="career-slot-info"><strong>Kariyer ${index + 1}${active ? " · Aktif" : ""}</strong><small>${description}</small></div>${actions}</article>`;
  }).join("");
  saveSlotsWarning = "";
}
function deleteCareerSlot(index) {
  if (!Number.isInteger(index) || index < 0 || index >= SAVE_SLOT_COUNT) return;
  const slots = readSaveSlots();
  const saved = slots[index];
  if (!saved || !saved.player) return;
  const playerName = String(saved.player.name || `Kariyer ${index + 1}`);
  showConfirmationDialog({
    title: "Kariyer kaydını sil?",
    message: `"${playerName}" adlı oyuncunun Kariyer ${index + 1} kaydı kalıcı olarak silinecek. Bu işlem geri alınamaz.`,
    confirmLabel: "Kariyeri sil",
    onConfirm: () => deleteCareerSlotConfirmed(index, playerName)
  });
}
function deleteCareerSlotConfirmed(index, expectedPlayerName) {
  const slots = readSaveSlots();
  const saved = slots[index];
  if (!saved || !saved.player) {
    renderCareerSlots();
    return;
  }
  const playerName = String(saved.player.name || `Kariyer ${index + 1}`);
  if (playerName !== expectedPlayerName) {
    renderCareerSlots();
    toast("Kariyer yuvası değişti. Silme işlemi iptal edildi.");
    return;
  }
  slots[index] = null;
  try {
    writeSaveSlots(slots);
  } catch (error) {
    console.error("Kariyer yuvası silinemedi:", error);
    toast("Kariyer silinemedi. Tarayıcı depolama alanını kontrol et.");
    return;
  }
  if (index === activeSlot) {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = null;
    advanceWeekInProgress = false;
    state = freshState();
    render();
  }
  renderCareerSlots();
  toast(`Kariyer ${index + 1} kaydı silindi.`);
}
function openCareerManager(returnToWelcome = false) {
  if (state.player && !save()) return;
  try {
    careerManagerReturnToWelcome = returnToWelcome;
    renderCareerSlots();
    openDialogExclusively(document.getElementById("career-dialog"));
  } catch (error) {
    console.error("Kariyer yuvaları görüntülenemedi:", error);
    toast("Kariyer yuvaları açılamadı. Kayıt verilerini kontrol et.");
  }
}
function switchCareerSlot(index) {
  if (!Number.isInteger(index) || index < 0 || index >= SAVE_SLOT_COUNT) return;
  if (state.player && !save()) return;
  const previousSlot = activeSlot;
  const previousState = state;
  const previousReturnToWelcome = careerManagerReturnToWelcome;
  const manager = document.getElementById("career-dialog");
  try {
    const slots = readSaveSlots();
    if (slots[index]) {
      if (!restoreState(slots[index])) {
        state = previousState;
        toast("Kayıt sürümü uyumsuz veya dosya bozuk. Kayıt dosyan korunuyor.");
        return;
      }
    } else {
      state = freshState();
    }
    localStorage.setItem(ACTIVE_SLOT_KEY, String(index));
    activeSlot = index;
    careerManagerReturnToWelcome = false;
    if (manager.open) manager.close();
    if (slots[index]) {
      render();
      toast(`Kariyer ${index + 1} yüklendi.`);
      return;
    }
    render();
    openDialogExclusively(document.getElementById("start-dialog"));
    updateActiveSlotLabel();
  } catch (error) {
    state = previousState;
    activeSlot = previousSlot;
    careerManagerReturnToWelcome = previousReturnToWelcome;
    try {
      localStorage.setItem(ACTIVE_SLOT_KEY, String(previousSlot));
    } catch (rollbackError) {
      console.error("Etkin kariyer yuvası geri yüklenemedi:", rollbackError);
    }
    try {
      if (manager && !manager.open) openDialogExclusively(manager);
    } catch (rollbackError) {
      console.error("Kariyer penceresi geri açılamadı:", rollbackError);
    }
    console.error("Kariyer yuvası açılamadı:", error);
    toast("Kariyer açılamadı. Kayıt verilerini kontrol et.");
  }
}
function toast(message) {
  const element = document.getElementById("toast");
  if (!element) return;
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(activeToast);
  activeToast = setTimeout(() => element.classList.remove("show"), 3100);
}
function scheduleAutoSave() {
  if (!state.player) return;
  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => {
    autoSaveTimer = null;
    save();
  }, 350);
}
function teamBaseName(teamName) {
  return String(teamName).replace(/\s+U(?:16|17|19|21|23)$/, "").trim();
}
function normalizedClubKey(name) {
  return String(name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i").toLocaleLowerCase("en").replace(/[^a-z0-9]+/g, " ").trim();
}
const CLUB_NAME_ALIASES = new Map([
  ["Barcelona", "FC Barcelona"], ["Atletico Madrid", "Atlético Madrid"],
  ["Betis", "Real Betis"], ["Sevilla", "Sevilla FC"], ["Valencia", "Valencia CF"],
  ["Getafe", "Getafe CF"], ["Alaves", "Deportivo Alavés"], ["Cadiz", "Cádiz CF"],
  ["Granada", "Granada CF"], ["Almeria", "UD Almería"], ["Mallorca", "RCD Mallorca"],
  ["Eibar", "SD Eibar"], ["Sporting Gijon", "Sporting Gijón"], ["Las Palmas", "UD Las Palmas"],
  ["Bayern Munich", "Bayern Münih"], ["Munich", "Bayern Münih"], ["Inter", "Inter Milan"],
  ["Roma", "AS Roma"], ["Milan", "AC Milan"], ["Stuttgart", "VfB Stuttgart"],
  ["Freiburg", "SC Freiburg"], ["Heidenheim", "1. FC Heidenheim"], ["Hertha Berlin", "Hertha BSC"],
  ["Koln", "1. FC Köln"], ["Hamburg", "Hamburger SV"], ["Bournemouth", "AFC Bournemouth"],
  ["Bayern Munchen", "Bayern Münih"], ["Atletico de Madrid", "Atlético Madrid"]
].map(([alias, canonical]) => [normalizedClubKey(alias), canonical]));
function canonicalTeamName(teamName) {
  const base = teamBaseName(teamName);
  const canonical = CLUB_NAME_ALIASES.get(normalizedClubKey(base)) || base;
  return `${canonical}${String(teamName).slice(base.length)}`;
}
function teamLabel(teamName) {
  const suffix = String(teamName).match(/(\s+U(?:16|17|19|21|23))$/);
  const base = teamBaseName(teamName);
  return `${TEAM_NAME_LABELS[base] || base}${suffix ? suffix[1] : ""}`;
}
function teamCrest(teamName, opponent = false) {
  const label = teamLabel(teamName);
  const words = String(label).replace(/[^A-Za-z0-9ÇĞİÖŞÜçğıöşü ]/g, "").trim().split(/\s+/).filter(Boolean);
  const abbreviation = words.length > 1
    ? words.slice(0, 2).map(word => word[0]).join("").toLocaleUpperCase("tr")
    : String(words[0] || "SY").slice(0, 2).toLocaleUpperCase("tr");
  let hash = 2166136261;
  for (const char of label) hash = (Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0);
  const palettes = [
    ["#2f6689", "#78b7d6"], ["#8d5638", "#e1a36a"], ["#315b44", "#83bd74"],
    ["#6b3f73", "#c89bd0"], ["#7b7433", "#d7cf72"], ["#354c7a", "#86a5d7"],
    ["#9a493f", "#dda16f"], ["#2d6870", "#7bc4c1"]
  ];
  const palette = palettes[(hash + (opponent ? 3 : 0)) % palettes.length];
  return `<span class="team-crest" style="--crest-main:${palette[0]};--crest-accent:${palette[1]}" role="img" aria-label="${escapeHtml(label)} logosu"><span class="team-crest-inner">${escapeHtml(abbreviation)}</span></span>`;
}
function leaguePrestigeProfile() {
  if (state.careerStage === "international" || state.leagueKind === "europe") return { level: 4.7, fameGain: 1.65, fameLoss: 1.35, fameCap: 100, star: 4.55 };
  if (state.pro) {
    const tiers = [
      { level: 2.35, fameGain: 1.2, fameLoss: 0.9, fameCap: 82, star: 2.45 },
      { level: 2.9, fameGain: 1.35, fameLoss: 1, fameCap: 88, star: 3 },
      { level: 3.55, fameGain: 1.55, fameLoss: 1.15, fameCap: 94, star: 3.55 },
      { level: 4.15, fameGain: 1.85, fameLoss: 1.35, fameCap: 100, star: 4.25 },
      { level: 4.75, fameGain: 2.2, fameLoss: 1.55, fameCap: 100, star: 4.7 }
    ];
    return tiers[clamp(state.proTier, 0, 4)];
  }
  if (state.careerStage === "amateur") return { level: 0.8, fameGain: 0.75, fameLoss: 0.55, fameCap: 58, star: 1.1 };
  if (state.careerStage === "regional") return { level: 1.25, fameGain: 0.95, fameLoss: 0.7, fameCap: 68, star: 1.6 };
  if (state.careerStage === "u19") return { level: state.academyDivision === "U21" ? 2.2 : 2, fameGain: 1.15, fameLoss: 0.85, fameCap: 82, star: 2.15 };
  return { level: 1, fameGain: 1, fameLoss: 0.8, fameCap: 70, star: 1.4 };
}
function careerStarRating() {
  const average = state.matches ? state.ratingTotal / state.matches : 0;
  const ratingScore = clamp(((average - 4.5) / 5.5) * 5, 0, 5);
  const skillScore = clamp(state.stats.skill / 20, 0, 5);
  const fameScore = clamp(state.stats.fame / 20, 0, 5);
  const matchScore = clamp(state.matches / 20 * 5, 0, 5);
  const performance = state.matches
    ? ratingScore * 0.55 + skillScore * 0.25 + fameScore * 0.1 + matchScore * 0.1
    : skillScore * 0.7 + matchScore * 0.3;
  const prestige = leaguePrestigeProfile();
  const leagueLevel = prestige.level;
  const leagueWeight = 0.24;
  let score = performance * (1 - leagueWeight) + leagueLevel * leagueWeight;
  if (prestige.level >= 4.15 && average >= 7.5) score = Math.max(score, 3.9);
  if (prestige.level >= 4.15 && average >= 7.8) score = Math.max(score, 4.05);
  if (prestige.level >= 4.15 && average >= 8.2) score = Math.max(score, 4.45);
  if (prestige.level >= 4.15 && average >= 8.6 && prestige.level >= 4.7) score = Math.max(score, 4.75);
  if (prestige.level >= 4.15 && average < 6.2) score = Math.max(score, 3.05);
  return clamp(score, 1, 5);
}
function renderCareerProfileSummary() {
  const average = state.matches ? (state.ratingTotal / state.matches).toFixed(1) : "—";
  const starScore = careerStarRating();
  const stars = Array.from({ length: 5 }, (_, index) => {
    const fill = clamp((starScore - index) * 100, 0, 100);
    return `<span class="profile-star" style="--star-fill:${fill}%"><i>★</i><b>★</b></span>`;
  }).join("");
  const name = state.player ? escapeHtml(state.player.name) : "Yeni kariyer";
  const club = state.player ? escapeHtml(teamLabel(currentClub())) : "Henüz kulüp seçilmedi";
  const position = state.player ? escapeHtml(state.position) : "Mevkini oluştur";
  const archetype = state.player ? CAREER_ARCHETYPES[state.start]?.name || "Kariyer" : "";
  return `<div class="profile-summary">
    <div class="profile-player"><strong>${name}</strong><small>${position} · ${club}</small></div>
    ${state.player ? `<div class="profile-archetype">${escapeHtml(archetype)} · OVR ${Math.round(state.stats.skill)} · potansiyel tavanı ${Math.round(state.storyTraits.potentialCap || state.storyTraits.potential)}/100</div>` : ""}
    <div class="profile-stars" aria-label="Oyuncu yıldız değeri ${starScore.toFixed(1)} / 5">${stars}<strong>${starScore.toFixed(1)} / 5</strong></div>
    <div class="profile-stat-grid">
      <span><small>Maç</small><strong>${state.matches}</strong></span>
      <span><small>Gol</small><strong>${state.goals}</strong></span>
      <span><small>Asist</small><strong>${state.assists}</strong></span>
      <span><small>Kariyer sarı kart</small><strong>${state.yellowCardsCareer}</strong></span>
      <span><small>Ortalama</small><strong>${average}</strong></span>
      <span><small>Şöhret</small><strong>%${Math.round(state.stats.fame)}</strong></span>
    </div>
    ${renderMatchAtmosphere(match)}
  </div>`;
}
function renderSeasonArchive() {
  const history = Array.isArray(state.seasonHistory) ? state.seasonHistory.slice(0, 20) : [];
  if (!history.length) return "";
  const trophies = history.reduce((total, season) => total + (Array.isArray(season.trophies) ? season.trophies.length : 0), 0);
  const rows = history.map(season => {
    const honors = [...(Array.isArray(season.trophies) ? season.trophies : []),
      ...(Array.isArray(season.awards) ? season.awards : []),
      ...(Array.isArray(season.matchAwards) ? season.matchAwards : [])].filter(honor => typeof honor === "string");
    return `<tr><td>${Number(season.season) || "—"}</td><th>${escapeHtml(season.club || "Kulüp bilinmiyor")}</th><td>${Number(season.matches) || 0}</td><td>${Number(season.goals) || 0} / ${Number(season.assists) || 0}</td><td>${Number(season.average || 0).toFixed(1)}</td><td>${Number(season.minutes) || 0} dk<br>${Number(season.yellowCards) || 0} sarı kart</td><td>${Number(season.rank) ? `${Number(season.rank)}. · ${escapeHtml(season.leagueResult || "Lig tamamlandı")}` : "—"}</td><td>${honors.length ? honors.map(escapeHtml).join(" · ") : "—"}<br>Taraftar %${Number(season.fanReputation) || 0} · Moral %${Number(season.teamMorale) || 0}<br>Piyasa ${moneyText(Number(season.marketValueEnd) || 0)}</td></tr>`;
  }).join("");
  const trend = history.slice().reverse().map(season => `${Number(season.season) || "?"}. sezon ${Number(season.average || 0).toFixed(1)}`).join(" → ");
  return `<details class="season-archive"><summary>Kariyer sezon arşivi · ${history.length} sezon · ${trophies} kupa</summary><p class="subtle season-trend" aria-label="Sezonluk reyting trendi">${escapeHtml(trend)}</p><div class="table-scroll"><table class="season-archive-table"><thead><tr><th>Sezon</th><th>Kulüp</th><th>Maç</th><th>Gol / asist</th><th>Reyting</th><th>Oyun süresi</th><th>Lig sonucu</th><th>Başarılar ve durum</th></tr></thead><tbody>${rows}</tbody></table></div></details>${renderCareerArchive()}${renderDecisionTimeline()}`;
}
function renderCompetitionPanels() {
  return (state.competitions || []).map(competition => {
    const round = competition.rounds[competition.currentRound];
    const fixtures = round ? round.fixtures.map(fixture =>
      `<div class="competition-fixture"><span>${escapeHtml(teamLabel(fixture.home))}</span><strong>${fixture.winner
        ? `${fixture.homeScore}–${fixture.awayScore}${fixture.decidedBy === "penalties" ? " · pen." : ""}`
        : "– : –"}</strong><span>${escapeHtml(teamLabel(fixture.away))}</span></div>`
    ).join("") : "";
    const status = competition.completed
      ? `Şampiyon: ${teamLabel(competition.champion)}`
      : competition.eliminated ? "Takımın turnuvadan elendi" : `${round?.name || "Turnuva"} · ${round?.week || "—"}. hafta`;
    return `<div class="panel competition-panel"><div class="panel-heading"><h2>${escapeHtml(competition.name)}</h2><span>${competition.completed ? "TAMAMLANDI" : competition.eliminated ? "ELENDİ" : `SEZON ${competition.season}`}</span></div><p class="subtle">${escapeHtml(status)}</p>${round ? `<div class="competition-fixture-list">${fixtures}</div>` : ""}</div>`;
  }).join("");
}
function openProfileDialog() {
  const profile = document.getElementById("profile-dialog");
  if (!profile) return;
  document.getElementById("career-profile-summary").innerHTML = renderCareerProfileSummary();
  openDialogExclusively(profile);
}
function teamLocation(teamName) {
  const base = teamBaseName(canonicalTeamName(teamName));
  const clubDetails = CLUB_DETAILS_BY_NAME[base];
  if (clubDetails) return { country: clubDetails.country, city: clubDetails.city, district: clubDetails.city };
  const academyDetails = ACADEMY_TEAM_DETAILS_BY_NAME[academyTeamBaseName(teamName)];
  if (academyDetails) return { country: academyDetails.country, city: academyDetails.city, district: academyDetails.city };
  if (CLUB_HOME_BY_NAME[base]) {
    const [country, city, district] = CLUB_HOME_BY_NAME[base];
    return { country, city, district };
  }
  const normalized = base.toLocaleLowerCase("tr");
  const hint = TEAM_LOCATION_HINTS.find(item => item.words.some(word => normalized.includes(word.toLocaleLowerCase("tr"))));
  if (hint) {
    const [country, city, district] = hint.home;
    return { country, city, district };
  }
  const locations = REGION_LOCATIONS[state.originRegion] || REGION_LOCATIONS.turkey;
  const home = locations.find(location => location.city === state.city) || locations[0];
  return { country: home.country, city: home.city, district: state.neighborhood || "Merkez" };
}
function teamLocationLabel(teamName) {
  return teamLocation(teamName).city;
}
const EXPANDED_LEAGUE_ROSTERS = {
  "Türkiye": {
    4: ["Alanyaspor","Amed SK","Beşiktaş","Çaykur Rizespor","Çorum FK","Erzurumspor FK","Eyüpspor","Fenerbahçe","Galatasaray","Gaziantep FK","Gençlerbirliği","Göztepe","İstanbul Başakşehir","Kasımpaşa","Kocaelispor","Konyaspor","Samsunspor","Trabzonspor"],
    3: ["Ankara Keçiörengücü","Antalyaspor","Bandırmaspor","Batman Petrolspor","Bodrum FK","Boluspor","Bursaspor","Esenler Erokspor","Fatih Karagümrük","Iğdır FK","İstanbulspor","Kayserispor","Manisa FK","Mardin 1969 Spor","Muğlaspor","Pendikspor","Sarıyer","Sivasspor","Ümraniyespor","Vanspor FK"],
    2: ["Fatsa Belediyespor","Pazarspor","Küçükçekmece Sinopspor","Karabük İdman Yurdu","Amasyaspor FK","Düzcespor","Orduspor 1967","Silivrispor","İnkılap FSK","Zonguldakspor FK","Beykoz Anadoluspor","Bulvarspor","Gölcükspor","Tokat Belediyespor","Yalova FK","Galata SK","Büyükçekmece Gücü FK","Etimesgut Spor","Eskişehirspor","Gemlik Sümerbey","Balıkesirspor","Karşıyaka","Altay","Uşakspor","Ayvalıkgücü Belediyespor","Söke 1970","Bursa Yıldırımspor","Bucaspor 1928","Denizli İdmanyurdu","Alanya 1221","Kepez Spor","Gaziemir Gençlik","Eskişehir Anadolu","1922 Akşehirspor","Malatya Yeşilyurtspor","Adanaspor","Yozgat Belediyesi Bozokspor","Kahramanmaraş İstiklalspor","Karaköprü Belediyespor","Osmaniyespor FK","Kilis Belediyespor","Erciyes 38 FK","Kırşehir FSK","Nevşehir Belediyespor","Niğde Belediyesispor","Mazıdağı Fosfatspor","Mardin 1969 Spor","Viranşehir Belediyespor","Siirt İl Özel İdaresi","12 Bingölspor","Ağrı 1970 Spor"],
    1: ["Fatsa Belediyespor","Pazarspor","Orduspor 1967","Silivrispor","Zonguldakspor FK","Gölcükspor","Adanaspor","Kahramanmaraş İstiklalspor","Erciyes 38 FK","Mardin 1969 Spor"],
    0: ["Fatsa Belediyespor","Pazarspor","Orduspor 1967","Silivrispor","Zonguldakspor FK","Gölcükspor","Adanaspor","Kahramanmaraş İstiklalspor","Erciyes 38 FK","Mardin 1969 Spor"]
  },
  "İngiltere": {
    4: ["Arsenal","Aston Villa","Bournemouth","Brentford","Brighton & Hove Albion","Chelsea","Crystal Palace","Everton","Fulham","Liverpool","Luton Town","Manchester City","Manchester United","Newcastle United","Nottingham Forest","Sheffield United","Tottenham Hotspur","West Ham United","Wolverhampton Wanderers","Burnley"],
    3: ["Leeds United","Sheffield United","Sheffield Wednesday","Burnley","West Bromwich Albion","Watford","Norwich City","Sunderland","Coventry City","Hull City","Stoke City","Swansea City","Cardiff City","Millwall","Queens Park Rangers","Bristol City","Preston North End","Blackburn Rovers","Plymouth Argyle","Portsmouth","Oxford United","Derby County","Luton Town","Middlesbrough"],
    2: ["Accrington Stanley","Barnet","Bristol Rovers","Cheltenham Town","Chesterfield","Colchester United","Crawley Town","Crewe Alexandra","Exeter City","Fleetwood Town","Gillingham","Grimsby Town","Newport County","Northampton Town","Oldham Athletic","Port Vale","Rochdale","Rotherham United","Salford City","Shrewsbury Town","Swindon Town","Tranmere Rovers","Walsall","York City"],
    1: ["Accrington Stanley","Barnet","Chesterfield","Colchester United","Crewe Alexandra","Gillingham","Grimsby Town","Newport County","Northampton Town","Oldham Athletic","Port Vale","Rochdale","Salford City","Shrewsbury Town","Swindon Town","Tranmere Rovers","Walsall","York City"],
    0: ["Accrington Stanley","Barnet","Chesterfield","Gillingham","Grimsby Town","Oldham Athletic","Port Vale","Rochdale","Salford City","Tranmere Rovers","Walsall","York City"]
  },
  "İspanya": {
    4: ["Real Madrid","Atletico Madrid","Barcelona","Athletic Bilbao","Real Sociedad","Villarreal","Betis","Sevilla","Valencia","Getafe","Osasuna","Celta Vigo","Rayo Vallecano","Girona","Las Palmas","Mallorca","Alaves","Cadiz","Granada","Almeria"],
    3: ["Granada","Almeria","Cadiz","Real Zaragoza","Elche","Levante","Eibar","Real Oviedo","Sporting Gijon","Tenerife","Racing Santander","Albacete","Burgos","Huesca","Mirandes","Cartagena","Eldense","Castellon","Deportivo La Coruna","Malaga","Cordoba","Racing de Ferrol"],
    2: ["Arenas Club","Athletic Bilbao B","Barakaldo CF","Celta Fortuna","Cultural Leonesa","Gimnàstic de Tarragona","CD Lugo","CA Osasuna B","Real Sociedad B","Sevilla Atlético","Villarreal CF B","AD Alcorcón","Atlético Sanluqueño","Betis Deportivo","AD Ceuta FC","Fuenlabrada","Hércules CF","UD Ibiza","Real Murcia","Recreativo de Huelva"],
    1: ["Arenas Club","Athletic Bilbao B","Celta Fortuna","Cultural Leonesa","Gimnàstic de Tarragona","CA Osasuna B","Real Sociedad B","Sevilla Atlético","Villarreal CF B","AD Alcorcón","Betis Deportivo","AD Ceuta FC","Hércules CF","Real Murcia","Recreativo de Huelva"],
    0: ["Arenas Club","Athletic Bilbao B","Celta Fortuna","Cultural Leonesa","Gimnàstic de Tarragona","CA Osasuna B","Real Sociedad B","Sevilla Atlético","Villarreal CF B","AD Alcorcón","Betis Deportivo","AD Ceuta FC","Real Murcia"]
  },
  "İtalya": {
    4: ["Inter","AC Milan","Juventus","Torino","Napoli","Atalanta","Roma","Lazio","Fiorentina","Bologna","Monza","Genoa","Udinese","Cagliari","Lecce","Hellas Verona","Empoli","Parma","Como","Venezia"],
    3: ["Sampdoria","Sassuolo","Palermo","Salernitana","Frosinone","Pisa","Cremonese","Spezia","Brescia","Modena","Catanzaro","Bari","Cittadella","Reggiana","Cosenza","Sudtirol","Mantova","Juve Stabia","Carrarese","Cesena"],
    2: ["Juventus Next Gen","Milan Futuro","Atalanta U23","Vicenza","Padova","Triestina","Feralpisalò","Lecco","Novara","Ternana","Pescara","Perugia","SPAL","Benevento","Avellino","Catania","Crotone","Foggia","Trapani","Messina"],
    1: ["Juventus Next Gen","Milan Futuro","Atalanta U23","Vicenza","Padova","Triestina","Lecco","Novara","Ternana","Pescara","Perugia","SPAL","Benevento","Avellino","Catania","Crotone","Foggia","Trapani","Messina"],
    0: ["Juventus Next Gen","Milan Futuro","Atalanta U23","Vicenza","Padova","Triestina","Lecco","Novara","Ternana","Pescara","Perugia","Benevento","Avellino","Catania","Crotone","Foggia","Trapani","Messina"]
  },
  "Almanya": {
    4: ["Bayern Munich","Bayer Leverkusen","Borussia Dortmund","RB Leipzig","Eintracht Frankfurt","Stuttgart","Freiburg","Heidenheim","Werder Bremen","Mainz 05","Augsburg","Wolfsburg","Union Berlin","Borussia Mönchengladbach","Bochum","St. Pauli","Holstein Kiel","1. FC Köln"],
    3: ["Schalke 04","Hertha Berlin","Hamburg","Koln","Hannover 96","Kaiserslautern","Nurnberg","Fortuna Düsseldorf","Karlsruher SC","Paderborn","Magdeburg","Greuther Fürth","SV Darmstadt 98","Eintracht Braunschweig","Preußen Münster","SSV Ulm","Elversberg","Regensburg"],
    2: ["Alemannia Aachen","Arminia Bielefeld","Erzgebirge Aue","Borussia Dortmund II","Dynamo Dresden","Rot-Weiss Essen","Energie Cottbus","Hannover 96 II","FC Ingolstadt","Viktoria Köln","Waldhof Mannheim","1860 Münih","VfL Osnabrück","Hansa Rostock","1. FC Saarbrücken","SV Sandhausen","VfB Stuttgart II","SpVgg Unterhaching","SC Verl","SV Wehen Wiesbaden"],
    1: ["Alemannia Aachen","Arminia Bielefeld","Erzgebirge Aue","Borussia Dortmund II","Dynamo Dresden","Energie Cottbus","FC Ingolstadt","Viktoria Köln","Waldhof Mannheim","1860 Münih","VfL Osnabrück","Hansa Rostock","1. FC Saarbrücken","SV Sandhausen","VfB Stuttgart II","SpVgg Unterhaching","SC Verl","SV Wehen Wiesbaden"],
    0: ["Alemannia Aachen","Arminia Bielefeld","Dynamo Dresden","Energie Cottbus","FC Ingolstadt","Viktoria Köln","Waldhof Mannheim","1860 Münih","Hansa Rostock","1. FC Saarbrücken","SV Sandhausen","VfB Stuttgart II","SpVgg Unterhaching","SC Verl","SV Wehen Wiesbaden"]
  },
  "Fransa": {
    4: ["AJ Auxerre","Angers SCO","AS Monaco","ESTAC Troyes","FC Lorient","Le Havre AC","Le Mans FC","Lille OSC","OGC Nice","Olympique de Marseille","Olympique Lyonnais","Paris FC","Paris Saint-Germain","RC Lens","RC Strasbourg","Stade Brestois","Stade Rennais","Toulouse FC"],
    3: ["AS Nancy-Lorraine","AS Saint-Étienne","Clermont Foot","Dijon FCO","EA Guingamp","FC Annecy","FC Metz","FC Nantes","FC Sochaux","Grenoble Foot 38","Montpellier HSC","Pau FC","Red Star FC","Rodez AF","Stade de Reims","Stade Lavallois","US Boulogne","USL Dunkerque"],
    2: ["AS Nancy-Lorraine","Valenciennes FC","FC Sochaux-Montbéliard","Dijon FCO","US Orléans","Le Mans FC","Quevilly-Rouen","US Concarneau","FC Versailles","Red Star FC","Nîmes Olympique","LB Châteauroux","FC Rouen","FC Villefranche","Bourg Péronnas","Aubagne FC","Paris 13 Atletico","US Boulogne"],
    1: ["AS Nancy-Lorraine","Valenciennes FC","FC Sochaux-Montbéliard","Dijon FCO","US Orléans","Le Mans FC","Quevilly-Rouen","US Concarneau","FC Versailles","Red Star FC","Nîmes Olympique","LB Châteauroux","FC Rouen","FC Villefranche","Bourg Péronnas","Aubagne FC"],
    0: ["AS Nancy-Lorraine","Valenciennes FC","FC Sochaux-Montbéliard","Dijon FCO","US Orléans","Le Mans FC","Quevilly-Rouen","US Concarneau","FC Versailles","Red Star FC","Nîmes Olympique","LB Châteauroux","FC Rouen","FC Villefranche"]
  }
};
for (const country of ["İngiltere", "İspanya", "İtalya", "Almanya", "Fransa", "Hollanda", "Portekiz"]) {
  const division = CLUB_LEAGUE_DATA[country].divisions.find(item => item.tier === 2);
  if (!EXPANDED_LEAGUE_ROSTERS[country]) EXPANDED_LEAGUE_ROSTERS[country] = {};
  const roster = EXPANDED_LEAGUE_ROSTERS[country]?.[2] || [];
  const availableClubs = roster.filter(name => !CLUB_DETAILS_BY_NAME[name]);
  const cities = Object.create(null);
  availableClubs.forEach(name => {
    const knownHome = CLUB_HOME_BY_NAME[name];
    const city = knownHome?.[0] === country
      ? knownHome[1]
      : name.replace(/^(?:FC|AS|US|CA|AD|CD|UD|RCD)\s+/, "")
        .replace(/\s+(?:United|City|Town|Rovers|Wanderers|Athletic|County|FC|CF|SC|B|II|U23|Next Gen|Futuro|Fortuna)$/i, "")
        .trim();
    if (!cities[city]) cities[city] = [];
    cities[city].push(name);
  });
  division.cities = cities;
  EXPANDED_LEAGUE_ROSTERS[country][2] = availableClubs;
  clubsInDivision(division).forEach(club => {
    CLUB_DETAILS_BY_NAME[club.name] = {
      ...club, country, region: CLUB_LEAGUE_DATA[country].region, tier: division.tier, league: division.name
    };
  });
}
function professionalTeamPool(country = state.leagueCountry, tier = state.proTier) {
  if (country === "Türkiye" && tier === 2) {
    const division = CLUB_LEAGUE_DATA[country].divisions.find(item => item.tier === tier);
    const group = division.groups.find(item => item.name === state.leagueGroup) || division.groups[0];
    state.leagueGroup = group.name;
    return group ? group.teams.map(([name]) => name) : [];
  }
  const expanded = EXPANDED_LEAGUE_ROSTERS[country];
  if (expanded && expanded[tier]?.length) return [...expanded[tier]];
  const countryData = CLUB_LEAGUE_DATA[country];
  if (countryData) {
    const division = countryData.divisions.find(item => item.tier === tier);
    return (division ? clubsInDivision(division) : clubsInCountry(country)).map(club => club.name);
  }
  if (state.careerStage === "international") return [...EUROPEAN_REGIONAL_CLUBS];
  const cities = (REGION_LOCATIONS[state.originRegion] || REGION_LOCATIONS.turkey).map(location => location.city);
  const localClubs = Object.entries(PROFESSIONAL_CLUBS)
    .filter(([city]) => cities.includes(city))
    .flatMap(([, clubs]) => clubs);
  const regionalClubs = state.originRegion === "asia" ? ASIAN_REGIONAL_CLUBS :
    state.originRegion === "europe" ? EUROPEAN_REGIONAL_CLUBS : REGIONAL_ACADEMY_CLUBS;
  return [...new Set([...localClubs, ...regionalClubs])];
}
function ensureCareerRival() {
  if (!state.player) return null;
  if (state.careerRival && typeof state.careerRival.name === "string") {
    state.careerRival.age = state.player.age;
    state.careerRival.position = state.position;
    const rivalSeasonStat = Number(state.careerRival.seasonGoals) || 0;
    state.careerRival.seasonGoals = rivalSeasonStat;
    return state.careerRival;
  }
  const pool = professionalTeamPool(state.leagueCountry, state.proTier).filter(team =>
    teamBaseName(team) !== teamBaseName(currentClub())
  );
  const club = pool[randomInt(0, Math.max(0, pool.length - 1))] || state.rival || "Rakip Kulübü";
  const names = ["Deniz Kaya", "Emre Demir", "Arda Kara", "Luca Romano", "Mateo Silva", "Noah Weber", "Ethan Clarke", "Leo Martin"];
  state.careerRival = {
    name: names[randomInt(0, names.length - 1)],
    age: state.player.age,
    position: state.position,
    club,
    seasonGoals: 0,
    seasonAssists: 0,
    seasonMatches: 0,
    encounters: 0,
    playerWins: 0,
    rivalWins: 0,
    rating: clamp(state.stats.skill - randomInt(3, 8), 50, 96),
    season: state.season
  };
  state.rivalComparisonWeek = state.week;
  addNews("Oyun yıllarının rakibi", `${state.careerRival.name}, seninle aynı yaşta ve mevkiide başlayan yeni nesil yıldız olarak gündeme geldi.`, "Kişisel Dosya");
  return state.careerRival;
}
function getTeams() {
  if (["amateur", "regional", "youth", "europe", "professional"].includes(state.leagueKind)) return state.standings.map(team => team.name);
  if (state.pro) {
    if (state.city === "İstanbul") return ["Boğaz Atletik", "Marmara Kent FK", "Anadolu Yıldız", "İstanbul Şafak", "Kuzey Tribün SK"];
    return [`${state.city} Spor`, `${state.city} Atletik`, `${state.city} Birlik`, `${state.city} Yıldız`, `${state.city} Kent FK`];
  }
  return state.city === "İstanbul" ? ISTANBUL_TEAMS : (CITY_TEAMS[state.city] || [`${state.city} Mahalle FK`, `${state.city} Gençlik`, `${state.city} Yıldızları`, `${state.city} Birlik`]);
}
function getOriginLocation() {
  const locations = REGION_LOCATIONS[state.originRegion] || REGION_LOCATIONS.turkey;
  return locations.find(location => location.city === state.city) || locations[0];
}
function getOriginProfile() { return REGION_PROFILES[state.originRegion] || REGION_PROFILES.turkey; }
function getOriginSurface() {
  const surface = STREET_SURFACES[state.streetSurface] || STREET_SURFACES.school;
  return `${surface.matchSurface} · ${getOriginLocation().surface}`;
}
function currentLeague() {
  if (state.leagueKind === "amateur") return "Amatör Yerel Küme";
  if (state.leagueKind === "regional") return `${state.academyDivision} Bölgesel Akademi Ligi`;
  if (state.leagueKind === "youth") return `${state.academyDivision} Gelişim Ligi`;
  if (state.leagueKind === "europe") return "Avrupa profesyonel ligi";
  if (state.careerStage === "international" && state.pro && !CLUB_LEAGUE_DATA[state.leagueCountry]) return "Avrupa profesyonel ligi";
  if ((state.leagueKind === "professional" || state.pro) && state.pro) {
    const countryDivision = CLUB_LEAGUE_DATA[state.leagueCountry]?.divisions.find(item => item.tier === state.proTier);
    const leagueFormat = LEAGUE_FORMAT_DATA[state.leagueCountry]?.find(item => item.tier === state.proTier);
    const leagueName = countryDivision?.name || leagueFormat?.name || ["Bölgesel Lig", "3. Lig", "2. Lig", "1. Lig", "Süper Lig"][Math.min(state.proTier, 4)];
    return state.leagueCountry === "Türkiye" && state.proTier === 2 && state.leagueGroup
      ? `${leagueName} · ${state.leagueGroup}`
      : leagueName;
  }
  return "Mahalle Ligi";
}
function currentClub() {
  if (state?.club) return state.club;
  const city = state?.city || "Mahalle";
  return `${city} Mahalle FK`;
}
function totalLeagueRounds() { return state.fixtures.length || 38; }
function currentRound() {
  const rounds = totalLeagueRounds();
  if (!rounds) return 1;
  const elapsedRounds = Math.max(0, state.week - (state.leagueOffset || 0) - 1);
  return (elapsedRounds % rounds) + 1;
}
function getTeamStrength(teamName, tier = state.proTier ?? 2) {
  const saved = state.teamRatings && state.teamRatings[teamName];
  return Number.isFinite(saved) ? saved : LeagueSimulation.teamStrength(teamName, tier);
}
function evolveLeagueTeamRatings() {
  if (!state.standings.length) return;
  const averagePointsPerGame = state.standings.reduce((total, team) =>
    total + (team.played ? team.points / team.played : 0), 0) / state.standings.length;
  state.teamRatings = state.teamRatings && typeof state.teamRatings === "object" ? state.teamRatings : {};
  state.standings.forEach((team, index) => {
    const details = CLUB_DETAILS_BY_NAME[teamBaseName(team.name)];
    const baseline = LeagueSimulation.teamStrength(team.name, details?.tier ?? state.proTier ?? 2);
    state.teamRatings[team.name] = Number(LeagueSimulation.evolveTeamStrength({
      current: getTeamStrength(team.name, details?.tier ?? state.proTier ?? 2),
      baseline,
      rank: index + 1,
      teamCount: state.standings.length,
      pointsPerGame: team.played ? team.points / team.played : averagePointsPerGame,
      averagePointsPerGame,
      variation: gameRandom() * 0.4 - 0.2
    }).toFixed(2));
  });
}
function competitionRoundWeeks(roundCount, teamCount, european = false) {
  const ratios = european ? [0.27, 0.73] : [0.12, 0.37, 0.62, 0.88];
  const total = Math.max(1, roundCount);
  let previousWeek = 0;
  return Array.from({ length: Math.log2(teamCount) }, (_, index) => {
    const ratio = ratios[index] || (index + 1) / (Math.log2(teamCount) + 1);
    previousWeek = Math.max(previousWeek + 1, Math.min(total, Math.round(total * ratio)));
    return previousWeek;
  });
}
function shuffledTeams(teams) {
  const result = [...teams];
  for (let index = result.length - 1; index > 0; index--) {
    const swapIndex = randomInt(0, index);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}
function initializeCupCompetitions(teams) {
  state.competitions = [];
  if (state.leagueKind !== "professional") return;
  const roundCount = totalLeagueRounds();
  const domesticSize = 2 ** Math.floor(Math.log2(Math.min(16, teams.length)));
  if (domesticSize >= 8) {
    const participants = shuffledTeams([currentClub(), ...teams.filter(team => team !== currentClub())])
      .slice(0, domesticSize);
    const domesticCup = CupCompetition.createCompetition({
      id: "domestic-cup",
      name: `${currentLeague()} Kupası`,
      teams: participants,
      userTeam: currentClub(),
      season: state.season,
      roundWeeks: competitionRoundWeeks(roundCount, domesticSize),
      random: gameRandom
    });
    if (domesticCup) state.competitions.push(domesticCup);
  }
  if (state.europeanQualified) {
    const participants = [currentClub(), ...EUROPEAN_CLUBS.filter(team =>
      teamBaseName(team) !== teamBaseName(currentClub()))].slice(0, 4);
    const europeanCup = CupCompetition.createCompetition({
      id: "european-cup",
      name: "Avrupa Davet Kupası",
      teams: participants,
      userTeam: currentClub(),
      season: state.season,
      roundWeeks: competitionRoundWeeks(roundCount, participants.length, true),
      random: gameRandom
    });
    if (europeanCup) state.competitions.push(europeanCup);
  }
}
function ensureLivingCoachAndTeammates() {
  if (!state.coachProfile) {
    const coaches = [
      { name: "Mert Aydın", style: "Gelişim odaklı", attitude: "Sakin" },
      { name: "Marco Rinaldi", style: "Pres ve tempo", attitude: "Azimli" },
      { name: "Daniel Weber", style: "Kontrollü oyun", attitude: "Analitik" }
    ];
    state.coachProfile = coaches[randomInt(0, coaches.length - 1)];
  }
  const clubName = teamBaseName(currentClub());
  const rosterClub = state.teammates?.[0]?.club;
  if (!Array.isArray(state.teammates) || state.teammates.length < 3 ||
      rosterClub !== clubName) {
    state.teammates = createTeamRoster(clubName, state.season);
  }
  if (state.player && state.careerScenario && !state.careerScenario.initialContactsApplied) {
    const offsets = activeCareerScenarioProfile().starting.teammateBondOffsets || [];
    state.teammates.forEach((teammate, index) => {
      const offset = Number(offsets[index]) || 0;
      teammate.bond = clamp((Number(teammate.bond) || 55) + offset);
    });
    state.careerScenario.initialContactsApplied = true;
  }
}
function unlockAchievement(id) {
  if (!ACHIEVEMENTS.some(item => item.id === id)) return false;
  state.achievements = Array.isArray(state.achievements) ? state.achievements : [];
  if (state.achievements.includes(id)) return false;
  state.achievements.push(id);
  const achievement = ACHIEVEMENTS.find(item => item.id === id);
  addNews("Yeni başarı", `${achievement.title}: ${achievement.description}`, "Başarım");
  toast(`${achievement.icon} Başarım: ${achievement.title}`);
  return true;
}
function renderAchievementCabinet() {
  const earned = ACHIEVEMENTS.filter(item => state.achievements.includes(item.id));
  return `<div class="panel trophy-cabinet"><div class="panel-heading"><h2>Kupa dolabı</h2><span>${earned.length} / ${ACHIEVEMENTS.length} BAŞARIM</span></div><div class="achievement-grid">${ACHIEVEMENTS.map(item => {
    const earnedItem = state.achievements.includes(item.id);
    return `<article class="achievement-card ${earnedItem ? "earned" : "locked"}"><span>${earnedItem ? item.icon : "🔒"}</span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.description)}</small></article>`;
  }).join("")}</div></div>`;
}
function setupLeague(clubName, kind, division = "U19") {
  clubName = canonicalTeamName(clubName);
  if (state.club) state.club = canonicalTeamName(state.club);
  const regionalClubs = state.originRegion === "asia" ? ASIAN_REGIONAL_CLUBS :
    state.originRegion === "europe" ? EUROPEAN_REGIONAL_CLUBS : REGIONAL_ACADEMY_CLUBS;
  const youthTeams = state.originRegion === "asia" ? ASIAN_YOUTH_TEAMS :
    state.originRegion === "europe" ? EUROPEAN_YOUTH_TEAMS : YOUTH_TEAMS;
  const amateurTeams = state.originRegion === "asia" ? ASIAN_AMATEUR_TEAMS :
    state.originRegion === "europe" ? EUROPEAN_AMATEUR_TEAMS : LOCAL_AMATEUR_TEAMS;
  const countryClubs = clubsInCountry(state.leagueCountry).map(club => club.name);
  const countryYouthTeams = countryClubs.map(club => `${club} ${division}`);
  const countryAcademyTeams = academyTeamsForCountry(state.leagueCountry, kind, division);
  const teamPool = kind === "europe" ? EUROPEAN_YOUTH_TEAMS :
    kind === "amateur" ? amateurTeams :
    kind === "regional" && countryAcademyTeams.length ? countryAcademyTeams :
    kind === "regional" ? regionalClubs.map(club => `${club} ${division}`) :
    kind === "professional" ? professionalTeamPool() :
    kind === "youth" && countryAcademyTeams.length ? countryAcademyTeams :
    kind === "youth" && countryYouthTeams.length ? countryYouthTeams :
    youthTeams.map(team => team.replace(/U(?:19|21)$/, division));
  const configuredTeams = [clubName, ...new Set(teamPool.map(canonicalTeamName).filter(team => team !== clubName))];
  const teams = kind === "professional" ? configuredTeams.slice(0, teamPool.length) : configuredTeams.slice(0, 20);
  state.leagueKind = kind;
  if (state.stats) {
    const prestige = leaguePrestigeProfile();
    state.stats.fame = clamp(state.stats.fame, 0, prestige.fameCap);
  }
  state.fixtures = [];
  state.standings = teams.map(name => ({ name, ...teamLocation(name), played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 }));
  state.fixtures = LeagueSimulation.createRoundRobinFixtures(teams, gameRandom);
  state.rival = chooseRival(clubName, teams);
  state.leagueOffset = Math.max(0, state.week - 1);
  teams.forEach(team => {
    if (!Number.isFinite(state.teamRatings[team])) {
      const details = CLUB_DETAILS_BY_NAME[teamBaseName(team)];
      state.teamRatings[team] = LeagueSimulation.teamStrength(team, details?.tier ?? state.proTier ?? 2);
    }
  });
  ensureCareerRival();
  ensureLivingCoachAndTeammates();
  initializeCupCompetitions(teams);
  ensureSeasonObjectives();
}
function createSeasonObjectives() {
  const rounds = totalLeagueRounds();
  const position = state.position || "Santrafor";
  const tier = state.proTier || 4;
  const attackingPosition = ["Santrafor", "İkinci Forvet", "Sağ Kanat", "Sol Kanat"].includes(position);
  const creativePosition = ["Ofansif Orta Saha", "Merkez Orta Saha", "Sağ Kanat", "Sol Kanat"].includes(position);
  const defender = ["Kaleci", "Sağ Bek", "Sol Bek", "Stoper", "Sağ Kanat Bek", "Sol Kanat Bek"].includes(position);
  const appearanceTarget = Math.max(8, Math.ceil(rounds * (tier <= 2 ? 0.55 : 0.65)));
  if (attackingPosition) {
    return [
      { id: "goals", title: tier >= 4 ? "Sezon boyunca 10 gol at" : "Sezon boyunca 8 gol at", target: tier >= 4 ? 10 : 8, reward: 2500, progress: 0, status: "active" },
      { id: "appearances", title: `${appearanceTarget} maçta kadroda yer al`, target: appearanceTarget, reward: 1800, progress: 0, status: "active" },
      { id: "top-six", title: "Takımı ilk 6’ya taşı", target: 6, reward: 3500, progress: 0, status: "active" }
    ];
  }
  if (creativePosition) {
    return [
      { id: "assists", title: tier >= 4 ? "Sezon boyunca 8 asist yap" : "Sezon boyunca 6 asist yap", target: tier >= 4 ? 8 : 6, reward: 2200, progress: 0, status: "active" },
      { id: "appearances", title: `${appearanceTarget} maçta kadroda yer al`, target: appearanceTarget, reward: 1800, progress: 0, status: "active" },
      { id: "top-six", title: "Takımı ilk 6’ya taşı", target: 6, reward: 3500, progress: 0, status: "active" }
    ];
  }
  if (defender) {
    return [
      { id: "average-rating", title: "Sezon ortalamanı 7.0’ın üstünde tut", target: 7.0, reward: 2200, progress: 0, status: "active" },
      { id: "appearances", title: `${appearanceTarget} maçta kadroda yer al`, target: appearanceTarget, reward: 1800, progress: 0, status: "active" },
      { id: "top-six", title: "Takımı ilk 6’ya taşı", target: 6, reward: 3500, progress: 0, status: "active" }
    ];
  }
  return [
    { id: "appearances", title: `${appearanceTarget} maçta kadroda yer al`, target: appearanceTarget, reward: 1800, progress: 0, status: "active" },
    { id: "average-rating", title: "Sezon ortalamanı 6.8’in üstünde tut", target: 6.8, reward: 2000, progress: 0, status: "active" },
    { id: "top-five", title: "Takımı ilk 5’e taşı", target: 5, reward: 3000, progress: 0, status: "active" }
  ];
}
function ensureSeasonObjectives() {
  if (!state.player) return [];
  if (!Array.isArray(state.seasonObjectives) || state.seasonObjectivesSeason !== state.season) {
    state.seasonObjectives = createSeasonObjectives();
    state.seasonObjectivesSeason = state.season;
  }
  return state.seasonObjectives;
}
function evaluateSeasonObjectives(rank = 0, finalize = false) {
  const objectives = ensureSeasonObjectives();
  const season = state.seasonStats || { matches: 0, ratingTotal: 0 };
  const average = season.matches ? season.ratingTotal / season.matches : 0;
  const appearances = Number(season.matches) || 0;
  const currentRank = rank || state.standings.findIndex(team => team.name === currentClub()) + 1;
  const newlyCompleted = [];
  objectives.forEach(objective => {
    if (objective.status !== "active") return;
    if (objective.id === "appearances") objective.progress = Math.min(appearances, objective.target);
    if (objective.id === "average-rating") objective.progress = Math.min(average, objective.target);
    if (objective.id === "goals") objective.progress = Math.min(Number(season.goals) || 0, objective.target);
    if (objective.id === "assists") objective.progress = Math.min(Number(season.assists) || 0, objective.target);
    if (["top-five", "top-six"].includes(objective.id)) objective.progress = currentRank > 0 && currentRank <= objective.target ? 1 : 0;
    const achieved = objective.id === "appearances" ? appearances >= objective.target
      : objective.id === "average-rating" ? finalize && appearances > 0 && average >= objective.target
      : objective.id === "goals" ? (Number(season.goals) || 0) >= objective.target
      : objective.id === "assists" ? (Number(season.assists) || 0) >= objective.target
      : ["top-five", "top-six"].includes(objective.id) ? finalize && currentRank > 0 && currentRank <= objective.target
      : false;
    if (!achieved && finalize) {
      objective.status = "missed";
      return;
    }
    if (!achieved) return;
    objective.status = "complete";
    objective.completedSeason = state.season;
    state.money += objective.reward;
    state.stats.fame = clamp(state.stats.fame + 1);
    state.stats.morale = clamp(state.stats.morale + 2);
    newlyCompleted.push(objective);
    addNews("Sezon hedefi tamamlandı", `${objective.title} hedefini gerçekleştirdin ve ${moneyText(objective.reward)} kazandın.`, "Kariyer Başarısı", `season-goal-${state.season}-${objective.id}`);
  });
  return newlyCompleted;
}
function renderSeasonObjectives() {
  const objectives = ensureSeasonObjectives();
  if (!objectives.length) return "";
  const season = state.seasonStats || { matches: 0, goals: 0, assists: 0, ratingTotal: 0 };
  const appearances = Number(season.matches) || 0;
  const average = appearances ? season.ratingTotal / appearances : 0;
  const rank = state.standings.findIndex(team => team.name === currentClub()) + 1;
  const hasLeagueResults = state.standings.some(team => team.played > 0);
  objectives.forEach(objective => {
    if (objective.status !== "active") return;
    if (objective.id === "appearances") objective.progress = Math.min(appearances, objective.target);
    if (objective.id === "average-rating") objective.progress = Math.min(average, objective.target);
    if (objective.id === "goals") objective.progress = Math.min(Number(season.goals) || 0, objective.target);
    if (objective.id === "assists") objective.progress = Math.min(Number(season.assists) || 0, objective.target);
    if (["top-five", "top-six"].includes(objective.id)) objective.progress = hasLeagueResults && rank > 0 && rank <= objective.target ? 1 : 0;
  });
  const rows = objectives.map(objective => {
    const status = objective.status === "complete" ? "TAMAMLANDI" : objective.status === "missed" ? "TAMAMLANMADI" : "DEVAM EDİYOR";
    const progress = objective.id === "average-rating"
      ? `${state.seasonStats.matches ? (state.seasonStats.ratingTotal / state.seasonStats.matches).toFixed(1) : "—"} / ${objective.target.toFixed(1)}`
      : ["top-five", "top-six"].includes(objective.id)
        ? !hasLeagueResults ? "Sezon sonunda değerlendirilecek" : objective.progress ? `İlk ${objective.target} içindesin` : `İlk ${objective.target} için mücadele`
        : objective.id === "goals"
          ? `${Math.floor(objective.progress)} gol / ${objective.target}`
          : objective.id === "assists"
            ? `${Math.floor(objective.progress)} asist / ${objective.target}`
            : `${Math.floor(objective.progress)} / ${objective.target}`;
    const percent = ["top-five", "top-six"].includes(objective.id)
      ? (objective.progress ? 100 : 0)
      : Math.min(100, Math.round((Number(objective.progress) / objective.target) * 100));
    return `<article class="season-objective ${objective.status}"><div class="season-objective-heading"><strong>${escapeHtml(objective.title)}</strong><span>${status}</span></div><div class="season-objective-progress"><span>${progress}</span><span>Ödül ${moneyText(objective.reward)}</span></div><div class="stat-track"><i style="width:${percent}%"></i></div></article>`;
  }).join("");
  return `<div class="panel season-objectives"><div class="panel-heading"><h2>Sezon hedefleri</h2><span>${state.season}. SEZON</span></div><div class="season-objective-list">${rows}</div><p class="subtle">Hedef ödülleri kariyer bakiyene eklenir; sıralama hedefi sezon sonunda hesaplanır.</p></div>`;
}
const CLUB_RIVALRIES = [
  ["Galatasaray", "Fenerbahçe"], ["Galatasaray", "Beşiktaş"], ["Fenerbahçe", "Beşiktaş"],
  ["Trabzonspor", "Çaykur Rizespor"], ["Göztepe", "Karşıyaka"], ["Altay", "Karşıyaka"],
  ["Ankaragücü", "Gençlerbirliği"], ["Adana Demirspor", "Adanaspor"],
  ["Bursaspor", "İnegölspor"], ["Arsenal", "Tottenham Hotspur"], ["Liverpool", "Everton"],
  ["Manchester City", "Manchester United"], ["Atlético Madrid", "Real Madrid"],
  ["Barcelona", "Espanyol"], ["FC Barcelona", "Espanyol"], ["Inter Milan", "AC Milan"],
  ["AS Roma", "Lazio"], ["Bayern Münih", "Borussia Dortmund"], ["Paris Saint-Germain", "Olympique de Marseille"]
];
function chooseRival(clubName, teams) {
  const normalize = name => teamBaseName(name).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i").toLocaleLowerCase("en").replace(/[^a-z0-9]+/g, " ").trim();
  const clubKey = normalize(clubName);
  const rivalKeys = CLUB_RIVALRIES.flatMap(([first, second]) => {
    const firstKey = normalize(first);
    const secondKey = normalize(second);
    return firstKey === clubKey ? [secondKey] : secondKey === clubKey ? [firstKey] : [];
  });
  const rival = teams.find(team => rivalKeys.includes(normalize(team)));
  if (rival) return rival;
  const ownLocation = teamLocation(clubName);
  return teams.find(team => team !== clubName && teamLocation(team).city === ownLocation.city) || "";
}
function fixtureForCurrentRound() {
  if (!state || !Array.isArray(state.fixtures) || !state.fixtures.length) return null;
  const round = state.fixtures[currentRound() - 1] || [];
  return round.find(fixture => fixture.home === currentClub() || fixture.away === currentClub());
}
function calculateStandings() {
  const table = new Map(state.standings.map(team => [team.name, { ...team, played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 }]));
  for (const round of state.fixtures) {
    for (const fixture of round) {
      if (fixture.homeScore === null || fixture.awayScore === null) continue;
      const home = table.get(fixture.home);
      const away = table.get(fixture.away);
      if (!home || !away) continue;
      home.played++;
      away.played++;
      home.goalsFor += fixture.homeScore;
      home.goalsAgainst += fixture.awayScore;
      away.goalsFor += fixture.awayScore;
      away.goalsAgainst += fixture.homeScore;
      if (fixture.homeScore > fixture.awayScore) { home.wins++; home.points += 3; away.losses++; }
      else if (fixture.homeScore < fixture.awayScore) { away.wins++; away.points += 3; home.losses++; }
      else { home.draws++; away.draws++; home.points++; away.points++; }
    }
  }
  state.standings = [...table.values()].sort((a, b) =>
    b.points - a.points || (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst) ||
    b.goalsFor - a.goalsFor || a.name.localeCompare(b.name, "tr")
  );
}
function simulateLeagueScore(home, away, playerAvailable = false, seed = null) {
  const homeDetails = CLUB_DETAILS_BY_NAME[teamBaseName(home)];
  const awayDetails = CLUB_DETAILS_BY_NAME[teamBaseName(away)];
  const playerClub = teamBaseName(currentClub());
  const playerAtHome = playerAvailable && teamBaseName(home) === playerClub;
  const playerAway = playerAvailable && teamBaseName(away) === playerClub;
  const careerSeed = Number.isInteger(state.careerSeed) ? state.careerSeed >>> 0 : 0;
  const matchSeed = seed || `${state.season}:${state.week}:${home}:${away}`;
  const random = LeagueSimulation.createRandom(`${careerSeed}:${matchSeed}`);
  const mentalityBonus = state.mentality === "attack" ? 0.16 :
    state.mentality === "defend" ? -0.1 :
      state.mentality === "controlled" ? 0.04 : 0;
  const playerForm = (state.stats.form - 72) / 28;
  const playerEnergy = (state.stats.energy - 60) / 100;
  const playerSkill = (state.stats.skill - 65) / 140;
  const playerTacticalBonus = mentalityBonus + playerEnergy * 0.06 + playerSkill * 0.08 +
    ((Number(state.stats.morale) || 50) - 65) / 400 +
    ((Number(state.teamMorale) || 55) - 55) / 350 +
    ((Number(state.coachTrust) || 50) - 50) / 450 +
    ((Number(state.stats.chem) || 50) - 50) / 500;
  const result = LeagueSimulation.simulateMatch(home, away, {
    homeTier: homeDetails?.tier ?? state.proTier ?? 2,
    awayTier: awayDetails?.tier ?? state.proTier ?? 2,
    homeStrength: getTeamStrength(home, homeDetails?.tier ?? state.proTier ?? 2),
    awayStrength: getTeamStrength(away, awayDetails?.tier ?? state.proTier ?? 2),
    homeForm: playerAtHome ? playerForm : random() * 1.4 - 0.7,
    awayForm: playerAway ? playerForm : random() * 1.4 - 0.7,
    homeTacticalBonus: playerAtHome ? playerTacticalBonus : 0,
    awayTacticalBonus: playerAway ? playerTacticalBonus : 0,
    random
  });
  return { homeScore: result.homeScore, awayScore: result.awayScore };
}
function simulatePlayerFixture(opponent, playerAvailable, fixtureOverride = null, competitionId = "league") {
  const fixture = fixtureOverride || fixtureForCurrentRound();
  const home = fixture ? fixture.home : state.matches % 2 === 0 ? currentClub() : opponent;
  const away = fixture ? fixture.away : state.matches % 2 === 0 ? opponent : currentClub();
  const score = simulateLeagueScore(
    home,
    away,
    playerAvailable,
    `${state.season}:${competitionId}:${currentRound()}:${home}:${away}:${playerAvailable ? "player" : "absent"}`
  );
  const isHome = teamBaseName(home) === teamBaseName(currentClub());
  return {
    home,
    away,
    scoreFor: isHome ? score.homeScore : score.awayScore,
    scoreAgainst: isHome ? score.awayScore : score.homeScore
  };
}
function scheduleTeamGoals(match, startMinute = 1) {
  if (!match || Array.isArray(match.teamGoalEvents)) return;
  const pendingFor = Math.max(0, Math.floor(Number(match.teamScoreFor) || 0));
  const pendingAgainst = Math.max(0, Math.floor(Number(match.teamScoreAgainst) || 0));
  match.teamScoreFor = pendingFor;
  match.teamScoreAgainst = pendingAgainst;
  match.teamGoalEvents = LeagueSimulation.createGoalSchedule(pendingFor, pendingAgainst, {
    startMinute,
    endMinute: 90,
    random: gameRandom
  });
  match.teamGoalEventIndex = 0;
}
function replaceScheduledTeamGoalWithPlayerGoal(match, minute) {
  if (!match || !(Number(match.teamScoreFor) > 0)) return false;
  if (!Array.isArray(match.teamGoalEvents)) scheduleTeamGoals(match, minute + 1);
  const nextEventIndex = Number.isInteger(match.teamGoalEventIndex) ? match.teamGoalEventIndex : 0;
  const scheduledGoalIndex = match.teamGoalEvents.findIndex((event, index) =>
    index >= nextEventIndex && event.side === "for"
  );
  if (scheduledGoalIndex < 0) return false;
  match.teamGoalEvents.splice(scheduledGoalIndex, 1);
  match.teamScoreFor = Math.max(0, Number(match.teamScoreFor) - 1);
  match.scoreFor++;
  return true;
}
function matchMomentumBand(momentum) {
  return momentum >= 35 ? "team" : momentum <= -35 ? "opponent" : "balanced";
}
function opponentMemoryKey(opponent) {
  return teamBaseName(opponent).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("tr");
}
function recordClubChange(oldClub, newClub) {
  if (!oldClub || teamBaseName(oldClub) === teamBaseName(newClub)) return;
  state.clubHistory = Array.isArray(state.clubHistory) ? state.clubHistory : [];
  state.oldClubRelations = state.oldClubRelations && typeof state.oldClubRelations === "object" ? state.oldClubRelations : {};
  state.clubHistory.push(teamLabel(oldClub));
  state.clubHistory = state.clubHistory.slice(-20);
  const key = opponentMemoryKey(oldClub);
  state.oldClubRelations[key] = state.oldClubRelations[key] || {
    club: teamLabel(oldClub), relation: "neutral", matches: 0, goals: 0, fanReaction: "neutral"
  };
}
function oldClubRelation(opponent) {
  const relation = state.oldClubRelations?.[opponentMemoryKey(opponent)];
  return relation ? { ...relation } : null;
}
function recordOpponentMemory(match, effect) {
  const key = opponentMemoryKey(match.opponent);
  state.opponentMemory = state.opponentMemory && typeof state.opponentMemory === "object" ? state.opponentMemory : {};
  const memory = state.opponentMemory[key] || { patterns: {}, total: 0, adapted: null };
  memory.patterns[effect] = (Number(memory.patterns[effect]) || 0) + 1;
  memory.total = (Number(memory.total) || 0) + 1;
  const repeated = Object.entries(memory.patterns).sort((a, b) => b[1] - a[1])[0];
  if (repeated && repeated[1] >= 3) memory.adapted = repeated[0];
  state.opponentMemory[key] = memory;
  return memory.adapted === effect;
}
function opponentAdaptation(opponent, effect) {
  const memory = state.opponentMemory?.[opponentMemoryKey(opponent)];
  return memory && memory.adapted === effect ? 0.08 : 0;
}
function calculateMatchAtmosphere(match = state.match) {
  if (!match) return 50;
  if (match.derby) return 90;
  if (match.competition === "cup") return 95;
  if (state.careerStage === "international") return 90;
  return 50;
}
function createTeamCommunication(match) {
  const teammates = Array.isArray(state.teammates) ? state.teammates : [];
  const teammate = teammates[randomInt(0, Math.max(0, teammates.length - 1))];
  const teammateName = teammate?.name || "Takım arkadaşın";
  const teammatePosition = teammate?.position || "Forvet";
  const context = match.scoreFor > match.scoreAgainst
    ? "Skoru korumaya odaklanan"
    : match.scoreFor < match.scoreAgainst
      ? "Hücumun yeniden kurulmasını isteyen"
      : "Maçın temposunu belirlemek isteyen";
  const titlePools = {
    Kaleci: [
      `${teammateName}: "Defanstan çıkarken bana kısa açıl, pas yolunu hızla boşaltacağım."`,
      `${teammateName}: "Öne çık; ben arkanı güvenli biçimde kapatırım."`,
      `${teammateName}: "Pres gelirse topu geriye bırak, tempo kaybetmeyelim."`
    ],
    Stoper: [
      `${teammateName}: "Beni görürsen arkamdaki alanı açabilirim."`,
      `${teammateName}: "Rakip stoper öne geldiğinde savunma arkasına inebiliriz."`,
      `${teammateName}: "Yanımdaki boşluk için bir adım yanaş; birlikte kademe kurabiliriz."`
    ],
    Forvet: [
      `${teammateName}: "Bugün çok formdasın, savunma arkasına koşarken bana erken pas bırak."`,
      `${teammateName}: "Sağ tarafta boşluk görürsem sana işaret vereceğim."`,
      `${teammateName}: "Şu an rakip çizgisini sıkı tuttu; benim koşumu değerlendirir misin?"`,
      `${teammateName}: "Sen ileri çık, ben ceza sahasında ikinci topu karşılarım."`
    ],
    default: [
      `${teammateName}: "Rakip baskı yapıyor. Bana kısa pasla oyunu biraz rahatlat."`,
      `${teammateName}: "Orta sahada yalnız kaldık. Bana dönüp tempoyu düşürelim."`,
      `${teammateName}: "Bir sonraki pozisyonda erken top bekliyorum."`,
      `${teammateName}: "Boş alana kaçacakken sana bakacağım; uygun açıyı aç."`
    ]
  };
  const pool = titlePools[teammatePosition] || titlePools.default;
  const title = `${context} ${pool[randomInt(0, pool.length - 1)]}`;
  return {
    from: teammatePosition,
    title,
    choices: [
      { label: "Pas ver", effect: "pass", description: "Takım uyumu ve asist ihtimali artar." },
      { label: "Duvar pası yap", effect: "wall", description: "Hızlı çözüm; riskli ama etkili." },
      { label: "Kendin devam et", effect: "dribble", description: "Sorumluluğu al; risk ve şöhret artar." },
      { label: "Topu geriye çıkar", effect: "hold", description: "Güvenli oyun; momentum düşebilir." }
    ]
  };
}
function resolveTeamCommunication(index) {
  const match = state.match;
  if (!match || !match.teamCommunication) return;
  const choice = match.teamCommunication.choices[index];
  if (!choice) return;
  const communicationTitle = match.teamCommunication.title;
  const bond = teammateBondAverage();
  const success = gameRandom() < clamp(0.48 + (bond - 55) / 220 + (choice.effect === "pass" ? 0.08 : 0), 0.25, 0.82);
  const communicationName = (state.teammates || []).map(teammate => teammate.name).find(name =>
    match.teamCommunication.title.includes(name)) || "Takım arkadaşı";
  match.teamCommunication = null;
  match.nextCommunicationMinute = match.minute + randomInt(18, 28);
  if (success) {
    match.momentum = clamp(match.momentum + (choice.effect === "hold" ? -2 : 5), -100, 100);
    match.confidence = clamp(match.confidence + 3, 0, 100);
    state.stats.chem = clamp(state.stats.chem + 2);
    match.log.unshift({ text: `${formatMatchClock(match.clockSeconds)} — ${choice.label}: takım arkadaşıyla iyi uyum kurdun.`, value: "Takım iletişimi başarılı" });
  } else {
    match.momentum = clamp(match.momentum - 3, -100, 100);
    match.confidence = clamp(match.confidence - 2, 0, 100);
    match.log.unshift({ text: `${formatMatchClock(match.clockSeconds)} — ${choice.label}: iletişim koptu.`, value: "Takım iletişimi başarısız" });
  }
  if (choice.effect === "wall") match.riskChoices = (match.riskChoices || 0) + 1;
  if (choice.effect === "dribble") match.riskChoices = (match.riskChoices || 0) + 1;
  ensureCareerMemory();
  const teammateName = communicationName;
  const rivalry = state.teammateRivalries[teammateName] || { support: 0, tension: 0, status: "Uyum" };
  if (success) rivalry.support++; else rivalry.tension++;
  rivalry.status = rivalry.tension > rivalry.support + 2 ? "Gerilim" : rivalry.support > rivalry.tension + 2 ? "Güçlü bağ" : "Uyum";
  state.teammateRivalries[teammateName] = rivalry;
  recordDecision("Takım iletişimi", communicationTitle, choice.label, "Takım uyumu");
  scheduleAutoSave();
  render();
  startMatchClock();
}
function updateLiveMatchDynamics(match, successful, goalsFor = 0, goalsAgainst = 0, minute = match.minute, clockSeconds = null) {
  const previousBand = matchMomentumBand(Number(match.momentum) || 0);
  const next = LeagueSimulation.evolveMatchDynamics({
    momentum: match.momentum,
    confidence: match.confidence,
    successful,
    goalsFor,
    goalsAgainst
  });
  match.momentum = next.momentum;
  match.confidence = next.confidence;
  const nextBand = matchMomentumBand(match.momentum);
  if (previousBand !== nextBand) {
    const message = nextBand === "team"
      ? "Takımımız oyunun kontrolünü ele geçirmeye başladı."
      : nextBand === "opponent"
        ? "Rakip baskıyı artırıp oyunun kontrolünü almaya başladı."
        : "Maçın momentumu yeniden dengelendi.";
    const eventTime = Number.isFinite(clockSeconds) ? formatMatchClock(clockSeconds) : `${minute}′`;
    match.log.unshift({ text: `${eventTime} — ${message}`, value: `Momentum ${match.momentum > 0 ? "+" : ""}${match.momentum}` });
  }
}
function applyTeamGoalsThroughMinute(match, minute) {
  if (!match || !match.teamScoreFor && !match.teamScoreAgainst && !Array.isArray(match.teamGoalEvents)) return;
  if (!Array.isArray(match.teamGoalEvents)) {
    const nextMinute = Math.min(90, Math.max(Number(match.minute) || 0, Number(match.lastEventMinute) || 0) + 1);
    scheduleTeamGoals(match, nextMinute);
  }
  if (!Number.isInteger(match.teamGoalEventIndex)) match.teamGoalEventIndex = 0;
  while (match.teamGoalEventIndex < match.teamGoalEvents.length &&
    match.teamGoalEvents[match.teamGoalEventIndex].minute <= minute) {
    const event = match.teamGoalEvents[match.teamGoalEventIndex++];
    if (event.side === "for") {
      match.scoreFor++;
      match.teamScoreFor = Math.max(0, match.teamScoreFor - 1);
    } else {
      match.scoreAgainst++;
      match.teamScoreAgainst = Math.max(0, match.teamScoreAgainst - 1);
    }
    updateLiveMatchDynamics(match, event.side === "for", event.side === "for" ? 1 : 0, event.side === "against" ? 1 : 0, event.minute);
    const scorer = event.side === "for" ? "Takım arkadaşın" : "Rakip oyuncu";
    match.log.unshift({
      text: `${event.minute}′ ${scorer} gol attı`,
      value: `Takım golü · ${match.scoreFor}-${match.scoreAgainst}`
    });
  }
  if (match.teamGoalEventIndex >= match.teamGoalEvents.length) {
    match.teamScoreFor = 0;
    match.teamScoreAgainst = 0;
  }
}
function recordLeagueRound(match) {
  if (!state.leagueKind) return;
  const roundIndex = currentRound() - 1;
  const fixtures = state.fixtures[roundIndex] || [];
  fixtures.forEach((fixture, index) => {
    if (fixture.homeScore !== null) return;
    if (fixture.home === currentClub()) {
      fixture.homeScore = match.scoreFor;
      fixture.awayScore = match.scoreAgainst;
    } else if (fixture.away === currentClub()) {
      fixture.homeScore = match.scoreAgainst;
      fixture.awayScore = match.scoreFor;
    } else {
      const score = simulateLeagueScore(fixture.home, fixture.away, false, `${state.season}:${roundIndex}:${index}:${fixture.home}:${fixture.away}`);
      fixture.homeScore = score.homeScore;
      fixture.awayScore = score.awayScore;
    }
  });
  calculateStandings();
}
function cupFixtureForCurrentWeek() {
  for (const competition of state.competitions || []) {
    const round = competition.rounds[competition.currentRound];
    if (!competition.completed && round && round.week === currentRound()) {
      const fixture = CupCompetition.fixtureForTeam(competition, currentClub());
      if (fixture) return { competition, fixture };
    }
  }
  return null;
}
function reportCompetitionCompletion(competition) {
  const isChampion = competition.champion === currentClub();
  if (isChampion) {
    const reward = competition.id === "european-cup" ? 5000 : 2500;
    state.money += reward;
    state.stats.morale = clamp(state.stats.morale + 5);
    state.stats.fame = clamp(state.stats.fame + 3);
    addNews("Kupa şampiyonluğu", `${teamLabel(currentClub())}, ${competition.name} kupasını kazandı. Ödül: ${moneyText(reward)}.`, "Kariyer Başarısı",
      `competition-${competition.id}-${competition.season}-complete`);
  } else {
    addNews("Kupa finali tamamlandı",
      `${competition.name} şampiyonu ${teamLabel(competition.champion)} oldu.`,
      "Kariyer Başarısı", `competition-${competition.id}-${competition.season}-complete`);
  }
}
function simulateCupFixture(competition, fixtureIndex, fixture) {
  const score = simulateLeagueScore(fixture.home, fixture.away, false,
    `${state.season}:${competition.id}:${competition.currentRound}:${fixtureIndex}:${fixture.home}:${fixture.away}`);
  CupCompetition.recordResult(competition, fixtureIndex, score.homeScore, score.awayScore, gameRandom);
  if (competition.completed) reportCompetitionCompletion(competition);
}
function prepareCupWeek() {
  const week = currentRound();
  for (const competition of state.competitions || []) {
    while (!competition.completed) {
      const round = competition.rounds[competition.currentRound];
      if (!round || round.week > week) break;
      const playerFixture = round.week === week
        ? CupCompetition.fixtureForTeam(competition, currentClub())
        : null;
      round.fixtures.forEach((fixture, index) => {
        if (fixture.winner || fixture === playerFixture) return;
        simulateCupFixture(competition, index, fixture);
      });
      if (playerFixture) break;
    }
  }
  return cupFixtureForCurrentWeek();
}
function recordCupMatch(match) {
  const competition = (state.competitions || []).find(item => item.id === match.competitionId);
  if (!competition) throw new Error(`Kupa kaydı bulunamadı: ${match.competitionId}`);
  const round = competition.rounds[competition.currentRound];
  const fixtureIndex = round.fixtures.findIndex(fixture =>
    fixture.home === match.home && fixture.away === match.away && fixture.winner === null);
  if (fixtureIndex < 0 || !CupCompetition.recordResult(
    competition, fixtureIndex, match.homeScore, match.awayScore, gameRandom
  )) throw new Error(`Kupa sonucu kaydedilemedi: ${competition.name}`);
  if (competition.completed) reportCompetitionCompletion(competition);
}
function updateWeeklyMatchCompletion() {
  state.matchPlayed = state.leagueMatchPlayed &&
    (state.cupMatchPlayed || !cupFixtureForCurrentWeek());
}
function simulateMissingLeagueRoundsBeforeCurrent(completedRoundCount = currentRound() - 1) {
  completedRoundCount = Math.max(0, Math.min(state.fixtures.length, completedRoundCount));
  state.fixtures.slice(0, completedRoundCount).forEach((round, roundIndex) => {
    round.forEach((fixture, fixtureIndex) => {
      if (fixture.homeScore !== null && fixture.awayScore !== null) return;
      const score = simulateLeagueScore(fixture.home, fixture.away, false, `${state.season}:${roundIndex}:${fixtureIndex}:${fixture.home}:${fixture.away}`);
      fixture.homeScore = score.homeScore;
      fixture.awayScore = score.awayScore;
    });
  });
  calculateStandings();
}
function nextOpponent() {
  if (state.leagueMatchPlayed && !state.cupMatchPlayed) {
    const cupMatch = cupFixtureForCurrentWeek();
    if (cupMatch) {
      const fixture = cupMatch.fixture;
      return fixture.home === currentClub() ? fixture.away : fixture.home;
    }
  }
  const fixture = state.leagueKind && fixtureForCurrentRound();
  if (fixture) return fixture.home === currentClub() ? fixture.away : fixture.home;
  if (state.leagueKind && state.fixtures.length) return "Maçsız hafta";
  const teams = getTeams().filter(team => team !== currentClub());
  if (!teams.length) return `${state.city} Yıldızları`;
  if (state.week % 4 === 0 && state.rival && teams.includes(state.rival)) return state.rival;
  return teams[(state.week * 3 + state.matches) % teams.length];
}
function isDerby(opponent) { return Boolean(opponent && state.rival === opponent) || (!state.pro && /Güngören|Gaziosmanpaşa/.test(opponent)); }
function derbyStressLevel(match = state.match) {
  if (!match || !match.derby) return 0;
  const fatiguePenalty = Math.max(0, state.stats.fatigue - 55) * 0.08;
  const moralShield = Math.max(0, state.stats.morale - 70) * 0.06;
  return clamp(Math.round(10 + fatiguePenalty - moralShield), 4, 18);
}
function calendarLabel() { return `Sezon ${state.season || 1} · ${state.leagueKind ? currentRound() : state.week}. hafta`; }
function statBar(name, key, icon, tone, caption) {
  const value = Math.round(state.stats[key]);
  return `<div class="stat-card"><div class="stat-top"><span>${name}</span><b class="stat-icon">${icon}</b></div><div class="stat-value">${value}<small style="font-size:10px;color:#7f897b"> / 100</small></div><div class="stat-track ${tone}"><i style="width:${value}%"></i></div><div class="stat-caption">${caption}</div></div>`;
}
function updateHeader() {
  const money = document.getElementById("header-money");
  const balance = document.getElementById("header-balance");
  if (money) money.textContent = moneyText(state.money).replace("₺", "");
  if (balance) balance.hidden = !state.player;
  const seasonLabel = document.getElementById("sidebar-season-label");
  const season = Number.isFinite(state.season) ? Math.max(1, Math.floor(state.season)) : 1;
  if (seasonLabel) seasonLabel.textContent = `SEZON ${String(season).padStart(2, "0")}`;
  document.querySelectorAll(".nav-item").forEach(button => {
    const active = button.dataset.page === state.page;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}
function heading(page) {
  const [title, description] = PAGE_TITLES[page];
  return `<div class="page-heading"><div><div class="eyebrow">${escapeHtml(currentLeague())} · ${calendarLabel()}</div><h1>${title}</h1><p>${description}</p></div></div>`;
}
function renderCareerPath() {
  const careerStages = CAREER_STAGES.map((stage, index) =>
    index === 0
      ? { ...stage, title: state.start === "lower-league-warrior"
        ? "Çamurdan Çıkan İnatçı & A takım"
        : state.start === "broken-captain"
          ? "Yarım Kalan Hesap & A takıma dönüş"
          : "Akademinin Altın Çocuğu & A takım" }
      : stage
  );
  const careerStageIndex = Math.max(0, careerStages.findIndex(stage => stage.id === state.careerStage));
  const ageStageIndex = state.player.age >= 21 ? 2 : state.player.age >= 19 ? 1 : 0;
  const stageIndex = Math.max(careerStageIndex, ageStageIndex);
  const stage = careerStages[stageIndex];
  const average = state.stageMatches ? state.stageRatingTotal / state.stageMatches : 0;
  const requirements = {
    amateur: "16 yaş · en az 6 maç · yetenek 50, şöhret 25 veya sokak reytingi 35",
    regional: "17 yaş · 12 maç · reyting 7,8 · hoca güveni 80",
    u19: "A takım için: 18 yaş · yetenek 65 · hoca güveni 90 · reyting 7,3; Avrupa için: 19 yaş ve scout teklifi",
    international: "21 yaşında yeni bir basamak açılır; Avrupa'da istikrarlı süre ve yüksek performans hedeflenir."
  };
  const stageCards = careerStages.map((item, index) => {
    const status = index < stageIndex ? "completed" : index === stageIndex ? "current" : "";
    return `<div class="career-stage ${status}"><small>${item.ages} YAŞ</small><strong>${escapeHtml(item.title)}</strong><span>${index < stageIndex ? "Tamamlandı" : index === stageIndex ? "Şu anki basamak" : "Sıradaki hedef"}</span></div>`;
  }).join("");
  const nextRequirement = state.firstTeam ? null : requirements[stage.id];
  const progressionText = state.firstTeam
    ? " A takım kadrosundasın; düzenli süre, performans ve sözleşme hedeflerine odaklan."
    : nextRequirement
      ? ` Geçiş şartları: ${nextRequirement}. Mevcut yaş ${state.player.age}, yetenek ${Math.round(state.stats.skill)}, şöhret ${Math.round(state.stats.fame)}, lig reytingi ${Math.round(state.stats.streetRating)}, bu evrede ${state.stageMatches} maç, reyting ortalaması ${average.toFixed(1)}${["regional", "u19", "international"].includes(stage.id) ? `, hoca güveni ${Math.round(state.coachTrust)}` : ""}.`
      : stage.id === "breakthrough" ? " Kendini gösterme ve kariyerini zirveye taşıma dönemin başladı." : " Avrupa kariyerinde kıtasal kupalar ve uluslararası başarı seni bekliyor.";
  return `<div class="panel career-path"><div class="panel-heading"><h2>Sıfırdan zirveye</h2><span>${stageIndex + 1} / ${careerStages.length} EVRE</span></div><div class="career-stage-track">${stageCards}</div><p class="subtle">${escapeHtml(stage.league)} evresindesin.${progressionText}</p></div>`;
}
function eventText(event) {
  if (event.type === "work") return state.pro
    ? `Kulüp çevresinden gelen destek: ${event.detail}.`
    : `${event.name} ile yolların kesişti. Meğer ${event.detail}!`;
  if (event.type === "cafe") return `Mahalle buluşmasındaki sohbet unutulmadı: ${event.detail}. Bu tanışıklık ileride işine yarayabilir.`;
  if (event.type === "night") return `Gece paylaşımın birilerinin gözüne çarptı: ${event.detail}.`;
  if (event.type === "debt") return `Ödeme gecikmesi kapıya dayandı. ${event.detail}`;
  if (event.type === "street") return `Mahalle maçından akılda kalan bir an: ${event.detail}.`;
  return event.detail || "Geçmişteki kararlarından biri bugün tekrar karşına çıktı.";
}
function activityOptions() {
  const eligible = availableWeeklyPlans();
  const current = [...new Set(state.weekPlans)].map(id => eligible.find(plan => plan.id === id)).filter(Boolean);
  const groups = [["training", "skills"], ["recovery", "balanced"], ["social", "cafe", "friends"]];
  const selected = [];
  for (const group of groups) {
    const options = eligible.filter(plan => group.includes(plan.id));
    const existing = current.find(plan => options.some(option => option.id === plan.id));
    const fresh = options.filter(plan => !current.some(item => item.id === plan.id));
    const choice = existing || (fresh.length ? fresh[randomInt(0, fresh.length - 1)] : options[0]);
    if (choice && !selected.some(plan => plan.id === choice.id)) selected.push(choice);
  }
  selected.push(...current.filter(plan => !selected.some(item => item.id === plan.id)));
  if (selected.length < 4) {
    const remaining = eligible.filter(plan => !selected.some(item => item.id === plan.id));
    selected.push(...shuffleArray(remaining).slice(0, 4 - selected.length));
  }
  state.weekPlans = selected.slice(0, 4).map(plan => plan.id);
  return selected.slice(0, 4);
}
function localizedPlan(plan) {
  if (plan.id === "cafe" && state.originRegion === "asia") return { ...plan, name: "Okul çıkışı saha buluşması", desc: "Metro altındaki mahalle sahasında arkadaşlarınla buluş, kafanı dağıt." };
  if (plan.id === "cafe" && state.originRegion === "europe") return { ...plan, name: "Kafes sahası buluşması", desc: "Banliyödeki cage sahasında yerel ekiple buluş, kafanı dağıt." };
  if (plan.id === "work" && state.originRegion === "asia") return { ...plan, name: "Saha işlerine yardım", desc: "Yerel saha sorumlusuna destek ol; harçlık ve yeni bir bağlantı kazan." };
  if (plan.id === "work" && state.originRegion === "europe") return { ...plan, name: "Mahalle kulübüne destek", desc: "Yerel kulübe ve saha ekibine yardım et; harçlık ve yeni bağlantı kazan." };
  return plan;
}
function activityEffectTone(effect) {
  const text = String(effect || "");
  const decreases = /[−-]\s*\d/.test(text);
  if (decreases && /(yorgunluk|stres|borç|risk)/i.test(text)) return "good";
  if (/risk|sakatlık|yorgunluk\s*\+|stres\s*\+/i.test(text)) return "bad";
  if (/[+₺]/.test(text)) return "good";
  if (decreases) return "bad";
  return "";
}
function getTrainingInjuryChance(planId, projected) {
  const plan = PLAN_LIBRARY.find(item => item.id === planId);
  if (!plan || !plan.injury) return 0;
  const streak = state.trainingStreak + (projected === false ? 0 : 1);
  const fatigue = clamp(state.stats.fatigue + (projected === false ? 0 : plan.fatigue));
  const resilience = clamp(state.stats.resilience + (projected === false ? 0 : planId === "training" ? -4 : -2));
  const loadMultiplier = Math.pow(1.5, Math.max(0, streak - 1));
  const fatigueMultiplier = 1 + Math.max(0, fatigue - 55) / 60;
  const resilienceMultiplier = 1 + Math.max(0, 70 - resilience) / 90;
  const brokenCaptainLoad = state.start === "broken-captain"
    ? 1.45 + Math.max(0, fatigue - state.storyTraits.workloadLimit) / 35 + (state.stats.energy < 45 ? 0.35 : 0)
    : 1;
  const warriorResilience = state.start === "lower-league-warrior" ? 0.82 : 1;
  return Math.min(0.95, plan.injury * loadMultiplier * fatigueMultiplier * resilienceMultiplier * brokenCaptainLoad * warriorResilience);
}
function overtrainingMultiplier() {
  return Math.pow(1.5, Math.max(0, state.trainingStreak - 1));
}
function renderOriginPanel() {
  const details = CLUB_DETAILS_BY_NAME[teamBaseName(currentClub())];
  const country = details?.country || state.leagueCountry || state.player.country;
  const city = details?.city || state.city;
  const startStory = (CAREER_ARCHETYPES[state.start] || CAREER_ARCHETYPES.wonderkid).story;
  const coach = state.coachProfile
    ? `${escapeHtml(state.coachProfile.name)} · ${escapeHtml(state.coachProfile.style)} · ${escapeHtml(state.coachProfile.attitude)}`
    : "Teknik direktör bilgisi bekleniyor";
  const teammates = Array.isArray(state.teammates) && state.teammates.length
    ? state.teammates.map(teammate => `${escapeHtml(teammate.name)} · bağ ${Math.round(teammate.bond)}%`).join(" · ")
    : "Takım arkadaşı ilişkileri henüz oluşmadı";
  return `<div class="panel origin-panel"><div class="panel-heading"><h2>${escapeHtml(teamLabel(currentClub()))}</h2><span>PROFESYONEL KADRO</span></div><p class="subtle">${escapeHtml(country)} · ${escapeHtml(city)}. ${escapeHtml(startStory)}</p><div class="origin-details"><span><small>Lig</small><strong>${escapeHtml(currentLeague())}</strong></span><span><small>Rol</small><strong>${escapeHtml(state.firstTeam ? "A takım kadrosu" : "Altyapı kadrosu")}</strong></span><span><small>Kadro durumu</small><strong>${escapeHtml(squadRoleLabel())}</strong></span><span><small>Teknik direktör</small><strong>${coach}</strong></span><span><small>Uzun süreli takım arkadaşları</small><strong>${teammates}</strong></span></div></div>`;
}
function hasCoachTrustTrack() {
  return state.pro || state.professionalAcademy ||
    ["regional", "u19", "international"].includes(state.careerStage);
}
function adjustMatchCoachTrust(match, amount) {
  if (!hasCoachTrustTrack()) return;
  const previousTrust = state.coachTrust;
  state.coachTrust = clamp(state.coachTrust + amount);
  match.coachTrustDecisionChange = (Number(match.coachTrustDecisionChange) || 0) +
    state.coachTrust - previousTrust;
}
function currentSquadRole() {
  if (!state.pro && !state.professionalAcademy) return "starter";
  if (state.contract?.starterGuaranteed) return "starter";
  const form = Number.isFinite(Number(state.stats.form)) ? Number(state.stats.form) : 72;
  if (state.coachTrust < 50 || state.stats.energy < 35 || state.stats.fatigue >= 85 || form < 42) return "bench";
  const strongTeammateBond = teammateBondAverage() >= 70;
  const starterTrustThreshold = form < 55 ? 80 : 75;
  if ((state.coachTrust >= starterTrustThreshold || strongTeammateBond && state.coachTrust >= starterTrustThreshold - 2) &&
      state.stats.energy >= 50 && state.stats.fatigue < 75) return "starter";
  return "rotation";
}
function teammateBondAverage() {
  if (!Array.isArray(state.teammates) || !state.teammates.length) return 55;
  return state.teammates.reduce((sum, teammate) => sum + (Number(teammate.bond) || 55), 0) / state.teammates.length;
}
function squadRoleLabel(role = currentSquadRole()) {
  if (!state.pro && !state.professionalAcademy) return "Takım kadrosu";
  if (role === "starter") return "İlk 11";
  if (role === "bench") return "Yedek kulübesi";
  return "Rotasyon · yedek";
}
function prepareWeek() {
  const previous = new Set(state.weekPlans);
  const eligible = availableWeeklyPlans();
  const fresh = eligible.filter(plan => !previous.has(plan.id));
  const preferred = fresh.filter(plan => state.eventCooldown <= 0 || !COOLDOWN_ACTIVITIES.has(plan.id));
  const shuffled = shuffleArray;
  const ids = [];
  for (const group of [["training", "skills"], ["recovery", "balanced"], ["social", "cafe", "friends"]]) {
    const preferredGroup = preferred.filter(plan => group.includes(plan.id));
    const freshGroup = fresh.filter(plan => group.includes(plan.id));
    const options = preferredGroup.length ? preferredGroup : freshGroup;
    if (options.length) ids.push(options[randomInt(0, options.length - 1)].id);
  }
  const shuffledFresh = [...shuffled(preferred), ...shuffled(fresh.filter(plan => !preferred.includes(plan)))];
  for (const plan of shuffledFresh) {
    if (ids.length >= 4) break;
    if (!ids.includes(plan.id)) ids.push(plan.id);
  }
  if (ids.length < 4) {
    const fallback = shuffled(eligible.filter(plan => !ids.includes(plan.id)));
    ids.push(...fallback.slice(0, 4 - ids.length).map(plan => plan.id));
  }
  state.weekPlans = ids;
}
function renderCareerEvents() {
  const cards = [];
  if (state.sponsorOffer) {
    const offer = state.sponsorOffer;
    const product = getItem(offer.productId);
    cards.push(`<div class="panel event-panel sponsor-panel"><div class="panel-heading"><h2>${escapeHtml(offer.brand)} iş birliği teklifi</h2><span>KURGU OYUN İÇİ TEKLİF</span></div><p class="subtle">${escapeHtml(offer.brand)}, ${escapeHtml(product ? product.name : "sporcu ürünü")} karşılığında ${offer.weeks} hafta boyunca haftalık ${moneyText(offer.weeklyIncome)} ve imza anında ${moneyText(offer.upfront)} teklif ediyor.</p><div class="action-row"><button class="button button-primary" data-sponsor="accept">İş birliğini kabul et</button><button class="button button-secondary" data-sponsor="decline">Teklifi reddet</button></div></div>`);
  } else if (state.activeSponsor) {
    cards.push(`<div class="panel event-panel sponsor-panel"><div class="panel-heading"><h2>${escapeHtml(state.activeSponsor.brand)} iş birliği</h2><span>${state.activeSponsor.weeksLeft} HAFTA KALDI</span></div><p class="subtle">Haftalık gelir: ${moneyText(state.activeSponsor.weeklyIncome)}. Anlaşma süresi dolunca yeni teklifler yeniden değerlendirilebilir.</p></div>`);
  }
  if (state.agentOffer) cards.push(`<div class="panel event-panel"><div class="panel-heading"><h2>Menajerlik teklifi</h2><span>KARİYER FIRSATI</span></div><p class="subtle">17 yaş eşiğinde bir temsilci; sponsor ve sözleşme görüşmelerini üstlenmek istiyor.</p><div class="action-row"><button class="button button-primary" data-agent="accept">Teklifi kabul et</button><button class="button button-secondary" data-agent="decline">Reddet</button></div></div>`);
  else if (state.agent) cards.push(`<div class="panel event-panel"><div class="panel-heading"><h2>Menajerin · ${escapeHtml(state.agent.name)}</h2><span>İTİBAR ${state.agent.reputation} · HIRS ${state.agent.ambition}</span></div><p class="subtle">${state.sponsorIncome ? `Sponsor anlaşması haftalık ${moneyText(state.sponsorIncome)} getiriyor.` : "Formun yükseldikçe sponsor görüşmeleri açılabilir."} Sözleşme görüşmelerindeki pazarlık desteği Lig & Scout ekranında.</p></div>`);
  if (state.nationalInvite) cards.push(`<div class="panel event-panel"><div class="panel-heading"><h2>Milli takım daveti</h2><span>${escapeHtml(state.nationalInvite.team)}</span></div><p class="subtle">${escapeHtml(state.nationalInvite.country)} formasıyla üç maçlık turnuva fırsatı seni bekliyor.</p><div class="action-row"><button class="button button-primary" data-national="accept">Turnuvaya katıl</button><button class="button button-secondary" data-national="decline">Davetini reddet</button></div></div>`);
  if (state.loanOffer) {
    const loanOffer = typeof state.loanOffer === "object" ? state.loanOffer : null;
    cards.push(`<div class="panel event-panel"><div class="panel-heading"><h2>Kiralık gelişim teklifi</h2><span>${loanOffer?.weeks || 12} HAFTA</span></div><p class="subtle">${loanOffer?.club ? `${escapeHtml(teamLabel(loanOffer.club))} seni kadrosuna katmak istiyor.` : "Kulübün, daha fazla süre bulman için seni aynı ülkedeki uygun başka bir takıma göndermeyi öneriyor."} Beklenen rol ve ücret teklif koşullarıdır; oynama süresi tahmindir, garanti değildir.</p>${loanOffer ? transferOfferTermsMarkup({ ...loanOffer, team: loanOffer.club, transferType: "domestic" }) : ""}<div class="action-row"><button class="button button-primary" data-loan="accept">Kiralık git</button><button class="button button-secondary" data-loan="decline">Kulübümde kal</button></div></div>`);
  }
  if (!state.careerRetired && state.player.age >= 35 && state.retirementPromptSeason !== state.season) {
    cards.push(`<div class="panel event-panel retirement-panel"><div class="panel-heading"><h2>${state.player.age >= 40 ? "Futbolculuk kariyerinin sonu" : "Futbol sonrası kararın"}</h2><span>${state.player.age} YAŞ</span></div><p class="subtle">${state.player.age >= 40 ? "40 yaş sınırı geldi. Kariyerini kaydet veya sil; futbolcu devamı kapatıldı." : "İstersen 35–40 yaş penceresi içinde emekli olabilir veya bir sezon daha futbol oynayabilirsin."}</p><div class="action-row"><button class="button button-primary" data-retire="coach">Teknik direktör ol</button><button class="button button-secondary" data-retire="commentator">Yorumcu ol</button>${state.player.age < 40 ? `<button class="button button-quiet" data-retire="continue">Futbolcu olarak devam et</button>` : ""}</div></div>`);
  }
  return cards.join("");
}
function renderStoryEvent() {
  if (!state.storyEvent) return "";
  const event = STORY_EVENTS.find(item => item.id === state.storyEvent.id);
  if (!event) return "";
  const reason = state.storyEvent.reason ? `<p class="story-reason">${escapeHtml(state.storyEvent.reason)}</p>` : "";
  return `<div class="panel story-event-panel"><div class="panel-heading"><h2>${escapeHtml(event.title)}</h2><span>KARİYER HİKÂYESİ</span></div>${reason}<p class="subtle">${escapeHtml(event.description)}</p><div class="choice-grid">${event.choices.map((choice, index) => {
    const cost = Number(choice.changes?.money) || 0;
    const unaffordable = cost < 0 && state.money + cost < 0;
    return `<button class="choice-button" data-story-choice="${index}" ${unaffordable ? "disabled" : ""}><strong>${escapeHtml(choice.title)}</strong><small>${escapeHtml(choice.description)}</small>${unaffordable ? "<small>Bakiye yetersiz</small>" : ""}</button>`;
  }).join("")}</div></div>`;
}
function renderStoryProfile() {
  const traits = state.storyTraits;
  const archetype = CAREER_ARCHETYPES[state.start] || CAREER_ARCHETYPES.wonderkid;
  const scenarioProfile = activeCareerScenarioProfile();
  const scenarioPath = activeCareerScenarioPath();
  const details = [
    ["Başlangıç arketipi", archetype.name],
    ["Başlangıç motivasyonu", scenarioProfile.motivation],
    ["Kariyer yaklaşımı", scenarioPath.label || "Maçların ve kararlarınla şekilleniyor"],
    ["Başlangıç kulüp rotası", traits.careerStartRoute || "Oyuncu tarafından seçildi"],
    ["Mevcut OVR / potansiyel tavanı", `${Math.round(state.stats.skill)} / ${Math.round(traits.potentialCap || traits.potential)}`],
    ["Zayıf ayak", `${traits.weakFoot}/5`],
    ["Hakem sicili", traits.refereeRespect > 0 ? `+${traits.refereeRespect}` : String(traits.refereeRespect)],
    ["Duran top", traits.freeKickStyle || "Henüz uzmanlaşmadı"],
    ["Hoca sistemi", `${traits.coachTactic} · uyum ${traits.tacticalFit}`],
    ["Tesis seviyesi", `${traits.facilityLevel}/5`],
    ["Milli tercih", traits.nationalChoice || state.player.country],
    ["Forma numarası", traits.shirtNumber || "Kulüp belirler"],
    ["Gizli potansiyel bandı", traits.potentialRange || (state.start === "broken-captain" ? "88–92" : "84–90")],
    ["Açılabilir tavan", `${Math.round(traits.potential || 84)} · mevcut kilit ${Math.round(traits.potentialCap || traits.potential)}/100`],
    ...(state.start === "broken-captain" ? [
      ["Sakatlık geçmişi", traits.injuryHistory || "Ön çapraz bağ ve menisküs · 14 ay tedavi"],
      ["Sakatlık öncesi OVR tavanı", `${traits.preInjuryCeiling || 76}`],
      ["Dönüş aşaması", traits.recoveryPhase || "Kademeli dönüş"],
      ["Oyun görüşü / soğukkanlılık", `${traits.gameVision}/100 · ${traits.composure}/100`],
      ["90 dakika kilometre taşı", (traits.archetypeMilestones || []).includes("captain-90") ? "Tamamlandı" : "Kilitli"],
      ["İlk gol / asist kilometre taşı", (traits.archetypeMilestones || []).includes("captain-impact") ? "Tamamlandı" : "Kilitli"]
    ] : []),
    ["Kadro rolü notu", traits.starterStatus],
    ["Maç ödülleri", state.matchAwards.length ? state.matchAwards.slice(0, 5).map(item => item.title).join(" · ") : "Henüz ödül yok"],
    ["Oyuncu statüsü", traits.foreignStatus],
    ["Krampon sponsoru", traits.bootSponsor || "Henüz yok"],
    ["Kulüp çevre bağı", `${traits.communityTies} · takım uyumu ${traits.friendBond}%`],
    ["Eski takım ilişkileri", Object.values(state.oldClubRelations).map(item => `${item.club}: ${item.relation}`).join(" · ") || "Henüz eski kulüp yok"],
    ["Dünya hareketleri", `${state.worldState.transfers.length} transfer · ${state.worldState.managerChanges.length} hoca değişikliği`],
    ["Beslenme disiplini", traits.nutrition],
    ["Kariyer sonrası", traits.retirementPlan || (traits.returnToRoots ? "Mahalleye dönüş" : "Henüz planlanmadı")]
  ];
  const breakpointSummary = state.careerBreakpoints?.length
    ? `<div class="career-breakpoints"><strong>Kariyer kırılma noktaları</strong>${state.careerBreakpoints.slice(-5).map(item => `<span>${escapeHtml(item.title)} · ${item.age} yaş · ${item.season}. sezon</span>`).join("")}</div>`
    : "";
  return `<div class="panel story-profile"><div class="panel-heading"><h2>Kariyer dosyası · ${escapeHtml(archetype.name)}</h2><span>SEÇİMLERİNİN ETKİSİ</span></div><p class="subtle">${escapeHtml(archetype.story)} ${state.start === "broken-captain" ? "Hedef: 90 dakikayı ve ritmi geri kazanıp potansiyel kilidini adım adım açmak." : ""}</p><div class="story-profile-grid">${details.map(([label, value]) => `<div><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`).join("")}</div>${breakpointSummary}${renderAchievementCabinet()}</div>`;
}
function renderUpperLeagueEconomyGoals() {
  if (!state.pro || state.proTier < 4) return "";
  const targets = [
    { label: "İlk yatırım sermayesi", target: 250000, reward: "Kiralık mülk fırsatı" },
    { label: "İlk 1 milyon TL", target: 1000000, reward: "İşletme ortaklığı" },
    { label: "Akademi sermayesi", target: 4200000, reward: "Kendi futbol akademini kur" }
  ];
  return `<div class="panel economy-goals"><div class="panel-heading"><h2>Üst lig servet hedefleri</h2><span>ANLAMLI HARCAMA</span></div>${targets.map(target => {
    const progress = Math.min(100, Math.round(state.money / target.target * 100));
    return `<div class="economy-goal"><span>${escapeHtml(target.label)} · ${escapeHtml(target.reward)}</span><strong>${moneyText(state.money)} / ${moneyText(target.target)}</strong><div class="stat-track"><i style="width:${progress}%"></i></div></div>`;
  }).join("")}</div>`;
}
function renderDashboard() {
  const opponent = nextOpponent();
  const events = state.pendingEvents.slice(0, 2);
  const injuryAlert = state.injury ? `<div class="injury-alert"><strong>Revir bilgisi:</strong> ${escapeHtml(state.injury.name)} · ${state.injury.weeks} hafta dinlenme. Bu dönemde toparlanma planları kullanabilirsin; kariyerin devam ediyor.</div>` : "";
  const eventHtml = events.length ? events.map(event => `<div class="feed-item"><span class="feed-icon">✦</span><div>${escapeHtml(eventText(event))}<small>${event.weeks} hafta önce başlayan bir olay zinciri</small></div></div>`).join("") : `<div class="feed-item"><span class="feed-icon">✳</span><div>Bu hafta hikâyenin yeni sayfasını sen yaz.<small>Bir plan seç, maça hazırlan.</small></div></div>`;
  const phoneItem = state.transferOffer
    ? { icon: "✈", title: "Scout teklifi", text: `${teamLabel(state.transferOffer.team)} kadrosuna davet. Teklifini Lig & Scout ekranında yönet.` }
    : state.pendingEvents.length
      ? { icon: "✦", title: "Bekleyen kariyer olayı", text: eventText(state.pendingEvents[0]) }
      : state.recentNews.length
        ? { icon: "◎", title: state.recentNews[0].title, text: state.recentNews[0].text }
        : { icon: "◎", title: "Tribün akışı", text: "Maç performansın ve kariyer haberlerin burada görünür." };
  const phonePage = state.transferOffer ? "league" : "media";
  const debut = state.matches === 0
    ? state.start === "broken-captain"
      ? `<p>${escapeHtml(state.player.name)}, ${escapeHtml(teamLabel(currentClub()))} formasıyla 14 aylık tedaviden dönen eski genç milli kaptan olarak kontrollü bir geri dönüşe başlıyor.</p>`
      : state.start === "lower-league-warrior"
        ? `<p>${escapeHtml(state.player.name)}, ${escapeHtml(teamLabel(currentClub()))} formasıyla 17 yaşında Çamurdan Çıkan İnatçı olarak profesyonel mücadelesine başlıyor.</p>`
        : `<p>${escapeHtml(state.player.name)}, ${escapeHtml(teamLabel(currentClub()))} altyapısının altın çocuğu olarak yüksek beklenti ve teknik heyet kredisiyle A takıma çağrıldı.</p>`
    : `<p>${escapeHtml(state.player.name)}, bu hafta sahada yeni bir hikâye yazmaya hazır mısın?</p>`;
  const trustPanel = ["regional", "u19", "international"].includes(state.careerStage) || state.firstTeam
    ? `<div class="dashboard-trust"><div><span>HOCA GÜVENİ</span><strong>${Math.round(state.coachTrust)}%</strong></div><div class="stat-track"><i style="width:${state.coachTrust}%"></i></div></div>`
    : "";
  return `<section class="page dashboard-page">
    ${injuryAlert}
    ${renderStoryEvent()}
    <div class="dashboard-topline">
      <div><span class="eyebrow">${escapeHtml(currentLeague())}</span><strong>${escapeHtml(teamLabel(currentClub()))}</strong></div>
      <div class="dashboard-week"><span>${calendarLabel()}</span><strong>${state.week}. HAFTA</strong></div>
    </div>
    <div class="dashboard-focus">
      <article class="dashboard-hero">
        <div class="dashboard-hero-meta"><span>${escapeHtml(state.position)}</span><span>${state.player.age} YAŞ</span><span>${escapeHtml(state.neighborhood || state.city)}</span></div>
        <div class="dashboard-identity"><span class="dashboard-player-mark">${escapeHtml(state.player.name.charAt(0).toLocaleUpperCase("tr-TR") || "Y")}</span><div><span>KARİYER OYUNCUSU</span><h1>${escapeHtml(state.player.name)}</h1><p>${escapeHtml(teamLabel(currentClub()))} · ${escapeHtml(squadRoleLabel())}</p></div></div>
        ${debut}
        <div class="dashboard-hero-actions"><button class="button button-primary" data-page="week">Haftalık plana geç <span>→</span></button><button class="button button-secondary" data-page="match">Maç merkezini aç</button></div>
      </article>
      <aside class="dashboard-match-card">
        <div class="panel-heading"><h2>Yaklaşan maç</h2><span>${state.injury ? "SAKATLIK" : "HAFTA SONU"}</span></div>
        <div class="dashboard-fixtures"><div>${teamCrest(currentClub())}<strong>${escapeHtml(teamLabel(currentClub()))}</strong></div><span><small>${state.week}. HAFTA</small><b>VS</b></span><div>${teamCrest(opponent, true)}<strong>${escapeHtml(teamLabel(opponent))}</strong></div></div>
        <div class="dashboard-match-status"><span>Son karşılaşma</span><strong>${escapeHtml(state.lastResult)}</strong></div>
        ${trustPanel}
      </aside>
    </div>
    <div class="dashboard-content-grid">
      <section class="dashboard-status-panel">
        <div class="section-title"><h2>Oyuncu durumu</h2><span class="subtle">Haftalık gelişim</span></div>
        <div class="stats-grid compact-stats">
      ${statBar("Yetenek", "skill", "✦", "", "Antrenman ve performans")}
      ${statBar("Yorgunluk", "fatigue", "◷", "orange", state.injury ? "Sakatlıkta toparlanma" : "Dinlenerek düşür")}
      ${statBar("Moral", "morale", "♡", "", "Saha ve hayat dengesi")}
      ${statBar("Stres", "stress", "⌁", "red", "Kendine zaman ayır")}
      ${statBar(state.careerStage === "amateur" ? "Mahalle saygınlığı" : "Şöhret", "fame", "◎", "", state.pro ? "Profesyonel görünürlük" : "Performansınla yükselir")}
      ${statBar(state.pro ? "Lig reytingi" : "Sokak reytingi", "streetRating", "⚽", "", state.pro ? "Lig performansı ve teknik heyet desteği" : "Yerel maç performansı ve çevre desteği")}
      ${statBar("Aile / Okul", "family", "⌂", "", "Bağlarını güçlü tut")}
      ${statBar("Enerji / Stamina", "energy", "ϟ", "energy", "Antrenman ve maç yüküyle azalır")}
      ${statBar("Fiziksel direnç", "resilience", "⌁", "", "Toparlanmayla güçlenir")}
      ${statBar("Maç formu", "form", "⚽", "", "Saha ritmini koru")}
      ${statBar("Takım uyumu", "chem", "♧", "", "Takım arkadaşlarınla bağ")}
      ${statBar("Mental dayanıklılık", "mental", "✧", "", "Psikolog ve toparlanmayla güçlenir")}
      ${statBar("Hız", "speed", "➤", "", state.chronicInjury ? `Kronik sakatlık: hız -${state.chronicInjury.speedPenalty}` : "Fiziksel gelişim")}
        </div>
      </section>
      <aside class="dashboard-feed-column">
        <div class="dashboard-news-card"><div class="panel-heading"><h2>Son olaylar</h2><span>HİKÂYE</span></div><div class="feed-list">${eventHtml}</div></div>
        <div class="dashboard-social-card"><div class="panel-heading"><h2>Telefon & gündem</h2><span>${state.transferOffer ? "TEKLİF" : "GÜNDEM"}</span></div><div class="feed-item"><span class="feed-icon">${phoneItem.icon}</span><div><strong>${escapeHtml(phoneItem.title)}</strong><small>${escapeHtml(phoneItem.text)}</small></div></div><button class="button button-secondary" data-page="${phonePage}">${state.transferOffer ? "Teklifi yönet →" : "Tribün Sesi'ni aç →"}</button></div>
      </aside>
    </div>
    ${renderCareerPath()}
    ${renderSeasonObjectives()}
    ${renderUpperLeagueEconomyGoals()}
    ${renderOriginPanel()}
    ${renderStoryProfile()}
    ${renderCareerEvents()}
    <div class="career-row"><div class="career-chip"><small>Takım / lig</small><strong>${escapeHtml(teamLabel(currentClub()))} · ${escapeHtml(currentLeague())}${state.firstTeam ? " · A takım kadrosu" : ""}</strong></div><div class="career-chip"><small>Maç / gol / asist</small><strong>${state.matches} maç · ${state.goals} gol · ${state.assists} asist</strong></div><div class="career-chip"><small>Ortalama reyting · kişilik</small><strong>${state.matches ? (state.ratingTotal / state.matches).toFixed(1) : "—"} · ${escapeHtml(state.personality)}</strong></div></div>
  </section>`;
}
function renderLeague() {
  const round = currentRound();
  const roundFixtures = state.fixtures[round - 1] || [];
  const table = state.standings.map((team, index) => {
    const location = team.city ? team : teamLocation(team.name);
    return `<tr class="${team.name === currentClub() ? "my-team" : ""}"><td>${index + 1}</td><th><span class="table-team">${teamCrest(team.name, team.name !== currentClub())}<span>${escapeHtml(teamLabel(team.name))}</span></span></th><td>${escapeHtml(location.country)} · ${escapeHtml(location.city)} / ${escapeHtml(location.district)}</td><td>${team.played}</td><td>${team.wins}</td><td>${team.draws}</td><td>${team.losses}</td><td>${team.goalsFor - team.goalsAgainst}</td><td><strong>${team.points}</strong></td></tr>`;
  }).join("");
  const offer = state.transferOffer ? `<div class="panel scout-offer"><div><div class="eyebrow">SCOUT TEKLİFİ · ${escapeHtml(teamLabel(state.transferOffer.club))}</div><h2>${escapeHtml(teamLabel(state.transferOffer.team))} kadrosuna davet</h2><p class="subtle">${escapeHtml(state.transferOffer.note.replace(state.transferOffer.club, teamLabel(state.transferOffer.club)))}</p>${transferOfferTermsMarkup(state.transferOffer)}</div><div class="action-row"><button class="button button-primary" data-transfer="accept">Teklifi kabul et</button><button class="button button-secondary" data-transfer="decline">Şimdilik reddet</button></div></div>` : `<div class="panel scout-panel"><div class="panel-heading"><h2>Avrupa scout ağı</h2><span>${state.professionalAcademy || state.pro ? "AKTİF TAKİP" : "KİLİTLİ"}</span></div><p class="subtle">${state.professionalAcademy || state.pro ? `Şöhret ${Math.round(state.stats.fame)} · Ortalama reyting ${state.matches ? (state.ratingTotal / state.matches).toFixed(1) : "—"}. 19 yaşından itibaren yüksek form ve görünürlük Avrupa kulüplerinin dikkatini çeker.` : "Elit U19 veya profesyonel A takım seviyesine ulaştığında Avrupa scoutları takip etmeye başlar."}</p></div>`;
  const careerManagement = renderCareerManagement();
  const seasonSummary = state.seasonHistory && state.seasonHistory[0]
    ? `<div class="panel season-result-panel"><div class="panel-heading"><h2>Sezon sonu sonucu</h2><span>${state.seasonHistory[0].season}. SEZON</span></div><p class="subtle">${escapeHtml(teamLabel(currentClub()))} <strong>${state.seasonHistory[0].rank ? `${state.seasonHistory[0].rank}. sırada tamamladı` : "lig sonucunu tamamladı"}</strong> · ${escapeHtml(state.seasonHistory[0].leagueResult || "Lig tamamlandı")}${state.seasonHistory[0].champion ? " · ŞAMPİYON" : ""}${Number.isFinite(state.seasonHistory[0].objectivesCompleted) ? ` · ${state.seasonHistory[0].objectivesCompleted}/3 sezon hedefi tamamlandı` : ""}</p><p class="subtle">${state.seasonHistory[0].matches} maç · ${state.seasonHistory[0].goals} gol · ${state.seasonHistory[0].assists} asist · ${state.seasonHistory[0].average} ortalama reyting</p><button type="button" class="button button-secondary" data-download-season-card>Sezon kartını indir</button></div>`
    : "";
  const coachMessage = state.coachTrust >= 80
    ? "Antrenman disiplinin ve maç formun çok iyi. Teknik direktörün seni kadroda istikrarlı tutuyor."
    : state.coachTrust >= 55
      ? "Son haftalardaki performansın kabul edilebilir. Bir üst 11 sırası için maç reytingini yükseltmelisin."
      : "Teknik direktörün performansından endişeli. Disiplinli plan ve daha yüksek maç reytingi gerekir.";
  if (!state.fixtures.length || !state.standings.length) return `<section class="page">${heading("league")}${renderCareerPath()}<div class="panel scout-panel"><h2>Kariyer basamağın</h2><p class="subtle">Performansın ve yaşın ilerledikçe yerel ligden profesyonel A takıma yükselirsin.</p></div>${careerManagement}${offer}</section>`;
  return `<section class="page">${heading("league")}
    ${renderCareerPath()}
    ${renderOriginPanel()}
    ${seasonSummary}
    ${renderSeasonArchive()}
    ${renderSeasonObjectives()}
    ${["regional", "u19", "international"].includes(state.careerStage) || state.firstTeam ? `<div class="panel trust-panel"><div class="panel-heading"><h2>Hoca güveni</h2><strong>${Math.round(state.coachTrust)}%</strong></div><div class="stat-track"><i style="width:${state.coachTrust}%"></i></div><p class="subtle">${state.firstTeam ? `A takımda ${squadRoleLabel()} statüsündesin. %75 güven ilk 11 eşiği.` : "Üst düzey performans ve disiplin, sonraki basamağın anahtarı."}</p></div>` : ""}
    ${careerManagement}
    ${renderCompetitionPanels()}
    <div class="two-column league-layout"><div class="panel table-panel"><div class="panel-heading"><h2>${escapeHtml(currentLeague())} · Puan durumu</h2><span>${state.season}. SEZON</span></div><div class="table-scroll"><table class="standings-table"><thead><tr><th>#</th><th>Takım</th><th>Ülke / il / ilçe</th><th>O</th><th>G</th><th>B</th><th>M</th><th>AV</th><th>P</th></tr></thead><tbody>${table}</tbody></table></div></div>
    <aside><div class="panel coach-message"><div class="panel-heading"><h2>Teknik direktörden mesaj</h2><span>GÜVEN ${Math.round(state.coachTrust)}%</span></div><p class="subtle">${escapeHtml(coachMessage)}</p></div><div class="panel"><div class="panel-heading"><h2>${round}. hafta fikstürü</h2><span>${state.standings.length} TAKIM · ${state.fixtures.length} HAFTA</span></div><div class="fixture-list">${roundFixtures.map(fixture => `<div class="fixture-row ${fixture.home === currentClub() || fixture.away === currentClub() ? "my-fixture" : ""}"><span class="fixture-team">${teamCrest(fixture.home)}<strong>${escapeHtml(teamLabel(fixture.home))}</strong><small>${escapeHtml(teamLocationLabel(fixture.home))}</small></span><strong>${fixture.homeScore === null ? "– : –" : `${fixture.homeScore} : ${fixture.awayScore}`}</strong><span class="fixture-team">${teamCrest(fixture.away, true)}<strong>${escapeHtml(teamLabel(fixture.away))}</strong><small>${escapeHtml(teamLocationLabel(fixture.away))}</small></span></div>`).join("")}</div></div>${offer}</aside></div>
  </section>`;
}
function renderCareerManagement() {
  const canShowPerks = state.professionalAcademy || state.pro;
  if (!canShowPerks && !state.agentOffer && !state.agent && state.careerStage !== "regional") return "";
  const perks = canShowPerks ? PLAYER_PERKS.map(perk => {
    const unlocked = state.unlockedPerks.includes(perk.id);
    const active = state.activePerk === perk.id;
    return `<article class="perk-card ${active ? "active" : ""}"><strong>${escapeHtml(perk.name)}</strong><p>${escapeHtml(perk.desc)}</p><button class="button ${active ? "button-secondary" : "button-quiet"}" data-perk="${perk.id}" ${unlocked ? "" : "disabled"}>${active ? "Aktif yetenek" : unlocked ? "Kuşan" : `${perk.unlockAt} maçta açılır`}</button></article>`;
  }).join("") : "";
  const perksPanel = canShowPerks ? `<div class="panel"><div class="panel-heading"><h2>Oyuncu uzmanlıkları</h2><span>${state.unlockedPerks.length} / ${PLAYER_PERKS.length} AÇIK</span></div><div class="perk-grid">${perks}</div></div>` : "";
  const agentPanel = state.agentOffer ? `<div class="panel agent-panel"><div class="panel-heading"><h2>Menajerlik teklifi</h2><span>17+ YAŞ</span></div><p class="subtle">Bir temsilci; sponsor, sözleşme ve kulüp görüşmelerini üstlenmek istiyor. Kabul edersen itibarı ve hırsı tekliflerine etki eder.</p><div class="action-row"><button class="button button-primary" data-agent="accept">Temsilciyle anlaş</button><button class="button button-secondary" data-agent="decline">Kendim ilerleyeceğim</button></div></div>` :
    state.agent ? `<div class="panel agent-panel"><div class="panel-heading"><h2>Menajerin · ${escapeHtml(state.agent.name)}</h2><span>İTİBAR ${state.agent.reputation} · HIRS ${state.agent.ambition}</span></div><p class="subtle">${state.sponsorIncome ? `Sponsor anlaşması haftalık ${moneyText(state.sponsorIncome)} getiriyor.` : "Formun ve şöhretin arttıkça sponsor görüşmeleri açılabilir."} Menajerin kulüp görüşmelerinde pazarlık gücünü artırır.</p></div>` : "";
  const canNegotiate = state.matches >= 5 && state.week - state.contract.lastNegotiationWeek >= 5;
  const contract = canShowPerks ? `<div class="panel contract-panel"><div class="panel-heading"><h2>Menajer & sözleşme</h2><span>BAŞKANLA GÖRÜŞME</span></div><div class="contract-summary"><span>Haftalık maaş <strong>${moneyText(state.contract.salary)}</strong></span><span>Gol primi <strong>${moneyText(state.contract.goalBonus)} / gol</strong></span><span>Serbest kalma <strong>${state.contract.releaseClause ? moneyText(state.contract.releaseClause) : "Belirlenmedi"}</strong></span><span>A takım garantisi <strong>${state.contract.starterGuaranteed ? "Sözleşmede" : "Yok"}</strong></span></div><p class="subtle">Piyasa değeri: <strong>${moneyText(state.marketValue)}</strong> · Başkanın bakışı: <strong>${Math.round(state.presidentOpinion)}%</strong>. ${canNegotiate ? "Formuna göre bir talep seç. Yeni görüşme için 5 hafta bekle." : `Görüşme için en az 5 maç ve görüşmeler arasında 5 hafta gerekir. (${state.matches} maç)`}</p><div class="action-row"><button class="button button-secondary" data-contract="salary" ${canNegotiate ? "" : "disabled"}>Maaş zammı iste</button><button class="button button-secondary" data-contract="bonus" ${canNegotiate ? "" : "disabled"}>Gol primi iste</button><button class="button button-quiet" data-contract="clause" ${canNegotiate ? "" : "disabled"}>₺12 mn serbest kalma</button><button class="button button-quiet" data-contract="starter" ${canNegotiate ? "" : "disabled"}>İlk 11 garantisi</button></div></div>` : "";
  const captainPanel = state.captain ? `<div class="panel agent-panel"><div class="panel-heading"><h2>Takım kaptanı</h2><span>SOYUNMA ODASI LİDERİ</span></div><p class="subtle">Kritik maç öncesi takım konuşmasıyla moral ve uyumu artırabilirsin.</p></div>` : "";
  return `<div class="career-management">${perksPanel}${agentPanel}${contract}${captainPanel}</div>`;
}
function renderTrainingFocus() {
  if (!["training", "skills"].includes(state.selectedPlan)) return "";
  const selectedFocus = TRAINING_FOCI.find(focus => focus.id === state.trainingFocus) || TRAINING_FOCI[0];
  const skillProgress = Math.round((state.stats.skill - Math.floor(state.stats.skill)) * 100);
  return `<div class="panel training-focus-panel"><div class="panel-heading"><h2>Antrenman odağın</h2><span>UZMANLAŞMA</span></div><p class="subtle">Bu haftaki planında hangi özelliğini geliştireceğini seç. ${state.selectedPlan === "training" ? "Yoğun çalışma odağa +2 gelişim sağlar." : "Teknik çalışma odağa +1 gelişim sağlar."}</p><div class="skill-progress"><span>Yetenek ${state.stats.skill.toFixed(1)} · sonraki puana ${skillProgress}%</span><div class="stat-track"><i style="width:${skillProgress}%"></i></div></div><div class="training-focus-grid">${TRAINING_FOCI.map(focus => `<button type="button" class="training-focus-option ${focus.id === selectedFocus.id ? "selected" : ""}" data-training-focus="${focus.id}" aria-pressed="${focus.id === selectedFocus.id}"><strong>${escapeHtml(focus.label)}</strong><small>${escapeHtml(focus.description)}</small></button>`).join("")}</div></div>`;
}
function renderWeek() {
  if (!state.weekPlans.length) prepareWeek();
  const plans = activityOptions();
  const events = state.pendingEvents.filter(event => event.weeks <= 0);
  const trainingRisk = state.injury ? "Sakatlık nedeniyle kapalı" : `%${(getTrainingInjuryChance("training") * 100).toFixed(1)}`;
  const trainingStreak = state.trainingStreak;
  return `<section class="page">${heading("week")}${renderStoryEvent()}
    ${state.injury ? `<div class="injury-alert"><strong>Revir · ${escapeHtml(state.injury.name)}:</strong> ${state.injury.weeks} hafta kaldı. Kulüp doktoruyla dinlenerek iyileşebilir veya özel fizyoterapistle süreci hızlandırabilirsin.<div class="action-row"><button class="button button-secondary" id="private-physio" ${state.money < 600 ? "disabled" : ""}>Özel fizyoterapist · ₺600</button><button class="button button-quiet" id="early-return">Erken dön · küçük kronikleşme riski</button><span>Mevcut bakiye: ${moneyText(state.money)}</span></div></div>` : ""}
    <div class="panel weekly-balance"><div class="panel-heading"><h2>Bu haftaki odağın: yük, toparlanma veya sosyal hayat</h2><span>FİZİKSEL DURUM</span></div><div class="planning-stats"><span>Stamina <strong>%${Math.round(state.stats.energy)}</strong></span><span>Fiziksel direnç <strong>%${Math.round(state.stats.resilience)}</strong></span><span>Üst üste antrenman <strong>${trainingStreak} hafta</strong></span><span>Antrenmanı seçersen sakatlık ihtimali <strong>${trainingRisk}</strong></span></div><p class="subtle">${state.start === "broken-captain" ? `Kulüp doktorunun yük sınırı: yorgunluk ${state.storyTraits.workloadLimit} · mevcut ${Math.round(state.stats.fatigue)}. Yoğun çalışma nüks riskini artırır; dinlenme ve kontrollü dönüş güvenli ilerleme sağlar.` : state.start === "lower-league-warrior" ? "Savaşçı ruhun yoğun fikstüre daha dayanıklı; yine de dinlenme formunu ve maç sonu direncini korur." : "Yoğun antrenman yeteneği artırır ama stamina/direnci düşürür; seri uzadıkça sakatlık riski katlanır. Dinlenme yükü sıfırlar. Sosyal hayat antrenman yükü kaynaklı riski taşımaz, fakat art arda gece hayatı maç formunu düşürür."}</p></div>
    ${renderTrainingFocus()}
    <div class="two-column week-layout">    <div><div class="action-row week-action-row">${state.matchPlayed ? `<span class="subtle">Bu haftanın maçları tamamlandı. Yeni haftaya maç merkezinden geçebilirsin.</span>` : state.leagueMatchPlayed ? `<button class="button button-primary" data-page="match">Ek kupa maçına geç →</button>` : state.lastPlan ? `<button class="button button-primary" data-page="match">Maça geç →</button>` : `<button class="button button-primary" id="continue-week">${state.selectedPlan && !state.planSkipped ? "Planı uygula ve maça geç" : "Dinlenerek maça geç"} <span>→</span></button>`}<button class="button button-secondary" id="fast-forward-week">⏭ Önemli olaya kadar ilerle</button><button class="button button-quiet" data-page="match">Maç merkezini aç</button></div><div class="activity-grid">${plans.map(plan => { const activity = localizedPlan(plan); const actualSkillGain = plannedSkillGain(plan.id); const activityEffects = activity.effects.map(effect => actualSkillGain > 0 ? effect.replace(/Yetenek \+\d+/, `Yetenek +${actualSkillGain.toFixed(1)}`) : effect); const injuryTag = plan.injury ? `<span class="effect-tag bad">Sakatlık ihtimali ≈ %${(getTrainingInjuryChance(plan.id) * 100).toFixed(1)}</span>` : ""; const socialTag = ["social", "cafe", "friends"].includes(plan.id) ? `<span class="effect-tag ${state.socialStreak ? "bad" : ""}">${state.socialStreak ? `Maç formu −${Math.min(8, state.socialStreak * 2)} · seri ${state.socialStreak + 1}` : "Sosyal odak · fiziksel yük düşük"} · antrenman yük riski yok</span>` : ""; return `<button class="activity-card ${state.selectedPlan === plan.id ? "selected" : ""}" data-plan="${plan.id}" ${state.matchPlayed || state.leagueMatchPlayed || state.cupMatchPlayed || state.planSkipped ? "disabled" : ""}><span class="activity-icon">${activity.icon}</span><h3>${escapeHtml(activity.name)}</h3><p>${escapeHtml(activity.desc)}</p><div class="effect-tags">${activityEffects.map(effect => `<span class="effect-tag ${activityEffectTone(effect)}">${escapeHtml(effect)}</span>`).join("")}${injuryTag}${socialTag}</div></button>`; }).join("")}</div></div>
      <aside class="week-aside"><div class="panel"><div class="panel-heading"><h2>Haftanın akışı</h2><span>PROGRAM</span></div><div class="calendar-week">${String(state.leagueKind ? currentRound() : state.week).padStart(2, "0")} <small>/ ${state.leagueKind ? totalLeagueRounds() : 38}</small></div>
        <div class="schedule-list"><strong>Hafta içi</strong><span>Planın ve antrenman</span></div><div class="schedule-list"><strong>Hafta sonu</strong><span>${escapeHtml(teamLabel(currentClub()))} - ${escapeHtml(teamLabel(nextOpponent()))}</span></div><div class="schedule-list"><strong>Toparlanma</strong><span>Maç sonrası otomatik</span></div>
      </div><div class="panel"><div class="panel-heading"><h2>Sıradaki olaylar</h2><span>HİKÂYE ZİNCİRİ</span></div>${events.length ? events.map(event => `<div class="event-card"><span class="feed-icon">✦</span><div><strong>${escapeHtml(event.title)}</strong><p>${escapeHtml(eventText(event))}</p></div></div>`).join("") : `<p class="subtle">Kahve, esnaf ve sosyal hayat seçimlerin ileride yeni olaylar doğurabilir. Aile/mahalle etkinlikleri arasında 3–5 hafta ara verilir.</p>`}</div></aside></div>
  </section>`;
}
function renderMatch() {
  const opponent = nextOpponent();
  const match = state.match;
  const opponentName = match ? match.opponent : opponent;
  const isLive = Boolean(match && match.phase === "live");
  const competitionName = match && match.competition === "cup"
    ? (state.competitions.find(item => item.id === match.competitionId)?.name || "Kupa maçı")
    : currentLeague();
  const liveClock = isLive ? formatMatchClock(Number.isFinite(match.clockSeconds)
    ? match.clockSeconds
    : match.minute * 60 + (match.second || 0)) : "";
  const both = `<div class="scoreline"><div class="score-club">${teamCrest(currentClub())}<strong>${escapeHtml(teamLabel(currentClub()))}</strong><small>${escapeHtml(teamLocationLabel(currentClub()))}</small></div><div class="score-center"><strong ${isLive ? 'id="live-match-score"' : ""}>${match ? `${match.scoreFor} : ${match.scoreAgainst}` : "VS"}</strong><small ${isLive ? 'id="live-match-clock"' : ""}>${isLive ? liveClock : match ? "MAÇ SONU" : "HAFTA SONU"}</small></div><div class="score-club">${teamCrest(opponentName, true)}<strong>${escapeHtml(teamLabel(opponentName))}</strong><small>${escapeHtml(teamLocationLabel(opponentName))}</small></div></div>`;
  const matchSpeedControl = isLive ? `<div class="match-speed-control" role="group" aria-label="Maç saati hızı"><span>MAÇ HIZI</span>${[
    ["normal", "Normal"],
    ["fast", "Hızlı"],
    ["veryFast", "Çok hızlı"]
  ].map(([speed, label]) => `<button type="button" class="match-speed-option ${state.matchSpeed === speed ? "selected" : ""}" data-match-speed="${speed}" aria-pressed="${state.matchSpeed === speed}">${label}</button>`).join("")}</div>` : "";
  const tactics = [["attack", "🔥 Aşırı hücum", "Son dakikalarda gol ara · gol şansı ↑ · yorgunluk ↑"], ["balanced", "⚖ Dengeli", "Hücum ve savunma arasında orta yol"], ["controlled", "🎯 Kontrollü oyun", "Topa sahip ol · tempoyu düşür · rakibi hataya zorla"], ["defend", "🧱 Defansif kapan", "Skoru koru · savunma güveni ↑"]];
  const mentalityPanel = `<div class="panel mentality-panel ${isLive ? "live-mentality-panel" : ""}"><div class="panel-heading"><h2>Canlı taktik paneli</h2><span>${isLive ? "MAÇ İÇİ EMİR" : "MAÇ ÖNCESİ PLAN"}</span></div><div class="mentality-options">${tactics.map(([id, name, desc]) => `<button class="mentality-option ${state.mentality === id ? "selected" : ""}" data-mentality="${id}" aria-pressed="${state.mentality === id}"><strong>${name}</strong><small>${desc}</small></button>`).join("")}</div></div>`;
  const mobileTactics = isLive ? `<div class="mobile-tactic-bar" role="toolbar" aria-label="Maç içi taktik seçimi">${tactics.map(([id, name]) => `<button class="mobile-tactic ${state.mentality === id ? "selected" : ""}" data-mentality="${id}" aria-label="${escapeHtml(name)}" aria-pressed="${state.mentality === id}"><span>${name.split(" ")[0]}</span><small>${escapeHtml(name.replace(/^[^\s]+\s/, ""))}</small></button>`).join("")}</div>` : "";
  const pressPanel = state.pendingPressConference ? `<div class="panel press-panel"><div class="eyebrow">MAÇ SONU BASIN TOPLANTISI</div><h3>${escapeHtml(state.pendingPressConference.prompt)}</h3><div class="choice-grid">${state.pendingPressConference.choices.map((choice, index) => `<button class="choice-button" data-press="${index}"><strong>${escapeHtml(choice.title)}</strong><small>${escapeHtml(choice.description)}</small></button>`).join("")}</div></div>` : "";
  const dynamicsPanel = match && match.phase === "live" ? renderMatchDynamics(match) : "";
  const rivalMemoryPanel = match?.rivalMemory?.rivalWins >= 3
    ? `<div class="panel rival-memory-panel"><div class="eyebrow">RAKİP OYUNCU HAFIZASI</div><p>${escapeHtml(state.careerRival?.name || "Rakip oyuncu")} seni üç kez durdurdu; sonraki bire birde farklı hareket dene.</p></div>`
    : match?.rivalMemory?.playerWins >= 3
      ? `<div class="panel rival-memory-panel"><div class="eyebrow">RAKİP OYUNCU HAFIZASI</div><p>${escapeHtml(state.careerRival?.name || "Rakip oyuncu")} sana karşı daha temkinli; bire bir avantajın artıyor.</p></div>`
      : "";
  const oldClubPanel = match?.oldClubRelation
    ? `<div class="panel old-club-panel"><div class="eyebrow">ESKİ TAKIM İLİŞKİSİ</div><p>${escapeHtml(teamLabel(match.opponent))} · ${match.oldClubRelation.fanReaction === "positive" ? "Taraftar alkışladı" : match.oldClubRelation.fanReaction === "negative" ? "Taraftar ıslıkladı" : "Taraftar tepkisi karma"} · ${match.oldClubRelation.matches} karşılaşma.</p></div>`
    : "";
  const communicationPanel = match && match.teamCommunication
    ? `<div class="panel team-communication-panel"><div class="eyebrow">TAKIM İÇİ İLETİŞİM</div><h3>${escapeHtml(match.teamCommunication.title)}</h3><div class="choice-grid">${match.teamCommunication.choices.map((choice, index) => `<button class="choice-button" data-team-communication="${index}"><strong>${escapeHtml(choice.label)}</strong><small>${escapeHtml(choice.description)}</small></button>`).join("")}</div></div>`
    : "";
  let content = "";
  if (match && match.phase === "live" && match.highlight) {
    const highlight = match.highlight;
    const decisionTier = highlight.decisionTier || matchDecisionTier(highlight, match);
    const decisionLabel = matchDecisionTierLabel(decisionTier);
    content = `<div class="panel match-event decision-${decisionTier}" data-decision-tier="${decisionTier}"><div class="eyebrow">${highlight.minute}. DAKİKA · ${decisionLabel} · ${matchMomentPeriod(match)}</div><div class="match-context">SKOR ${match.scoreFor}-${match.scoreAgainst} · RAKİP ${escapeHtml(teamLabel(match.opponent))}</div><h3>${escapeHtml(highlight.title)}</h3><p>${escapeHtml(highlight.description)}</p>${match.lastDecisionResult ? `<div class="decision-result-card"><strong>${escapeHtml(match.lastDecisionResult)}</strong></div>` : ""}<div class="choice-grid">${highlight.choices.map((choice, index) => `<button class="choice-button" data-match-choice="${index}"><strong>${escapeHtml(choice.title)}</strong><small>${escapeHtml(choice.description)}</small><small class="decision-probability" title="${escapeHtml(choiceProbabilityLabel(choice))}">${escapeHtml(compactChoiceProbabilityLabel(choice, decisionTier))}</small></button>`).join("")}</div>${dynamicsPanel}</div>${mentalityPanel}`;
  } else if (match && match.phase === "live" && match.pendingSubstitution) {
    content = `<div class="panel match-event"><div class="eyebrow">${match.entryMinute}′ · OYUNA GİRİŞ</div><div class="match-context">SKOR ${match.scoreFor}-${match.scoreAgainst} · RAKİP ${escapeHtml(teamLabel(match.opponent))}</div><h3>${match.startingRole === "bench" ? "Yedek kulübesinden sahaya giriyorsun" : "Rotasyon oyuncusu olarak maça giriyorsun"}</h3><p>İlk bölümü yedek kulübesinden izledin. Takımın maç akışı aşağıda; şimdi sahaya çıkıp kritik anlara dahil olabilirsin.</p>${dynamicsPanel}<div class="match-log">${match.log.slice(0, 5).map(item => `<div class="log-item"><span>${escapeHtml(item.text)}</span><strong>${escapeHtml(item.value)}</strong></div>`).join("")}</div><div class="action-row"><button class="button button-primary" id="substitution-entry">${match.entryMinute}′ OYUNA GİR</button></div></div>${mentalityPanel}`;
  } else if (isLive && match.teamCommunication) {
    content = `${communicationPanel}${rivalMemoryPanel}${oldClubPanel}${dynamicsPanel}${mentalityPanel}`;
  } else if (isLive) {
    content = `<div class="panel live-match-waiting"><div class="panel-heading"><h2>Maç devam ediyor</h2><span>CANLI AKIŞ</span></div><p class="subtle">Saha içindeki oyun otomatik ilerliyor. Kritik bir pozisyon oluştuğunda maç durup kararını bekleyecek.</p>${rivalMemoryPanel}${oldClubPanel}${dynamicsPanel}</div>${mentalityPanel}`;
  } else if (match && match.phase === "final") {
    const trustChange = Number.isFinite(match.coachTrustChange) ? match.coachTrustChange : null;
    const trustStatusChange = Number.isFinite(match.coachTrustBefore) && match.coachTrustBefore < 75 &&
      state.coachTrust >= 75 && currentSquadRole() === "starter"
      ? " · İlk 11'e yükseldin"
      : Number.isFinite(match.coachTrustBefore) && match.coachTrustBefore >= 50 &&
        state.coachTrust < 50 && currentSquadRole() === "bench"
        ? " · Yedek rolüne geriledin"
        : "";
    const trustSummary = trustChange === null ? "" : `<p class="rating-note">Hoca güveni: ${trustChange >= 0 ? "+" : ""}${trustChange} · ${Math.round(state.coachTrust)}% · Kadro: ${escapeHtml(squadRoleLabel())}${trustStatusChange}</p>`;
    const roleSummary = match.startingRole ? `<p class="subtle">Maça ${escapeHtml(squadRoleLabel(match.startingRole))} statüsünde başladın${match.startingRole !== "starter" && match.playerEntered ? ` · ${match.entryMinute}′ oyuna girdin` : ""}.</p>` : "";
    const positionMatchStat = state.position === "Kaleci"
      ? `<p class="rating-note">Kurtarış ${match.saves || 0} · Penaltı kurtarma ${match.penaltiesSaved || 0} · Degaj pası ${match.passesCompleted || 0}/${match.passesAttempted || 0}</p>`
      : ["Sağ Bek", "Sol Bek", "Stoper", "Sağ Kanat Bek", "Sol Kanat Bek"].includes(state.position)
        ? `<p class="rating-note">Müdahale ${match.tackles || 0}/${match.tacklesAttempted || 0} · Pas arası ${match.interceptions || 0} · Blok ${match.blocks || 0}</p>`
        : ["Ön Libero", "Merkez Orta Saha", "Ofansif Orta Saha"].includes(state.position)
          ? `<p class="rating-note">Pas ${match.passesCompleted || 0}/${match.passesAttempted || 0} · Kilit pas ${match.keyPasses || 0} · Top kazanma ${match.tackles || 0}</p>`
          : `<p class="rating-note">Şut ${match.shots || 0} · İsabet ${match.shotsOnTarget || 0} · Çalım ${match.dribblesCompleted || 0}/${match.dribblesAttempted || 0}</p>`;
    const matchAwardSummary = match.award
      ? `<div class="match-award-card"><span>🏆</span><strong>${escapeHtml(match.award)}</strong><small>Maç performansına göre verilen ödül</small></div>`
      : "";
    content = `${pressPanel}<div class="panel match-score-summary"><div class="eyebrow">HAFTA ${state.week} · MAÇ RAPORU</div><div class="rating-ring" style="--rating-angle:${Math.max(0, Math.min(10, match.rating)) * 36}deg"><div class="rating-big">${match.rating.toFixed(1)}</div></div><p class="subtle">Maç reytingin · ${match.goals} gol · ${match.assists} asist</p>${roleSummary}${positionMatchStat}${matchAwardSummary}<p><strong>${escapeHtml(match.outcome)}</strong></p><p class="rating-note">Goller, mevkiye göre maç aksiyonları, yorgunluk ve maç sonucu reytinge yansır.</p>${trustSummary}</div>
      <div class="panel" style="margin-top:12px"><div class="panel-heading"><h2>Maç raporu</h2><span>${match.minute}′</span></div><div class="match-log">${match.log.map(item => `<div class="log-item"><span>${escapeHtml(item.text)}</span><strong>${escapeHtml(item.value)}</strong></div>`).join("")}</div>
      <div class="action-row match-advance-actions">${!state.cupMatchPlayed && state.leagueMatchPlayed && cupFixtureForCurrentWeek()
        ? state.pendingPressConference
          ? `<span class="subtle">Kupa maçından önce basın toplantısındaki soruyu yanıtla.</span>`
          : state.injury
            ? `<button class="button button-primary" id="skip-match">Sakatlık nedeniyle kupa maçını kaçır →</button>`
            : `<button class="button button-primary" id="play-cup">Ek kupa maçına çık →</button>`
        : state.pendingPressConference
          ? `<span class="subtle">Haftayı ilerletmeden önce muhabirlerin sorusunu yanıtla.</span>`
          : `<button class="button button-primary" id="advance-week">Yeni haftaya geç →</button>`}<button class="button button-secondary" data-page="dashboard">Özete dön</button></div></div>`;
  } else if (state.matchPlayed) {
    content = `<div class="panel"><div class="panel-heading"><h2>Bu haftanın maçı tamamlandı</h2><span>HAFTA ${state.week}</span></div><p class="subtle">Eski transfer kayıtlarında da devam etmek için yeni haftaya geçebilirsin.</p><button class="button button-primary" id="advance-week">Yeni haftaya geç →</button><button class="button button-secondary" data-page="week">Haftalık plana dön</button></div>`;
  } else if (state.injury) {
    content = `<div class="panel injury-alert"><strong>Maç kadrosu:</strong> Sakatlık sürecinde dinleniyorsun. Bu hafta maç kadrosunda olmayacaksın.</div><button class="button button-primary" id="skip-match">Haftayı dinlenerek geçir →</button>`;
  } else {
    const matchContext = renderMatchContext({
      opponent,
      derby: isDerby(opponent),
      competition: state.leagueMatchPlayed ? "cup" : "league",
      minute: 90
    });
    const bootStatus = state.equipped.boot && getItem(state.equipped.boot)
      ? `<span class="readiness-item"><strong>👟 Krampon bonusu aktif</strong><small>${escapeHtml(getItem(state.equipped.boot).name)} · bonus +${getItem(state.equipped.boot).bonus}</small></span>`
      : `<span class="readiness-item warning"><strong>⚠️ Krampon bonusu yok</strong><small>Ekipman bonusu olmadan sahaya çıkıyorsun.</small></span>`;
    const supportBonus = equippedSupportBonus();
    const supportStatus = supportBonus
      ? `<span class="readiness-item ready"><strong>Ek ekipman etkisi aktif</strong><small>Kritik an başarısına +${(supportBonus * 0.4).toFixed(1)}%</small></span>`
      : "";
    const derbyReady = isDerby(opponent)
      ? `<span class="readiness-item warning"><strong>🔥 Derbi baskısı</strong><small>Stres ve faul/kart riski artar; moral ve uyum riski azaltır.</small></span>`
      : `<span class="readiness-item ready"><strong>${state.leagueMatchPlayed ? "Ek kupa maçı hazırlığı" : "Lig maçı hazırlığı"}</strong><small>${state.leagueMatchPlayed ? "Aynı hafta ikinci maç · toparlanma süresini ve yorgunluğunu hesaba kat." : "Standart baskı ve kart riski."}</small></span>`;
    content = `${mentalityPanel}<div class="panel readiness-panel"><div class="panel-heading"><h2>Maç günü hazırlık odası</h2><span>HAFTA ${state.week}</span></div>${matchContext}<div class="readiness-grid"><span class="readiness-item"><strong>Kadro statüsü</strong><small>${escapeHtml(squadRoleLabel())}${currentSquadRole() === "starter" ? " · ilk 11'de başlayacaksın" : " · 65′ civarında oyuna gireceksin"}</small></span><span class="readiness-item"><strong>Hoca güveni</strong><small>%${Math.round(state.coachTrust)} · ilk 11 eşiği %75</small></span><span class="readiness-item"><strong>Maç öncesi yorgunluk</strong><small>%${Math.round(state.stats.fatigue)} · haftalık yük</small></span><span class="readiness-item"><strong>Anlık enerji (stamina)</strong><small>%${Math.round(state.stats.energy)} · hazır güç havuzu</small></span>${bootStatus}${supportStatus}${derbyReady}</div><p class="subtle">${isDerby(opponent) ? "Derbi havası seni daha gergin ve daha istekli yapar. Dinlenme, moral ve takım uyumu hata riskini dengeler." : "Mentaliteni belirle; istersen son kez haftalık planına dön, hazır olduğunda tek tuşla maça başla."}</p><div class="match-mode-options" role="group" aria-label="Maç oynama şekli">
      ${[
        ["interactive", "🏟 Maçı Oyna", "Her kritik anda karar ver."],
        ["simulate", "⏩ Maçı Simüle Et", "Maçı otomatik oynat, olayları raporda gör."],
        ["critical", "🔥 Kritik Anları Oyna", "Ara anları simüle et, seçili anlarda karar ver."]
      ].map(([id, title, description]) => `<button class="match-mode-option ${state.matchPlayMode === id ? "selected" : ""}" data-match-mode="${id}" aria-pressed="${state.matchPlayMode === id}"><strong>${title}</strong><small>${description}</small></button>`).join("")}
    </div><div class="action-row pre-match-actions"><button class="button button-secondary" data-page="week">📅 Önce haftanı planla</button>${state.captain ? `<button class="button button-secondary" id="team-talk" ${state.captainTalkWeek === state.week ? "disabled" : ""}>Kaptan konuşması</button>` : ""}<button class="button button-primary kickoff-button" id="kickoff">⚽ MAÇA BAŞLA</button></div></div>`;
  }
  const weatherLabel = match && match.weather ? match.weather : "Hava maç başında belli olur";
  const mobilePitch = `<div class="mobile-pitch" role="img" aria-label="Dikey mini saha, hücum yönü yukarı"><span class="pitch-goal"></span><span class="pitch-box pitch-box-top"></span><span class="pitch-center-circle"></span><span class="pitch-line"></span><span class="pitch-box pitch-box-bottom"></span><span class="pitch-player pitch-player-one"></span><span class="pitch-player pitch-player-two"></span><span class="pitch-player pitch-player-three"></span><span class="pitch-opponent pitch-opponent-one"></span><span class="pitch-opponent pitch-opponent-two"></span><span class="pitch-ball"></span><small>HÜCUM ↑</small></div>`;
  const liveCommentary = isLive ? `<div class="panel live-commentary-panel"><div class="panel-heading"><h2>Canlı maç akışı</h2><span id="live-commentary-clock">${liveClock}</span></div><div id="live-match-feed" class="live-match-feed" role="log" aria-label="Canlı maç olayları" aria-live="polite" aria-relevant="additions text">${renderLiveMatchFeed(match)}</div></div>` : "";
  const specialMatchClass = isDerby(opponent) ? "derby-match-hero" : match && match.competition === "cup" ? "cup-match-hero" : "";
  return `<section class="${isLive ? "page match-page-live" : "page"}">${heading("match")}${renderStoryEvent()}<div class="match-hero ${isLive ? "live-match-hero" : ""} ${specialMatchClass}">${both}${matchSpeedControl}${mobilePitch}<div class="match-meta"><span>${calendarLabel()}</span><span>${isDerby(opponent) ? "⚡ DERBİ" : match && match.competition === "cup" || state.leagueMatchPlayed ? "🏆 Ek maç" : "🏟 Maç günü"}</span>${isDerby(opponent) ? `<span class="derby-stress-tag">DERBİ STRESİ · ${Math.round(state.stats.stress)}%</span>` : ""}<span>${escapeHtml(competitionName)}</span><span>${escapeHtml(teamLocationLabel(currentClub()))}</span><span>${escapeHtml(weatherLabel)}</span>${state.storyTraits.shirtNumber ? `<span>FORMA ${state.storyTraits.shirtNumber}</span>` : ""}${state.storyTraits.freeKickStyle ? `<span>FRİKİK · ${escapeHtml(state.storyTraits.freeKickStyle)}</span>` : ""}</div></div><div class="match-content ${isLive ? "match-content-live" : ""}">${content}${liveCommentary}</div></section>${mobileTactics}`;
}
function renderMatchDynamics(match) {
  const momentum = Math.max(-100, Math.min(100, Number.isFinite(match.momentum) ? match.momentum : 0));
  const confidence = Math.round(Math.max(0, Math.min(100, Number.isFinite(match.confidence) ? match.confidence : 50)));
  const momentumBand = matchMomentumBand(momentum);
  const momentumLabel = momentum >= 15 ? "Takımımız baskı kuruyor" :
    momentum <= -15 ? "Rakip baskı kuruyor" : "Oyun dengede";
  const confidenceLabel = confidence >= 90 ? "Aşırı özgüven" :
    confidence >= 70 ? "Özgüvenli" : confidence <= 30 ? "Özgüven sarsıldı" : "Dengeli";
  const momentumWidth = Math.abs(momentum) / 2;
  const momentumLeft = momentum >= 0 ? 50 : 50 - momentumWidth;
  return `<div class="match-dynamics" id="live-match-dynamics" aria-label="Maç içi durum">
    <div class="match-dynamic-stat"><div><strong>Momentum</strong><span>${momentum > 0 ? "+" : ""}${momentum} · ${momentumLabel}</span></div><div class="momentum-track" role="meter" aria-label="Maç momentumu" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="${momentum}"><span class="momentum-fill ${momentum >= 0 ? "for" : "against"}" style="left:${momentumLeft}%;width:${momentumWidth}%"></span></div></div>
    <div class="match-dynamic-stat"><div><strong>Maç içi özgüven</strong><span>${confidence} · ${confidenceLabel}</span></div><div class="confidence-track" role="meter" aria-label="Maç içi özgüven" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${confidence}"><span style="width:${confidence}%"></span></div></div>
    ${renderMatchAtmosphere(match)}
  </div>`;
}
function renderMatchAtmosphere(match) {
  const atmosphere = Math.max(0, Math.min(100, Number(match.atmosphere) || 50));
  const label = atmosphere >= 90 ? "Final/derbi baskısı" : atmosphere >= 75 ? "Yüksek atmosfer" : "Normal lig atmosferi";
  return `<div class="match-atmosphere" aria-label="Maç atmosferi"><div><strong>Maç atmosferi</strong><span>${atmosphere}/100 · ${label}</span></div><div class="confidence-track" role="meter" aria-label="Maç atmosferi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${atmosphere}"><span style="width:${atmosphere}%"></span></div></div>`;
}
function matchMomentPeriod(match) {
  if (match.minute < 45) return "İlk yarı";
  return match.minute < 75 ? "İkinci yarı" : "Son bölüm";
}
function productTierName(tier) { return ["Başlangıç", "Amatör", "Kaliteli", "Pro", "Elit"][tier] || "Elit"; }
function productKindLabel(kind) {
  return { boot: "Krampon", accessory: "Aksesuar", outfit: "Sokak stili", grooming: "Bakım", consumable: "Beslenme" }[kind] || "Ürün";
}
const FEATURED_BOOT_COLORWAYS = {
  "boot-canvas": { upper: "#d8c5a1", panel: "#9e9277", accent: "#34516e", sole: "#786e60" },
  "boot-plastic": { upper: "#3d454b", panel: "#252d34", accent: "#f0783e", sole: "#1d242a" },
  "boot-leather": { upper: "#20242b", panel: "#11161c", accent: "#c5a36d", sole: "#d1c6a9" },
  "boot-speed": { upper: "#c8ed3c", panel: "#3b4a39", accent: "#f4e35d", sole: "#232b2e" },
  "boot-nike-mercurial": { upper: "#dc4245", panel: "#772d3a", accent: "#f5e5d8", sole: "#2b3038" },
  "boot-adidas-f50": { upper: "#2778cc", panel: "#15436e", accent: "#c4eb46", sole: "#edf0dc" },
  "boot-nike-phantom": { upper: "#554174", panel: "#273f72", accent: "#5ec3d0", sole: "#272d39" },
  "boot-adidas-predator": { upper: "#8a2e45", panel: "#272932", accent: "#d7b55d", sole: "#eee7d2" },
  "boot-gold": { upper: "#d4ad4e", panel: "#9b7130", accent: "#fff0a3", sole: "#222b35" }
};
const BOOT_ILLUSTRATION_CACHE = new Map();
function bootIllustration(item) {
  if (!item) item = {};
  const key = String(item.id || "boot").replace(/[^a-z0-9-]/gi, "");
  const cacheKey = `${item.id || "boot"}|${item.color || item.name || ""}|${item.tier || 1}`;
  if (BOOT_ILLUSTRATION_CACHE.has(cacheKey)) return BOOT_ILLUSTRATION_CACHE.get(cacheKey);
  const serialMatch = key.match(/(\d+)$/);
  const serialNumber = serialMatch ? Number(serialMatch[1]) : 0;
  const serial = serialNumber ? String(serialNumber).padStart(3, "0") : "";
  const colorName = item.color || COLOR_LABELS.find(color => item.name.includes(color)) || "Mavi";
  const paint = FEATURED_BOOT_COLORWAYS[item.id] || BOOT_COLORWAYS[colorName] || BOOT_COLORWAYS["Mavi"];
  const patternIndex = serialNumber
    ? (serialNumber - 1) % 4
    : Array.from(key).reduce((total, char) => total + char.charCodeAt(0), 0) % 4;
  const patterns = [
    `<path d="m60 85 34-20m-28 31 44-27m-33 36 42-25" stroke="${paint.accent}" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="m61 84 18 2-9 12 22 2-9 12m-5-44 17 2-8 12" fill="none" stroke="${paint.accent}" stroke-width="4" stroke-linejoin="round"/>`,
    `<path d="M66 79h42M61 88h50M57 98h46" stroke="${paint.accent}" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>`,
    `<path d="M65 76 81 72l-6 15 21-4-7 17 22-7" fill="none" stroke="${paint.accent}" stroke-width="4" stroke-linejoin="round"/>`
  ];
  const soleColor = Number(item.tier) >= 3 ? paint.accent : paint.sole;
  const illustration = `<svg class="item-art-svg boot-art" viewBox="0 0 260 155" aria-hidden="true">
    <defs>
      <linearGradient id="upper-${key}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${paint.upper}"/><stop offset="1" stop-color="${paint.panel}"/></linearGradient>
      <linearGradient id="sole-${key}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${soleColor}"/><stop offset="1" stop-color="${paint.panel}"/></linearGradient>
    </defs>
    <ellipse cx="130" cy="137" rx="97" ry="8" fill="#020914" opacity=".58"/>
    <path d="M31 99c25-4 44-17 63-48l20-4 15 22c8 12 18 15 37 19l35 8c14 4 25 12 29 23l-9 9H54c-18 0-27-9-23-21z" fill="url(#upper-${key})" stroke="${paint.accent}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M93 54c-8 16-18 27-32 37l31 5 24-30-10-15z" fill="${paint.panel}" opacity=".82"/>
    <path d="M114 51c9 12 18 24 31 32l19 4-9-24-20-18z" fill="${paint.upper}" stroke="${paint.accent}" stroke-width="1.5"/>
    ${patterns[patternIndex]}
    <path d="m108 53 24 7 11 19m-24-21 22 8m-31-1 26 9m-34-2 23 8" fill="none" stroke="${paint.accent}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="111" cy="56" r="2" fill="#eaf1f3"/><circle cx="119" cy="61" r="2" fill="#eaf1f3"/><circle cx="127" cy="66" r="2" fill="#eaf1f3"/><circle cx="134" cy="72" r="2" fill="#eaf1f3"/>
    ${serial ? `<text x="49" y="99" fill="${paint.accent}" font-size="7" font-weight="700" letter-spacing=".4">${serial}</text>` : ""}
    <path d="M42 107c41 7 76 5 112 0 25-4 49-2 72 5l-7 14H52c-12 0-18-7-10-19z" fill="url(#sole-${key})" stroke="${paint.accent}" stroke-width="2"/>
    <path d="m61 121-2 10m30-9-1 10m34-10 1 10m34-12 2 10m31-7 3 8" stroke="#1b2631" stroke-width="4" stroke-linecap="round"/>
    <path d="M47 100c14 2 27 0 38-5m-44 12c46 7 85 6 121 1" fill="none" stroke="#f4f3e8" stroke-width="1.5" stroke-dasharray="2 4" opacity=".72"/>
    <path d="m31 101 7 1m182 1 7 2" stroke="#fff4d5" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
  BOOT_ILLUSTRATION_CACHE.set(cacheKey, illustration);
  return illustration;
}
function itemVisual(item) {
  const kind = item && item.kind ? item.kind : "fallback";
  const name = item && item.name ? item.name : "Mağaza ürünü";
  const lowerName = name.toLocaleLowerCase("tr");
  if (kind === "boot") {
    const variant = item.id === "boot-gold" ? "gold-boot" : "boot";
    return `<span class="item-logo item-logo-${variant}" role="img" aria-label="${escapeHtml(name)} görseli">${bootIllustration(item)}</span>`;
  }
  const productImage = {
    "grooming-massage": "recovery.svg",
    "food-kiosk": "hamburger-cola.svg",
    "food-home": "rice-beans.svg",
    "food-simit": "simit-tea.svg",
    "food-protein": "protein-shake.svg",
    "food-creatine": "supplements.svg"
  }[item && item.id];
  const image = productImage || ({
    outfit: "tracksuit.svg",
    accessory: "accessory.svg",
    grooming: "grooming.svg",
    consumable: "nutrition.svg"
  }[kind] || "accessory.svg");
  let variant = kind;
  if (kind === "outfit" && /clean-fit|minimalist/.test(lowerName)) variant = "clean-fit";
  if (kind === "outfit") variant = /lüks|luxury|takım elbise/.test(lowerName) ? "premium-outfit" : variant;
  if (kind === "grooming") variant = /parfüm|esans/.test(lowerName) ? "perfume" : "grooming";
  if (kind === "consumable") variant = /kreatin|protein|beslenme|tiramisu/.test(lowerName) ? "nutrition" : "consumable";
  if (kind === "accessory") variant = "accessory";
  return `<span class="item-logo item-logo-${variant}" role="img" aria-label="${escapeHtml(name)} görseli"><img class="item-art-image" src="./assets/items/${image}" alt="" loading="lazy" decoding="async"></span>`;
}
function carIllustration(asset) {
  const key = asset.id;
  const paint = asset.paint;
  const models = {
    tofas: { body: "M28 103 42 100 52 72 88 66 105 42 166 42 191 66 219 72 241 94 246 111 239 120 31 120Z", glass: "M93 68 108 47h53l20 21z", wheels: [70, 207] },
    "sport-car": { body: "M24 104 48 98 72 82 106 68 151 63 181 70 210 78 240 96 249 110 242 120 27 120Z", glass: "m82 82 28-12 42-4 26 7 14 9z", wheels: [70, 211] },
    "used-car": { body: "M27 104 42 100 51 77 82 68 101 45 159 45 185 68 217 74 240 95 246 111 239 120 31 120Z", glass: "m88 68 18-19h49l21 19z", wheels: [70, 207] },
    sedan: { body: "M22 104 42 100 57 77 94 69 119 48 168 48 193 68 222 73 245 95 250 111 242 120 25 120Z", glass: "m99 69 23-17h43l20 17z", wheels: [66, 214] },
    electric: { body: "M23 104 43 99 68 80 105 67 145 58 180 65 207 78 239 91 250 108 242 119 27 119Z", glass: "m79 81 28-12 38-8 31 7 20 12z", wheels: [69, 213] }
  };
  const model = models[key] || models["used-car"];
  const paintId = `car-${key}`;
  const [frontWheel, rearWheel] = model.wheels;
  const doors = key === "tofas"
    ? `<path d="M137 70v38m-39-37-4 34m-18-4h9m44-1h9" fill="none" stroke="${paint.shade}" stroke-width="2"/>`
    : `<path d="M139 71v36m-40-35-5 34m-17-4h9m45-1h9" fill="none" stroke="${paint.shade}" stroke-width="1.8"/>`;
  return `<svg class="asset-art-svg vehicle-art car-art" viewBox="0 0 280 150" aria-hidden="true">
    <defs><linearGradient id="${paintId}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${paint.body}"/><stop offset="1" stop-color="${paint.shade}"/></linearGradient></defs>
    <ellipse cx="139" cy="128" rx="112" ry="8" fill="#020914" opacity=".62"/>
    <path d="${model.body}" fill="url(#${paintId})" stroke="${paint.trim}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="${model.glass}" fill="${paint.glass}" stroke="${paint.trim}" stroke-width="2"/>
    <path d="M36 100h207m-186-5h36m74 1h49" fill="none" stroke="${paint.accent}" stroke-width="3" opacity=".95"/>
    ${doors}
    <path d="M34 108h14m190 0h8" stroke="${paint.trim}" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 96h14m199-1h9" stroke="#f8e6a8" stroke-width="5" stroke-linecap="round"/>
    <circle cx="${frontWheel}" cy="111" r="20" fill="#111922" stroke="${paint.trim}" stroke-width="4"/>
    <circle cx="${rearWheel}" cy="111" r="20" fill="#111922" stroke="${paint.trim}" stroke-width="4"/>
    <circle cx="${frontWheel}" cy="111" r="8" fill="${paint.accent}" stroke="#d8e1e2" stroke-width="2"/>
    <circle cx="${rearWheel}" cy="111" r="8" fill="${paint.accent}" stroke="#d8e1e2" stroke-width="2"/>
    <path d="M${frontWheel - 7} 111h14m-7-7v14M${rearWheel - 7} 111h14m-7-7v14" stroke="#dce3e4" stroke-width="1.5"/>
    <path d="M50 83h20m142 0h13" stroke="${paint.accent}" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}
function motorcycleIllustration(asset) {
  const paint = asset.paint;
  const models = {
    "motor-commuter": { body: "M101 67c9-12 23-16 38-11l10 14-13 12h-30l-12-5z", side: "M91 77h28l-8 18H90z", seat: "M109 56 93 48h-25l-8 5h43z" },
    "motor-raider": { body: "m99 68 22-19 27 4 13 18-15 17-33-2z", side: "m101 76 29-8 7 21-34 5z", seat: "M105 54 88 46h-26l-7 5 39 5z" },
    "motor-naked": { body: "m103 67 18-23 27 4 13 18-19 20-30-3z", side: "m113 74 24-6 8 18-35 5z", seat: "M109 50 91 43h-25l-7 5 39 6z" },
    "motor-premium": { body: "m100 69 18-28 28 2 18 21-13 22-36 1z", side: "m108 71 30-7 9 18-35 9z", seat: "M107 48 91 41h-26l-7 5 39 6z" }
  };
  const model = models[asset.id] || models["motor-naked"];
  const paintId = `motor-${asset.id}`;
  const premiumScreen = asset.id === "motor-premium"
    ? `<path d="m119 42 5-18h22l7 18" fill="${paint.glass}" stroke="${paint.trim}" stroke-width="3"/>`
    : "";
  const rearRack = asset.id === "motor-commuter"
    ? `<path d="m49 61 19-9 18 1m-28-3-7 9" fill="none" stroke="${paint.trim}" stroke-width="3" stroke-linecap="round"/>`
    : "";
  return `<svg class="asset-art-svg vehicle-art motorcycle-art" viewBox="0 0 260 155" aria-hidden="true">
    <defs><linearGradient id="${paintId}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${paint.body}"/><stop offset="1" stop-color="${paint.shade}"/></linearGradient></defs>
    <ellipse cx="130" cy="137" rx="98" ry="7" fill="#020914" opacity=".6"/>
    <circle cx="57" cy="111" r="26" fill="#111923" stroke="${paint.trim}" stroke-width="4"/>
    <circle cx="197" cy="111" r="26" fill="#111923" stroke="${paint.trim}" stroke-width="4"/>
    <circle cx="57" cy="111" r="8" fill="${paint.accent}" stroke="#dbe4e5" stroke-width="2"/>
    <circle cx="197" cy="111" r="8" fill="${paint.accent}" stroke="#dbe4e5" stroke-width="2"/>
    <path d="m58 108 47-37 34 39H93l-20-4m39-33 42-3 40 39m-77-35-9-22m-10 5 22-4" fill="none" stroke="${paint.trim}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M57 89v44m-22-22h44m-37-15 30 30m0-30-30 30m155-44v44m-22-22h44m-37-15 30 30m0-30-30 30" fill="none" stroke="#71808a" stroke-width="1" opacity=".8"/>
    <path d="M33 101a27 27 0 0 1 48-7m92 0a27 27 0 0 1 48 7" fill="none" stroke="${paint.body}" stroke-width="5" stroke-linecap="round"/>
    <path d="M108 88h30l-5 18h-29zm5 3h20m-19 5h18m-17 5h17" fill="#252c32" stroke="${paint.accent}" stroke-width="2"/>
    <path d="m98 107 18 2 11 8 31-2 17 4" fill="none" stroke="${paint.trim}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="103" cy="100" r="8" fill="#303941" stroke="${paint.accent}" stroke-width="2"/>
    <path d="m174 65 16 1 7 8-18 4m-1-11 13 39m-4-48 12-5m-8-3 10 1m-47 4 17-7 16 6" fill="none" stroke="${paint.trim}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="m188 61 14 2 5 9-17-1z" fill="#f5e1a3" stroke="${paint.accent}" stroke-width="2" stroke-linejoin="round"/>
    <path d="m49 78-10-2-3 7 12 3" fill="#e36b59" stroke="${paint.trim}" stroke-width="1.5"/>
    <path d="${model.seat}" fill="#151d26" stroke="${paint.trim}" stroke-width="2" stroke-linejoin="round"/>
    <path d="${model.body}" fill="url(#${paintId})" stroke="${paint.trim}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="${model.side}" fill="${paint.accent}" stroke="${paint.trim}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="m148 58 20-7 15 7m-91-8-9-18m-7 1 20-4" fill="none" stroke="${paint.trim}" stroke-width="4" stroke-linecap="round"/>
    ${premiumScreen}${rearRack}
    <path d="M42 83h13m144 0h14" stroke="${paint.accent}" stroke-width="5" stroke-linecap="round"/>
    <path d="m119 111 21 9 29-1" fill="none" stroke="${paint.trim}" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
}
function assetVisual(asset, type = "home") {
  const name = asset && asset.name ? asset.name : "Yaşam alanı";
  const lowerName = name.toLocaleLowerCase("tr");
  let variant = type;
  let image = type === "car" ? "car.svg" : type === "entertainment" ? "entertainment.svg" : "home.svg";
  if (type === "home") {
    if (/odası|mahalle/.test(lowerName)) variant = "neighborhood-room";
    else if (/villa/.test(lowerName)) variant = "villa";
    else if (/rezidans|manzaralı/.test(lowerName)) variant = "residence";
    else variant = "home";
  } else if (type === "car") {
    const vehicle = vehicleDetails(asset.id);
    if (vehicle && vehicle.type === "motorcycle") {
      return `<span class="asset-logo asset-logo-motorcycle" role="img" aria-label="${escapeHtml(name)} · ${escapeHtml(vehicle.paint.name)}">${motorcycleIllustration(vehicle)}</span>`;
    }
    if (vehicle && vehicle.type === "car") {
      return `<span class="asset-logo asset-logo-car" role="img" aria-label="${escapeHtml(name)} · ${escapeHtml(vehicle.paint.name)}">${carIllustration(vehicle)}</span>`;
    }
    if (/bisiklet/.test(lowerName)) { variant = "bike"; image = "bicycle.svg"; }
  } else if (type === "entertainment") {
    variant = /konsol|televizyon|tv/.test(lowerName) ? "gaming" : "entertainment";
    image = "entertainment.svg";
  }
  return `<span class="asset-logo asset-logo-${variant}" role="img" aria-label="${escapeHtml(name)} görseli"><img class="asset-art-image" src="./assets/items/${image}" alt="" loading="lazy" decoding="async"></span>`;
}
function renderShop() {
  let items = CATALOG.filter(item => shopFilter === "all" || item.kind === shopFilter);
  if (shopTierFilter !== "all") items = items.filter(item => item.tier === Number(shopTierFilter));
  if (shopSearch) items = items.filter(item => `${item.name} ${item.brand} ${item.kind}`.toLocaleLowerCase("tr").includes(shopSearch.toLocaleLowerCase("tr")));
  const visible = items.slice(0, shopVisibleCount);
  return `<section class="page">${heading("shop")}
    <div class="filter-row"><select class="filter-select" id="shop-filter"><option value="all" ${shopFilter === "all" ? "selected" : ""}>Tüm ürünler</option><option value="boot" ${shopFilter === "boot" ? "selected" : ""}>Kramponlar</option><option value="accessory" ${shopFilter === "accessory" ? "selected" : ""}>Aksesuarlar</option><option value="outfit" ${shopFilter === "outfit" ? "selected" : ""}>Sokak stili</option><option value="grooming" ${shopFilter === "grooming" ? "selected" : ""}>Kişisel bakım</option><option value="consumable" ${shopFilter === "consumable" ? "selected" : ""}>Beslenme & takviye</option></select>
    <select class="filter-select" id="shop-tier"><option value="all" ${shopTierFilter === "all" ? "selected" : ""}>Tüm kalite seviyeleri</option>${["Başlangıç", "Amatör", "Kaliteli", "Pro", "Elit"].map((name, tier) => `<option value="${tier}" ${String(tier) === shopTierFilter ? "selected" : ""}>${name}</option>`).join("")}</select>
    <input class="search-input" id="shop-search" value="${escapeHtml(shopSearch)}" placeholder="Ürün ara..." aria-label="Ürün ara"><span class="catalog-count">${items.length} ürün · gösterilen ${visible.length}</span></div>
    <div class="product-grid">${visible.map(item => {
      const owned = state.inventory.includes(item.id);
      const locked = item.tier >= 3 && (!state.pro || state.proTier < item.tier);
      const alreadyUsed = item.kind === "consumable" && state.consumableUseWeeks[item.id] === state.week;
      const action = item.kind === "consumable" && owned
        ? `<button class="button button-primary" data-use="${item.id}" ${alreadyUsed ? "disabled" : ""}>${alreadyUsed ? "Bu hafta kullanıldı" : "Kullan"}</button>`
        : `<button class="button ${owned || locked ? "button-secondary" : "button-primary"}" data-buy="${item.id}" ${owned || locked ? "disabled" : ""}>${owned ? "Alındı" : locked ? `${productTierName(item.tier)} lig gerekli` : "Satın al"}</button>`;
      const defaultEffect = item.kind === "consumable"
        ? "Tek kullanım · haftada bir kez"
        : item.kind === "boot"
          ? `Maç bonusu +${item.bonus}`
          : `Ekipman bonusu +${item.bonus} · kritik an başarısı +${(item.bonus * 0.4).toFixed(1)}%`;
      return `<article class="product-card"><div class="product-art">${itemVisual(item)}</div><div class="product-info"><small>${escapeHtml(item.brand)} · ${productTierName(item.tier)} · ${productKindLabel(item.kind)}</small><h3>${escapeHtml(item.name)}</h3><p class="product-desc">${escapeHtml(item.description || "Tarzını ve ekipman koleksiyonunu tamamla.")}</p><small class="product-effect">${escapeHtml(item.effectText || defaultEffect)}</small><div class="product-footer"><span class="product-price">${moneyText(item.cost)}</span>${action}</div></div></article>`;
    }).join("")}</div>
    ${visible.length < items.length ? `<div class="action-row shop-more-row"><button class="button button-secondary" data-shop-more>48 ürün daha göster</button></div>` : ""}
    <p class="rating-note" style="margin-top:14px">Toplam ${CATALOG.length} ürün: krampon, aksesuar, sokak stili, kişisel bakım ve tek kullanımlık beslenme ürünleri. Pro/elit ekipmanlar kariyer seviyesine göre açılır.</p></section>`;
}
function getItem(id) { return CATALOG.find(item => item.id === id); }
function productEffectText(item) {
  if (item.effectText) return item.effectText;
  if (item.kind === "consumable") return "Tek kullanım · haftada bir kez";
  if (item.kind === "boot") return `Maç bonusu +${item.bonus}`;
  return `Kritik an başarısı +${(item.bonus * 0.4).toFixed(1)}%`;
}
function equippedSupportBonus() {
  return ["accessory", "outfit", "grooming"].reduce((total, kind) => {
    const item = getItem(state.equipped[kind]);
    return total + (item ? Math.max(0, Number(item.bonus) || 0) : 0);
  }, 0);
}
function applyProductEffects(effects) {
  for (const [key, value] of Object.entries(effects || {})) {
    if (key === "skill") applySkillGain(value);
    else if (Object.prototype.hasOwnProperty.call(state.stats, key)) state.stats[key] = clamp(state.stats[key] + value);
    else if (key === "mediaFollowers") state.mediaFollowers += value;
    else if (key === "fanLove" || key === "coachTrust" || key === "presidentOpinion") state[key] = clamp(state[key] + value);
    else if (key === "communityTies" || key === "styleFollowing") state.storyTraits[key] = clamp(state.storyTraits[key] + value);
  }
}
function renderWardrobe() {
  const boot = state.equipped.boot ? getItem(state.equipped.boot) : null;
  const accessory = state.equipped.accessory ? getItem(state.equipped.accessory) : null;
  const outfit = state.equipped.outfit ? getItem(state.equipped.outfit) : null;
  const grooming = state.equipped.grooming ? getItem(state.equipped.grooming) : null;
  const ownedBoots = state.inventory.map(getItem).filter(item => item && item.kind === "boot");
  const ownedAccessories = state.inventory.map(getItem).filter(item => item && item.kind === "accessory");
  const ownedOutfits = state.inventory.map(getItem).filter(item => item && item.kind === "outfit");
  const ownedGrooming = state.inventory.map(getItem).filter(item => item && item.kind === "grooming");
  const selectItem = (item, type) => `<div class="equipped-card"><div class="equip-art">${item ? itemVisual(item) : itemVisual({ kind: type, name: productKindLabel(type) })}</div><div style="flex:1"><strong>${escapeHtml(item ? item.name : `Henüz ${productKindLabel(type).toLocaleLowerCase("tr")} seçilmedi`)}</strong><small>${item ? `${escapeHtml(item.brand)} · ${productTierName(item.tier)}` : "Market'ten satın alabilirsin"}</small>${item ? `<small class="bonus-line">${escapeHtml(productEffectText(item))}</small>` : ""}</div></div>`;
  const ownedList = (items, type) => items.length
    ? items.map(item => `<div class="schedule-list wardrobe-owned-item">${itemVisual(item)}<strong>${escapeHtml(item.name)}</strong><button class="button ${state.equipped[type] === item.id ? "button-secondary" : "button-quiet"}" data-equip="${item.id}">${state.equipped[type] === item.id ? "Kuşanıldı" : "Kuşan"}</button></div>`).join("")
    : `<div class="empty-state">Henüz ürünün yok. <button class="text-link" data-page="shop">Markete git →</button></div>`;
  const appearanceEditor = `<div class="panel appearance-editor"><div class="panel-heading"><h2>Görünüm düzeni</h2><span>KİŞİSEL TARZ</span></div><div class="appearance-fields">
    <label>Maç günü <select data-appearance="match"><option ${state.appearance.match === "Kulüp forması" ? "selected" : ""}>Kulüp forması</option><option ${state.appearance.match === "Siyah maç kombini" ? "selected" : ""}>Siyah maç kombini</option><option ${state.appearance.match === "Beyaz deplasman" ? "selected" : ""}>Beyaz deplasman</option></select></label>
    <label>Günlük stil <select data-appearance="street"><option ${state.appearance.street === "Mahalle stili" ? "selected" : ""}>Mahalle stili</option><option ${state.appearance.street === "Minimalist şehir" ? "selected" : ""}>Minimalist şehir</option><option ${state.appearance.street === "Premium street" ? "selected" : ""}>Premium street</option></select></label>
    <label>Kişisel bakım <select data-appearance="grooming"><option ${state.appearance.grooming === "Klasik mahalle berberi" ? "selected" : ""}>Klasik mahalle berberi</option><option ${state.appearance.grooming === "Modern fade" ? "selected" : ""}>Modern fade</option><option ${state.appearance.grooming === "Özel sahne görünümü" ? "selected" : ""}>Özel sahne görünümü</option></select></label>
  </div></div>`;
  return `<section class="page">${heading("wardrobe")}${appearanceEditor}<div class="wardrobe-grid">
    <div class="panel"><div class="panel-heading"><h2>Maç günü</h2><span>OTOMATİK KUŞANILIR</span></div><div class="equipped-card"><div class="equip-art">⚽</div><div><strong>${escapeHtml(state.appearance.match)}</strong><small>${escapeHtml(teamLabel(currentClub()))} · maç forması ve tozluk</small></div></div>${selectItem(boot, "boot")}
    <div class="section-title"><h2>Sahip olduğun kramponlar</h2></div>${ownedList(ownedBoots, "boot")}</div>
    <div class="panel"><div class="panel-heading"><h2>Sokak stili</h2><span>GÜNLÜK HAYAT</span></div><div class="equipped-card"><div class="equip-art">♧</div><div><strong>${escapeHtml(state.appearance.street)}</strong><small>Mahalle, okul ve esnaf ziyaretlerinde</small></div></div>${selectItem(accessory, "accessory")}
    <div class="section-title"><h2>Kombin ve sokak stili</h2></div>${selectItem(outfit, "outfit")}${ownedList(ownedOutfits, "outfit")}
    <div class="section-title"><h2>Kişisel bakım</h2></div><div class="equipped-card"><div class="equip-art">✂</div><div><strong>${escapeHtml(state.appearance.grooming)}</strong><small>Berber ve bakım ürünleri</small></div></div>${selectItem(grooming, "grooming")}${ownedList(ownedGrooming, "grooming")}
    <div class="section-title"><h2>Aksesuarlar</h2></div>${ownedList(ownedAccessories, "accessory")}</div></div></section>`;
}
function careerWealth() {
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  const investments = InvestmentSimulation.summarizePortfolio(portfolio);
  const home = HOME_ASSETS.find(asset => asset.id === state.home);
  const ownedHome = home && ["own-flat", "city-flat", "villa", "residence"].includes(home.id)
    ? Math.round(home.cost * 0.7)
    : 0;
  const vehicle = vehicleDetails(state.car);
  const vehicleValue = vehicle
    ? Math.round(vehicle.cost * Math.max(0, Math.min(100, state.carCondition)) / 100 * 0.65)
    : 0;
  const entertainment = ENTERTAINMENT_ASSETS.find(asset => asset.id === state.entertainment);
  const otherAssets = entertainment ? Math.round(entertainment.cost * 0.4) : 0;
  const totals = InvestmentSimulation.calculateNetWorth({
    cash: state.money,
    investments: investments.currentValue,
    homes: ownedHome,
    vehicles: vehicleValue,
    otherAssets,
    debt: state.debt
  });
  return { portfolio, investments, ownedHome, vehicleValue, otherAssets, ...totals };
}
function investmentRiskLabel(risk) {
  return risk === "low" ? "DÜŞÜK RİSK" : risk === "high" ? "YÜKSEK RİSK" : "ORTA RİSK";
}
function investmentKindLabel(kind) {
  return kind === "property" ? "Gayrimenkul" :
    kind === "business" ? "İşletme ortaklığı" :
      kind === "academy" ? "Futbol akademisi" : "Sponsorluk fonu";
}
function investmentCanBuy(option) {
  if (state.careerRetired) return true;
  if (option.retirementEligible && state.player.age < option.minAge) return false;
  return state.player.age >= option.minAge && state.proTier >= option.minTier;
}
function renderInvestmentPortfolio() {
  const wealth = careerWealth();
  const portfolio = wealth.portfolio;
  const summary = wealth.investments;
  const assetCards = portfolio.assets.length
    ? portfolio.assets.map(asset => {
      const difference = Math.round(asset.currentValue - asset.purchasePrice);
      const saleStatus = asset.saleWeeksRemaining === null
        ? `<button class="button button-quiet" data-investment-sale="${escapeHtml(asset.id)}">${asset.saleDelayWeeks ? `Satışa çıkar · ${asset.saleDelayWeeks} hf.` : "Şimdi sat"}</button>`
        : `<div class="investment-sale-status">Satış tamamlanmasına ${asset.saleWeeksRemaining} hafta kaldı.<button class="text-link" data-investment-cancel-sale="${escapeHtml(asset.id)}">Vazgeç</button></div>`;
      const weeklyNet = Math.round(asset.weeklyIncome * Math.max(0, asset.currentValue) / Math.max(1, asset.purchasePrice) - asset.weeklyMaintenance);
      const saleValue = Math.round(asset.currentValue * (1 - asset.saleFeeRate));
      return `<article class="investment-card"><div class="investment-card-top"><span>${escapeHtml(investmentKindLabel(asset.kind))}</span><b class="investment-risk risk-${asset.risk}">${investmentRiskLabel(asset.risk)}</b></div><h4>${escapeHtml(asset.name)}</h4><div class="investment-value-row"><span>Güncel değer</span><strong>${moneyText(asset.currentValue)}</strong></div><div class="investment-value-row"><span>Alış: ${moneyText(asset.purchasePrice)}</span><strong class="${difference >= 0 ? "investment-positive" : "investment-negative"}">${difference >= 0 ? "+" : ""}${moneyText(difference)}</strong></div><div class="investment-value-row"><span>Satış sonrası tahmini net</span><strong>${moneyText(saleValue)}</strong></div><div class="investment-card-foot"><span>${asset.sharePercent ? `%${asset.sharePercent} pay` : "Piyasa fonu"} · tahmini net ${moneyText(weeklyNet)}/hf.</span>${saleStatus}</div></article>`;
    }).join("")
    : `<div class="investment-empty">Henüz yatırımın yok. Birikimini mülk, işletme veya sponsorluk fonunda değerlendirebilirsin.</div>`;
  const catalogCards = INVESTMENT_CATALOG.map(option => {
    const owned = portfolio.assets.some(asset => asset.optionId === option.id);
    const available = investmentCanBuy(option);
    const requiredTier = ["Mahalle", "3. Lig", "2. Lig", "1. Lig", "Süper Lig"][option.minTier] || "üst lig";
    const lockedLabel = option.retirementEligible
      ? `${option.minAge} yaşında veya emeklilikte`
      : option.minTier === 0 && state.player.age < option.minAge
        ? `${option.minAge} yaş gerekli`
        : `${option.minAge} yaş · ${requiredTier} gerekli`;
    const action = owned
      ? `<button class="button button-secondary" disabled>Portföyünde</button>`
      : !available
        ? `<button class="button button-quiet" disabled>${lockedLabel}</button>`
        : `<button class="button button-primary" data-investment-buy="${option.id}" ${state.money < option.cost ? "disabled" : ""}>${moneyText(option.cost)} · yatırım yap</button>`;
    return `<article class="investment-card"><div class="investment-card-top"><span>${escapeHtml(investmentKindLabel(option.kind))}${option.sharePercent < 100 ? ` · %${option.sharePercent} pay` : ""}</span><b class="investment-risk risk-${option.risk}">${investmentRiskLabel(option.risk)}</b></div><h4>${escapeHtml(option.name)}</h4><p>${escapeHtml(option.description)}</p><div class="investment-value-row"><span>Tahmini haftalık gelir</span><strong>${moneyText(option.weeklyIncome - option.weeklyMaintenance)}</strong></div><div class="investment-card-foot"><span>Bakım ${moneyText(option.weeklyMaintenance)}/hf. · Satış ${option.saleDelayWeeks ? `${option.saleDelayWeeks} hf.` : "hemen"}</span>${action}</div></article>`;
  }).join("");
  const goalRows = [
    { id: "first-investment", label: "İlk yatırım" },
    { id: "first-property", label: "İlk kiralık mülk" },
    { id: "first-business", label: "İlk işletme ortaklığı" },
    { id: "first-academy", label: "Futbol akademisi" },
    { id: "net-worth-1m", label: "₺1 milyon net servet", reached: wealth.netWorth >= 1_000_000 },
    { id: "net-worth-5m", label: "₺5 milyon net servet", reached: wealth.netWorth >= 5_000_000 },
    { id: "net-worth-10m", label: "₺10 milyon net servet", reached: wealth.netWorth >= 10_000_000 }
  ];
  const history = portfolio.history.slice(0, 8).map(item =>
    `<div class="investment-history-row"><span><strong>${escapeHtml(item.title)}</strong><small>${item.week}. hafta · ${escapeHtml(item.text)}</small></span><b>${item.amount ? `${item.amount > 0 ? "+" : ""}${moneyText(item.amount)}` : ""}</b></div>`
  ).join("") || `<div class="investment-empty">Alım, piyasa haberi ve satış geçmişin burada tutulur.</div>`;
  return `<div class="section-title"><h2>Yatırımlarım</h2><span class="subtle">${portfolio.assets.length} aktif yatırım</span></div>
    <div class="panel investment-panel"><div class="investment-summary-grid"><div><small>Nakit</small><strong>${moneyText(state.money)}</strong></div><div><small>Yatırım değeri</small><strong>${moneyText(summary.currentValue)}</strong></div><div><small>Toplam kazanç / kayıp</small><strong class="${summary.totalProfit >= 0 ? "investment-positive" : "investment-negative"}">${summary.totalProfit >= 0 ? "+" : ""}${moneyText(summary.totalProfit)}</strong></div><div><small>Tahmini net gelir / hafta</small><strong>${moneyText(summary.weeklyNetIncome)}</strong></div></div>
    <div class="investment-wealth"><strong>Net servet: ${moneyText(wealth.netWorth)}</strong><span>Varlık ${moneyText(wealth.totalAssets)} · Borç ${moneyText(wealth.totalDebt)}</span><small>Nakit ${moneyText(state.money)} + yatırımlar ${moneyText(summary.currentValue)} + ev ${moneyText(wealth.ownedHome)} + araç ${moneyText(wealth.vehicleValue)} + diğer ${moneyText(wealth.otherAssets)} − borç ${moneyText(wealth.totalDebt)}</small></div>
    <div class="investment-sponsor-setting"><label for="sponsor-investment-allocation">Sponsorluk gelirinden yatırıma ayır</label><select id="sponsor-investment-allocation" aria-label="Sponsorluk gelirinden yatırıma ayrılacak oran">${[0, 25, 50, 75].map(percent => `<option value="${percent}" ${portfolio.sponsorAllocationPercent === percent ? "selected" : ""}>%${percent} · ${percent ? "fon hesabına" : "tamamı nakitte"}</option>`).join("")}</select><small>Seçilen oran imza ve haftalık sponsorluk ödemelerine uygulanır; maaşın etkilenmez. Sponsorluk fonu orta risklidir.</small></div></div>
    <div class="section-title"><h3>Aktif yatırımlar</h3><span class="subtle">Değerler haftalık dalgalanır; getiri garanti değildir.</span></div><div class="investment-grid">${assetCards}</div>
    <div class="section-title"><h3>Yatırım fırsatları</h3><span class="subtle">Satış süresi ve risk satın almadan önce görünür.</span></div><div class="investment-grid">${catalogCards}</div>
    <div class="investment-bottom-grid"><div><div class="section-title"><h3>Finansal hedefler</h3></div><div class="panel investment-goals">${goalRows.map(goal => { const done = goal.reached || portfolio.milestones.includes(goal.id); return `<div class="investment-goal ${done ? "complete" : ""}"><span>${done ? "✓" : "○"}</span>${goal.label}</div>`; }).join("")}</div></div><div><div class="section-title"><h3>Yatırım geçmişi</h3></div><div class="panel investment-history">${history}</div></div></div>`;
}
const INVESTMENT_MARKET_EVENTS = [
  { kind: "property", title: "Konut talebi yükseldi", text: "Şehirde kiralık konut talebi arttı; konut portföyünün değeri bundan etkilenebilir.", impact: 0.014 },
  { kind: "property", title: "Bakım maliyetleri arttı", text: "İnşaat ve onarım maliyetlerindeki artış, gayrimenkul piyasasında baskı oluşturdu.", impact: -0.02 },
  { kind: "business", title: "Ticari bölgede hareketlilik", text: "Ticari kiralara ilgi arttı; işletmelerin ve dükkânların görünümü değişebilir.", impact: 0.018 },
  { kind: "business", title: "Spor sektöründe yatırım iştahı", text: "Spor ve teknoloji girişimlerine talep arttı; bu alandaki ortaklıklar etkilenebilir.", impact: 0.025 },
  { kind: "academy", title: "Genç yeteneklere ilgi arttı", text: "Kulüpler altyapı oyuncularına daha fazla bütçe ayırıyor; akademilerin geleceği güçlenebilir.", impact: 0.025 },
  { kind: "all", title: "Piyasalarda belirsizlik", text: "Ekonomik dalgalanma yatırımcıları temkinli yaptı; farklı varlıkların değerleri düşebilir.", impact: -0.018 }
];
function addInvestmentHistory(entry) {
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  portfolio.history.unshift({
    week: state.week,
    type: "update",
    kind: "",
    title: "Portföy güncellendi",
    text: "",
    amount: 0,
    ...entry
  });
  portfolio.history = portfolio.history.slice(0, 100);
  state.investments = portfolio;
}
function updateInvestmentMilestones() {
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  const bought = portfolio.history.filter(item => item.type === "purchase");
  const wealth = careerWealth().netWorth;
  const milestoneConditions = [
    ["first-investment", bought.length > 0, "İlk yatırım", "Portföyüne ilk varlığını ekledin."],
    ["first-property", bought.some(item => item.kind === "property"), "İlk kiralık mülk", "İlk gayrimenkul yatırımını yaptın."],
    ["first-business", bought.some(item => item.kind === "business"), "İlk işletme ortaklığı", "İlk işletme payını aldın."],
    ["first-academy", bought.some(item => item.kind === "academy"), "Futbol akademisi", "Kendi futbol akademini kurdun."],
    ["net-worth-1m", wealth >= 1_000_000, "₺1 milyon net servet", "Net servetin ilk kez ₺1 milyonu geçti."],
    ["net-worth-5m", wealth >= 5_000_000, "₺5 milyon net servet", "Net servetin ilk kez ₺5 milyonu geçti."],
    ["net-worth-10m", wealth >= 10_000_000, "₺10 milyon net servet", "Net servetin ilk kez ₺10 milyonu geçti."]
  ];
  for (const [id, reached, title, text] of milestoneConditions) {
    if (!reached || portfolio.milestones.includes(id)) continue;
    portfolio.milestones.push(id);
    portfolio.history.unshift({ week: state.week, type: "milestone", kind: "", title, text, amount: 0 });
    addNews(title, text, "Finansal Hedef");
  }
  portfolio.history = portfolio.history.slice(0, 100);
  state.investments = portfolio;
}
function sponsorFundContribution(amount) {
  const contribution = Math.max(0, Math.floor(Number(amount) || 0));
  if (!contribution) return;
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  let fund = portfolio.assets.find(asset => asset.optionId === "sponsor-fund");
  if (!fund) {
    fund = {
      id: `sponsor-fund-${state.week}`,
      optionId: "sponsor-fund",
      kind: "fund",
      name: "Sponsorluk birikim fonu",
      risk: "medium",
      purchasePrice: 0,
      currentValue: 0,
      weeklyIncome: 0,
      weeklyMaintenance: 0,
      sharePercent: 0,
      acquiredWeek: state.week,
      saleDelayWeeks: 0,
      saleWeeksRemaining: null,
      saleFeeRate: 0.02,
      lastReturn: 0
    };
    portfolio.assets.push(fund);
  }
  fund.purchasePrice += contribution;
  fund.currentValue += contribution;
  state.investments = portfolio;
  addInvestmentHistory({
    type: "contribution",
    kind: "fund",
    title: "Sponsorluk geliri yatırıma aktarıldı",
    text: "Ayrılan pay orta riskli fon hesabına eklendi.",
    amount: -contribution
  });
  updateInvestmentMilestones();
}
function completeInvestmentSale(asset, week) {
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  const owned = portfolio.assets.find(item => item.id === asset.id);
  if (!owned) return false;
  const proceeds = Math.max(0, Math.round(owned.currentValue * (1 - owned.saleFeeRate)));
  const profit = proceeds - owned.purchasePrice;
  state.money += proceeds;
  portfolio.realizedProfit += profit;
  portfolio.assets = portfolio.assets.filter(item => item.id !== owned.id);
  if (owned.kind === "fund") portfolio.sponsorAllocationPercent = 0;
  state.investments = portfolio;
  addInvestmentHistory({
    week,
    type: "sale",
    kind: owned.kind,
    title: `${owned.name} satıldı`,
    text: `Masraflar sonrası ${moneyText(proceeds)} nakde döndü.`,
    amount: profit
  });
  addNews("Yatırım portföyü güncellendi", `${owned.name} satıldı; işlem sonrası ${moneyText(proceeds)} nakit bakiyene eklendi.`, "Yatırım");
  return true;
}
function processInvestmentWeek(week) {
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  if (!portfolio.assets.length) return;
  let marketEvent = null;
  if (week - portfolio.lastMarketNewsWeek >= 4 && gameRandom() < 0.35) {
    marketEvent = INVESTMENT_MARKET_EVENTS[Math.floor(gameRandom() * INVESTMENT_MARKET_EVENTS.length)];
    portfolio.lastMarketNewsWeek = week;
    portfolio.history.unshift({ week, type: "news", kind: marketEvent.kind, title: marketEvent.title, text: marketEvent.text, amount: 0 });
    portfolio.history = portfolio.history.slice(0, 100);
    addNews(marketEvent.title, marketEvent.text, "Yatırım Piyasası");
  }
  let netCashFlow = 0;
  const maturedSales = [];
  for (const asset of portfolio.assets) {
    const impact = marketEvent && (marketEvent.kind === "all" || marketEvent.kind === asset.kind)
      ? marketEvent.impact
      : 0;
    const update = InvestmentSimulation.updateAssetValue(asset, gameRandom(), impact);
    asset.currentValue = update.currentValue;
    asset.lastReturn = update.weeklyReturn;
    const incomeScale = asset.currentValue / Math.max(1, asset.purchasePrice);
    netCashFlow += Math.round(asset.weeklyIncome * incomeScale) - asset.weeklyMaintenance;
    if (asset.saleWeeksRemaining !== null) {
      asset.saleWeeksRemaining = Math.max(0, asset.saleWeeksRemaining - 1);
      if (asset.saleWeeksRemaining === 0) maturedSales.push(asset);
    }
  }
  state.investments = portfolio;
  if (netCashFlow >= 0) state.money += netCashFlow;
  else {
    const due = -netCashFlow;
    const paid = Math.min(state.money, due);
    state.money -= paid;
    if (paid < due) {
      const unpaid = due - paid;
      state.debt += unpaid;
      state.debtWeeks = Math.max(1, state.debtWeeks);
      addInvestmentHistory({ week, type: "expense", title: "Ödenmemiş yatırım gideri", text: "Nakit yetmediği için bakım gideri borca eklendi.", amount: -unpaid });
      addNews("Yatırım gideri borca yansıdı", `${moneyText(unpaid)} tutarındaki bakım gideri nakit yetersizliği nedeniyle borca eklendi.`, "Yatırım");
    }
  }
  for (const asset of maturedSales) completeInvestmentSale(asset, week);
  if (Math.abs(netCashFlow) >= 1) {
    addInvestmentHistory({
      week,
      type: "income",
      title: netCashFlow >= 0 ? "Haftalık yatırım geliri" : "Haftalık yatırım gideri",
      text: netCashFlow >= 0 ? "Kira ve işletme payları net nakit sağladı." : "Bakım giderleri bu haftaki nakit akışını aştı.",
      amount: netCashFlow
    });
  }
  updateInvestmentMilestones();
}
function buyInvestment(optionId) {
  const option = INVESTMENT_CATALOG.find(item => item.id === optionId);
  if (!option) { toast("Bu yatırım seçeneği bulunamadı."); return; }
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  if (portfolio.assets.some(asset => asset.optionId === option.id)) { toast("Bu yatırım seçeneği zaten portföyünde."); return; }
  if (!investmentCanBuy(option)) { toast("Bu yatırım için yaş veya kariyer seviyesi koşulu gerekiyor."); return; }
  if (state.money < option.cost) { toast("Bu yatırım için yeterli nakdin yok."); return; }
  state.money -= option.cost;
  portfolio.assets.push({
    id: `investment-${state.week}-${Math.floor(gameRandom() * 1_000_000_000)}`,
    optionId: option.id,
    kind: option.kind,
    name: option.name,
    risk: option.risk,
    purchasePrice: option.cost,
    currentValue: option.cost,
    weeklyIncome: option.weeklyIncome,
    weeklyMaintenance: option.weeklyMaintenance,
    sharePercent: option.sharePercent,
    acquiredWeek: state.week,
    saleDelayWeeks: option.saleDelayWeeks,
    saleWeeksRemaining: null,
    saleFeeRate: option.saleFeeRate,
    lastReturn: 0
  });
  state.investments = portfolio;
  addInvestmentHistory({ type: "purchase", kind: option.kind, title: `${option.name} satın alındı`, text: `Başlangıç yatırımı ${moneyText(option.cost)}.`, amount: -option.cost });
  updateInvestmentMilestones();
  render();
  toast(`${option.name} portföyüne eklendi.`);
}
function requestInvestmentSale(assetId) {
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  const asset = portfolio.assets.find(item => item.id === assetId);
  if (!asset) { toast("Satışa çıkarılacak yatırım bulunamadı."); return; }
  if (asset.saleWeeksRemaining !== null) { toast("Bu yatırım zaten satış sürecinde."); return; }
  if (!asset.saleDelayWeeks) {
    state.investments = portfolio;
    completeInvestmentSale(asset, state.week);
    updateInvestmentMilestones();
    render();
    toast("Yatırım satıldı; net bedel nakit bakiyene eklendi.");
    return;
  }
  asset.saleWeeksRemaining = asset.saleDelayWeeks;
  state.investments = portfolio;
  addInvestmentHistory({ type: "sale-request", kind: asset.kind, title: `${asset.name} satışa çıkarıldı`, text: `Piyasa süresi yaklaşık ${asset.saleDelayWeeks} hafta.`, amount: 0 });
  render();
  toast(`Satış talebi alındı; yaklaşık ${asset.saleDelayWeeks} hafta içinde sonuçlanır.`);
}
function cancelInvestmentSale(assetId) {
  const portfolio = InvestmentSimulation.normalizePortfolio(state.investments);
  const asset = portfolio.assets.find(item => item.id === assetId);
  if (!asset || asset.saleWeeksRemaining === null) return;
  asset.saleWeeksRemaining = null;
  state.investments = portfolio;
  addInvestmentHistory({ type: "sale-cancel", kind: asset.kind, title: `${asset.name} satıştan çekildi`, text: "Yatırım portföyde tutulmaya devam ediyor.", amount: 0 });
  render();
  toast("Satış talebi iptal edildi.");
}
function renderLife() {
  const assetCard = (asset, type) => {
    const owned = state[type] === asset.id;
    const locked = state.proTier < asset.tier;
    const previousVehicle = type === "car" && state.car && !owned ? vehicleDetails(state.car) : null;
    const tradeIn = previousVehicle ? Math.floor(previousVehicle.cost * 0.25) : 0;
    const canAfford = state.money + tradeIn >= asset.cost;
    const requiredLeague = ["Mahalle Ligi", "3. Lig", "2. Lig", "1. Lig", "Süper Lig"][asset.tier] || "Üst lig";
    const actionLabel = type === "car" ? tradeIn ? `Yükselt · takas ${moneyText(tradeIn)}` : "Garaja al" : asset.cost ? "Satın al" : "Taşın";
    const button = owned ? `<button class="button button-secondary" disabled>Sahip</button>` : locked ? `<button class="button button-quiet" disabled>${requiredLeague} gerekli</button>` : `<button class="button button-primary" data-asset="${type}:${asset.id}" ${canAfford ? "" : "disabled"}>${actionLabel}</button>`;
    const displayedCost = asset.cost ? `${moneyText(Math.max(0, asset.cost - tradeIn))}${tradeIn ? " · takas sonrası" : ""}` : "Ücretsiz";
    const paintDescription = asset.paint ? ` Gövde rengi ve detayları: ${asset.paint.name}.` : "";
    return `<article class="asset-card"><div class="asset-icon">${assetVisual(asset, type)}</div><h3>${escapeHtml(asset.name)}</h3><p>${escapeHtml(asset.desc + paintDescription)}</p><div class="asset-meta"><span>${escapeHtml(asset.bonus)}</span><strong>${displayedCost}</strong></div>${button}</article>`;
  };
  const motorcycle = vehicleDetails(state.car);
  const motorActions = motorcycle && motorcycle.type === "motorcycle"
    ? `<div class="panel-heading"><h2>Motorla ek gelir</h2><span>${state.carMirrorBroken ? "AYNA HASARLI" : `DURUM %${state.carCondition}`}</span></div><p class="subtle">${state.carMirrorBroken ? "Ayna kırık; kurye vardiyasına çıkmadan önce tamir ettir." : state.pro ? "Profesyonel kariyerde kurye vardiyası kapalı; motor vlogu haftalık ek görünürlük sağlar." : "Kurye vardiyası para kazandırır ama enerji tüketir ve küçük bir kaza riski taşır."}</p><div class="action-row">${!state.pro && !state.professionalAcademy ? `<button class="button button-primary" id="delivery-shift" ${state.deliveryShiftWeek === state.week || state.carMirrorBroken ? "disabled" : ""}>${state.deliveryShiftWeek === state.week ? "Bu haftaki vardiya tamamlandı" : `Kurye vardiyası · +${moneyText(motorcycle.deliveryReward)}`}</button>` : ""}<button class="button button-secondary" id="motor-vlog" ${state.motorVlogWeek === state.week ? "disabled" : ""}>${state.motorVlogWeek === state.week ? "Bu haftaki vlog paylaşıldı" : "Motor vlogu paylaş"}</button>${state.carMirrorBroken ? `<button class="button button-quiet" id="repair-vehicle" ${state.money < motorcycle.repairCost ? "disabled" : ""}>Aynayı tamir et · ${moneyText(motorcycle.repairCost)}</button>` : ""}${state.carCondition < 100 ? '<button class="button button-quiet" id="maintenance-vehicle">Bakım yaptır</button>' : ""}</div>`
    : `<div class="panel-heading"><h2>Motorla ek gelir</h2><span>GARAJDA MOTOR GEREKİR</span></div><p class="subtle">Şehir motoru aldığında kurye vardiyası ve haftalık motor vlogu açılır.</p>`;
  const dietitianStatus = state.dietitianWeeks > 0
    ? `Programın ${state.dietitianWeeks} hafta daha sürüyor. Haftalık toparlanma bonusu aktif.`
    : "Dört haftalık program enerji ve toparlanmayı destekler; tek seferlik ücret ₺2.500.";
  return `<section class="page">${heading("life")}<div class="panel match-banner"><span>Bakiye: <strong>${moneyText(state.money)}</strong> · Aktif borç: <strong>${moneyText(state.debt)}</strong></span><span>${escapeHtml(currentLeague())}</span></div>
    ${renderInvestmentPortfolio()}
    <div class="section-title"><h2>Evini seç</h2><span class="subtle">Kira, gider ve konfor haftalık bütçeni etkiler</span></div><div class="life-grid">${HOME_ASSETS.map(asset => assetCard(asset, "home")).join("")}</div>
    <div class="section-title"><h2>Evde dinlen</h2><span class="subtle">Eğlence ürünleri moral sağlar, haftalık elektrik gideri olabilir</span></div><div class="life-grid">${ENTERTAINMENT_ASSETS.map(asset => assetCard(asset, "entertainment")).join("")}</div>
    <div class="section-title"><h2>Ulaşım ve motor garajı</h2><span class="subtle">Araçların bakım giderleri ve takas değeri farklıdır</span></div><div class="life-grid">${VEHICLES.map(asset => assetCard(asset, "car")).join("")}</div>
    <div class="panel lifestyle-panel">${motorActions}</div>
    <div class="section-title"><h2>Mahalle finansı</h2></div><div class="two-column"><div class="panel"><div class="panel-heading"><h2>${state.debt ? "Borç durumun" : "Acil durum kredisi"}</h2><span>OYUN İÇİ MEKANİK</span></div>${state.debt ? `<p class="subtle">Kalan borç ${moneyText(state.debt)} · gecikme ${state.debtWeeks} hafta. Ödeme yapmazsan hikâyede kriz olayı tetiklenebilir.</p><div class="action-row"><button class="button button-primary" id="repay-debt">₺${Math.min(state.debt, 5000).toLocaleString("tr-TR")} öde</button><button class="button button-secondary" id="pay-all-debt" ${state.money >= state.debt ? "" : "disabled"}>Tamamını öde</button></div>` : `<p class="subtle">Bakiyen ${moneyText(EMERGENCY_LOAN_BALANCE_LIMIT)} veya altına düştüğünde oyun içi mahalle finansçısından bir defalık borç alabilirsin. Yüksek geri ödeme ve gecikme riski taşır.</p><button class="button button-secondary" id="take-loan" ${state.money > EMERGENCY_LOAN_BALANCE_LIMIT ? "disabled" : ""}>₺2.000 borç al · ₺2.600 geri öde</button>`}</div>
    <div class="panel"><div class="panel-heading"><h2>Kişisel diyetisyen</h2><span>${state.dietitianWeeks ? `${state.dietitianWeeks} HAFTA AKTİF` : "4 HAFTALIK PROGRAM"}</span></div><p class="subtle">${escapeHtml(dietitianStatus)}</p><div class="asset-meta"><span>Başlangıçta enerji +10 · yorgunluk −8</span><strong>₺2.500</strong></div><button class="button button-primary" id="buy-dietitian" ${state.dietitianWeeks || state.money < 2500 ? "disabled" : ""}>${state.dietitianWeeks ? "Program devam ediyor" : "Programa başla"}</button></div></div>
    <div class="section-title"><h2>Ruh sağlığı, aile ve kökler</h2><span class="subtle">Toparlanma ve sosyal denge</span></div><div class="two-column"><div class="panel"><div class="panel-heading"><h2>Spor psikoloğu</h2><span>₺500 · SEANS</span></div><p class="subtle">Mental dayanıklılığı +18, stresi -12 artırır. Sakatlık sonrası temas korkusunu da hafifletir.</p><button class="button button-primary" id="psych-session" ${state.psychSessionWeek === state.week || state.money < 500 ? "disabled" : ""}>${state.psychSessionWeek === state.week ? "Bu hafta seans tamamlandı" : "Özel seans al"}</button></div><div class="panel"><div class="panel-heading"><h2>Aile evi & mahalle</h2><span>BAĞ ${Math.round(state.stats.family)}%</span></div><p class="subtle">Aile ziyareti moralini ve dayanıklılığını toplar. Mahalleye destek, eski çevrenle bağını korur.</p><div class="action-row"><button class="button button-secondary" id="visit-family" ${state.familyVisitCooldown > 0 ? "disabled" : ""}>${state.familyVisitCooldown > 0 ? `Ziyaret için ${state.familyVisitCooldown} hafta bekle` : "Aileyi ziyaret et"}</button>    <button class="button button-quiet" id="support-community" ${state.supportCommunityWeek === state.week || state.money < 300 ? "disabled" : ""}>${state.supportCommunityWeek === state.week ? "Bu hafta destek verildi" : "Mahalleye destek · ₺300"}</button></div></div></div></section>`;
}
function renderMedia() {
  if (!state.pro && !state.professionalAcademy) return `<section class="page">${heading("media")}<div class="locked-media"><div class="lock-icon">🔒</div><strong>Profesyonel lige yükselince açılır</strong><p>Mahalle liglerinde özel gazete manşeti ve magazin akışı yok. Önce performansınla profesyonel sözleşmeyi kazan.<br>Şu anki gelişimin: Yetenek ${Math.round(state.stats.skill)} · Şöhret ${Math.round(state.stats.fame)}</p></div></section>`;
  const news = state.newsArchive.length ? state.newsArchive.slice(0, 20) :
    state.recentNews.length ? state.recentNews : [{ title: "Yeni yüz, yeni hikâye", text: `${state.player.name}, ${teamLabel(currentClub())} formasıyla dikkatleri üzerine çekiyor.`, category: "Kulüp Gündemi", week: state.week }];
  const comments = state.recentComments.length ? state.recentComments : ["Bu çocuğun ayağına top yakışıyor!", "Saha içindeki emeği görünüyor. Devam!"];
  return `<section class="page">${heading("media")}<div class="media-hero"><div><div class="media-handle">@tribun_sesi</div><p>Yerel sporun nabzı · ${escapeHtml(teamLabel(currentClub()))}</p></div><div class="media-stats"><div><strong>${state.mediaFollowers.toLocaleString("tr-TR")}</strong><small>TAKİPÇİ</small></div><div><strong>${Math.round(state.stats.fame)}</strong><small>ŞÖHRET</small></div><div><strong>${Math.round(state.fanLove)}%</strong><small>TARAFTAR SEVGİSİ</small></div></div></div>
    <div class="two-column" style="margin-top:13px"><div><div class="panel-heading"><h2>Gündem arşivi</h2><span>${news.length} / ${state.newsArchive.length || state.recentNews.length} HABER</span></div><div class="news-list">${news.map(item => `<article class="news-card"><div class="news-source">@TRIBUN_SESI · ${escapeHtml(item.category || "Gündem")} · ${item.season ? `${item.season}. sezon · ` : ""}HAFTA ${item.week || state.week}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`).join("")}</div></div>
    <div><div class="panel-heading"><h2>Taraftar yorumları</h2><span>SOSYAL AKIŞ</span></div><div class="feed-list">${comments.map((comment, index) => `<div class="comment-card"><strong>${index % 2 ? "@sahadanbiri" : "@tribun_genci"}</strong><p>${escapeHtml(comment)}</p></div>`).join("")}
    <button class="button button-secondary" id="make-post" style="margin-top:12px" ${state.postWeek === state.week || state.money < 50 ? "disabled" : ""}>${state.postWeek === state.week ? "Bu hafta paylaşım yapıldı" : "Paylaşım yap · ₺50"}</button></div></div></section>`;
}
function renderRetired() {
  const record = state.retirementReview || {};
  const role = state.retirementRole === "coach" ? "Teknik direktörlük" : "Futbol yorumculuğu";
  const coaching = state.retirementRole === "coach" && state.coachCareer ? `<div class="panel"><div class="panel-heading"><h2>Teknik direktörlük kariyeri</h2><span>${state.coachCareer.seasons} / 3 SEZON</span></div><p class="subtle">${escapeHtml(state.coachCareer.club)} · ${state.coachCareer.wins} toplam galibiyet · ${state.coachCareer.trophies} kupa. ${state.coachCareer.lastSeason ? `Son sezon: ${state.coachCareer.lastSeason.wins} galibiyet${state.coachCareer.lastSeason.champion ? " · ŞAMPİYON" : ""}.` : "İlk teknik direktörlük sezonun seni bekliyor."}</p>${state.coachCareer.seasons < 3 ? `<button class="button button-primary" id="coach-season">Teknik direktörlük sezonuna başla</button>` : `<span class="subtle">Üç sezonluk teknik direktörlük kariyerin tamamlandı.</span>`}</div>` : "";
  const seasonHistory = renderSeasonArchive();
  return `<section class="page">${heading("retired")}<div class="hero"><div class="hero-content"><div class="eyebrow">SAHADAN SONRA · ${escapeHtml(role.toLocaleUpperCase("tr"))}</div><h1>Bir dönemin <span>hikâyesi.</span></h1><p>${escapeHtml(state.player.name)}, ${record.age || state.player.age} yaşında futbolculuk kariyerini tamamladı. ${record.returnToRoots ? "Son durağında çocukluğunun mahalle kulübüne dönerek futbolu başladığın yerde noktaladın." : "Emeklilik kararından sonra kariyer özeti saklandı; sezonluk kaydın da korunuyor."}</p><div class="hero-bottom"><span class="hero-team">${escapeHtml(teamLabel(record.club || currentClub()))} · ${escapeHtml(record.league || currentLeague())}</span><button class="button button-secondary" id="archive-career">${state.careerArchived ? "Kariyer zaten kaydedildi" : "Kariyeri Kaydet"}</button><button class="button button-danger" id="delete-career">Kariyeri Sil</button></div></div></div>
    <div class="career-row"><div class="career-chip"><small>Maç / gol / asist</small><strong>${record.matches || 0} maç · ${record.goals || 0} gol · ${record.assists || 0} asist</strong></div><div class="career-chip"><small>Ortalama reyting</small><strong>${Number(record.average || 0).toFixed(1)}</strong></div><div class="career-chip"><small>Milli maç / piyasa değeri</small><strong>${record.nationalCaps || 0} · ${moneyText(record.marketValue || 0)}</strong></div></div>
    <div class="panel"><div class="panel-heading"><h2>Futbol sonrası</h2><span>${escapeHtml(role.toLocaleUpperCase("tr"))}</span></div><p class="subtle">${state.retirementRole === "coach" ? "Teknik direktör olarak futbol bilgisini ve liderlik deneyimini yeni nesle aktarmayı seçtin." : "Futbol yorumcusu olarak sahadaki tecrübelerini taraftarlarla paylaşmayı seçtin."} Yatırımların ve futbol akademin futbolculuk bittikten sonra da çalışır.</p><div class="investment-wealth"><strong>Net servet: ${moneyText(careerWealth().netWorth)}</strong><span>Futbol sonrası geçen yıl: ${state.investments.postCareerYears}</span></div><button class="button button-primary" id="advance-retired-year">Bir yıl geçir · yatırımları güncelle</button></div>${renderInvestmentPortfolio()}${coaching}${seasonHistory}</section>`;
}
function render({ saveState = true } = {}) {
  const app = document.getElementById("app");
  const activeElement = document.activeElement;
  const focusSignature = app && activeElement instanceof HTMLElement && app.contains(activeElement)
    ? {
      tagName: activeElement.tagName,
      id: activeElement.id,
      dataAttributes: Array.from(activeElement.attributes)
        .filter(attribute => attribute.name.startsWith("data-"))
        .map(attribute => [attribute.name, attribute.value])
    }
    : null;
  updateHeader();
  updateActiveSlotLabel();
  if (!state.player) {
    stopMatchClock();
    app.innerHTML = "";
    return;
  }
  if (state.careerRetired) state.page = "retired";
  const view = {
    dashboard: renderDashboard, week: renderWeek, match: renderMatch,
    league: renderLeague, shop: renderShop, wardrobe: renderWardrobe, life: renderLife, media: renderMedia, retired: renderRetired
  };
  app.innerHTML = (view[state.page] || renderDashboard)();
  if (focusSignature) {
    const candidates = Array.from(app.querySelectorAll("button, input, select, textarea, [tabindex]"))
      .filter(element => element.tagName === focusSignature.tagName);
    const target = focusSignature.id
      ? candidates.find(element => element.id === focusSignature.id)
      : candidates.find(element => focusSignature.dataAttributes.every(([name, value]) => element.getAttribute(name) === value));
    if (target) target.focus({ preventScroll: true });
  }
  lastStableStateSnapshot = JSON.stringify(state);
  if (saveState) {
    const snapshot = JSON.stringify({ ...state, page: null });
    if (snapshot !== lastRenderedSnapshot) {
      lastRenderedSnapshot = snapshot;
      scheduleAutoSave();
    }
  }
  synchronizeMatchClock();
}
function initializeGameLogos() {
  document.querySelectorAll("img[data-logo-fallback]").forEach(image => {
    const handleError = () => {
      if (!image.dataset.logoFallbackTried) {
        image.dataset.logoFallbackTried = "true";
        image.src = image.dataset.logoFallback;
        return;
      }
      image.hidden = true;
      const frame = image.closest(".brand, .game-logo-button, .welcome-logo, .profile-brand");
      if (frame) frame.classList.add("logo-image-fallback");
    };
    image.addEventListener("error", handleError);
    if (image.complete && !image.naturalWidth) handleError();
  });
}
function activatePage(page) {
  if (!PAGES[page]) return;
  if (state.match && state.match.phase === "live" && !["match", "dashboard"].includes(page)) {
    toast("Canlı maç sürerken diğer sayfalara geçemezsin.");
    return;
  }
  if (state.careerRetired && page !== "retired") return;
  let destination = page;
  if (state.player && state.player.age >= 40 && ["week", "match"].includes(page)) {
    destination = "dashboard";
    toast("Futbolculuk kariyerin sona erdi; emeklilik rolünü seç.");
  }
  state.page = destination;
  render();
  const pageHeading = document.querySelector("#app .page h1");
  if (pageHeading) {
    pageHeading.tabIndex = -1;
    pageHeading.focus();
    const announcer = document.getElementById("page-announcer");
    if (announcer) announcer.textContent = pageHeading.textContent.trim();
  }
}
function initStartDialog() {
  const position = document.getElementById("position-select");
  const clubCountry = document.getElementById("club-country-select");
  const leagueLevel = document.getElementById("league-level-select");
  const clubGroupField = document.getElementById("club-group-field");
  const clubGroup = document.getElementById("club-group-select");
  const club = document.getElementById("club-select");
  const preview = document.getElementById("wonderkid-preview");
  const storyDetail = document.getElementById("start-story-detail");
  const startStoryDetails = {
    wonderkid: {
      description: "Üst lig akademisi önerilir: tesis ve teknik gelişim imkânı güçlü, kadro rekabeti ve beklenti yüksek. Başka kademe veya kulüp seçmekte özgürsün.",
      facts: ["OVR 63–69", "Potansiyel 84–90", "Üst lig önerisi"]
    },
    "lower-league-warrior": {
      description: "Beyaz veya Kırmızı Grup'ta TFF 2. Lig mücadelesiyle başlarsın. Fiziksel direncin ve maç yorgunluğuna dayanıklılığın daha yüksek; üç güçlü maç potansiyel tavanını yükseltebilir.",
      facts: ["OVR 61–65", "Yüksek fiziksel direnç", "TFF 2. Lig"]
    },
    "broken-captain": {
      description: "İkinci kademede daha kısa ilk 11 yolu ve daha sınırlı tesislerle dönüş yapabilir ya da eski kulübünde yüksek beklentiyle yeniden başlayabilirsin. Kulüp seçimi serbest; doktorun yük sınırı her rotada geçerli.",
      facts: ["OVR 64 · başlangıç tavanı 76", "Gizli potansiyel 88–92", "İkinci kademe önerisi"]
    }
  };
  const startingClubFacilityLevel = (start, tier) => start === "wonderkid"
    ? tier >= 4 ? 4 : 3
    : start === "broken-captain" ? tier >= 4 ? 3 : 2 : 1;
  let previousWonderkidCountry = clubCountry.value;
  let previousWonderkidTier = leagueLevel.value;
  let wasLowerLeagueWarrior = false;
  let customStartingClubChoice = false;
  position.innerHTML = POSITIONS.map(value => `<option${value === "Santrafor" ? " selected" : ""}>${value}</option>`).join("");

  const updateWonderkidStart = () => {
    const start = document.querySelector('#start-form [name="start"]:checked').value;
    const isLowerLeagueWarrior = start === "lower-league-warrior";
    const archetype = CAREER_ARCHETYPES[start] || CAREER_ARCHETYPES.wonderkid;
    const storyDetails = startStoryDetails[start];
    if (storyDetail && storyDetails) {
      storyDetail.innerHTML = `<strong>${escapeHtml(archetype.name)}</strong><p>${escapeHtml(storyDetails.description)}</p><div>${storyDetails.facts.map(fact => `<span>${escapeHtml(fact)}</span>`).join("")}</div>`;
    }
    const previousClub = club.value;
    if (isLowerLeagueWarrior) {
      if (!wasLowerLeagueWarrior) {
        previousWonderkidCountry = clubCountry.value;
        previousWonderkidTier = leagueLevel.value;
      }
      clubCountry.value = "Türkiye";
      leagueLevel.value = "2";
    } else if (wasLowerLeagueWarrior) {
      clubCountry.value = previousWonderkidCountry;
      leagueLevel.value = previousWonderkidTier === "2" && previousWonderkidCountry === "Türkiye"
        ? "4"
        : previousWonderkidTier;
    }
    wasLowerLeagueWarrior = isLowerLeagueWarrior;
    clubCountry.disabled = isLowerLeagueWarrior;
    leagueLevel.disabled = isLowerLeagueWarrior;
    const thirdTierOption = leagueLevel.querySelector('option[value="2"]');
    clubGroupField.hidden = !isLowerLeagueWarrior;

    const country = clubCountry.value;
    if (country !== "Türkiye" && leagueLevel.value === "2") leagueLevel.value = "3";
    if (start === "wonderkid" && country === "Türkiye" && leagueLevel.value === "2") {
      leagueLevel.value = "4";
    }
    const tier = Number(leagueLevel.value);
    const data = CLUB_LEAGUE_DATA[country];
    const division = data?.divisions.find(item => item.tier === tier);
    const topTier = data?.divisions.find(item => item.tier === 4);
    const secondTier = data?.divisions.find(item => item.tier === 3);
    const topTierOption = leagueLevel.querySelector('option[value="4"]');
    const secondTierOption = leagueLevel.querySelector('option[value="3"]');
    topTierOption.textContent = country === "Türkiye"
      ? "Trendyol Süper Lig / Üst Lig"
      : `${topTier?.name || "Ana Lig"} / Üst Lig`;
    secondTierOption.textContent = country === "Türkiye"
      ? "Trendyol 1. Lig / İkinci Kademe"
      : `${secondTier?.name || "Bir Alt Lig"} / İkinci Kademe`;
    const hasTffGroup = isLowerLeagueWarrior || country === "Türkiye" && tier === 2;
    thirdTierOption.textContent = "TFF 2. Lig / Üçüncü Kademe";
    const canChooseThirdTier = country === "Türkiye" &&
      (isLowerLeagueWarrior || start === "broken-captain");
    thirdTierOption.hidden = !canChooseThirdTier;
    thirdTierOption.disabled = !canChooseThirdTier;
    const groups = division?.groups || [];
    const previousGroup = clubGroup.value;
    if (hasTffGroup) {
      clubGroup.innerHTML = groups.map(group =>
        `<option value="${escapeHtml(group.name)}">${escapeHtml(group.name)}</option>`
      ).join("");
      if (groups.some(group => group.name === previousGroup)) clubGroup.value = previousGroup;
    }
    clubGroupField.hidden = !hasTffGroup;
    const selectedGroup = hasTffGroup ? groups.find(group => group.name === clubGroup.value) : null;
    const teams = selectedGroup
      ? selectedGroup.teams.map(([name, city]) => ({ name, city, group: selectedGroup.name }))
      : division ? clubsInDivision(division) : [];
    club.innerHTML = teams.map(item =>
      `<option value="${escapeHtml(item.name)}">${escapeHtml(teamLabel(item.name))}</option>`
    ).join("");
    if (selectedGroup?.withdrawn) {
      club.innerHTML += selectedGroup.withdrawn.map(([name]) =>
        `<option value="${escapeHtml(name)}" disabled>${escapeHtml(teamLabel(name))} (Ligden çekildi)</option>`
      ).join("");
    }
    if (teams.some(team => team.name === previousClub)) club.value = previousClub;
    else if (!isLowerLeagueWarrior && country === "Türkiye" && tier === 4 &&
      teams.some(team => team.name === "Galatasaray")) club.value = "Galatasaray";
    const selected = club.value ? CLUB_DETAILS_BY_NAME[club.value] : null;
    const facilityLevel = startingClubFacilityLevel(start, tier);
    const routeSummary = start === "wonderkid"
      ? `${tier >= 4 ? "Üst lig akademisi · yüksek rekabet" : "İkinci kademe akademisi"} · tesis ${facilityLevel}/5`
      : start === "broken-captain"
        ? `${tier >= 4 ? "Eski kulüpte dönüş · yüksek beklenti" : "Küçük kulüpte dönüş · ilk 11'e daha yakın"} · tesis ${facilityLevel}/5`
        : `TFF 2. Lig mücadelesi · tesis ${facilityLevel}/5`;
    if (preview) preview.innerHTML = selected
      ? `<strong>${escapeHtml(teamLabel(selected.name))} · ${escapeHtml(division.name)}${selected.group ? ` · ${escapeHtml(selected.group)}` : ""}</strong><span>${escapeHtml(routeSummary)}</span>`
      : `<strong>Başlangıç takımını seç</strong>`;
  };
  const recommendedTier = start => start === "broken-captain" ? "3" : "4";
  document.querySelectorAll('#start-form [name="start"]').forEach(input => {
    input.addEventListener("change", () => {
      const start = document.querySelector('#start-form [name="start"]:checked').value;
      const leavingLowerLeagueWarrior = wasLowerLeagueWarrior && start !== "lower-league-warrior";
      if (!customStartingClubChoice && start !== "lower-league-warrior" && !leavingLowerLeagueWarrior) {
        leagueLevel.value = recommendedTier(start);
      }
      updateWonderkidStart();
      if (!customStartingClubChoice && start !== "lower-league-warrior" && leavingLowerLeagueWarrior) {
        leagueLevel.value = recommendedTier(start);
        updateWonderkidStart();
      }
    });
  });
  const markCustomStartingClubChoice = () => {
    customStartingClubChoice = true;
    updateWonderkidStart();
  };
  clubCountry.addEventListener("change", markCustomStartingClubChoice);
  leagueLevel.addEventListener("change", markCustomStartingClubChoice);
  clubGroup.addEventListener("change", markCustomStartingClubChoice);
  club.addEventListener("change", markCustomStartingClubChoice);
  updateWonderkidStart();

  const welcome = document.getElementById("welcome-dialog");
  const startDialog = document.getElementById("start-dialog");
  const continueButton = document.getElementById("continue-career");
  const settingsDialog = document.getElementById("settings-dialog");
  const feedbackDialog = document.getElementById("feedback-dialog");
  const careerDialog = document.getElementById("career-dialog");
  const welcomeIntroTitle = document.getElementById("welcome-intro-title");
  const welcomeIntroText = document.getElementById("welcome-intro-text");
  const welcomeIntroDots = [...document.querySelectorAll(".welcome-intro-dots i")];
  const welcomeIntroSteps = [
    ["Kariyerini kur", "Adını, mevkiini ve kulübünü seç."],
    ["Her hafta karar ver", "Planını belirle, gücünü koru, maça hazırlan."],
    ["Maçta öne çık", "Kritik anlara karar ver ve kariyerini büyüt."]
  ];
  let welcomeIntroIndex = 0;
  let welcomeIntroTimer = null;
  const showWelcomeIntroStep = index => {
    welcomeIntroIndex = index % welcomeIntroSteps.length;
    if (welcomeIntroTitle) welcomeIntroTitle.textContent = welcomeIntroSteps[welcomeIntroIndex][0];
    if (welcomeIntroText) welcomeIntroText.textContent = welcomeIntroSteps[welcomeIntroIndex][1];
    welcomeIntroDots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === welcomeIntroIndex));
  };
  if (!document.documentElement.classList.contains("reduce-motion") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    welcomeIntroTimer = window.setInterval(() => showWelcomeIntroStep(welcomeIntroIndex + 1), 2600);
  }
  welcome.addEventListener("close", () => {
    if (welcomeIntroTimer) window.clearInterval(welcomeIntroTimer);
  });
  const reduceMotionToggle = document.getElementById("reduce-motion-toggle");
  const matchSoundToggle = document.getElementById("match-sound-toggle");
  const usabilityNotes = document.getElementById("usability-notes");
  const hasSavedCareer = () => Boolean(state.player) || readSaveSlots().some(slot => slot && slot.player);
  const refreshContinueButton = () => {
    continueButton.disabled = !hasSavedCareer();
  };
  document.getElementById("back-to-welcome").addEventListener("click", () => {
    startDialog.close();
    openDialogExclusively(welcome);
  });
  try {
    reduceMotionToggle.checked = localStorage.getItem(REDUCE_MOTION_KEY) === "true";
    document.documentElement.classList.toggle("reduce-motion", reduceMotionToggle.checked);
    matchSoundToggle.checked = localStorage.getItem("sokagin-match-sound") !== "false";
    usabilityNotes.value = localStorage.getItem("sokagin-usability-notes") || "";
  } catch (error) {
    console.error("Erişilebilirlik tercihi okunamadı:", error);
    toast("Animasyon tercihi okunamadı.");
  }
  reduceMotionToggle.addEventListener("change", () => {
    document.documentElement.classList.toggle("reduce-motion", reduceMotionToggle.checked);
    try {
      localStorage.setItem(REDUCE_MOTION_KEY, String(reduceMotionToggle.checked));
    } catch (error) {
      console.error("Erişilebilirlik tercihi kaydedilemedi:", error);
      reduceMotionToggle.checked = !reduceMotionToggle.checked;
      document.documentElement.classList.toggle("reduce-motion", reduceMotionToggle.checked);
      toast("Animasyon tercihi kaydedilemedi.");
    }
  });
  matchSoundToggle.addEventListener("change", () => {
    try {
      localStorage.setItem("sokagin-match-sound", String(matchSoundToggle.checked));
    } catch (error) {
      console.error("Maç ses tercihi kaydedilemedi:", error);
    }
  });
  usabilityNotes.addEventListener("change", () => {
    try {
      localStorage.setItem("sokagin-usability-notes", usabilityNotes.value);
      toast("Oyun testi notları kaydedildi.");
    } catch (error) {
      console.error("Oyun testi notları kaydedilemedi:", error);
      toast("Oyun testi notları kaydedilemedi.");
    }
  });
  document.getElementById("new-career").addEventListener("click", () => {
    const slots = readSaveSlots();
    const emptySlot = slots.findIndex(slot => !slot || !slot.player);
    if (emptySlot < 0) {
      toast("Tüm kariyer yuvaları dolu. Yeni kariyer için önce bir yuvayı boşalt.");
      return;
    }
    welcome.close();
    switchCareerSlot(emptySlot);
  });
  continueButton.addEventListener("click", () => {
    if (!hasSavedCareer()) return;
    if (state.player) {
      welcome.close();
      render();
      return;
    }
    const selectedSave = readSaveSlots()[activeSlot];
    if (selectedSave && restoreState(selectedSave)) {
      welcome.close();
      render();
      return;
    }
    if (selectedSave) toast("Kayıt sürümü uyumsuz veya dosya bozuk. Kayıt dosyan korunuyor.");
    welcome.close();
    openCareerManager(true);
  });
  document.getElementById("open-settings").addEventListener("click", () => openDialogExclusively(settingsDialog, welcome.open));
  document.getElementById("export-save-backup").addEventListener("click", () => {
    try {
      exportSaveBackup();
    } catch (error) {
      console.error("Kariyer yedeği dışa aktarılamadı:", error);
      setSaveBackupStatus(error instanceof Error ? error.message : "Yedek oluşturulamadı.");
      toast("Kariyer yedeği oluşturulamadı.");
    }
  });
  const backupFileInput = document.getElementById("import-save-backup-file");
  document.getElementById("import-save-backup").addEventListener("click", () => backupFileInput.click());
  backupFileInput.addEventListener("change", () => {
    const file = backupFileInput.files && backupFileInput.files[0];
    backupFileInput.value = "";
    handleSaveBackupFile(file);
  });
  document.getElementById("request-persistent-storage").addEventListener("click", requestPersistentStorage);
  const returnFromSettings = () => {
    if (!settingsReturnToWelcome) return;
    settingsReturnToWelcome = false;
    if (!welcome.open) openDialogExclusively(welcome);
  };
  document.getElementById("close-settings").addEventListener("click", () => {
    settingsDialog.close();
    returnFromSettings();
  });
  document.getElementById("open-feedback").addEventListener("click", () => {
    feedbackReturnToSettings = true;
    feedbackReturnToWelcome = settingsReturnToWelcome;
    openDialogExclusively(feedbackDialog);
  });
  const returnFromFeedback = () => {
    const shouldReturnToSettings = feedbackReturnToSettings;
    const shouldReturnToWelcome = feedbackReturnToWelcome;
    feedbackReturnToSettings = false;
    feedbackReturnToWelcome = false;
    if (shouldReturnToSettings) {
      openDialogExclusively(settingsDialog);
      settingsReturnToWelcome = shouldReturnToWelcome;
    }
  };
  document.getElementById("close-feedback").addEventListener("click", () => {
    feedbackDialog.close();
    returnFromFeedback();
  });
  feedbackDialog.addEventListener("cancel", event => {
    event.preventDefault();
    feedbackDialog.close();
    returnFromFeedback();
  });
  settingsDialog.addEventListener("cancel", event => {
    if (!settingsReturnToWelcome) return;
    event.preventDefault();
    settingsDialog.close();
    returnFromSettings();
  });
  startDialog.addEventListener("cancel", event => {
    if (state.player || welcome.open) return;
    event.preventDefault();
    startDialog.close();
    openDialogExclusively(welcome);
  });
  careerDialog.addEventListener("cancel", event => {
    if (state.player || welcome.open || startDialog.open) return;
    event.preventDefault();
    const destination = careerManagerReturnToWelcome ? welcome : startDialog;
    careerManagerReturnToWelcome = false;
    careerDialog.close();
    openDialogExclusively(destination);
  });
  document.querySelectorAll("dialog[data-backdrop-close]").forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const closeButton = dialog.querySelector("[data-dialog-close]");
      if (closeButton) closeButton.click();
      else dialog.close();
    });
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const activeElement = document.activeElement;
    const openDialogs = document.querySelectorAll("dialog[open]");
    const dialog = activeElement instanceof HTMLElement
      ? activeElement.closest("dialog[open]")
      : openDialogs[openDialogs.length - 1];
    if (!dialog || dialog.id === "confirm-dialog") return;
    if (dialog.id === "start-dialog" && !state.player && !welcome.open) {
      event.preventDefault();
      startDialog.close();
      openDialogExclusively(welcome);
      return;
    }
    if (!dialog.hasAttribute("data-backdrop-close")) return;
    event.preventDefault();
    const closeButton = dialog.querySelector("[data-dialog-close]");
    if (closeButton) closeButton.click();
    else dialog.close();
  });

  const dialog = startDialog;
  refreshContinueButton();
  if (welcome && !welcome.open && !dialog.open) openDialogExclusively(welcome);

  document.getElementById("start-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim() || "Deneme";
    const start = String(form.get("start") || "");
    const selectedClub = String(form.get("club") || "");
    const selectedClubCountry = start === "lower-league-warrior"
      ? "Türkiye"
      : String(form.get("clubCountry") || "Türkiye");
    const selectedGroup = String(form.get("clubGroup") || "");
    const tier = start === "lower-league-warrior" ? 2 : Number(form.get("leagueLevel"));
    const shirtNumber = Number(form.get("shirtNumber"));
    const details = CLUB_DETAILS_BY_NAME[selectedClub];
    const validStart = Object.prototype.hasOwnProperty.call(CAREER_ARCHETYPES, start);
    const isTffGroup = tier === 2 && selectedClubCountry === "Türkiye";
    const validTier = start === "lower-league-warrior"
      ? tier === 2 && selectedClubCountry === "Türkiye" && details?.group === selectedGroup
      : (tier === 3 || tier === 4 ||
        start === "broken-captain" && isTffGroup && details?.group === selectedGroup) &&
        (isTffGroup ? details?.group === selectedGroup : !details?.group);
    const division = CLUB_LEAGUE_DATA[selectedClubCountry]?.divisions.find(item => item.tier === tier);
    const clubExistsInGroup = !isTffGroup ||
      division?.groups.find(group => group.name === selectedGroup)?.teams.some(([team]) => team === selectedClub);
    if (!validStart || !validTier || !clubExistsInGroup || !details ||
        details.country !== selectedClubCountry || details.tier !== tier) {
      toast("Seçtiğin lig seviyesine uygun geçerli bir kulüp seç.");
      return;
    }
    if (!Number.isInteger(shirtNumber) || shirtNumber < 1 || shirtNumber > 99) {
      toast("Forma numarası 1 ile 99 arasında olmalı.");
      return;
    }

    state = freshState();
    const age = 17;
    state.player = { name, age, country: selectedClubCountry };
    state.country = selectedClubCountry;
    state.city = details.city || "Merkez";
    state.originRegion = CLUB_LEAGUE_DATA[selectedClubCountry]?.region || "turkey";
    state.neighborhood = details.city || "Merkez";
    state.streetSurface = "school";
    state.streetRule = "Profesyonel kulüp futbolu";
    state.position = String(form.get("position"));
    state.start = start;
    state.careerStage = "u19";
    state.professionalAcademy = true;
    state.academyDivision = "U19";
    state.pro = true;
    state.firstTeam = true;
    state.leagueCountry = selectedClubCountry;
    state.leagueGroup = isTffGroup ? selectedGroup : null;
    state.proTier = tier;
    state.proMatches = 0;
    state.club = selectedClub;
    state.rival = "";
    const brokenCaptainSmallClub = start === "broken-captain" && tier < 4;
    state.coachTrust = start === "wonderkid" ? 76 : start === "broken-captain" ? (brokenCaptainSmallClub ? 72 : 52) : 72;
    state.fanLove = start === "broken-captain" ? (brokenCaptainSmallClub ? 52 : 42) : start === "wonderkid" ? 61 : 55;
    state.presidentOpinion = 55;
    state.mentality = "balanced";
    const potential = start === "broken-captain" ? randomInt(88, 92) : randomInt(84, 90);
    state.storyTraits = {
      ...state.storyTraits,
      archetype: start,
      careerStartRoute: start === "wonderkid"
        ? tier >= 4 ? "Üst lig akademisi · yüksek rekabet" : "İkinci kademe akademisi"
        : start === "broken-captain"
          ? tier >= 4 ? "Eski kulüpte dönüş · yüksek beklenti" : "Küçük kulüpte dönüş · ilk 11'e daha yakın"
          : "TFF 2. Lig · mücadeleci başlangıç",
      shirtNumber,
      starterStatus: start === "wonderkid" ? "İlk 11 başlangıcı"
        : brokenCaptainSmallClub ? "Dönüş rotasyonu · ilk 11'e yakın" : "Yedek / rotasyon başlangıcı",
      facilityLevel: startingClubFacilityLevel(start, tier),
      foreignStatus: "Yerli statüsü",
      potential,
      potentialCap: start === "broken-captain" ? 76 : start === "lower-league-warrior" ? 70 : potential,
      potentialRange: start === "broken-captain" ? "88–92" : "84–90",
      archetypeMilestones: [],
      gameVision: start === "broken-captain" ? 90 : start === "wonderkid" ? 82 : 58,
      composure: start === "broken-captain" ? 88 : start === "wonderkid" ? 76 : 62,
      passIQ: start === "broken-captain" ? 88 : start === "wonderkid" ? 82 : 60,
      setPieceIQ: start === "broken-captain" ? 84 : 60,
      workloadLimit: start === "broken-captain" ? 58 : start === "lower-league-warrior" ? 90 : 78,
      injuryHistory: start === "broken-captain" ? "16 yaşında kupa yarı finali, 88. dakika, ceza sahası girişi · sert müdahalede ACL ve menisküs yırtığı · 14 ay tedavi" : "",
      recoveryPhase: start === "broken-captain" ? "Kademeli dönüş · 90 dakika hedefi" : "",
      preInjuryCeiling: start === "broken-captain" ? 76 : null,
      injuryRisk: start === "broken-captain",
      injuryConfidence: start === "broken-captain" ? -2 : 0
    };
    state.contract = {
      salary: start === "lower-league-warrior" ? 900 : tier >= 4 ? 4500 : 2400,
      goalBonus: start === "lower-league-warrior" ? 180 : tier >= 4 ? 500 : 300,
      releaseClause: 0,
      negotiations: 0,
      lastNegotiationWeek: 0,
      starterGuaranteed: false
    };
    state.stats.skill = start === "broken-captain" ? 64 :
      start === "lower-league-warrior" ? randomInt(61, 65) : randomInt(63, 69);
    if (start === "broken-captain") {
      state.stats.speed = 70;
      state.stats.energy = 66;
      state.stats.resilience = 68;
      state.stats.fatigue = 34;
      state.stats.mental = 76;
      state.stats.morale = 48;
      state.stats.form = 60;
    } else if (start === "lower-league-warrior") {
      state.stats.energy = 86;
      state.stats.resilience = 84;
      state.stats.fatigue = 14;
    } else {
      state.stats.energy = 78;
      state.stats.resilience = 72;
      state.stats.fatigue = 20;
    }
    state.stats.chem = 58;
    state.stats.fame = 18;
    state.stats.mental = start === "broken-captain" ? 76 : 74;
    state.stats.speed = start === "broken-captain" ? 70 : randomInt(60, 72);
    state.stats.energy = start === "broken-captain" ? 66 : start === "lower-league-warrior" ? 86 : 92;
    state.stats.fatigue = start === "broken-captain" ? 34 : start === "lower-league-warrior" ? 14 : 8;
    state.stats.streetRating = 12;
    state.stats.resilience = start === "broken-captain" ? 68 : start === "lower-league-warrior" ? 84 : 78;
    state.stats.form = start === "broken-captain" ? 60 : 70;
    const scenarioProfile = CAREER_SCENARIO_PROFILES[start];
    Object.entries(scenarioProfile.starting.stats).forEach(([key, amount]) => {
      if (Object.prototype.hasOwnProperty.call(state.stats, key)) state.stats[key] = clamp(state.stats[key] + amount);
    });
    state.coachTrust = clamp(state.coachTrust + scenarioProfile.starting.coachTrust);
    state.fanLove = clamp(state.fanLove + scenarioProfile.starting.fanLove);
    state.mediaFollowers = Math.max(0, scenarioProfile.starting.mediaFollowers || 0);
    state.marketValue = Math.round(2500000 + state.stats.skill * 180000 + state.stats.fame * 90000);
    state.money = Math.max(0, (tier >= 4 ? 6000 : 3500) + scenarioProfile.starting.money);
    state.careerScenario = createScenarioState(start);
    state.pendingStoryFollowUps = [{
      id: scenarioProfile.openingEvent,
      weeks: 1,
      seasons: 0,
      chance: 1,
      source: CAREER_ARCHETYPES[start].name
    }];
    state.storyHistory = [];
    state.decisionMemory = [];
    state.careerMoments = [];
    state.careerRecords = {};
    state.season = 1;
    state.transferOffer = null;
    setupLeague(state.club, "professional", "U19");
    state.leagueOffset = state.week - 1;
    prepareWeek();
    maybeAgentOffer();
    dialog.close();
    render();
    const careerType = CAREER_ARCHETYPES[start].name;
    toast(`${teamLabel(state.club)} ile ${careerType} kariyerin başladı!`);
  });
}
function queueEvent(type) {
  if (state.eventCooldown > 0) return;
  if (type === "work") {
    const first = randomInt(1, 3) === 1;
    const name = state.originRegion === "turkey" ? "mahalle esnafı" : state.originRegion === "asia" ? "saha sorumlusu" : "yerel kulüp gönüllüsü";
    state.pendingEvents.push({ type, title: first ? "Yeni bir tanışıklık" : "Mahalleden haber var", weeks: randomInt(2, 4), name: first ? "bölgedeki bir futbol gönüllüsü" : name, detail: first ? "kulüp yönetimine yakın biri" : "yerel takıma destek veren isimlerden biri" });
    state.eventCooldown = randomInt(3, 5);
  } else if (type === "cafe") {
    const title = state.originRegion === "europe" ? "Kafes sahası sohbeti" : state.originRegion === "asia" ? "Okul çıkışı saha sohbeti" : "Semt kahvesindeki sohbet";
    state.pendingEvents.push({ type, title, weeks: randomInt(2, 5), detail: randomInt(1, 2) === 1 ? "eski bir altyapı antrenörü seni izleyeceğini söyledi" : "mahalle turnuvası için yeni bir takım kuruldu" });
    state.eventCooldown = randomInt(3, 5);
  } else if (type === "night") {
    state.pendingEvents.push({ type, title: "Gece paylaşımı konuşuluyor", weeks: randomInt(1, 2), detail: "bir spor hesabı fotoğrafını fark etti" });
    state.eventCooldown = randomInt(3, 5);
  } else if (type === "street") {
    state.pendingEvents.push({ type, title: "Sokak maçında iyi oyun", weeks: randomInt(1, 3), detail: "mahalle turnuvasının düzenleyicisi seni takımına çağırdı" });
  }
}
function storyRequirementMet(requirement) {
  if (requirement === "broken-captain") return state.start === "broken-captain";
  if (requirement === "wonderkid") return state.start === "wonderkid";
  if (requirement === "lower-league-warrior") return state.start === "lower-league-warrior";
  if (requirement === "pro") return state.pro || state.professionalAcademy;
  if (requirement === "academy") return ["regional", "u19", "international"].includes(state.careerStage);
  if (requirement === "captain") return state.captain;
  if (requirement === "young") return state.player.age <= 19;
  if (requirement === "senior") return state.player.age >= 35;
  if (requirement === "injury-history") return Boolean(state.chronicInjury || state.returnFear);
  if (requirement === "teammate-bond") return teammateBondAverage() >= 70;
  return false;
}
function storyEventWeight(event) {
  const profile = activeCareerScenarioProfile();
  const scenario = state.careerScenario || createScenarioState(state.start);
  let weight = Number(profile.eventWeights[event.id]) || Number(event.weight) || 1;
  if (event.id === "wonderkid-pressure") {
    weight *= 0.6 + scenario.pressure / 100;
  } else if (event.id === "broken-captain-load" || event.id === "broken-captain-doubt") {
    weight *= 0.6 + (state.stats.fatigue / 100) * 0.8 + (100 - state.stats.energy) / 250;
  } else if (event.id === "warrior-opportunity") {
    weight *= 0.8 + Math.min(0.8, scenario.strongMatches * 0.12);
  } else if (event.id === "super-sub" && state.coachTrust < 55) {
    weight *= 1.5;
  } else if (event.id === "teammate-legacy") {
    weight *= 0.75 + teammateBondAverage() / 200;
  }
  return clamp(weight, 0, 20);
}
function queueStoryEvent() {
  if (state.storyEvent || state.careerRetired || state.injury || state.transferOffer ||
      state.nationalInvite || state.pendingPressConference || gameRandom() >= 0.22) return;
  const eligible = STORY_EVENTS.filter(event =>
    !state.storyHistory.slice(-12).includes(event.id) &&
    (event.id !== "position-evolution" || state.position !== "Kaleci") &&
    (!event.requirements || event.requirements.every(storyRequirementMet)) &&
    storyEventWeight(event) > 0
  );
  if (!eligible.length) return;
  const totalWeight = eligible.reduce((total, event) => total + storyEventWeight(event), 0);
  let draw = gameRandom() * totalWeight;
  state.storyEvent = eligible.find(event => {
    draw -= storyEventWeight(event);
    return draw < 0;
  }) || eligible[eligible.length - 1];
}
function ensureCareerMemory() {
  state.careerMoments = Array.isArray(state.careerMoments) ? state.careerMoments : [];
  state.careerRecords = state.careerRecords && typeof state.careerRecords === "object" && !Array.isArray(state.careerRecords)
    ? state.careerRecords
    : {};
  state.teamMorale = Number.isFinite(state.teamMorale) ? clamp(state.teamMorale) : 55;
  state.fanReputation = Number.isFinite(state.fanReputation)
    ? clamp(state.fanReputation)
    : clamp(Number.isFinite(state.fanLove) ? state.fanLove : 50);
  state.agentTrust = Number.isFinite(state.agentTrust) ? clamp(state.agentTrust) : 55;
  state.teammateRivalries = state.teammateRivalries && typeof state.teammateRivalries === "object" ? state.teammateRivalries : {};
  state.opponentRivalries = state.opponentRivalries && typeof state.opponentRivalries === "object" ? state.opponentRivalries : {};
  state.careerGoalStreak = Math.max(0, Number(state.careerGoalStreak) || 0);
  state.careerLongestGoalStreak = Math.max(state.careerGoalStreak, Number(state.careerLongestGoalStreak) || 0);
}
function recordCareerMoment(title, description, type = "Kariyer anı") {
  ensureCareerMemory();
  const id = `${state.season}-${state.week}-${title}-${String(description).slice(0, 32)}`;
  if (state.careerMoments.some(moment => moment.id === id)) return false;
  state.careerMoments.unshift({
    id,
    type,
    title,
    description,
    season: state.season,
    week: state.week,
    age: state.player?.age || 17,
    opponent: teamLabel(state.match?.opponent || "")
  });
  state.careerMoments = state.careerMoments.slice(0, 60);
  return true;
}
function updateCareerRecords(match) {
  ensureCareerMemory();
  const records = state.careerRecords;
  const setRecord = (key, value, matchData) => {
    const current = Number(records[key]?.value) || 0;
    if (value > current) records[key] = { value, ...matchData };
  };
  setRecord("highestRating", Number(match.rating) || 0, { season: state.season, week: state.week, opponent: teamLabel(match.opponent) });
  setRecord("mostGoalsInMatch", Number(match.goals) || 0, { season: state.season, week: state.week, opponent: teamLabel(match.opponent) });
  setRecord("mostAssistsInMatch", Number(match.assists) || 0, { season: state.season, week: state.week, opponent: teamLabel(match.opponent) });
  records.careerMatches = state.matches;
  records.careerGoals = state.goals;
  records.careerAssists = state.assists;
  records.highestMarketValue = Math.max(Number(records.highestMarketValue) || 0, Number(state.marketValue) || 0);
  records.highestSalary = Math.max(Number(records.highestSalary) || 0, Number(state.contract.salary) || 0);
  records.bestSeasonRating = state.seasonStats.matches
    ? Math.max(Number(records.bestSeasonRating) || 0, Number((state.seasonStats.ratingTotal / state.seasonStats.matches).toFixed(1)))
    : Number(records.bestSeasonRating) || 0;
  if (Array.isArray(match.goalMinutes) && match.goalMinutes.length) {
    const fastest = Math.min(...match.goalMinutes.map(Number).filter(Number.isFinite));
    records.fastestGoal = Math.min(Number(records.fastestGoal) || 90, fastest);
  }
  records.careerMinutes = (Number(records.careerMinutes) || 0) + (Number(match.minutesPlayed) || 0);
  records.bestSeasonRating = state.seasonStats.matches
    ? Math.max(Number(records.bestSeasonRating) || 0, Number((state.seasonStats.ratingTotal / state.seasonStats.matches).toFixed(1)))
    : Number(records.bestSeasonRating) || 0;
  records.yellowCardsCareer = state.yellowCardsCareer;
  records.nationalCaps = state.nationalCaps;
  records.cleanSheets = (Number(records.cleanSheets) || 0) + (match.scoreAgainst === 0 ? 1 : 0);
}
function matchImportance(match) {
  if (match.derby) return "Derbi";
  if (match.competition === "cup") return match.minute >= 80 ? "Kupa finali" : "Kupa maçı";
  if (match.competition === "league" && Number(match.scoreFor) > 0 && state.seasonResult?.champion) return "Şampiyonluk maçı";
  if (match.oldClubRelation) return "Eski takıma karşı maç";
  if (state.careerStage === "international") return "Avrupa maçı";
  return "Normal lig maçı";
}
function renderMatchContext(match = state.match) {
  if (!match) return "";
  const importance = match.derby
    ? "DERBİ · Yüksek gerilim"
    : match.competition === "cup"
      ? "KUPA · Elenen maç"
      : state.careerStage === "international"
        ? "AVRUPA · Büyük sahne"
        : "LİG · Normal mücadele";
  const rivalKey = opponentMemoryKey(match.opponent);
  const rivalry = state.opponentRivalries?.[rivalKey];
  const rivalryText = rivalry?.encounters
    ? `${teamLabel(match.opponent)} ile ${rivalityTextCompat(rivalry)}`
    : `${teamLabel(match.opponent)} ilk kez yakın takipte`;
  const coachMessage = state.teamMorale >= 75
    ? "Takım morali yüksek: teknik direktör daha özgür futbol bekliyor."
    : state.teamMorale <= 35
      ? "Takım morali düşük: hoca disiplinli ve sakin bir maç istiyor."
      : "Takım dengede: teknik direktör rolünü açıkça bekliyor.";
  const fanMessage = state.fanReputation >= 75
    ? "Tribün güçlü destek bekliyor."
    : state.fanReputation <= 35
      ? "Tribün performans için eleştirel."
      : "Tribün dengeli bir atmosfer oluşturuyor.";
  return `<div class="match-context-panel"><div class="eyebrow">${importance}</div><div><span>Rakip hafızası</span><strong>${escapeHtml(rivalryText)}</strong></div><div><span>Soyunma odası</span><strong>${escapeHtml(coachMessage)}</strong></div><div><span>Tribün</span><strong>${escapeHtml(fanMessage)}</strong></div></div>`;
}
function rivalityTextCompat(rivalry) {
  return `${rivalry.encounters}. karşılaşma · ${rivalry.status || "rekabet sürüyor"}`;
}
function recordMatchCareerMoments(match, won) {
  ensureCareerMemory();
  const importance = matchImportance(match);
  if (state.matches === 1) recordCareerMoment("İlk profesyonel maç", `${teamLabel(match.opponent)} karşısında kariyerinin ilk resmi maçına çıktı.`, "Kariyer başlangıcı");
  if (match.goals > 0 && state.goals === match.goals) recordCareerMoment("İlk profesyonel gol", `${teamLabel(match.opponent)} ağlarını ilk kez sarsan golünü attı.`, "Gol");
  if (match.goals >= 2) recordCareerMoment(match.goals >= 3 ? "Hat-trick gecesi" : "Çifte gol performansı", `${teamLabel(match.opponent)} karşısında ${match.goals} gol attı.`, importance);
  if (match.rating >= 9) recordCareerMoment("Unutulmaz maç", `${teamLabel(match.opponent)} maçında ${match.rating.toFixed(1)} reytingle zirveye çıktı.`, importance);
  if (match.goals > 0 && match.goalMinutes.some(minute => minute >= 90)) recordCareerMoment("90+4 sonrası galibiyet anısı", `${teamLabel(match.opponent)} maçında son dakikada galibiyeti değiştiren golü attı.`, importance);
  if (match.goals >= 1 && match.assists >= 1) recordCareerMoment("Gol ve asist gecesi", `${teamLabel(match.opponent)} karşısında hem gol hem asist katkısı verdi.`, importance);
  if (match.derby) recordCareerMoment(won ? "Derbiyi değiştiren oyuncu" : "Derbi dersleri", `${teamLabel(match.opponent)} derbisinde ${state.lastResult} yaşandı.`, "Derbi");
  if (match.competition === "cup") recordCareerMoment("Kupa sahnesi", `${teamLabel(match.opponent)} karşısında kupa maçında ${state.lastResult}.`, "Kupa");
  if (match.oldClubRelation) recordCareerMoment("Eski takımına karşı maç", `${teamLabel(match.opponent)} formasıyla eski kulübüne karşı sahaya çıktı.`, "Eski kulüp");
  updateCareerRecords(match);
}
function applyCareerMatchEffects(match, won) {
  ensureCareerMemory();
  const rating = Number(match.rating) || 0;
  const fanChange = (match.derby ? 3 : 0) + (rating >= 8 ? 5 : rating < 6 ? -5 : 1) +
    (won ? 2 : match.scoreFor === match.scoreAgainst ? 0 : -2);
  state.fanReputation = clamp(state.fanReputation + fanChange);
  state.fanLove = clamp(state.fanLove + fanChange);
  const moraleChange = (won ? 7 : match.scoreFor === match.scoreAgainst ? 1 : -7) +
    (rating >= 8 ? 3 : rating < 6 ? -3 : 0);
  state.teamMorale = clamp(state.teamMorale + moraleChange);
  const trustChange = rating >= 8.5 ? 6 : rating >= 7.5 ? 3 : rating < 6 ? -6 : won ? 1 : -2;
  state.agentTrust = clamp(state.agentTrust + trustChange);
  if (state.agent) state.agent.reputation = clamp((Number(state.agent.reputation) || 55) + Math.round(trustChange / 2));
  state.marketValue = Math.round(Math.max(50000, state.marketValue *
    (rating >= 8.5 ? 1.12 : rating >= 7.5 ? 1.05 : rating < 6 ? 0.94 : 1) *
    (won ? 1.02 : won === false ? 0.985 : 1)));
  if (rating >= 8.5 || (state.marketValue >= 5000000 && gameRandom() < 0.12)) {
    state.mediaFollowers = Math.max(0, state.mediaFollowers + (match.derby ? 350 : 160));
  }
  if (Array.isArray(state.teammates)) {
    state.teammates.forEach(teammate => {
      const matchWasStrong = rating >= 8;
      if (matchWasStrong) {
        teammate.bond = clamp((Number(teammate.bond) || 55) + 2);
      } else if (rating < 6) {
        teammate.bond = clamp((Number(teammate.bond) || 55) - 2);
      }
    });
  }
  state.careerGoalStreak = match.goals > 0 ? state.careerGoalStreak + 1 : 0;
  state.careerLongestGoalStreak = Math.max(state.careerLongestGoalStreak, state.careerGoalStreak);
  const opponentKey = opponentMemoryKey(match.opponent);
  const rivalry = state.opponentRivalries[opponentKey] || { encounters: 0, playerWins: 0, opponentWins: 0, draws: 0, playerGoals: 0, opponentGoals: 0, status: "Yeni rakip" };
  rivalry.encounters++;
  rivalry.playerGoals += match.goals;
  rivalry.opponentGoals += match.scoreAgainst;
  if (won) rivalry.playerWins++; else if (match.scoreFor === match.scoreAgainst) rivalry.draws++; else rivalry.opponentWins++;
  rivalry.status = rivalry.encounters >= 3
    ? rivalry.playerWins > rivalry.opponentWins ? "Sana karşı üstünsün" : rivalry.opponentWins > rivalry.playerWins ? "Rakip senin önünde" : "Farklı bir rekabet"
    : rivalry.encounters >= 2 ? "Gelişen rekabet" : "Yeni rakip";
  state.opponentRivalries[opponentKey] = rivalry;
  if (rating >= 8) {
    state.stats.fame = clamp(state.stats.fame + (match.derby ? 5 : 3));
    state.mediaFollowers = Math.max(0, state.mediaFollowers + (match.derby ? 180 : 80));
  } else if (rating < 6) {
    state.stats.fame = clamp(state.stats.fame - 1);
  }
  recordMatchCareerMoments(match, won);
  addNews(
    rating >= 8 ? "Tribünün yeni konuşma konusu" : won ? "Takım adına güçlü cevap" : "Sahada eleştirel bir gece",
    `${state.player.name}, ${teamLabel(match.opponent)} karşılaşmasında ${rating.toFixed(1)} reytingle ${won ? "takımını destekledi" : "kariyerinde yeni bir ders aldı"}.`,
    "Performans Dosyası"
  );
}
function updateCareerScenarioFromMatch(match) {
  const previous = state.careerScenario || createScenarioState(state.start);
  const updated = updateScenarioAfterMatch(previous, match, state.start);
  const milestones = updated.milestones;
  if (previous.strongMatches < 2 && updated.strongMatches >= 2 &&
      !milestones.includes("first-strong-run")) {
    milestones.push("first-strong-run");
    recordCareerMoment(
      "İstikrarın fark edildi",
      `${activeCareerScenarioProfile().motivation}. Son maçların yeni fırsatların önünü açabilir.`,
      "Kariyer gelişimi"
    );
  }
  if (previous.poorMatches < 2 && updated.poorMatches >= 2 &&
      !milestones.includes("first-difficult-run")) {
    milestones.push("first-difficult-run");
    recordCareerMoment(
      "Zor bir dönemden geçiyorsun",
      `${activeCareerScenarioProfile().motivation}. Sonuçların sonraki fırsatların ağırlığını etkileyebilir.`,
      "Kariyer gelişimi"
    );
  }
  state.careerScenario = updated;
}
function createSeasonStory() {
  ensureCareerMemory();
  const rankPressure = state.standings?.length
    ? state.standings.findIndex(team => team.name === currentClub()) + 1
    : 0;
  const title = state.seasonResult?.champion
    ? "Şampiyonluk baskısı"
    : rankPressure > 0 && rankPressure <= 4
      ? "Avrupa hedefi"
      : rankPressure >= 0 && rankPressure >= 12
        ? "Düşme hattından uzaklaşma"
        : "Kulüpte istikrar sezonu";
  const description = state.seasonResult?.champion
    ? "Takım için önceki sezonun şampiyonluk referansı, yeni sezonda beklentiyi yükseltti."
    : rankPressure > 0 && rankPressure <= 4
      ? "İyi başlangıç sezonu Avrupa kupalarını hedefe taşıdı."
      : "Sezon boyunca düzenli performans ve takım içi uyum ön plana çıktı.";
  state.seasonStory = { season: state.season, title, description, club: teamLabel(currentClub()) };
}
function renderCareerArchive() {
  ensureCareerMemory();
  const records = state.careerRecords;
  const recordRows = [
    ["Toplam maç", state.matches],
    ["Toplam gol", state.goals],
    ["Toplam asist", state.assists],
    ["Toplam dakika", Number(records.careerMinutes) || 0],
    ["Kariyer sarı kart", Number(records.yellowCardsCareer) || 0],
    ["Milli takım maçları", Number(records.nationalCaps) || 0],
    ["En uzun gol serisi", `${state.careerLongestGoalStreak || 0} maç`],
    ["Temiz kaleler", Number(records.cleanSheets) || 0],
    ["En yüksek maç reytingi", Number(records.highestRating?.value || 0).toFixed(1)],
    ["Bir maçta en çok gol", Number(records.mostGoalsInMatch?.value || 0)],
    ["Bir maçta en çok asist", Number(records.mostAssistsInMatch?.value || 0)],
    ["En hızlı gol", Number.isFinite(records.fastestGoal) ? `${records.fastestGoal}. dakika` : "—"],
    ["En yüksek piyasa değeri", moneyText(Number(records.highestMarketValue) || state.marketValue)],
    ["En yüksek maaş", moneyText(Number(records.highestSalary) || state.contract.salary)],
    ["Takım morali", `${Math.round(state.teamMorale)}/100`],
    ["Taraftar itibarı", `${Math.round(state.fanReputation)}/100`]
  ];
  const moments = state.careerMoments.slice(0, 8).map(moment =>
    `<li><span>${Number(moment.season) || "—"}. sezon · ${escapeHtml(moment.type)}</span><strong>${escapeHtml(moment.title)}</strong><p>${escapeHtml(moment.description)}</p></li>`
  ).join("");
  const seasonStory = state.seasonStory
    ? `<div class="career-season-story"><span>${state.seasonStory.season}. SEZON HİKÂYESİ</span><strong>${escapeHtml(state.seasonStory.title)}</strong><p>${escapeHtml(state.seasonStory.description)}</p></div>`
    : "";
  const rivalries = Object.entries(state.opponentRivalries || {}).slice(0, 6).map(([key, rivalry]) =>
    `<li><span>${escapeHtml(rivalry.status || "Rakip rekabeti")}</span><strong>${escapeHtml(teamLabel(key))}</strong><p>${rivalry.encounters} karşılaşma · ${rivalry.playerWins} galibiyet · ${rivalry.playerGoals} gol</p></li>`
  ).join("");
  return `<details class="career-archive"><summary>Kariyer arşivi · rekorlar, anılar ve sezon hikâyeleri</summary>${seasonStory}<div class="career-record-grid">${recordRows.map(([label, value]) => `<div><small>${escapeHtml(label)}</small><strong>${escapeHtml(String(value))}</strong></div>`).join("")}</div><h3>Kariyer anıları</h3><ol class="career-moment-list">${moments || "<li><strong>Kariyer anılarınız maçlarda otomatik olarak oluşacak.</strong></li>"}</ol><h3>Rakip rekabetleri</h3><ol class="career-moment-list">${rivalries || "<li><strong>İlk rakip karşılaşmanız rekabet kaydı oluşturacak.</strong></li>"}</ol></details>`;
}
function recordDecision(type, title, choice, affected, outcome = "") {
  state.decisionMemory = Array.isArray(state.decisionMemory) ? state.decisionMemory : [];
  state.decisionMemory.unshift({
    type,
    title: String(title || "Karar"),
    choice: String(choice || "Seçim"),
    affected: String(affected || "Kariyer"),
    outcome: String(outcome || ""),
    week: state.week,
    season: state.season
  });
  state.decisionMemory = state.decisionMemory.slice(0, 100);
}
function renderDecisionTimeline() {
  const memory = Array.isArray(state.decisionMemory) ? state.decisionMemory : [];
  if (!memory.length) return "";
  const rows = memory.slice(0, 20).map(item => {
    const elapsed = Math.max(0, state.week - (Number(item.week) || state.week));
    const timeLabel = elapsed <= 0 ? "Bu hafta" : `${elapsed} hafta önce`;
    const seasonLabel = Number(item.season) ? `${item.season}. sezon` : "Sezon bilinmiyor";
    return `<li><div><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(timeLabel)} · ${escapeHtml(seasonLabel)}</span></div><p>${escapeHtml(item.choice)} → ${escapeHtml(item.affected)}${item.outcome ? ` · ${escapeHtml(item.outcome)}` : ""}</p></li>`;
  }).join("");
  return `<div class="panel decision-timeline"><div class="panel-heading"><h2>Seni buraya getiren kararlar</h2><span>KARAR GÜNLÜĞÜ</span></div><ol>${rows}</ol><p class="subtle">Bu kararlar kalıcı hafızaya alınır; sonraki olaylar seçimlerinin sonucunu hatırlatır.</p></div>`;
}
function resolveStoryChoice(index) {
  if (!state.storyEvent) return;
  const event = STORY_EVENTS.find(item => item.id === state.storyEvent.id);
  const choice = event && event.choices[index];
  if (!event || !choice) return;
  recordDecision("Hikaye", event.title, choice.title, event.description);
  const cost = Number(choice.changes?.money) || 0;
  if (cost < 0 && state.money + cost < 0) { toast("Bu seçimi yapmak için bakiyen yetersiz."); return; }
  const statKeys = ["skill", "fatigue", "morale", "stress", "fame", "family", "chem", "energy", "mental", "speed", "streetRating", "resilience", "form"];
  const careerKeys = ["coachTrust", "presidentOpinion", "fanLove", "mediaFollowers", "yellowCards"];
  Object.entries(choice.changes || {}).forEach(([key, amount]) => {
    if (key === "skill") applySkillGain(amount);
    else if (statKeys.includes(key)) state.stats[key] = clamp(state.stats[key] + amount);
    else if (key === "money") state.money = Math.max(0, state.money + amount);
    else if (careerKeys.includes(key)) {
      state[key] = key === "mediaFollowers" || key === "yellowCards"
        ? Math.max(0, state[key] + amount)
        : clamp(state[key] + amount);
      if (key === "yellowCards" && state.yellowCards >= 5) {
        state.yellowCards = 0;
        state.suspensionMatches = Math.max(state.suspensionMatches, 1);
      }
    }
  });
  const traitLimits = {
    weakFoot: [0, 5], refereeRespect: [-5, 5], divingSkill: [0, 5], tacticalFit: [-5, 5],
    setPieceSkill: [0, 5], facilityLevel: [1, 5], leadership: [0, 5], contractAwareness: [-3, 5],
    injuryConfidence: [-5, 5], nutrition: [-5, 5], financialLiteracy: [-5, 5], friendBond: [0, 100],
    styleFollowing: [0, 5], ownGoalRecovery: [-5, 5], communityTies: [0, 5], coldReadiness: [0, 5],
    workloadLimit: [0, 100]
  };
  Object.entries(choice.traits || {}).forEach(([key, value]) => {
    if (typeof value === "number") {
      const bounds = traitLimits[key] || [0, 100];
      state.storyTraits[key] = clamp((Number(state.storyTraits[key]) || 0) + value, bounds[0], bounds[1]);
    } else state.storyTraits[key] = value;
  });
  if (choice.set) {
    if (POSITIONS.includes(choice.set.position) &&
        !(event.id === "position-evolution" && state.position === "Kaleci")) {
      state.position = choice.set.position;
    }
    if (Number.isFinite(choice.set.releaseClause)) state.contract.releaseClause = Math.max(state.contract.releaseClause, choice.set.releaseClause);
    if (typeof choice.set.returnToRoots === "boolean") state.storyTraits.returnToRoots = choice.set.returnToRoots;
    if (typeof choice.set.injuryRisk === "boolean") state.storyTraits.injuryRisk = choice.set.injuryRisk;
  }
  if (choice.scenarioPath &&
      Object.prototype.hasOwnProperty.call(activeCareerScenarioProfile().paths, choice.scenarioPath)) {
    state.careerScenario.path = choice.scenarioPath;
  }
  if (choice.set?.returnToRoots) unlockAchievement("return-to-roots");
  recordCareerMoment(
    event.title,
    `${choice.title} · ${activeCareerScenarioProfile().motivation}`,
    "Kariyer hikâyesi"
  );
  const followUpMap = {
    "family-home": { id: "family-followup", seasons: 0, chance: 0.72 },
    "old-friends": { id: "friend-followup", seasons: 0, chance: 0.68 },
    "false-rumor": { id: "press-followup", seasons: 0, chance: 0.70 },
    "first-contract": { id: "contract-followup", seasons: 1, chance: 0.78 },
    "referee-psychology": { id: "referee-followup", seasons: 0, chance: 0.70 },
    "boot-sponsor": { id: "boot-followup", seasons: 1, chance: 0.65 },
    "captain-armband": { id: "captain-followup", seasons: 0, chance: 0.72 },
    "weak-foot": { id: "training-followup", seasons: 0, chance: 0.80 },
    "supporters-leader": { id: "club-followup", seasons: 0, chance: 0.70 },
    "training-injury": { id: "injury-followup", seasons: 0, chance: 0.82 }
  };
  const followUp = followUpMap[event.id];
  if (followUp) {
    state.pendingStoryFollowUps.push({
      id: followUp.id,
      weeks: randomInt(4, 20),
      seasons: followUp.seasons,
      chance: followUp.chance,
      source: event.title
    });
  }
  const returnPage = ["dashboard", "week", "match"].includes(state.page) ? state.page : "week";
  state.storyHistory.push(event.id);
  state.storyHistory = state.storyHistory.slice(-12);
  state.storyEvent = null;
  state.page = returnPage;
  render();
  toast(`${event.title}: ${choice.title}${followUp ? " Bu karar unutulmayacak." : ""}`);
}
function applyPlan(id) {
  if (state.matchPlayed) { toast("Bu haftanın maçı tamamlandı; yeni haftaya geç."); return; }
  if (state.planSkipped) { toast("Bu hafta dinlenmeyi seçtin; yeni haftaya geçebilirsin."); return; }
  if (state.lastPlan) { toast("Bu haftanın planı zaten uygulandı."); return; }
  const plan = availableWeeklyPlans().find(item => item.id === id);
  if (!plan) { toast("Bu kariyer aşamasında bu haftalık plan kullanılamıyor."); return; }
  recordDecision("Hafta", "Haftalık plan", plan.name, "Kariyer gelişimi");
  if (plan.money < 0 && state.money < -plan.money) {
    toast(`Bu plan için en az ${moneyText(-plan.money)} gerekiyor.`);
    return;
  }
  state.selectedPlan = id;
  const previousFatigue = state.stats.fatigue;
  state.trainingStreak = ["training", "skills"].includes(id) ? state.trainingStreak + 1 : 0;
  const socialFocus = ["social", "cafe", "friends"].includes(id);
  state.socialStreak = socialFocus ? state.socialStreak + 1 : 0;
  const trainingBonus = (state.start === "wonderkid" && ["training", "skills"].includes(id) ? 1.2 : 1) *
    scenarioTrainingMultiplier();
  const basePlanSkill = plan.skill;
  applySkillGain(basePlanSkill, trainingBonus);
  if (["training", "skills"].includes(id)) {
    const focus = TRAINING_FOCI.find(item => item.id === state.trainingFocus) || TRAINING_FOCI[0];
    const focusGain = id === "training" ? 2 : 1;
    if (focus.stat === "skill") applySkillGain(focusGain, trainingBonus);
    else state.stats[focus.stat] = clamp(state.stats[focus.stat] + focusGain);
  }
  state.stats.fatigue = clamp(state.stats.fatigue + plan.fatigue);
  state.stats.morale = clamp(state.stats.morale + plan.morale);
  state.stats.stress = clamp(state.stats.stress + plan.stress);
  state.stats.fame = clamp(state.stats.fame + (plan.fame || 0));
  state.stats.family = clamp(state.stats.family + (plan.family || 0));
  state.stats.chem = clamp(state.stats.chem + (plan.chem || 0));
  if (id === "training") {
    state.stats.energy = clamp(state.stats.energy - 10);
    state.stats.resilience = clamp(state.stats.resilience - 4);
    state.stats.form = clamp(state.stats.form + 1);
  } else if (id === "skills") {
    state.stats.energy = clamp(state.stats.energy - 5);
    state.stats.resilience = clamp(state.stats.resilience - 2);
    state.stats.form = clamp(state.stats.form + 1);
  } else if (id === "recovery" || id === "rest") {
    state.stats.energy = clamp(state.stats.energy + 12);
    state.stats.resilience = clamp(state.stats.resilience + 3);
    state.stats.form = clamp(state.stats.form + 2);
  } else if (id === "balanced") {
    state.stats.energy = clamp(state.stats.energy - 2);
    state.stats.resilience = clamp(state.stats.resilience + 1);
    state.stats.form = clamp(state.stats.form + 1);
  } else if (socialFocus) {
    if (id === "social") state.stats.energy = clamp(state.stats.energy - 3);
    state.stats.form = clamp(state.stats.form - Math.min(8, Math.max(0, state.socialStreak - 1) * 2));
  } else {
    state.stats.resilience = clamp(state.stats.resilience + 1);
  }
  if (hasCoachTrustTrack()) {
    const trustChange = id === "training" ? 4 : id === "skills" ? 2 : id === "study" ? 2 :
      id === "social" ? -7 : id === "street" ? -3 : id === "balanced" ? 1 :
      id === "recovery" || id === "rest" ? 1 : 0;
    state.coachTrust = clamp(state.coachTrust + trustChange);
  }
  state.money = Math.max(0, state.money + plan.money);
  if (id === "training" || id === "study") state.personality = "Disiplinli";
  if (id === "social") state.personality = "Kibirli";
  if (id === "street") state.personality = "Agresif";
  if (id === "cafe" || id === "friends") state.personality = "Mütevazı";
  if (id === "street") state.streetMatchRisk = true;
  if (id === "street") {
    const won = gameRandom() < 0.5;
    state.stats.streetRating = clamp(state.stats.streetRating + (won ? 3 : -1));
    if (won) { const prize = randomInt(120, 420); state.money += prize; toast(`Sokak maçı kazandı! Kural: ${state.streetRule || getOriginProfile().rules[0]}. Harçlık: ${moneyText(prize)}.`); }
    else toast("Sokak maçı zorlu geçti. Bu kez ödül çıkmadı.");
  } else if (id === "social") {
    if (gameRandom() < 0.08) { state.stats.stress = clamp(state.stats.stress + 5); state.stats.morale = clamp(state.stats.morale - 2); toast("Gece paylaşımın konuşuldu; hocanın gözüne takıldın."); }
  }
  if (plan.event) queueEvent(plan.event);
  else if (COOLDOWN_ACTIVITIES.has(id)) state.eventCooldown = randomInt(3, 5);
  const injuryChance = getTrainingInjuryChance(id, false);
  if (injuryChance && !state.injury && gameRandom() < injuryChance) applyInjury();
  if (state.start === "broken-captain" && ["training", "skills"].includes(id) &&
      (state.stats.fatigue >= state.storyTraits.workloadLimit || state.stats.energy < 45)) {
    toast("Kulüp doktoru uyarıyor: yorgunluk yük sınırına yaklaştı. Bu hafta toparlanma öncelikli olmalı.");
  }
  if (id === "balanced" && state.stats.fatigue > 70 && previousFatigue < 70) state.stats.fatigue = clamp(state.stats.fatigue + 3);
  state.lastPlan = id;
  state.selectedPlan = null;
  state.planHistory.unshift({ week: state.week, name: plan.name });
  state.planHistory = state.planHistory.slice(0, 6);
  state.matchPlayed = false;
  state.leagueMatchPlayed = false;
  state.cupMatchPlayed = false;
  state.match = null;
  state.page = "match";
  generateBulletin(null, null);
  render();
}
function skipPlan() {
  if (state.matchPlayed) { toast("Bu haftanın maçı tamamlandı; yeni haftaya geç."); return; }
  if (state.planSkipped) { state.page = "match"; render(); return; }
  if (state.lastPlan) { toast("Bu haftanın planı uygulandı; dinlenme bonusu ikinci kez alınamaz."); return; }
  state.selectedPlan = null;
  state.planSkipped = true;
  state.lastPlan = "rest";
  state.stats.fatigue = clamp(state.stats.fatigue - 8);
  state.stats.energy = clamp(state.stats.energy + 12);
  state.stats.resilience = clamp(state.stats.resilience + 3);
  state.stats.form = clamp(state.stats.form + 2);
  if (hasCoachTrustTrack()) state.coachTrust = clamp(state.coachTrust + 1);
  state.trainingStreak = 0;
  state.socialStreak = 0;
  state.page = "match";
  generateBulletin(null, null);
  render();
  toast("Bu hafta aktivite yapmadan dinlendin; maç öncesi yorgunluğun azaldı.");
}
function applyInjury(matchRelated = false) {
  state.trainingStreak = 0;
  const injuredWeek = matchRelated ? state.week : state.week - 1;
  const draw = gameRandom();
  if (draw < 0.55) state.injury = { name: "Adale zorlanması", weeks: 1, injuredWeek, severity: "light", physioUsed: false };
  else if (draw < 0.88) state.injury = { name: "Ayak bileği burkulması", weeks: 2, injuredWeek, severity: "moderate", physioUsed: false };
  else if (draw < 0.95) state.injury = { name: "Adale kopması", weeks: 3, injuredWeek, severity: "moderate", physioUsed: false };
  else if (draw < 0.97) state.injury = { name: "Menisküs yırtığı", weeks: 4, injuredWeek, severity: "serious", physioUsed: false };
  else if (draw < 0.985) state.injury = { name: "Çapraz bağ zorlanması", weeks: 6, injuredWeek, severity: "serious", physioUsed: false };
  else state.injury = { name: "Ayak tarak kemiği kırığı", weeks: 5, injuredWeek, severity: "serious", physioUsed: false };
  if (state.injury.severity === "serious") {
    state.stats.mental = clamp(state.stats.mental - 4);
    state.stats.stress = clamp(state.stats.stress + 4);
    state.returnFear = true;
  }
  if (state.match && state.match.phase === "live") {
    state.match.log.unshift({ text: `${state.match.minute}′ Sakatlık`, value: state.injury.name });
  }
  toast(`Sakatlık: ${state.injury.name}. Kariyerin devam ediyor; iyileşme süreci başladı.`);
}
function treatInjury() {
  if (!state.injury || state.money < 600) { toast("Özel fizyoterapi için sakatlık ve en az ₺600 bakiye gerekir."); return; }
  state.money -= 600;
  state.injury.weeks = Math.floor(state.injury.weeks / 2);
  state.injury.physioUsed = true;
  if (state.injury.weeks <= 0) {
    const healed = state.injury.name;
    state.injury = null;
    toast(`${healed} özel fizyoterapiyle tamamen iyileşti.`);
  } else toast(`Fizyoterapi süreci hızlandırdı. ${state.injury.weeks} hafta dinlenme kaldı.`);
  render();
}
function earlyReturn() {
  if (!state.injury) return;
  const injury = state.injury;
  state.injury = null;
  state.stats.mental = clamp(state.stats.mental - 5);
  state.stats.fatigue = clamp(state.stats.fatigue + 8);
  const chronicChance = (injury.severity === "serious" ? 0.12 : 0.04) * Math.max(0.4, 1 - state.storyTraits.injuryConfidence * 0.1);
  if (gameRandom() < chronicChance) {
    state.chronicInjury = { name: injury.name, speedPenalty: 5 };
    state.stats.speed = clamp(state.stats.speed - 5);
    state.returnFear = true;
    addNews("Sakatlık kronikleşti", `${injury.name} erken dönüş nedeniyle hızını kalıcı olarak etkiledi. Rehabilitasyon için psikolojik ve fiziksel destek al.`);
    toast("Erken dönüş sakatlığı kronikleştirdi. Hızın kalıcı olarak düştü.");
  } else toast("Sahaya erken döndün. Yorgunluğun ve mental yükün arttı.");
  render();
}
function maybePromote() {
  const average = state.stageRatingTotal / Math.max(1, state.stageMatches);
  if (state.careerStage === "amateur" && state.player.age >= 16 && state.stageMatches >= 6 &&
    (state.stats.skill >= 50 || state.stats.fame >= 25 || state.stats.streetRating >= 35)) {
    state.careerStage = "regional";
    state.academyDivision = state.player.age >= 17 ? "U17" : "U16";
    const regionalTeams = academyTeamsForCountry(state.leagueCountry, "regional", state.academyDivision);
    const localRegionalTeam = regionalTeams.find(team => teamLocation(team).city === state.city);
    state.club = localRegionalTeam || regionalTeams[0] ||
      `${REGIONAL_CLUB_BY_CITY[state.city] || `${state.city} Spor`} ${state.academyDivision}`;
    state.coachTrust = 55;
    state.stageMatches = 0;
    state.stageRatingTotal = 0;
    setupLeague(state.club, "regional", state.academyDivision);
    addNews("Bölgesel akademiden davet", `${state.player.name}, amatör ligdeki performansıyla ${teamLabel(state.club)} seçmelerine çağrıldı.`);
    toast(`${teamLabel(state.club)} seni seçmelere çağırdı!`);
    return true;
  }
  if (state.careerStage === "regional" && state.player.age >= 17 && state.stats.skill >= 52 &&
    state.stageMatches >= 12 && average >= 7.8 && state.coachTrust >= 80) {
    const division = state.player.age >= 19 && academyDivisionsForCountry(state.leagueCountry).includes("U21") ? "U21" : "U19";
    const regionalCity = teamLocation(state.club).city;
    const academyTeams = academyTeamsForCountry(state.leagueCountry, "youth", division);
    const localAcademyTeam = academyTeams.find(team => teamLocation(team).city === regionalCity);
    state.careerStage = "u19";
    state.professionalAcademy = true;
    state.academyDivision = division;
    state.club = localAcademyTeam || academyTeams[0] || `${(PROFESSIONAL_CLUBS[regionalCity] || [])[0] || `${regionalCity} Spor`} ${division}`;
    state.contract.salary = Math.max(state.contract.salary, 300);
    state.stageMatches = 0;
    state.stageRatingTotal = 0;
    setupLeague(state.club, "youth", state.academyDivision);
    addNews("Elit U19 akademisine yükseliş", `${state.player.name}, ${teamLabel(state.club)} gelişim kadrosuna seçildi.`);
    toast(`${teamLabel(state.club)} seni elit altyapı kadrosuna çağırdı!`);
    return true;
  }
  if (state.careerStage === "u19" && !state.firstTeam && state.player.age >= 18 &&
    state.coachTrust >= 90 && state.stats.skill >= 65 && state.stageMatches >= 10 && average >= 7.3) {
    state.firstTeam = true;
    state.pro = true;
    const academyCity = teamLocation(state.club).city;
    const seniorClub = CLUB_DETAILS_BY_NAME[teamBaseName(state.club)] ||
      clubsInCountry(state.leagueCountry).find(club => club.city === academyCity);
    state.proTier = seniorClub ? seniorClub.tier : 4;
    state.proMatches = 0;
    state.club = seniorClub ? seniorClub.name : state.club.replace(/\s+U(?:16|17|19|21)$/, "");
    state.contract.salary = Math.max(state.contract.salary, 900);
    state.stats.fame = clamp(state.stats.fame + 12);
    state.mediaFollowers = Math.max(state.mediaFollowers, 850 + Math.round(state.stats.fame * 38));
    setupLeague(state.club, "professional");
    addNews("A takım kapısı açıldı", `${state.player.name}, ${currentClub()} A takım kadrosuna yükseldi.`);
    toast("A takım çağrısı aldın! Profesyonel kariyerin başladı.");
    return true;
  }
  return false;
}
function simulateBenchOpening(match) {
  const events = [
    { minute: 18, team: currentClub(), chance: 0.1 },
    { minute: 41, team: match.opponent, chance: 0.12 },
    { minute: 58, team: currentClub(), chance: 0.1 }
  ];
  events.forEach(event => {
    applyTeamGoalsThroughMinute(match, event.minute);
    const dangerous = gameRandom() < event.chance;
    match.log.unshift({
      text: `${event.minute}′ ${teamLabel(event.team)} ${dangerous ? "tehlikeli pozisyon buldu" : "atak geliştirdi"}`,
      value: `${match.scoreFor}-${match.scoreAgainst}`
    });
  });
  applyTeamGoalsThroughMinute(match, match.entryMinute);
}
function enterMatchAsSubstitute() {
  const match = state.match;
  if (!match || match.phase !== "live" || !match.pendingSubstitution || match.playerEntered) return;
  match.pendingSubstitution = false;
  match.playerEntered = true;
  match.minute = match.entryMinute;
  match.second = 0;
  match.clockSeconds = match.entryMinute * 60;
  match.lastEventMinute = match.entryMinute;
  match.log.unshift({ text: `${match.entryMinute}′ ${state.player.name} oyuna girdi`, value: "Yedek değişikliği" });
  const count = criticalMomentCount(match, state.stats.energy, match.mentality);
  const teamInteractionCount = teammateInteractionMomentCount(match, state.stats.energy, match.mentality);
  const totalMoments = count + teamInteractionCount;
  match.criticalMomentCount = count;
  match.teamInteractionCount = teamInteractionCount;
  match.maxCriticalMoments = totalMoments;
  match.moments = createCriticalMomentSchedule(totalMoments, state.stats.energy, match.mentality, match.entryMinute, match);
  match.momentTypes = createMatchMomentTypes(match.moments.length, teamInteractionCount);
  match.momentSecondOffsets = createCriticalMomentSecondOffsets(match.moments);
  match.momentIndex = 0;
  configureMatchDecisionMoments(match);
  if (!match.moments.length) {
    completeMatchTimeline();
    return;
  }
  continueMatchTimeline();
}
function beginMatch() {
  if (state.matchPlayed || (state.match && state.match.phase === "live")) return;
  if (state.storyEvent) { toast("Maça çıkmadan önce bekleyen kariyer olayını yanıtla."); return; }
  if (state.pendingPressConference) { toast("Kupa maçından önce basın toplantısındaki soruyu yanıtla."); return; }
  if (state.player.age >= 40) { state.page = "dashboard"; render(); return; }
  if (!state.lastPlan) { toast("Önce haftalık planını seç."); state.page = "week"; render(); return; }
  const scheduledCupMatch = prepareCupWeek();
  const playingCup = state.leagueMatchPlayed;
  const activeCupMatch = playingCup ? scheduledCupMatch : null;
  if (playingCup && !activeCupMatch) {
    updateWeeklyMatchCompletion();
    if (state.matchPlayed) render();
    return;
  }
  const opponent = nextOpponent();
  const leagueFixture = state.leagueKind && state.fixtures.length ? fixtureForCurrentRound() : null;
  if (!playingCup && state.leagueKind && state.fixtures.length && !leagueFixture) {
    state.match = {
      phase: "final", competition: "league", opponent, scoreFor: 0, scoreAgainst: 0, minute: 0,
      goals: 0, assists: 0, rating: 0, outcome: "Maçsız hafta",
      log: [{ text: "Bu hafta lig fikstüründe maçın yok.", value: "Dinlenme" }]
    };
    state.leagueMatchPlayed = true;
    recordLeagueRound(state.match);
    updateWeeklyMatchCompletion();
    render();
    return;
  }
  if (state.suspensionMatches > 0) {
    state.suspensionMatches--;
    const competition = activeCupMatch ? "cup" : "league";
    const fixture = activeCupMatch ? activeCupMatch.fixture : leagueFixture;
    const competitionId = activeCupMatch ? activeCupMatch.competition.id : "league";
    const result = simulatePlayerFixture(opponent, false, fixture, competitionId);
    state.match = {
      phase: "final", competition, competitionId,
      home: result.home, away: result.away,
      homeScore: result.home === currentClub() ? result.scoreFor : result.scoreAgainst,
      awayScore: result.away === currentClub() ? result.scoreFor : result.scoreAgainst,
      opponent, scoreFor: result.scoreFor, scoreAgainst: result.scoreAgainst, minute: 90,
      goals: 0, assists: 0, assistMinutes: [], goalMinutes: [], rating: 0,
      outcome: "Disiplin cezası · tribünden izledin",
      log: [{ text: "Kırmızı kart cezan nedeniyle maçta forma giymedin.", value: `${result.scoreFor}-${result.scoreAgainst} · Maç dışı` }]
    };
    if (activeCupMatch) {
      recordCupMatch(state.match);
      state.cupMatchPlayed = true;
    } else {
      recordLeagueRound(state.match);
      state.leagueMatchPlayed = true;
    }
    updateWeeklyMatchCompletion();
    render();
    return;
  }
  const derby = !activeCupMatch && isDerby(opponent);
  const weatherRoll = gameRandom();
  const snowChance = state.originRegion === "europe" ? 0.06 : state.originRegion === "asia" ? 0.015 : 0.025;
  const rainChance = state.originRegion === "europe" ? 0.14 : state.originRegion === "asia" ? 0.11 : 0.08;
  const weather = weatherRoll < snowChance ? "Kar ve buz" : weatherRoll < snowChance + rainChance ? "Yağmurlu ve çamurlu" : "Açık";
  state.stats.energy = clamp(state.stats.energy - 2);
  const derbyStress = derby
    ? clamp(12 + Math.max(0, state.stats.fatigue - 55) * 0.12 - Math.max(0, state.stats.morale - 70) * 0.08 - Math.max(0, state.stats.chem - 70) * 0.05, 6, 20)
    : 0;
  if (derby) {
    state.stats.stress = clamp(state.stats.stress + derbyStress);
  }
  const commute = vehicleDetails(state.car);
  if (commute) {
    state.stats.energy = clamp(state.stats.energy - (commute.matchEnergyDrain || 0));
    state.stats.fatigue = clamp(state.stats.fatigue + (commute.matchFatigue || 0));
  }
  const startingRole = currentSquadRole();
  const fixture = activeCupMatch ? activeCupMatch.fixture : leagueFixture;
  const competitionId = activeCupMatch ? activeCupMatch.competition.id : "league";
  const teamResult = simulatePlayerFixture(opponent, true, fixture, competitionId);
  const opponentDetails = CLUB_DETAILS_BY_NAME[teamBaseName(opponent)];
  const opponentPositions = ["Kaleci", "Defans", "Orta saha", "Hücum"];
  const featuredTeammate = Array.isArray(state.teammates) && state.teammates.length
    ? state.teammates[randomInt(0, state.teammates.length - 1)]
    : null;
  const ownDetails = CLUB_DETAILS_BY_NAME[teamBaseName(currentClub())];
  const ownStrength = getTeamStrength(currentClub(), ownDetails?.tier ?? state.proTier ?? 2);
  const opponentStrength = getTeamStrength(opponent, opponentDetails?.tier ?? state.proTier ?? 2);
  const opponentTactic = opponentStrength >= ownStrength + 9
    ? "high-press"
    : opponentStrength <= ownStrength - 9
      ? "counter"
      : ["high-press", "low-block", "counter", "balanced"][randomInt(0, 3)];
  const gameVision = Number(state.storyTraits.gameVision) || 50;
  const passIQ = Number(state.storyTraits.passIQ) || 50;
  const playerRating = Number.isFinite(Number(state.lastRating))
    ? Number(state.lastRating) * 10
    : Number(state.stats.streetRating) || 50;
  const startingConfidence = LeagueSimulation.startingMatchConfidence({
    morale: state.stats.morale,
    form: state.stats.form,
    stress: state.stats.stress,
    composure: playerMatchComposure(),
    coachTrust: state.coachTrust,
    fanSupport: state.fanLove,
    previousConfidence: state.lastMatchStartingConfidence,
    random: gameRandom
  });
  state.lastMatchStartingConfidence = startingConfidence;
  state.match = {
    phase: "live", competition: activeCupMatch ? "cup" : "league",
    competitionId, home: teamResult.home, away: teamResult.away,
    homeScore: teamResult.home === currentClub() ? teamResult.scoreFor : teamResult.scoreAgainst,
    awayScore: teamResult.away === currentClub() ? teamResult.scoreFor : teamResult.scoreAgainst,
    opponent, scoreFor: 0, scoreAgainst: 0,
    teamScoreFor: teamResult.scoreFor, teamScoreAgainst: teamResult.scoreAgainst,
    minute: startingRole === "starter" ? 0 : 65,
    second: 0,
    clockSeconds: startingRole === "starter" ? 0 : 65 * 60,
    nextCommentaryMinute: (startingRole === "starter" ? 0 : 65) + randomInt(3, 5),
    nextSurpriseMinute: (startingRole === "starter" ? 18 : 68) + randomInt(0, 12),
    nextCommunicationMinute: (startingRole === "starter" ? 22 : 68) + randomInt(0, 8),
    goals: 0, assists: 0, log: [{ text: "00:00 — Maç başladı", value: "Başlama vuruşu" }], highlight: null, derby, mentality: state.mentality, weather,
    playerRole: POSITION_ROLES[state.position] || state.position,
    playerSkill: state.stats.skill,
    playerSpeed: state.stats.speed,
    playerResilience: state.stats.resilience,
    playerForm: state.stats.form,
    playerRating,
    playerPassing: state.stats.mental * 0.4 + state.stats.skill * 0.2 + gameVision * 0.2 + passIQ * 0.2,
    playerVision: state.stats.mental * 0.5 + gameVision * 0.5,
    playerDribbling: state.stats.speed * 0.55 + state.stats.skill * 0.45,
    playerShooting: state.stats.skill,
    playerDefense: state.stats.resilience,
    playerPhysical: state.stats.resilience,
    playerEnergy: state.stats.energy,
    playerFatigue: state.stats.fatigue,
    opponentDefense: opponentStrength * 0.78 + (opponentDetails?.tier === 0 ? 8 : 0),
    opponentTactic,
    teamTactic: state.storyTraits.coachTactic || "Dengeli",
    teamChemistry: teammateBondAverage(),
    teammateName: featuredTeammate?.name || "Takım arkadaşın",
    teammatePosition: featuredTeammate?.position || "Forvet",
    teammateBond: Number(featuredTeammate?.bond) || teammateBondAverage(),
    coachTrust: state.coachTrust,
    teamStrength: ownStrength,
    opponentStrength,
    opponentPosition: opponentPositions[randomInt(0, opponentPositions.length - 1)],
    decisionHistory: [],
    teammateInteractionStats: {},
    momentTypes: [],
    teamInteractionCount: 0,
    criticalMomentCount: 0,
    injuryRisk: 0,
    surface: weather.includes("çamurlu") ? "Yağmurlu ve çamurlu zemin" : weather === "Kar ve buz" ? "Karlı ve buzlu zemin" : getOriginSurface(),
    moments: [], momentIndex: 0, lastEventMinute: startingRole === "starter" ? 0 : 65,
    startingEnergy: state.stats.energy, usedHighlightIds: [], usedHighlightSourceIds: [],
    assistMinutes: [], goalMinutes: [], derbyStress,
    momentum: 0, confidence: startingConfidence, playMode: state.matchPlayMode, decisionMomentIndices: [],
    atmosphere: calculateMatchAtmosphere({ derby, competition: activeCupMatch ? "cup" : "league" }),
    rivalMemory: state.careerRival && teamBaseName(state.careerRival.club) === teamBaseName(opponent)
      ? { playerWins: state.careerRival.playerWins || 0, rivalWins: state.careerRival.rivalWins || 0 }
      : null,
    oldClubRelation: oldClubRelation(opponent),
    saves: 0, penaltiesSaved: 0, tackles: 0, interceptions: 0, blocks: 0,
    passesAttempted: 0, passesCompleted: 0, passesFailed: 0, keyPasses: 0,
    shots: 0, shotsOnTarget: 0, dribblesAttempted: 0, dribblesCompleted: 0,
    dribblesFailed: 0, tacklesAttempted: 0, tacklesFailed: 0,
    startingRole, playerEntered: startingRole === "starter", pendingSubstitution: startingRole !== "starter",
    maxCriticalMoments: 0,
    entryMinute: startingRole === "starter" ? 1 : 65, coachTrustBefore: state.coachTrust
  };
  scheduleTeamGoals(state.match);
  if (state.match.pendingSubstitution) {
    simulateBenchOpening(state.match);
    if (state.match.playMode === "simulate") enterMatchAsSubstitute();
    else render();
    return;
  }
  const count = criticalMomentCount(state.match, state.match.startingEnergy, state.mentality);
  const teamInteractionCount = teammateInteractionMomentCount(state.match, state.match.startingEnergy, state.mentality);
  const totalMoments = count + teamInteractionCount;
  state.match.criticalMomentCount = count;
  state.match.teamInteractionCount = teamInteractionCount;
  state.match.maxCriticalMoments = totalMoments;
  state.match.moments = createCriticalMomentSchedule(totalMoments, state.match.startingEnergy, state.mentality, 0, state.match);
  state.match.momentTypes = createMatchMomentTypes(state.match.moments.length, teamInteractionCount);
  state.match.momentSecondOffsets = createCriticalMomentSecondOffsets(state.match.moments);
  configureMatchDecisionMoments(state.match);
  if (!state.match.moments.length) {
    state.match.minute = 90;
    state.match.log.push({ text: "Maç sakin geçti; kritik bir pozisyon yaşanmadı.", value: "Olağan maç akışı" });
    completeMatchTimeline();
    return;
  }
  continueMatchTimeline();
}
function updateMarketValue(match) {
  const ageFactor = state.player.age <= 21 ? 1 : Math.max(0.45, 1 - (state.player.age - 25) * 0.025);
  const formFactor = match.rating >= 8 ? 1.08 : match.rating < 6 ? 0.96 : 1;
  const base = 100000 + state.stats.skill * 18000 + state.stats.fame * 14000 + state.goals * 9000 + state.assists * 5000;
  state.marketValue = Math.round(Math.max(50000, base * ageFactor * formFactor));
}
function maybeNationalCallup() {
  if (state.nationalInvite || state.player.age < 16 || state.player.age > 19 ||
      !["regional", "u19"].includes(state.careerStage) || state.stageMatches < 6) return;
  const average = state.stageRatingTotal / state.stageMatches;
  if (average < 7.5 || gameRandom() >= 0.06) return;
  const team = state.player.age <= 17 ? "U17 Milli Takımı" : "U19 Milli Takımı";
  state.nationalInvite = { team, country: state.storyTraits.nationalChoice === "Aile kökleri" ? "Aile köklerinin ülkesi" : state.player.country };
  recordCareerMoment("İlk milli takım çağrısı", `${team} kadrosuna ilk kez çağrıldın.`, "Milli takım");
  state.stats.fame = clamp(state.stats.fame + 4);
  state.fanReputation = clamp(state.fanReputation + 3);
  addNews("Milli takım scoutları tribünde", `${state.player.name}, ${team} kadrosuna davet aldı.`);
}
function maybeCaptaincy() {
  if (state.captain || state.player.age < 18 || state.stageMatches < 18 || state.coachTrust < 82 || gameRandom() >= 0.1) return;
  state.captain = true;
  recordCareerMoment("İlk kaptanlık", `${teamLabel(currentClub())} kaptanlığına seçildin.`, "Liderlik");
  state.teamMorale = clamp(state.teamMorale + 4);
  addNews("Kaptanlık pazubandı", `${state.player.name}, soyunma odası liderliği ve hoca güveniyle takım kaptanı seçildi.`);
}
function calculateTransferTerms(clubName, tier = state.proTier, international = false) {
  const details = CLUB_DETAILS_BY_NAME[teamBaseName(clubName)];
  const clubStrength = LeagueSimulation.teamStrength(clubName, details?.tier ?? tier ?? 2);
  const squadGap = state.stats.skill + (state.stats.form - 50) * 0.12 - clubStrength;
  const expectedRole = squadGap >= 6 ? "İlk 11 adayı" : squadGap >= -5 ? "Rotasyon" : "Gelişim rotasyonu";
  const expectedMinutes = squadGap >= 6 ? 75 : squadGap >= -5 ? 50 : 30;
  const weeklySalary = Math.round(Math.max(
    state.contract.salary || 0,
    (international ? 1200 : 180) + state.stats.skill * (international ? 10 : 8) +
      (Number(tier) || 0) * (international ? 190 : 115) + (state.agent ? 120 : 0)
  ));
  const goalBonus = Math.round(Math.max(
    state.contract.goalBonus || 0,
    20 + state.stats.skill * 1.4 + (Number(tier) || 0) * 18
  ));
  const careerImpact = international
    ? "Avrupa vitrininde daha yüksek rekabet ve görünürlük; forma süresi garanti değil."
    : Number(tier) > state.proTier
      ? "Daha üst lig, daha güçlü rakipler ve daha yüksek vitrin; ilk 11 rolü performansa bağlı."
      : "Yeni kadro düzeni ve daha fazla gelişim fırsatı; mevcut rol performansa bağlı.";
  return { weeklySalary, goalBonus, expectedRole, expectedMinutes, careerImpact };
}
function transferOfferTermsMarkup(offer) {
  const terms = {
    ...calculateTransferTerms(offer.team || offer.club, offer.tier, offer.transferType !== "domestic"),
    ...offer
  };
  return `<div class="offer-terms"><span>Haftalık maaş<strong>${moneyText(terms.weeklySalary)}</strong></span><span>Gol primi<strong>${moneyText(terms.goalBonus)} / gol</strong></span><span>Beklenen rol<strong>${escapeHtml(terms.expectedRole)}</strong></span><span>Tahmini süre<strong>Maç başına ~${Number(terms.expectedMinutes)} dk</strong></span><p>${escapeHtml(terms.careerImpact)}</p></div>`;
}
function eligibleLoanClubs() {
  const parentClub = currentClub();
  const parentDetails = CLUB_DETAILS_BY_NAME[parentClub] || CLUB_DETAILS_BY_NAME[teamBaseName(parentClub)];
  const parentCountry = state.leagueCountry || parentDetails?.country || state.player.country;
  const countryClubs = Object.values(CLUB_DETAILS_BY_NAME).filter(club =>
    club.country === parentCountry && club.name !== parentClub
  );
  const lowerTierClubs = countryClubs.filter(club => club.tier === state.proTier - 1);
  return lowerTierClubs.length ? lowerTierClubs : countryClubs.filter(club => club.tier === state.proTier);
}
function maybeLoanOffer() {
  if (!state.pro || !state.firstTeam || state.loan || state.loanOffer || state.proMatches < 4 ||
      state.coachTrust >= 52 || state.lastRating === null || state.lastRating >= 6.6 || gameRandom() >= 0.04) return;
  const clubs = eligibleLoanClubs();
  const parentDetails = CLUB_DETAILS_BY_NAME[currentClub()] || CLUB_DETAILS_BY_NAME[teamBaseName(currentClub())];
  const loanClub = clubs.find(club => club.city === (parentDetails?.city || state.city)) || clubs[0];
  if (!loanClub) return;
  const terms = calculateTransferTerms(loanClub.name, loanClub.tier);
  state.loanOffer = {
    club: loanClub.name, tier: loanClub.tier, weeks: 12, ...terms,
    weeklySalary: Math.max(terms.weeklySalary, Math.round(state.contract.salary * 0.8)),
    expectedMinutes: Math.max(45, terms.expectedMinutes)
  };
  addNews("Kiralık gelişim teklifi", `${teamLabel(loanClub.name)} seni 12 haftalık gelişim dönemi için kadrosuna katmak istiyor.`);
}
function maybeAgentOffer() {
  if (!state.player || state.agent || state.agentDeclined || state.agentOffer || state.player.age < 17 ||
      !["regional", "u19", "international"].includes(state.careerStage)) return;
  state.agentOffer = true;
}
function maybeSponsorOffer() {
  if (!state.player || state.sponsorOffer || state.activeSponsor || state.week < state.sponsorCooldownUntil ||
      state.matches < 4 || state.player.age < 16) return;
  const eligible = SPONSOR_BRANDS.filter(offer =>
    state.stats.fame >= offer.minFame && state.matches >= offer.minMatches &&
    !state.inventory.includes(offer.productId)
  );
  if (!eligible.length || gameRandom() >= (state.agent ? 0.08 : 0.045)) return;
  const offer = eligible[randomInt(0, eligible.length - 1)];
  state.sponsorOffer = { ...offer };
  addNews("Marka iş birliği teklifi", `${offer.brand}, ${state.player.name} için süreli bir oyun içi sponsorluk teklifi gönderdi.`);
  toast(`${offer.brand} sponsorluğu teklifi geldi. Kariyer özetinde inceleyebilirsin.`);
}
function answerSponsorOffer(accept) {
  const offer = state.sponsorOffer;
  if (!offer) return;
  state.sponsorOffer = null;
  if (!accept) {
    state.sponsorCooldownUntil = state.week + 8;
    toast(`${offer.brand} teklifini reddettin; yeni teklif için biraz zaman geçmesi gerekecek.`);
    render();
    return;
  }
  const commissionRate = state.agent ? 0.1 : 0;
  const signingPayment = Math.max(0, Math.round(offer.upfront * (1 - commissionRate)));
  const weeklyIncome = Math.max(0, Math.round(offer.weeklyIncome * (1 - commissionRate)));
  const sponsorInvestment = Math.floor(signingPayment * state.investments.sponsorAllocationPercent / 100);
  state.money += signingPayment - sponsorInvestment;
  sponsorFundContribution(sponsorInvestment);
  state.inventory.push(offer.productId);
  state.activeSponsor = { brand: offer.brand, weeklyIncome, weeksLeft: offer.weeks };
  state.sponsorCooldownUntil = state.week + offer.weeks;
  addNews("Sponsorluk anlaşması imzalandı", `${offer.brand} ürünü envanterine eklendi; anlaşma ${offer.weeks} hafta boyunca haftalık ${moneyText(weeklyIncome)} kazandıracak.`);
  toast(`${offer.brand} anlaşması kabul edildi; ${moneyText(signingPayment)} net imza ödemesi aldın.`);
  render();
}
function answerAgentOffer(accept) {
  if (!state.agentOffer) return;
  state.agentOffer = false;
  if (!accept) {
    state.agentDeclined = true;
    toast("Menajerlik teklifini reddettin. Temsilcisiz devam ediyorsun.");
    render();
    return;
  }
  const names = ["Ece Yalçın", "Mert Aksoy", "Deniz Arslan", "Selin Demir"];
  const reputation = randomInt(45, 92);
  state.agent = { name: names[randomInt(0, names.length - 1)], reputation, ambition: randomInt(35, 90), commissionRate: 0.1 };
  state.sponsorIncome = 0;
  addNews("Kişisel menajerinle anlaştın", `${state.agent.name}, itibar ${reputation} ve hırs ${state.agent.ambition} ile sözleşme ve sponsor görüşmelerini üstlendi. Kabul edilen sponsorluk ödemelerinden %10 komisyon alır.`);
  toast(`${state.agent.name} artık menajerin. Süreli sponsor fırsatları açıldı.`);
  render();
}
function resolveNationalInvite(accept) {
  if (!state.nationalInvite) return;
  const invite = state.nationalInvite;
  recordDecision("Milli takım", invite.team, accept ? "Daveti kabul et" : "Daveti reddet", invite.country);
  state.nationalInvite = null;
  if (!accept) {
    toast(`${invite.team} davetini bu kez reddettin.`);
    render();
    return;
  }
  let wins = 0;
  for (let match = 0; match < 3; match++) {
    if (gameRandom() < clamp(0.3 + state.stats.skill / 220 + state.stats.mental / 500, 0.2, 0.82)) wins++;
  }
  state.nationalCaps += 3;
  state.nationalTournaments++;
  state.stats.fame = clamp(state.stats.fame + (wins >= 2 ? 7 : 3));
  applySkillGain(wins >= 2 ? 2 : 1);
  state.stats.mental = clamp(state.stats.mental + 4);
  state.stats.morale = clamp(state.stats.morale + 5);
  addNews(wins >= 2 ? "Milli takımla kupa sevinci" : "Milli takımda değerli tecrübe", `${invite.team} formasıyla üç maçta ${wins} galibiyet aldın. Milli maç sayın ${state.nationalCaps} oldu.`);
  toast(`${invite.team} turnuvası tamamlandı: ${wins}/3 galibiyet.`);
  render();
}
function decideLoan(accept) {
  if (!state.loanOffer) return;
  if (!accept) {
    recordDecision("Kiralık", "Kiralık teklif değerlendirmesi", "Teklifi reddet", currentClub());
    state.loanOffer = false;
    toast("Kiralık teklifini reddettin; mevcut kulübünde kalıyorsun.");
    render();
    return;
  }
  const parentClub = currentClub();
  const parentDetails = CLUB_DETAILS_BY_NAME[parentClub] || CLUB_DETAILS_BY_NAME[teamBaseName(parentClub)];
  const parentCountry = state.leagueCountry || parentDetails?.country || state.player.country;
  const eligibleClubs = eligibleLoanClubs();
  const loanOffer = typeof state.loanOffer === "object" ? state.loanOffer : null;
  recordDecision("Kiralık", "Kiralık teklif değerlendirmesi", "Teklifi kabul et", loanOffer?.club || "Kiralık kulüp");
  const loanClub = eligibleClubs.find(club => club.name === loanOffer?.club) ||
    eligibleClubs.find(club => club.city === (parentDetails?.city || state.city)) || eligibleClubs[0];
  if (!loanClub) {
    toast("Bu ülkede uygun kiralık kulüp bulunamadı; teklifini kullanmadan bıraktım.");
    render();
    return;
  }
  state.loanOffer = false;
  state.loan = {
    parentClub, parentTier: state.proTier, parentCountry,
    parentGroup: state.leagueGroup, parentLeagueKind: state.leagueKind,
    parentLeagueOffset: state.leagueOffset, parentSeason: state.season,
    parentFixtures: state.fixtures, parentStandings: state.standings,
    parentCompetitions: state.competitions, parentEuropeanQualified: state.europeanQualified,
    parentAcademyDivision: state.academyDivision, parentSalary: state.contract.salary,
    parentGoalBonus: state.contract.goalBonus, remainingWeeks: loanOffer?.weeks || 12,
    weeklySalary: loanOffer?.weeklySalary || state.contract.salary,
    expectedMinutes: loanOffer?.expectedMinutes || 45
  };
  state.contract.salary = state.loan.weeklySalary;
  if (loanOffer) state.contract.goalBonus = Math.max(state.contract.goalBonus, loanOffer.goalBonus);
  state.proTier = loanClub.tier;
  state.leagueCountry = parentCountry;
  state.leagueGroup = loanClub.group || null;
  state.club = loanClub.name;
  setupLeague(state.club, "professional");
  addNews("Kiralık macera başladı", `${teamLabel(state.club)} formasıyla 12 haftalık gelişim dönemine çıktın.`);
  toast(`${teamLabel(state.club)} takımına 12 haftalığına kiralandın.`);
  render();
}
function captainTeamTalk() {
  if (!state.captain || state.captainTalkWeek === state.week || state.matchPlayed) return;
  state.captainTalkWeek = state.week;
  state.stats.morale = clamp(state.stats.morale + 5);
  state.stats.chem = clamp(state.stats.chem + 3);
  toast("Kaptan konuşması takıma moral ve uyum kazandırdı.");
  render();
}
function samplePoisson(lambda) {
  const safeLambda = Number.isFinite(lambda) ? clamp(lambda, 0, 20) : 0;
  const threshold = Math.exp(-safeLambda);
  let product = 1;
  let count = 0;
  do {
    count++;
    product *= gameRandom();
  } while (product > threshold && count < 100);
  return count - 1;
}
function playerMatchComposure() {
  const mental = Number.isFinite(Number(state.stats?.mental)) ? clamp(Number(state.stats.mental)) : 50;
  const traitComposure = Number(state.storyTraits?.composure);
  const scenarioPressure = Number(state.careerScenario?.pressure) || 50;
  return clamp(
    (mental + (Number.isFinite(traitComposure) && traitComposure > 0 ? clamp(traitComposure) : mental)) / 2 +
      activeCareerScenarioProfile().pressureComposure +
      (activeCareerScenarioPath().pressureComposure || 0) -
      (scenarioPressure - 50) * 0.035
  );
}
function matchPsychologicalContext(match = state.match) {
  return {
    confidence: match?.confidence,
    stress: state.stats?.stress,
    morale: state.stats?.morale,
    composure: playerMatchComposure(),
    pressure: LeagueSimulation.matchPressureLevel(match || {}),
    coachTrust: state.coachTrust,
    fanSupport: state.fanLove,
    mediaAttention: state.stats?.fame,
    personality: state.personality
  };
}
function criticalScoringChance(effect, match = state.match, choice = null) {
  const scenarioId = matchScenarioId(match?.highlight);
  const psychology = matchPsychologicalContext(match);
  const applyPsychology = chance => LeagueSimulation.applyPsychologicalScoringModifier(chance, psychology);
  if (scenarioId === "forward-penalty") {
    return applyPsychology(effect === "panenka" ? 0.70 : PLAYER_PENALTY_CONVERSION_RATE);
  }
  if (scenarioId === "defender-goalline") {
    return applyPsychology(effect === "block" ? 0.16 : 0.10);
  }
  const isAssist = effect === "pass";
  const isDirectGoal = ["finish", "power", "panenka"].includes(effect);
  if (!isAssist && !isDirectGoal) return 0;
  const selectedChoice = choice || match?.highlight?.choices?.find(option => option.effect === effect);
  const relevantRating = isAssist ? state.stats.mental : state.stats.speed;
  const chance = LeagueSimulation.playerScoringChance({
    skill: state.stats.skill,
    relevantRating,
    form: state.stats.form,
    energy: state.stats.energy,
    fatigue: state.stats.fatigue,
    assist: isAssist,
    psychology,
    opportunity: {
      effect,
      scenarioId,
      shotQuality: selectedChoice?.shotQuality ?? match?.highlight?.shotQuality,
      opponentDefense: match?.opponentDefense,
      opponentStrength: match?.opponentStrength,
      teamChemistry: match?.teamChemistry,
      position: state.position,
      assist: isAssist
    }
  });
  const momentum = match && Number.isFinite(match.momentum) ? match.momentum : 0;
  return LeagueSimulation.applyMomentumToScoringChance(chance, momentum, isAssist ? 0.18 : 0.2);
}
function matchScenarioId(highlight = state.match?.highlight) {
  return highlight?.sourceId || highlight?.id || "";
}
function criticalConcessionChance(effect) {
  const relevantRating = effect === "pass" ? state.stats.mental : state.stats.resilience;
  return LeagueSimulation.playerConcessionChance({
    skill: state.stats.skill,
    relevantRating,
    form: state.stats.form,
    energy: state.stats.energy,
    fatigue: state.stats.fatigue
  });
}
function calculateHighlightSuccessChance(choice, match = state.match) {
  if (!choice || !match || !match.highlight) return 0.5;
  const boot = state.equipped.boot ? getItem(state.equipped.boot) : null;
  let successChance = 0.48 + state.stats.skill / 100 * 0.28 +
    65 / 550 + (state.stats.morale - 65) / 1200 - state.stats.fatigue / 300;
  const scenarioId = matchScenarioId(match.highlight);
  const passTypeSkill = {
    through: match.playerVision,
    long: (match.playerPassing + match.playerPhysical) / 2,
    wall: (match.playerPassing + match.teamChemistry + match.teammateBond) / 3,
    cross: match.playerPassing,
    cutback: match.playerVision,
    switch: match.playerVision,
    "one-touch": match.playerPassing,
    feet: match.playerPassing,
    safe: match.playerPassing
  }[choice.passType];
  if (scenarioId === "keeper-penalty") {
    successChance = 0.24 + state.stats.skill / 100 * 0.08 + state.stats.mental / 100 * 0.06;
  } else if (scenarioId === "defender-goalline") {
    successChance = GOALLINE_SAVE_CHANCE + state.stats.skill / 100 * 0.08 - state.stats.fatigue / 300;
  }
  if (choice.effect === "pass") successChance += Math.max(-0.04, Math.min(0.06, (teammateBondAverage() - 55) / 400));
  if (Number.isFinite(passTypeSkill)) successChance += Math.max(-0.04, Math.min(0.04, (passTypeSkill - 65) / 1000));
  successChance += LeagueSimulation.matchDecisionModifier({
    momentum: match.momentum,
    confidence: match.confidence,
    effect: choice.effect
  });
  if (DEFENSIVE_POSITIONS.has(state.position)) {
    if (["finish", "dribble", "power", "panenka"].includes(choice.effect)) successChance -= 0.22;
    if (["block", "tackle", "save", "sweep", "hold", "pass"].includes(choice.effect)) successChance += 0.04;
  } else if (MIDFIELD_POSITIONS.has(state.position)) {
    if (["tackle", "block", "save", "sweep"].includes(choice.effect)) successChance -= 0.16;
    if (["pass", "hold", "finish", "power"].includes(choice.effect)) successChance += 0.02;
  } else if (ATTACKING_POSITIONS.has(state.position)) {
    if (["tackle", "block", "save", "sweep"].includes(choice.effect)) successChance -= 0.28;
    if (["finish", "dribble", "power", "panenka", "pass"].includes(choice.effect)) successChance += 0.03;
  }
  if (["finish", "dribble"].includes(choice.effect)) successChance += (state.stats.speed - 50) / 1000;
  successChance += (state.stats.mental - 50) / 400;
  successChance += (state.stats.streetRating - 50) / 1500;
  successChance += (state.stats.energy - 50) / 500;
  successChance += (state.stats.form - 72) / 300;
  successChance += (state.stats.resilience - 75) / 1200;
  if (choice.effect === "panenka" || choice.effect === "power") successChance -= 0.12;
  if (choice.effect === "tackle") successChance -= 0.11;
  if (choice.effect === "save" && state.position === "Kaleci") successChance += 0.15;
  if (["block", "save", "sweep", "tackle", "hold"].includes(choice.effect) && state.mentality === "defend") successChance += 0.1;
  if (["hold", "pass"].includes(choice.effect) && state.mentality === "controlled") successChance += 0.08;
  if (["finish", "power", "pass"].includes(choice.effect) && state.mentality === "attack") successChance += 0.08;
  if (state.mentality === "attack") successChance -= 0.06;
  const matchPressure = LeagueSimulation.matchPressureLevel(match);
  if (match.derby && state.activePerk !== "pressure") successChance -= 0.04 * matchPressure;
  if (match.derby) {
    let stressSensitivity = 1.25 - playerMatchComposure() / 200;
    if (state.personality === "Disiplinli") stressSensitivity *= 0.86;
    else if (state.personality === "Agresif") stressSensitivity *= 1.08;
    else if (state.personality === "Kibirli" && match.confidence >= 80) stressSensitivity *= 1.12;
    const derbyStressPenalty = Math.max(0, state.stats.stress - 55) * 0.0007 * matchPressure * stressSensitivity;
    const moraleBoost = (state.stats.morale - 65) * 0.00045 * matchPressure;
    const chemistryBoost = (state.stats.chem - 65) * 0.001;
    successChance += moraleBoost + chemistryBoost - derbyStressPenalty;
  }
  if (state.activePerk === "free-kick" && ["power", "finish"].includes(choice.effect)) successChance += 0.2;
  if (state.activePerk === "speed" && choice.effect === "finish") successChance += 0.15;
  if (state.activePerk === "poacher" && ["finish", "power"].includes(choice.effect)) successChance += 0.12;
  if (state.activePerk === "street-magic" && choice.effect === "dribble") successChance += 0.18;
  if (choice.effect === "tackle" && state.returnFear) successChance -= 0.1;
  if (state.captain) successChance += 0.03;
  if (boot && choice.effect === "pass") successChance += boot.passBonus || 0;
  successChance += equippedSupportBonus() * 0.004;
  if (boot && ["dribble", "finish"].includes(choice.effect)) successChance += boot.speedBonus || 0;
  if (boot && scenarioId.includes("free-kick")) successChance += boot.setPieceBonus || 0;
  if (["finish", "dribble", "pass"].includes(choice.effect)) successChance += state.storyTraits.weakFoot * 0.012;
  if (scenarioId.includes("free-kick")) successChance += state.storyTraits.setPieceSkill * 0.018;
  if (scenarioId.includes("penalty")) successChance += state.storyTraits.divingSkill * 0.012;
  successChance += state.storyTraits.refereeRespect * 0.004;
  if (state.storyTraits.tacticalFit > 0) successChance += state.storyTraits.tacticalFit * 0.004;
  if (state.start === "broken-captain") {
    if (choice.effect === "pass") successChance += (state.storyTraits.gameVision + state.storyTraits.passIQ) / 4000;
    if (["finish", "hold"].includes(choice.effect)) successChance += state.storyTraits.composure / 2500;
    if (scenarioId.includes("free-kick")) successChance += state.storyTraits.setPieceIQ / 2500;
  }
  if (state.start === "lower-league-warrior" && (match.derby || match.scoreFor < match.scoreAgainst) &&
      ["tackle", "block", "dribble"].includes(choice.effect)) successChance += 0.06;
  successChance -= opponentAdaptation(match.opponent, choice.effect);
  if (match.rivalMemory?.rivalWins >= 3 && ["dribble", "finish", "power", "tackle"].includes(choice.effect)) {
    successChance -= 0.07;
  }
  const captainHighTempo = state.start === "broken-captain" &&
    (match.highlight.minute >= 70 || choice.effect === "tackle");
  if (captainHighTempo) {
    successChance += (state.storyTraits.injuryConfidence || 0) * 0.012;
    if (state.stats.fatigue > state.storyTraits.workloadLimit) successChance -= 0.08;
    if (state.stats.energy < 45) successChance -= 0.05;
  }
  if (match.weather && match.weather !== "Açık") successChance -= match.weather === "Kar ve buz" ? 0.04 : 0.025;
  return clamp(successChance, 0.12, 0.88);
}
function choiceProbabilityLabel(choice) {
  const effect = choice.effect;
  if (["handball_natural", "handball_outside", "handball_inside", "dogso_outside", "dogso_inside_yellow", "dogso_inside_red"].includes(effect)) {
    return "Hakem kararı; başarı yüzdesi kullanılmıyor.";
  }
  const successPercent = Math.round(calculateHighlightSuccessChance(choice) * 100);
  if (["finish", "dribble", "power", "panenka"].includes(effect)) {
    return `Karar başarısı ≈ %${successPercent} · Gol ihtimali bu başarıdan sonra ≈ %${Math.round(criticalScoringChance(effect, state.match, choice) * 100)}.`;
  }
  if (effect === "pass") {
    return `Pas başarısı ≈ %${successPercent} · Asist ihtimali başarılı pastan sonra ≈ %${Math.round(criticalScoringChance(effect, state.match, choice) * 100)} · Top kaybında rakip gol riski ≈ %${Math.round(criticalConcessionChance(effect) * 100)}.`;
  }
  if (["block", "tackle", "save", "sweep"].includes(effect)) {
    return `Savunma hamlesi başarısı ≈ %${successPercent} · Başarısızlıkta gol riski ≈ %${Math.round(criticalConcessionChance(effect) * 100)}.`;
  }
  return `Karar başarısı ≈ %${successPercent}.`;
}
function criticalMinuteWeight(minute, startingEnergy, mentality, scoreDifference = 0, match = null) {
  let weight = minute <= 14 ? 0.38 :
    minute <= 34 ? 1.25 :
    minute <= 44 ? 1.55 :
    minute <= 54 ? 0.12 :
    minute <= 67 ? 1.65 :
    minute <= 80 ? 2 :
    minute <= 84 ? 1.65 : 0.65;
  if (mentality === "attack") {
    if (minute >= 55 && minute <= 90) weight *= 1.12;
    else if (minute < 15) weight *= 0.9;
  } else if (mentality === "defend") {
    if (minute <= 44) weight *= 0.82;
    else if (minute >= 55) weight *= 1.08;
  }
  if (startingEnergy >= 75 && minute >= 55 && minute <= 84) weight *= 1.05;
  else if (startingEnergy <= 40) weight *= minute >= 55 ? 1.35 : 0.55;
  if (minute >= 75 && scoreDifference < 0) weight *= 1.25;
  else if (minute >= 75 && scoreDifference > 0) weight *= 0.82;
  if (match?.derby && minute >= 75) weight *= 1.12;
  if (match?.competition === "cup" && minute >= 75 && Math.abs(scoreDifference) <= 1) weight *= 1.15;
  return weight;
}
function createCriticalMomentSchedule(count, startingEnergy, mentality, afterMinute = 0, match = null) {
  const occupied = new Set();
  const moments = [];
  const startMinute = Math.max(1, Math.floor(afterMinute) + 1);
  const availableMinutes = Math.max(0, 91 - startMinute);
  const scheduledCount = Math.min(availableMinutes, Math.max(0, Math.floor(Number(count) || 0)));
  const gapWeights = Array.from({ length: scheduledCount }, () => 0.35 + gameRandom() * 1.8);
  const totalGapWeight = gapWeights.reduce((sum, weight) => sum + weight, 0);
  let accumulatedGapWeight = 0;
  const currentScoreDifference = match && Number(match.minute) > 0
    ? (Number(match.scoreFor) || 0) - (Number(match.scoreAgainst) || 0)
    : (Number(match?.teamScoreFor) || 0) - (Number(match?.teamScoreAgainst) || 0);
  for (let index = 0; index < scheduledCount; index++) {
    const bucketStart = startMinute + Math.floor(accumulatedGapWeight * availableMinutes / totalGapWeight);
    accumulatedGapWeight += gapWeights[index];
    const bucketEnd = startMinute + Math.floor(accumulatedGapWeight * availableMinutes / totalGapWeight) - 1;
    let totalWeight = 0;
    const candidates = [];
    for (let minute = bucketStart; minute <= Math.max(bucketStart, bucketEnd); minute++) {
      if (occupied.has(minute)) continue;
      const weight = criticalMinuteWeight(minute, startingEnergy, mentality, currentScoreDifference, match);
      candidates.push({ minute, weight });
      totalWeight += weight;
    }
    if (!candidates.length) {
      for (let minute = startMinute; minute <= 90; minute++) {
        if (occupied.has(minute)) continue;
        const weight = criticalMinuteWeight(minute, startingEnergy, mentality, currentScoreDifference, match);
        candidates.push({ minute, weight });
        totalWeight += weight;
      }
    }
    if (!candidates.length) break;
    let draw = gameRandom() * totalWeight;
    let minute = candidates[candidates.length - 1].minute;
    for (const candidate of candidates) {
      draw -= candidate.weight;
      if (draw <= 0) {
        minute = candidate.minute;
        break;
      }
    }
    occupied.add(minute);
    moments.push(minute);
  }
  return moments.sort((a, b) => a - b);
}
function createCriticalMomentSecondOffsets(moments) {
  return moments.map(minute => minute >= 90 ? 0 : randomInt(1, 59));
}
function criticalMomentInputs(match, energy, mentality) {
  const ownDetails = CLUB_DETAILS_BY_NAME[teamBaseName(currentClub())];
  const opponentDetails = CLUB_DETAILS_BY_NAME[teamBaseName(match.opponent)];
  const role = state.position === "Kaleci" ? "Kaleci" : POSITION_ROLES[state.position] || "Hücum";
  const relevantSkill = role === "Defans" ? state.stats.resilience :
    role === "Orta saha" || role === "Kaleci" ? state.stats.mental : state.stats.speed;
  return {
    teamStrength: getTeamStrength(currentClub(), ownDetails?.tier ?? state.proTier ?? 2),
    opponentStrength: getTeamStrength(match.opponent, opponentDetails?.tier ?? state.proTier ?? 2),
    playerAbility: state.stats.skill * 0.5 + relevantSkill * 0.3 + state.stats.form * 0.2,
    energy,
    projectedGoals: (Number(match.teamScoreFor) || 0) + (Number(match.teamScoreAgainst) || 0),
    mentality,
    minutesAvailable: Math.max(0, 90 - (Number(match.minute) || 0))
  };
}
function criticalMomentCount(match, energy, mentality) {
  return LeagueSimulation.sampleCriticalMomentCount(criticalMomentInputs(match, energy, mentality), gameRandom);
}
function expectedCriticalMomentCount(match, energy, mentality) {
  return LeagueSimulation.expectedCriticalMomentCount(criticalMomentInputs(match, energy, mentality));
}
function teammateInteractionInputs(match, energy, mentality) {
  return {
    role: match.playerRole,
    playerPassing: match.playerPassing,
    playerVision: match.playerVision,
    playerDribbling: match.playerDribbling,
    playerShooting: match.playerShooting,
    playerDefense: match.playerDefense,
    playerPhysical: match.playerPhysical,
    playerEnergy: energy,
    playerFatigue: state.stats.fatigue,
    playerForm: state.stats.form,
    playerRating: match.playerRating,
    teamChemistry: match.teamChemistry,
    teammateBond: match.teammateBond,
    coachTrust: state.coachTrust,
    scoreDifference: match.scoreFor - match.scoreAgainst,
    minutesAvailable: Math.max(0, 90 - (Number(match.minute) || 0)),
    opponentStrength: match.opponentStrength,
    opponentDefense: match.opponentDefense,
    opponentTactic: match.opponentTactic,
    teamTactic: match.teamTactic,
    mentality,
    previousDecisions: match.decisionHistory
  };
}
function expectedTeammateInteractionCount(match, energy, mentality) {
  return MatchData.expectedTeammateInteractionCount(teammateInteractionInputs(match, energy, mentality));
}
function teammateInteractionMomentCount(match, energy, mentality) {
  return MatchData.sampleTeammateInteractionCount(teammateInteractionInputs(match, energy, mentality), gameRandom);
}
function createMatchMomentTypes(totalCount, interactionCount) {
  const types = Array(Math.max(0, totalCount)).fill("critical");
  const available = types.map((_, index) => index);
  const count = Math.min(types.length, Math.max(0, Math.floor(Number(interactionCount) || 0)));
  for (let index = 0; index < count; index++) {
    const selected = randomInt(index, available.length - 1);
    [available[index], available[selected]] = [available[selected], available[index]];
    types[available[index]] = "teammate";
  }
  return types;
}
function selectInteractionTeammate(match) {
  const teammates = Array.isArray(state.teammates) ? state.teammates.filter(item => item && item.name) : [];
  if (!teammates.length) return;
  const weights = teammates.map(teammate => {
    const history = match.teammateInteractionStats?.[teammate.name] || {};
    return Math.max(5, (Number(teammate.bond) || 55) +
      (Number(history.completed) || 0) * 8 - (Number(history.ignored) || 0) * 5);
  });
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let draw = gameRandom() * total;
  let selectedIndex = weights.findIndex(weight => (draw -= weight) < 0);
  if (selectedIndex < 0) selectedIndex = teammates.length - 1;
  const teammate = teammates[selectedIndex];
  match.teammateName = teammate.name;
  match.teammatePosition = teammate.position || "Forvet";
  match.teammateBond = Number(teammate.bond) || 55;
}
function recordTeammateInteraction(match, choice, successful) {
  if (match.highlight?.eventType !== "teammate" || match.highlight.isChained) return null;
  const name = match.teammateName || "Takım arkadaşın";
  const savedInteraction = match.teammateInteractionStats[name] || {};
  const interaction = {
    requests: Number(savedInteraction.requests) || 0,
    completed: Number(savedInteraction.completed) || 0,
    attempted: Number(savedInteraction.attempted) || 0,
    ignored: Number(savedInteraction.ignored) || 0
  };
  match.teammateInteractionStats[name] = interaction;
  interaction.requests++;
  const response = choice.teammateResponse ||
    (choice.effect === "pass" ? successful ? "responded" : "attempted" : "ignored");
  const teammate = state.teammates?.find(item => item.name === name);
  if (response === "ignored") {
    interaction.ignored++;
    match.teamChemistry = clamp((Number(match.teamChemistry) || 55) - 1);
    state.stats.chem = clamp(state.stats.chem - 1);
    if (teammate) teammate.bond = clamp((Number(teammate.bond) || 55) - 2);
  } else if (response === "attempted") {
    interaction.attempted = (Number(interaction.attempted) || 0) + 1;
    match.teamChemistry = clamp((Number(match.teamChemistry) || 55) - 0.25);
    if (teammate) teammate.bond = clamp((Number(teammate.bond) || 55) - 0.5);
  } else {
    interaction.completed++;
    match.teamChemistry = clamp((Number(match.teamChemistry) || 55) + 1);
    state.stats.chem = clamp(state.stats.chem + 1);
    if (teammate) teammate.bond = clamp((Number(teammate.bond) || 55) + 2);
  }
  match.teammateBond = teammate ? Number(teammate.bond) : match.teammateBond;
  return response;
}
function showNextMatchMoment() {
  const match = state.match;
  if (!match || match.phase !== "live") return;
  if (match.momentIndex >= match.moments.length) {
    completeMatchTimeline();
    return;
  }
  const minute = match.moments[match.momentIndex];
  const second = match.momentSecondOffsets[match.momentIndex] || 0;
  const elapsedMinutes = Math.max(0, minute - match.lastEventMinute);
  const energyDrain = elapsedMinutes * LeagueSimulation.matchEnergyDrainPerMinute({
    fatigue: state.stats.fatigue,
    resilience: state.stats.resilience,
    mentality: match.mentality
  });
  state.stats.energy = clamp(state.stats.energy - energyDrain);
  state.stats.fatigue = clamp(state.stats.fatigue + elapsedMinutes * (match.mentality === "attack" ? 0.03 : 0.018));
  match.minute = minute;
  match.second = second;
  match.clockSeconds = minute * 60 + second;
  match.currentMomentType = match.momentTypes?.[match.momentIndex] === "teammate" ? "teammate" : "critical";
  applyTeamGoalsThroughMinute(match, minute);
  match.playerEnergy = state.stats.energy;
  if (match.currentMomentType === "teammate") selectInteractionTeammate(match);
  match.lastDecisionResult = null;
  match.highlight = buildHighlight(minute, state.stats.energy, match.mentality);
}
function configureMatchDecisionMoments(match) {
  const allMoments = match.moments.map((_, index) => index);
  match.decisionMomentIndices = match.playMode === "simulate"
    ? []
    : match.playMode === "critical"
      ? (() => {
        const spread = (indices, limit) => {
          if (indices.length <= limit) return indices;
          if (limit === 1) return [indices[Math.floor(indices.length / 2)]];
          return Array.from({ length: limit }, (_, index) =>
            indices[Math.round(index * (indices.length - 1) / (limit - 1))]
          );
        };
        const remainingIndices = allMoments.filter(index => index >= match.momentIndex);
        const teammateIndices = remainingIndices.filter(index => match.momentTypes?.[index] === "teammate");
        const criticalIndices = remainingIndices.filter(index => match.momentTypes?.[index] !== "teammate");
        return [...spread(criticalIndices, 3), ...spread(teammateIndices, 5)].sort((a, b) => a - b);
      })()
      : allMoments;
}
function shouldAutoResolveMatchMoment(match) {
  return match.playMode === "simulate" ||
    (match.playMode === "critical" && !match.decisionMomentIndices.includes(match.momentIndex));
}
function bestSimulatedChoiceIndex(match) {
  const scoreChoice = choice => {
    const success = calculateHighlightSuccessChance(choice, match);
    const gain = criticalScoringChance(choice.effect, match, choice);
    const risk = criticalConcessionChance(choice.effect);
    return success * (0.55 + gain) - (1 - success) * risk;
  };
  return match.highlight.choices.reduce((bestIndex, choice, index, choices) =>
    scoreChoice(choice) > scoreChoice(choices[bestIndex]) ? index : bestIndex, 0);
}
function formatMatchClock(totalSeconds) {
  const seconds = Math.max(0, Math.min(90 * 60, Number.isFinite(totalSeconds) ? Math.floor(totalSeconds) : 0));
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
function renderLiveMatchFeed(match) {
  return match.log.slice(0, 10).filter(item => item && typeof item === "object").map(item => {
    const text = String(item.text || "").replace(/^(\d{1,2})′\s*/, (_, minute) =>
      `${formatMatchClock(Number(minute) * 60)} — `
    );
    return `<div class="live-feed-item"><span>${escapeHtml(text)}</span><strong>${escapeHtml(item.value || "")}</strong></div>`;
  }).join("");
}
function addRareLiveMatchSurprise(match) {
  if (!Number.isFinite(match.nextSurpriseMinute)) {
    match.nextSurpriseMinute = match.minute + randomInt(18, 32);
  }
  if (match.minute < match.nextSurpriseMinute) return;
  match.nextSurpriseMinute = match.minute + randomInt(24, 38);
  const surprises = [
    { category: "HAKEM", text: "Hakem ani bir baskı sonrası oyun akışını yeniden değerlendirdi.", value: "Hakem · sürpriz kontrol" },
    { category: "TARAFTAR", text: "Tribünler beklenmedik bir sessizliği coşkuyla kırdı.", value: "Taraftar · atmosfer" },
    { category: "HOCA", text: "Teknik direktör beklenmedik bir taktik işareti verdi.", value: "Hoca · yeni talimat" },
    { category: "TAKIM", text: "Genç bir yedek ısınma alanında hızlı hareketlendi.", value: "Kadro · hazırlık" },
    { category: "SAHA", text: match.weather === "Kar ve buz"
      ? "Sahada kayganlaşan bölüm top hızını beklenmedik biçimde değiştirdi."
      : "Zemin koşullarındaki ani değişim top kontrolünü etkiledi.",
      value: "Hava · saha sürprizi"
    },
    { category: "RAKİP", text: "Rakip beklenmedik bir savunma değişikliğiyle çıkış formunu bozdu.", value: "Rakip · taktik sürpriz" },
    { category: "KART", text: "Hakem sert bir teması durdurup oyuncuları uyardı.", value: "Hakem · ihtar" },
    { category: "MEDYA", text: "Tribünler bu sezon beklenmeyen bir performansı konuşmaya başladı.", value: "Medya · gündem" }
  ];
  const recent = Array.isArray(match.liveSurpriseHistory) ? match.liveSurpriseHistory : [];
  const recentAcrossMatches = Array.isArray(state.recentLiveSurpriseCategories)
    ? state.recentLiveSurpriseCategories
    : [];
  const eligible = surprises.filter(item =>
    !recent.includes(item.category) && !recentAcrossMatches.includes(item.category)
  );
  const pool = eligible.length ? eligible : surprises;
  const surprise = pool[randomInt(0, pool.length - 1)];
  match.liveSurpriseHistory = [...recent, surprise.category].slice(-6);
  state.recentLiveSurpriseCategories = [...recentAcrossMatches, surprise.category].slice(-4);
  match.log.unshift({
    text: `${formatMatchClock(match.clockSeconds)} — ${surprise.text}`,
    value: surprise.value
  });
  if (surprise.category === "RAKİP") {
    match.momentum = clamp((Number(match.momentum) || 0) - 2, -100, 100);
  } else if (surprise.category === "TARAFTAR") {
    match.confidence = clamp((Number(match.confidence) || 50) + 2, 0, 100);
  } else if (surprise.category === "HOCA") {
    match.tacticalReaction = "Beklenmedik hoca talimatı; önümüzdeki karar anında taktik etkili olacak.";
  }
  scheduleAutoSave();
}
function addLiveMatchCommentary(match) {
  const teamHasPossession = gameRandom() < clamp(0.5 + match.momentum / 200, 0.2, 0.8);
  const club = teamHasPossession ? teamLabel(currentClub()) : teamLabel(match.opponent);
  const teammateName = match.teammateName || "Takım arkadaşın";
  const eventPools = teamHasPossession
    ? [
      { category: "TAKIM", texts: [
        `${club} orta sahada pasla hücumu kuruyor.`,
        `${club} kanat değişikliğiyle rakip savunmayı açmaya çalışıyor.`,
        `${teammateName}, boş alana çıkan oyuncuyu işaret ediyor.`,
        `${club} topu kazanıp kısa paslarla rakip yarı sahaya ilerliyor.`,
        `${club} kontrolü koruyup tempo yükseltmeye hazırlanıyor.`,
        `${teammateName} geri pasla takımı güvenli biçimde çıkarıyor.`,
        `${club} rakibin hatasını fark edip hızlı hücuma kalkıyor.`,
        `${club} özgüvenli bir şekilde oyunu ileri taşıyor.`,
        `${teammateName} koşuyu devam ettirirken destek bekliyor.`,
        `${club} savunma arkasına yönelen pasla derinlik arıyor.`,
        `${club} iki çizgi arasında sabırlı pas bağlantıları kuruyor.`
      ] },
      { category: "TAKTİK", texts: [
        `${match.mentality === "attack" ? "Kanatlar aşırı hücum yükünde" : "Takım kademe mesafesini koruyor"}; ${teammateName} için orta saha destekliyor.`,
        `${teammateName}, hoca emrini beklerken savunma arkasını izliyor.`,
        "Dengeli kademe sürerken bekler arkaya katıldı.",
        `${teamLabel(currentClub())} savunma-orta saha çizgisini daraltıyor.`,
        "Takım top kaybında ilk anında baskıya hazırlanıyor."
      ] },
      { category: "OYUNCU", texts: [
        `${state.player.name} sahayı tarıyor ve en uygun pas açısını seçmeye çalışıyor.`,
        `${state.player.name} rakip markajından kurtulmak için tempo değiştiriyor.`,
        `${state.player.name} topu kontrol ederken ikinci savunmacıyı ve boş alanı izliyor.`,
        `${state.player.name} takım arkadaşıyla kısa bir işaretleşme yapıyor.`,
        `${state.player.name} enerji durumunu koruyarak doğru baskı anını bekliyor.`
      ] },
      { category: "TAKIM ARKADAŞI", texts: [
        `${teammateName} boş alana yöneldi.`,
        `${teammateName} elini açıp kısa pası işaret ediyor.`,
        `${teammateName} savunmanın arkasına hızla koşuyor.`,
        `${teammateName} verkaç için topunu geri bekliyor.`,
        `${teammateName} kanatta destek oluşturmak için genişliyor.`,
        `${teammateName} baskı altında ayağa pas gelmesini bekliyor.`,
        `${teammateName} çapraz koşuyla stoperin arasındaki alanı gösteriyor.`,
        `${teammateName} ceza sahasında şut alanı açmaya çalışıyor.`
      ] }
    ]
    : [
      { category: "RAKİP", texts: [
        `${club} sol kanattan yükseliyor.`,
        `${club} orta sahada pas arası yapıyor.`,
        `${club} savunma arkasına yönelen koşuyu deniyor.`,
        `${club} uzun pasla derinliği değiştirmeye çalışıyor.`,
        `${club} baskılı paslarla oyun kuruyor.`,
        `${club} sağ kanattan içeri kat ederek şut açısı arıyor.`,
        `${club} iki çizgi arasında sabırlı biçimde bekliyor.`,
        `${club} karşı presle topu geri kazanmak istiyor.`,
        `${club} kanat bekini geride bırakıp hızlı hücuma hazırlanıyor.`
      ] },
      { category: "TAKTİK", texts: [
        `${teamLabel(currentClub())} savunma hattını rakip hücuma göre yeniden ayarlıyor.`,
        "Orta saha kademe daralttı; rakibe pas seçenekleri kapatılıyor.",
        "Hücum hattı geriye çekildi, ikinci top için baskı kuruldu.",
        "Takım rakibin kanat kombinasyonunu kapatmak için yön değiştiriyor.",
        "Oyuncular rakip kontra için savunmaya dönüş pozisyonunda."
      ] },
      { category: "HOCA", texts: [
        "Teknik direktör kenardan kademe mesafesini düzeltmek istiyor.",
        "Hoca top kaybında hemen baskıya dönülmesini işaret ediyor.",
        "Kenar çizgisinde tempo düşürüp topu koruma talimatı veriliyor.",
        "Teknik ekip rakibin son bölgedeki boşluğunu gösteriyor.",
        "Hoca ileri baskıyı sürdürüp rakibin çıkışını kesmek istiyor."
      ] }
    ];
  match.liveCommentaryHistory = Array.isArray(match.liveCommentaryHistory) ? match.liveCommentaryHistory : [];
  const recentCommentaryTexts = [
    ...(Array.isArray(state.recentLiveCommentaryTexts) ? state.recentLiveCommentaryTexts : []),
    ...match.liveCommentaryHistory.slice(-12)
  ];
  const availablePools = eventPools.filter(pool =>
    !match.liveCommentaryHistory.slice(-8).includes(pool.category) &&
    pool.texts.some(text => !recentCommentaryTexts.includes(text))
  );
  const pool = (availablePools.length ? availablePools : eventPools)[randomInt(0, (availablePools.length ? availablePools.length : eventPools.length) - 1)];
  const availableTexts = pool.texts.filter(text => !recentCommentaryTexts.includes(text));
  const event = availableTexts.length ? availableTexts[randomInt(0, availableTexts.length - 1)] : pool.texts[randomInt(0, pool.texts.length - 1)];
  match.liveCommentaryHistory = [...match.liveCommentaryHistory, pool.category, event].slice(-24);
  state.recentLiveCommentaryTexts = [
    ...(Array.isArray(state.recentLiveCommentaryTexts) ? state.recentLiveCommentaryTexts : []),
    event
  ].slice(-24);
  match.log.unshift({
    text: `${formatMatchClock(match.clockSeconds)} — ${event}`,
    value: `${pool.category} · ${match.scoreFor}-${match.scoreAgainst}`
  });
}
function updateLiveMatchDisplay({ logChanged = false, scoreChanged = false, dynamicsChanged = false } = {}) {
  const match = state.match;
  if (!match || match.phase !== "live") return;
  const clock = formatMatchClock(match.clockSeconds);
  const clockElement = document.getElementById("live-match-clock");
  const commentaryClock = document.getElementById("live-commentary-clock");
  const scoreElement = document.getElementById("live-match-score");
  const feedElement = document.getElementById("live-match-feed");
  const dynamicsElement = document.getElementById("live-match-dynamics");
  if (clockElement) clockElement.textContent = clock;
  if (commentaryClock) commentaryClock.textContent = clock;
  if (scoreChanged && scoreElement) scoreElement.textContent = `${match.scoreFor} : ${match.scoreAgainst}`;
  if (logChanged && feedElement) feedElement.innerHTML = renderLiveMatchFeed(match);
  if (dynamicsChanged && dynamicsElement) dynamicsElement.outerHTML = renderMatchDynamics(match);
}
function stopMatchClock() {
  if (matchClockTimer === null) return;
  clearInterval(matchClockTimer);
  matchClockTimer = null;
}
function startMatchClock() {
  const match = state.match;
  if (!match || match.phase !== "live" || match.playMode === "simulate" ||
      match.highlight || match.pendingSubstitution || match.teamCommunication || matchClockTimer !== null) return;
  matchClockTimer = setInterval(tickMatchClock, MATCH_CLOCK_TICK_MS);
}
function synchronizeMatchClock() {
  const match = state.match;
  if (!match || match.phase !== "live" || match.playMode === "simulate" ||
      match.highlight || match.pendingSubstitution || match.teamCommunication) {
    stopMatchClock();
    return;
  }
  startMatchClock();
}
function tickMatchClock() {
  const match = state.match;
  if (!match || match.phase !== "live" || match.playMode === "simulate" ||
      match.highlight || match.pendingSubstitution || match.teamCommunication) {
    stopMatchClock();
    return;
  }
  const nextMoment = match.moments[match.momentIndex];
  const nextSecondOffset = match.momentSecondOffsets[match.momentIndex] || 0;
  const targetSeconds = Number.isFinite(nextMoment) ? nextMoment * 60 + nextSecondOffset : 90 * 60;
  const currentSeconds = Number.isFinite(match.clockSeconds) ? match.clockSeconds : match.minute * 60;
  const step = MATCH_CLOCK_SPEEDS[state.matchSpeed] || MATCH_CLOCK_SPEEDS.normal;
  const previousMinute = match.minute;
  const previousLogEntry = match.log[0];
  const previousScoreFor = match.scoreFor;
  const previousScoreAgainst = match.scoreAgainst;
  const previousMomentum = match.momentum;
  const previousConfidence = match.confidence;
  match.clockSeconds = Math.max(currentSeconds, Math.min(90 * 60, currentSeconds + step, targetSeconds));
  match.minute = Math.floor(match.clockSeconds / 60);
  match.second = match.clockSeconds % 60;
  applyTeamGoalsThroughMinute(match, match.minute);
  if (match.minute >= (Number(match.nextCommentaryMinute) || 90) && match.minute < 90) {
    addLiveMatchCommentary(match);
    addRareLiveMatchSurprise(match);
    match.nextCommentaryMinute = match.minute + randomInt(3, 5);
  }
  if (match.minute >= (Number(match.nextCommunicationMinute) || 90) && match.minute < 90 &&
      !match.highlight && !match.pendingSubstitution) {
    match.teamCommunication = createTeamCommunication(match);
    stopMatchClock();
    render();
    return;
  }
  if (match.minute > previousMinute) scheduleAutoSave();
  updateLiveMatchDisplay({
    logChanged: previousLogEntry !== match.log[0],
    scoreChanged: previousScoreFor !== match.scoreFor || previousScoreAgainst !== match.scoreAgainst,
    dynamicsChanged: previousMomentum !== match.momentum || previousConfidence !== match.confidence
  });
  if (match.clockSeconds >= targetSeconds && nextMoment !== undefined) {
    stopMatchClock();
    showNextMatchMoment();
    if (shouldAutoResolveMatchMoment(match)) resolveHighlight(bestSimulatedChoiceIndex(match));
    else render();
    return;
  }
  if (match.clockSeconds >= 90 * 60) {
    stopMatchClock();
    completeMatchTimeline();
  }
}
function continueMatchTimeline() {
  const match = state.match;
  if (!match || match.phase !== "live") return;
  if (match.playMode === "simulate") {
    showNextMatchMoment();
    if (!match.highlight) return;
    resolveHighlight(bestSimulatedChoiceIndex(match));
    return;
  }
  render();
}
function completeMatchTimeline() {
  const match = state.match;
  if (!match || match.phase !== "live") return;
  stopMatchClock();
  playMatchCue("whistle");
  const playedUntilMinute = match.sentOff && Number.isFinite(match.playerMinutes)
    ? clamp((Number(match.entryMinute) || 1) + match.playerMinutes - 1, 1, 90)
    : 90;
  const elapsedMinutes = Math.max(0, playedUntilMinute - match.lastEventMinute);
  state.stats.energy = clamp(state.stats.energy - elapsedMinutes * LeagueSimulation.matchEnergyDrainPerMinute({
    fatigue: state.stats.fatigue,
    resilience: state.stats.resilience,
    mentality: match.mentality
  }));
  state.stats.fatigue = clamp(state.stats.fatigue +
    elapsedMinutes * (match.mentality === "attack" ? 0.03 : 0.018));
  applyTeamGoalsThroughMinute(match, 90);
  match.lastEventMinute = Math.max(match.lastEventMinute, 90);
  match.minute = Math.max(match.minute, 90);
  match.second = 0;
  match.clockSeconds = 90 * 60;
  match.log.unshift({ text: "90:00 — Maç sona erdi", value: `${match.scoreFor}-${match.scoreAgainst}` });
  finishMatch();
}
function determineMatchAward(match) {
  if (match.goals >= 3) return "Hat-trick Kahramanı";
  if (match.riskChoices >= 2 && match.confidence >= 70) return "Maçın En Cesur Oyuncusu";
  if (match.assists >= 2) return "Pozisyon Üreten";
  if (["Sağ Bek", "Sol Bek", "Stoper", "Sağ Kanat Bek", "Sol Kanat Bek"].includes(state.position) &&
      match.scoreAgainst === 0 && match.tackles >= 3) return "Savunmanın Kahramanı";
  if (match.rating >= 8.5 || match.goals > 0 && match.rating >= 7.5) return "Maçın Oyuncusu";
  if (match.rating >= 8) return "Takımın En İyi Oyuncusu";
  return "Takımın Güvenilir Oyuncusu";
}
function matchDecisionTier(highlight, match = state.match) {
  const scenarioId = String(highlight.sourceId || highlight.id || "").toLowerCase();
  const minute = Number(highlight.minute) || Number(match?.minute) || 0;
  const scoreDifference = (Number(match?.scoreFor) || 0) - (Number(match?.scoreAgainst) || 0);
  const closeLateGame = minute >= 80 && Math.abs(scoreDifference) <= 1;
  const decisiveScenario = /penalty|dogso|goalline|last-(save|block)|final-attack|handball/.test(scenarioId);
  const decisiveCupMoment = match?.competition === "cup" && minute >= 75 && Math.abs(scoreDifference) <= 1;
  if (decisiveScenario || closeLateGame || decisiveCupMoment) return "critical";
  const contestedScenario = /counter|free-kick|one-on-one|turnover|marking|yellow|referee|rebound/.test(scenarioId);
  if (highlight.eventType === "teammate" || contestedScenario || (highlight.choices || []).length > 2 ||
      match?.derby && minute >= 70 && Math.abs(scoreDifference) <= 1) return "medium";
  return "short";
}
function matchDecisionTierLabel(tier) {
  return tier === "critical" ? "ÖZEL KARAR" : tier === "medium" ? "MAÇ KARARI" : "HIZLI KARAR";
}
function compactChoiceProbabilityLabel(choice, tier) {
  if (tier === "critical") return choiceProbabilityLabel(choice);
  const fullLabel = choiceProbabilityLabel(choice);
  if (fullLabel.startsWith("Hakem kararı")) return "Hakem kararı";
  return `${tier === "medium" ? "Karar" : "Başarı"} ≈ %${Math.round(calculateHighlightSuccessChance(choice) * 100)}`;
}
function withMatchDecisionTier(highlight, match) {
  return { ...highlight, decisionTier: matchDecisionTier(highlight, match) };
}
function buildHighlight(minute, energy, mentality) {
  const role = state.position === "Kaleci" ? "Kaleci" : POSITION_ROLES[state.position];
  const allRoleScenarios = MATCH_SCENARIOS[role] || MATCH_SCENARIOS["Hücum"];
  const match = state.match;
  const isTeammateMoment = match.currentMomentType === "teammate";
  const roleScenarios = allRoleScenarios.filter(scenario => Boolean(scenario.teamInteraction) === isTeammateMoment);
  if (match.pendingChain && Array.isArray(match.pendingChain.choices)) {
    const chainedScenario = match.pendingChain;
    match.pendingChain = null;
    rememberMatchScenario(chainedScenario);
    return withMatchDecisionTier({
      ...chainedScenario,
      minute,
      isChained: true,
      chainDepth: chainedScenario.chainDepth || 1,
      eventType: isTeammateMoment || chainedScenario.teamInteraction ? "teammate" : "critical",
      title: `${match.derby ? "Derbi tansiyonu · " : ""}${formatMatchScenario({ description: chainedScenario.title }, minute)}`,
      description: formatMatchScenario(chainedScenario, minute),
      choices: MatchData.contextualMatchChoices(chainedScenario.choices, match, role)
    }, match);
  }
  match.pendingChain = null;
  if (isTeammateMoment) {
    const scenario = drawMatchScenario(roleScenarios);
    const scenarioTitle = formatMatchScenario({ description: scenario.title }, minute);
    return withMatchDecisionTier({
      ...scenario,
      minute,
      eventType: "teammate",
      title: `${match.derby ? "Derbi tansiyonu · " : ""}${scenarioTitle}`,
      description: `${match.derby ? "Takım arkadaşlarınla iletişim kurup doğru koşuyu zamanla. " : ""}${formatMatchScenario(scenario, minute)}`,
      choices: MatchData.contextualMatchChoices(scenario.choices, match, role)
    }, match);
  }
  if (energy <= 40) {
    const scenario = drawMatchScenario(LOW_ENERGY_SCENARIOS, roleScenarios);
    const scenarioTitle = formatMatchScenario({ description: scenario.title }, minute);
    return withMatchDecisionTier({
      ...scenario,
      minute,
      eventType: "critical",
      title: `${match.derby ? "Derbi tansiyonu · " : ""}Yorgunluk · ${scenarioTitle}`,
      description: `${match.derby ? "Tribünler ve rakip baskısı gerildi. " : ""}${formatMatchScenario(scenario, minute)}`,
      choices: MatchData.contextualMatchChoices(scenario.choices, match, role)
    }, match);
  }
  const scenario = drawMatchScenario(roleScenarios);
  const scenarioTitle = formatMatchScenario({ description: scenario.title }, minute);
  const title = energy >= 75 ? `Enerji yüksek · ${scenarioTitle}` : scenarioTitle;
  return withMatchDecisionTier({
    id: scenario.id,
    sourceId: scenario.sourceId || scenario.id,
    minute,
    eventType: "critical",
    title: match.derby ? `Derbi tansiyonu · ${title}` : title,
    description: `${match.derby ? "Derbi atmosferinde yüksek tempo ve itiraz riski artıyor. " : ""}${formatMatchScenario(scenario, minute)}`,
    choices: MatchData.contextualMatchChoices(scenario.choices, match, role)
  }, match);
}
function rememberMatchScenario(scenario) {
  if (!scenario || typeof scenario.id !== "string") return;
  const sourceId = typeof scenario.sourceId === "string" ? scenario.sourceId : scenario.id;
  const match = state.match;
  if (match) {
    if (!Array.isArray(match.usedHighlightIds)) match.usedHighlightIds = [];
    if (!match.usedHighlightIds.includes(scenario.id)) match.usedHighlightIds.push(scenario.id);
    if (!Array.isArray(match.usedHighlightSourceIds)) match.usedHighlightSourceIds = [];
    if (!match.usedHighlightSourceIds.includes(sourceId)) match.usedHighlightSourceIds.push(sourceId);
  }
  const recentIds = Array.isArray(state.recentHighlightIds) ? state.recentHighlightIds : [];
  if (!recentIds.includes(scenario.id)) {
    state.recentHighlightIds = [...recentIds, scenario.id].slice(-MAX_RECENT_HIGHLIGHTS);
  }
  const recentSources = Array.isArray(state.recentHighlightSourceIds) ? state.recentHighlightSourceIds : [];
  state.recentHighlightSourceIds = [...recentSources, sourceId].slice(-8);
}
function formatMatchScenario(scenario, minute) {
  const match = state.match;
  const teamGap = (Number(match.teamStrength) || 60) - (Number(match.opponentStrength) || 60);
  const challenge = teamGap >= 12 ? "yönetilebilir" : teamGap <= -12 ? "yüksek" : "dengeli";
  const values = {
    minute,
    opponent: teamLabel(match.opponent),
    score: `${match.scoreFor}-${match.scoreAgainst}`,
    scoreFor: match.scoreFor,
    scoreAgainst: match.scoreAgainst,
    teammate: match.teammateName || "Takım arkadaşın",
    opponentPosition: match.opponentPosition || "savunmacı",
    teammatePosition: match.teammatePosition || "Forvet",
    player: state.player.name,
    challenge,
    teamChemistry: Math.round(Number(match.teamChemistry) || 0)
  };
  const templatePattern = /\{(minute|opponent|score|scoreFor|scoreAgainst|teammate|teammatePosition|opponentPosition|player|challenge|teamChemistry)\}/g;
  const hasTemplate = templatePattern.test(scenario.description);
  templatePattern.lastIndex = 0;
  const description = scenario.description.replace(templatePattern, (_, key) => String(values[key]));
  return hasTemplate ? description : scenario.description;
}
function drawMatchScenario(scenarios, fallbackScenarios = []) {
  const recent = Array.isArray(state.recentHighlightIds) ? state.recentHighlightIds : [];
  const used = state.match && Array.isArray(state.match.usedHighlightIds) ? state.match.usedHighlightIds : [];
  const usedSources = state.match && Array.isArray(state.match.usedHighlightSourceIds)
    ? state.match.usedHighlightSourceIds
    : [];
  const combined = [...scenarios, ...fallbackScenarios].filter((scenario, index, all) =>
    all.findIndex(candidate => candidate.id === scenario.id) === index);
  const eligible = combined.filter(scenario => !scenario.condition || scenario.condition(state.match, state));
  const candidates = eligible.length ? eligible : combined.filter(scenario => !scenario.condition);
  const unused = (candidates.length ? candidates : combined).filter(scenario => !used.includes(scenario.id));
  const recentSemanticIds = [
    ...(Array.isArray(state.recentHighlightSourceIds) ? state.recentHighlightSourceIds : []),
    ...(state.match?.decisionHistory || []).slice(-4).map(item => item.scenarioId)
  ];
  const unusedSources = unused.filter(scenario => !usedSources.includes(scenario.sourceId || scenario.id));
  const diverseSources = unusedSources.filter(scenario =>
    !recent.includes(scenario.id) && !recentSemanticIds.includes(scenario.sourceId || scenario.id)
  );
  const diverse = unused.filter(scenario =>
    !recent.includes(scenario.id) && !recentSemanticIds.includes(scenario.sourceId || scenario.id)
  );
  const available = unused.filter(scenario => !recent.includes(scenario.id));
  const pool = diverseSources.length
    ? diverseSources
    : unusedSources.length
      ? unusedSources
      : diverse.length
        ? diverse
        : available.length
          ? available
          : unused.length
            ? unused
            : candidates.length
              ? candidates
              : combined;
  const weights = pool.map(scenario => {
    const contextualWeight = typeof scenario.weight === "function"
      ? Number(scenario.weight(state.match, state))
      : Number(scenario.weight);
    const sourceId = scenario.sourceId || scenario.id;
    let dynamicWeight = Number.isFinite(contextualWeight) ? Math.max(0.1, contextualWeight) : 1;
    const attackingEvent = /forward|midfield|counter|cross|box|shot|attack|teammate/.test(sourceId);
    const defendingEvent = /defender|keeper|save|block|marking|tackle/.test(sourceId);
    if (state.mentality === "attack" && attackingEvent) dynamicWeight *= 1.15;
    if (state.mentality === "defend" && defendingEvent) dynamicWeight *= 1.15;
    if ((Number(state.match.teamStrength) || 60) < (Number(state.match.opponentStrength) || 60) && defendingEvent) dynamicWeight *= 1.12;
    if ((Number(state.match.playerRating) || 0) >= 75 && attackingEvent) dynamicWeight *= 1.1;
    if ((Number(state.stats.form) || 0) >= 80 && attackingEvent) dynamicWeight *= 1.08;
    if ((Number(state.stats.energy) || 0) < 35 && /support|hold|low-energy|defend/.test(sourceId)) dynamicWeight *= 1.15;
    if ((Number(state.coachTrust) || 0) < 40 && /safe|support|hold|defend/.test(sourceId)) dynamicWeight *= 1.1;
    if (state.match.opponentPosition === "Hücum" && defendingEvent) dynamicWeight *= 1.08;
    return dynamicWeight;
  });
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  let roll = gameRandom() * totalWeight;
  let selectedIndex = weights.findIndex(weight => (roll -= weight) < 0);
  if (selectedIndex < 0) selectedIndex = pool.length - 1;
  const scenario = pool[selectedIndex];
  rememberMatchScenario(scenario);
  return scenario;
}
function applyMatchDiscipline(effect, match) {
  const eventTime = `${formatMatchClock(match.clockSeconds)} —`;
  if (effect === "handball_natural") {
    match.log.unshift({ text: `${eventTime} Elle temas doğal kabul edildi`, value: "Hakem toleransı" });
    if (gameRandom() < 0.12) {
      match.scoreAgainst++;
      match.log.unshift({ text: `${eventTime} Serbest vuruş sonrası gol oldu`, value: "Serbest vuruş riski" });
    }
  } else if (effect === "handball_outside") {
    match.freeKicksAgainst = (match.freeKicksAgainst || 0) + 1;
    if (gameRandom() < 0.35) {
      match.scoreAgainst++;
      match.log.unshift({ text: `${eventTime} Serbest vuruştan gol oldu`, value: "Tehlikeli serbest vuruş" });
    }
    if (state.stats.mental < 45 && gameRandom() < 0.35) {
      registerYellowCard(match, match.highlight.minute, "Elle müdahale");
    } else {
      match.log.unshift({ text: `${eventTime} Elle müdahale`, value: "Serbest vuruş" });
    }
  } else if (effect === "handball_inside") {
    match.penaltiesAgainst = (match.penaltiesAgainst || 0) + 1;
    const converted = gameRandom() < AVERAGE_PENALTY_CONVERSION_RATE;
    if (converted) {
      match.scoreAgainst++;
      match.log.unshift({ text: `${eventTime} Penaltı golü`, value: "Ceza sahası elle müdahale" });
    } else {
      match.log.unshift({ text: `${eventTime} Penaltı kurtarıldı`, value: "Ceza sahası elle müdahale" });
    }
  } else if (effect === "dogso_outside") {
    state.suspensionMatches = Math.max(state.suspensionMatches, 1);
    match.sentOff = true;
    match.log.unshift({ text: `${eventTime} DOGSO: gol fırsatı kesin önlendi`, value: "Sert faul · kırmızı kart" });
  } else if (effect === "dogso_inside_yellow") {
    match.penaltiesAgainst = (match.penaltiesAgainst || 0) + 1;
    registerYellowCard(match, match.highlight.minute, "DOGSO müdahalesi");
    const converted = gameRandom() < AVERAGE_PENALTY_CONVERSION_RATE;
    if (converted) match.scoreAgainst++;
    match.log.unshift({ text: `${eventTime} Penaltı${converted ? " golü" : " kurtarıldı"} · sarı kart`, value: "Topa odaklı müdahale" });
  } else if (effect === "dogso_inside_red") {
    match.penaltiesAgainst = (match.penaltiesAgainst || 0) + 1;
    state.suspensionMatches = Math.max(state.suspensionMatches, 1);
    match.sentOff = true;
    const converted = gameRandom() < AVERAGE_PENALTY_CONVERSION_RATE;
    if (converted) match.scoreAgainst++;
    match.log.unshift({ text: `${eventTime} Penaltı${converted ? " golü" : " kurtarıldı"} · kırmızı kart`, value: "Kasıtlı faul" });
  }
  const trustPenalty = ["dogso_outside", "dogso_inside_red"].includes(effect) ? 5 :
    effect === "dogso_inside_yellow" || effect === "handball_inside" ? 3 :
    effect === "handball_outside" ? 2 : 0;
  if (trustPenalty) adjustMatchCoachTrust(match, -trustPenalty);
  state.stats.stress = clamp(state.stats.stress + (effect.includes("red") ? 5 : 2));
  match.discipline = { effect, minute: match.highlight.minute };
}
function registerYellowCard(match, minute, reason) {
  const eventTime = Number.isFinite(match.clockSeconds)
    ? `${formatMatchClock(match.clockSeconds)} —`
    : `${minute}′ —`;
  match.yellowCardsThisMatch = (Number(match.yellowCardsThisMatch) || 0) + 1;
  state.yellowCards = (Number(state.yellowCards) || 0) + 1;
  state.yellowCardsCareer = (Number(state.yellowCardsCareer) || 0) + 1;
  if (match.yellowCardsThisMatch >= 2) {
    state.suspensionMatches = Math.max(state.suspensionMatches, 1);
    match.sentOff = true;
    match.log.unshift({ text: `${eventTime} İkinci sarı kart: kırmızı kart`, value: `${reason} · bir maç ceza` });
    return;
  }
  if (state.yellowCards >= 5) {
    state.suspensionMatches = Math.max(state.suspensionMatches, 1);
    state.yellowCards = 0;
    match.log.unshift({ text: `${eventTime} Sarı kart · 5. kart cezası`, value: `${reason} · bir maç ceza` });
    return;
  }
  match.log.unshift({ text: `${eventTime} Sarı kart`, value: reason });
}
function applyMatchActionEnergyCost(match, choice) {
  const energyCost = LeagueSimulation.matchActionEnergyCost(choice.effect, {
    fatigue: state.stats.fatigue,
    resilience: state.stats.resilience,
    passType: choice.passType
  });
  state.stats.energy = clamp(state.stats.energy - energyCost);
  match.playerEnergy = state.stats.energy;
}
function resolveHighlight(index) {
  const match = state.match;
  if (!match || !match.highlight) return;
  const choice = match.highlight.choices[index];
  if (!choice) return;
  match.lastDecisionResult = null;
  const eventTime = `${formatMatchClock(match.clockSeconds)} —`;
  const success = gameRandom() < calculateHighlightSuccessChance(choice, match);
  const captainHighTempo = state.start === "broken-captain" &&
    (match.highlight.minute >= 70 || choice.effect === "tackle");
  const effect = choice.effect;
  const scenarioId = matchScenarioId(match.highlight);
  const decisionTier = match.highlight.decisionTier || matchDecisionTier(match.highlight, match);
  const role = state.position === "Kaleci" ? "Kaleci" : POSITION_ROLES[state.position] || "Hücum";
  if (scenarioId === "defender-injury-warning") {
    match.injuryRisk = clamp((Number(match.injuryRisk) || 0) + 0.04 + (Number(choice.injuryRiskDelta) || 0), 0, 0.18);
  }
  if (choice.teamReaction) {
    const teammate = state.teammates?.find(item => item.name === match.teammateName) || state.teammates?.[0];
    if (choice.teamReaction === "support") {
      if (teammate) teammate.bond = clamp((Number(teammate.bond) || 55) + 2);
      state.stats.chem = clamp(state.stats.chem + 1);
      state.stats.morale = clamp(state.stats.morale + 1);
    } else if (choice.teamReaction === "criticize") {
      if (teammate) teammate.bond = clamp((Number(teammate.bond) || 55) - 2);
      state.stats.chem = clamp(state.stats.chem - 1);
      state.stats.stress = clamp(state.stats.stress + 1);
    }
  }
  if (effect === "pass") {
    match.teamChemistry = clamp((Number(match.teamChemistry) || 55) + (success ? 1 : -1));
  }
  const shotEffect = ["power", "panenka", "finish"].includes(effect);
  if (effect === "pass") incrementMatchStat(match, "passesAttempted");
  if (shotEffect) incrementMatchStat(match, "shots");
  if (effect === "dribble") incrementMatchStat(match, "dribblesAttempted");
  if (effect === "tackle") incrementMatchStat(match, "tacklesAttempted");
  if (["dribble", "power", "panenka", "tackle"].includes(effect)) {
    match.riskChoices = (match.riskChoices || 0) + 1;
  }
  const opponentAdapted = recordOpponentMemory(match, effect);
  if (opponentAdapted) {
    match.log.unshift({
      text: `${formatMatchClock(match.clockSeconds)} — Rakip savunma ${effect === "pass" ? "pas bağlantını" : effect === "dribble" ? "çalışını" : "hareketini"} okumaya başladı.`,
      value: "Rakip adaptasyonu"
    });
  }
  const defensiveEffect = ["block", "tackle", "save", "sweep"].includes(effect) ? effect : "defend";
  const goalsBefore = match.goals;
  const scoreForBefore = match.scoreFor;
  const scoreAgainstBefore = match.scoreAgainst;
  if (scenarioId === "midfield-referee" && !match.midfieldRefereeCardApplied) {
    match.midfieldRefereeCardApplied = true;
    registerYellowCard(match, match.highlight.minute, "Hakem itirazı");
  }
  if (["handball_natural", "handball_outside", "handball_inside", "dogso_outside", "dogso_inside_yellow", "dogso_inside_red"].includes(effect)) {
    applyMatchDiscipline(effect, match);
    updateLiveMatchDynamics(match, false, Math.max(0, match.scoreFor - scoreForBefore), Math.max(0, match.scoreAgainst - scoreAgainstBefore), match.highlight.minute, match.clockSeconds);
    state.stats.morale = clamp(state.stats.morale - 1);
    const resolvedMinute = match.highlight.minute;
    match.highlight = null;
    match.lastEventMinute = resolvedMinute;
    if (match.sentOff) {
      match.playerMinutes = Math.max(0, resolvedMinute - match.entryMinute + 1);
      completeMatchTimeline();
      return;
    }
    match.momentIndex++;
    if (match.momentIndex < match.moments.length) {
      continueMatchTimeline();
      return;
    }
    completeMatchTimeline();
    return;
  }
  applyMatchActionEnergyCost(match, choice);
  if (success) {
    if (effect === "tackle") incrementMatchStat(match, "tackles");
    if (effect === "block") {
      incrementMatchStat(match, "blocks");
      incrementMatchStat(match, "interceptions");
    }
    if (state.position === "Kaleci" && ["save", "sweep"].includes(effect)) incrementMatchStat(match, "saves");
    if (captainHighTempo) {
      state.storyTraits.injuryConfidence = clamp((state.storyTraits.injuryConfidence || 0) + 1, -5, 5);
      state.stats.mental = clamp(state.stats.mental + 1);
    }
    if (shotEffect) {
      const minute = match.highlight.minute;
      const canScore = match.scoreFor < 6 && match.goals < 6 && !match.goalMinutes.includes(minute);
      if (canScore && gameRandom() < criticalScoringChance(effect, match, choice)) {
        if (!replaceScheduledTeamGoalWithPlayerGoal(match, minute)) match.scoreFor++;
        match.goals++;
        match.goalMinutes.push(minute);
        incrementMatchStat(match, "shotsOnTarget");
        playMatchCue("goal");
        match.log.unshift({ text: `${eventTime} ${effect === "panenka" ? "Panenka! " : ""}${state.player.name} golü buldu`, value: `Takım golü · ${match.scoreFor}-${match.scoreAgainst}` });
        match.lastDecisionResult = effect === "panenka" ? "Panenka — GOOOOL!" : "Gol!";
      } else {
        const onTarget = gameRandom() < 0.45;
        if (onTarget) incrementMatchStat(match, "shotsOnTarget");
        const result = onTarget ? "Kaleci şutu kurtardı" : "Şut auta gitti";
        match.log.unshift({ text: `${eventTime} ${result}`, value: "Gol olmadı" });
        match.lastDecisionResult = result;
      }
    } else if (effect === "pass") {
      incrementMatchStat(match, "passesCompleted");
      const minute = match.highlight.minute;
      if (match.scoreFor < 6 && match.assists < 6 && gameRandom() < criticalScoringChance(effect, match, choice) && !match.assistMinutes.includes(minute)) {
        const pendingTeamGoal = match.teamScoreFor > 0;
        if (!pendingTeamGoal) {
          match.scoreFor++;
          playMatchCue("goal");
        }
        match.assists++;
        incrementMatchStat(match, "keyPasses");
        match.assistMinutes.push(minute);
        const assistText = pendingTeamGoal
          ? `${eventTime} Asist`
          : `${eventTime} Takım arkadaşın pasın ardından golü buldu`;
        match.log.unshift({ text: assistText, value: `${match.scoreFor}-${match.scoreAgainst} · asist` });
        match.lastDecisionResult = pendingTeamGoal ? "Asist!" : "Gol pası!";
      } else {
        match.log.unshift({ text: `${eventTime} Pas arkadaşına ulaştı ancak gol çıkmadı`, value: "Asist olmadı" });
        match.lastDecisionResult = "Pas ulaştı";
      }
    } else if (effect === "dribble") {
      incrementMatchStat(match, "dribblesCompleted");
      const dribbleOutcomes = [
        "Rakibi geçtin, önünde boş alan açıldı",
        "Savunmacıyı eksilttin, takım arkadaşın koşuya başladı",
        "Çalımın tuttu; ceza alanına yaklaşma fırsatı buldun",
        "İlk rakibi geçtin, ikinci savunmacı üzerine geliyor"
      ];
      const outcome = dribbleOutcomes[randomInt(0, dribbleOutcomes.length - 1)];
      match.log.unshift({ text: `${eventTime} ${outcome}`, value: "Çalım başarılı" });
      match.lastDecisionResult = outcome;
    } else if (effect === "hold") {
      match.log.unshift({ text: `${eventTime} Oyun soğutuldu`, value: "Topa sahip olma" });
    } else if (match.highlight && ["keeper-penalty", "keeper-last-save", "keeper-rebound", "keeper-corner-rebound", "defender-goalline"].includes(scenarioId)) {
      match.lastDecisionResult = "Kaleci çizgiyi kurtardı";
      if (state.position !== "Kaleci" && ["keeper-penalty", "keeper-last-save", "keeper-rebound", "keeper-corner-rebound"].includes(scenarioId)) incrementMatchStat(match, "saves");
      if (scenarioId === "keeper-penalty") match.penaltiesSaved = (match.penaltiesSaved || 0) + 1;
      match.log.unshift({ text: `${eventTime} Kritik çizgi kurtarışı`, value: "Tehlike önlendi" });
    } else {
      match.log.unshift({ text: `${eventTime} Savunma başarılı`, value: "Şut engellendi" });
    }
    state.stats.morale = clamp(state.stats.morale + 2);
  } else {
    if (effect === "pass") incrementMatchStat(match, "passesFailed");
    if (effect === "dribble") incrementMatchStat(match, "dribblesFailed");
    if (effect === "tackle") incrementMatchStat(match, "tacklesFailed");
    if (captainHighTempo) {
      state.storyTraits.injuryConfidence = clamp((state.storyTraits.injuryConfidence || 0) - 1, -5, 5);
      state.stats.stress = clamp(state.stats.stress + 1);
    }
    if (["power", "panenka", "finish"].includes(effect)) {
      const missOutcomes = ["Şut üstten auta gitti", "Stoper son anda araya girdi", "Kaleci topu kontrol etti", "Top direğin yanından çıktı"];
      const missText = missOutcomes[randomInt(0, missOutcomes.length - 1)];
      match.log.unshift({ text: `${eventTime} ${missText}`, value: "Bir sonraki pozisyon" });
      match.lastDecisionResult = missText.includes("Kaleci") ? "Kaleci kurtardı" : missText.includes("direğ") ? "Direkten döndü" : "Direk!";
    }
    else if (effect === "pass") {
      if (gameRandom() < criticalConcessionChance(effect)) {
        match.scoreAgainst++;
        match.log.unshift({ text: `${eventTime} Araya giren pasla rakip kontra golü buldu`, value: "Savunma hatası" });
      } else {
        match.log.unshift({ text: `${eventTime} Pas araya girdi`, value: "Hücum sona erdi" });
      }
    }
    else if (effect === "hold") match.log.unshift({ text: `${eventTime} Top kaybı`, value: "Rakip baskısı" });
    else if (match.highlight && scenarioId === "keeper-penalty") {
      match.scoreAgainst++;
      match.lastDecisionResult = "Gol!";
      match.log.unshift({ text: `${eventTime} Rakip penaltıyı gole çevirdi`, value: "Kaleci kurtaramadı" });
    }
    else if (match.highlight && ["keeper-last-save", "keeper-rebound", "keeper-corner-rebound"].includes(scenarioId)) {
      const saveMiss = 0.68;
      if (gameRandom() < saveMiss) {
        match.scoreAgainst++;
        match.lastDecisionResult = "Gol!";
        match.log.unshift({ text: `${eventTime} Rakip golü buldu`, value: "Kaleci kurtaramadı" });
      } else {
        match.lastDecisionResult = "Kaleci kurtardı";
        match.log.unshift({ text: `${eventTime} Kritik kurtarış`, value: "Çizgide kaldı" });
      }
    }
    else if (match.highlight && scenarioId === "defender-goalline") {
      match.scoreAgainst++;
      match.lastDecisionResult = "Gol!";
      match.log.unshift({ text: `${eventTime} Top çizgiden geçti`, value: "Gol kaçırıldı" });
    }
    else if (gameRandom() < criticalConcessionChance(defensiveEffect)) {
      match.scoreAgainst++;
      match.log.unshift({ text: `${eventTime} Rakip golü buldu`, value: "Savunma baskısı" });
    }     else if (effect === "dribble") {
      const turnoverOutcomes = [
        "Çalım denemen başarısız oldu; rakip topu kazandı",
        "Rakip ayağını uzattı ve topu senden aldı",
        "İkinci savunmacı araya girdi, top rakipte kaldı",
        "Topu fazla açtın; rakip kontra için dönüyor"
      ];
      const outcome = turnoverOutcomes[randomInt(0, turnoverOutcomes.length - 1)];
      match.lastDecisionResult = outcome;
      match.log.unshift({ text: `${eventTime} ${outcome}`, value: "Rakip atağı önlendi" });
    }
    else match.log.unshift({ text: `${eventTime} Rakip atağında şut savuşturuldu`, value: "Gol olmadı" });
    state.stats.stress = clamp(state.stats.stress + (match.derby ? 5 : 3));
  }
  const goalScored = match.goals > goalsBefore;
  updateLiveMatchDynamics(match, success,
    Math.max(0, match.scoreFor - scoreForBefore),
    Math.max(0, match.scoreAgainst - scoreAgainstBefore),
    match.highlight.minute,
    match.clockSeconds);
  const decisionTrustChange = goalScored ? (effect === "pass" ? 3 : 2) :
    success ? (effect === "pass" ? 2 : 1) : (effect === "pass" ? -2 : -1);
  const trustImpact = decisionTier === "critical" ? 1.5 : decisionTier === "medium" ? 1 : 0.75;
  adjustMatchCoachTrust(match, Math.round(decisionTrustChange * trustImpact));
  const wasTeammateInteraction = match.highlight.eventType === "teammate";
  const teammateResponse = recordTeammateInteraction(match, choice, success);
  normalizeMatchStatistics(match);
  if (state.returnFear) state.stats.mental = clamp(state.stats.mental + 1);
  recordDecision("Maç", match.highlight.title, choice.title, teamLabel(match.opponent), match.lastDecisionResult);
  const resolvedMinute = match.highlight.minute;
  const wasChained = Boolean(match.highlight.isChained);
  match.decisionHistory = Array.isArray(match.decisionHistory) ? match.decisionHistory : [];
  match.decisionHistory.push({
    scenarioId,
    effect,
    decisionTier,
    success,
    passType: choice.passType || null,
    teammateResponse,
    result: match.lastDecisionResult || (success ? "Başarılı karar" : "Başarısız karar"),
    minute: resolvedMinute
  });
  match.decisionHistory = match.decisionHistory.slice(-8);
  match.pendingChain = MatchData.createMatchFollowUp(effect, success, role, {
    scenarioId,
    chainDepth: Number(match.highlight.chainDepth) || 0,
    result: match.lastDecisionResult || "",
    goalScored,
    teammateInteraction: wasTeammateInteraction,
    teammateResponse,
    passType: choice.passType,
    teamChemistry: Number(match.teamChemistry) || 0,
    teammateName: match.teammateName || "Takım arkadaşın",
    minute: resolvedMinute,
    scoreFor: match.scoreFor,
    scoreAgainst: match.scoreAgainst
  });
  match.highlight = null;
  match.lastEventMinute = resolvedMinute;
  if (!wasChained) match.momentIndex++;
  if (match.pendingChain) {
    match.minute = resolvedMinute;
    match.highlight = buildHighlight(resolvedMinute, state.stats.energy, match.mentality);
    if (match.playMode === "simulate") resolveHighlight(bestSimulatedChoiceIndex(match));
    else render();
    return;
  }
  if (match.momentIndex < match.moments.length) {
    continueMatchTimeline();
    return;
  }
  completeMatchTimeline();
}
function applyLeagueFame(match, won) {
  const prestige = leaguePrestigeProfile();
  let fameChange = won ? 2.2 : match.scoreFor === match.scoreAgainst ? 0.8 : -1.2;
  if (match.rating >= 8) fameChange += 2.4;
  else if (match.rating >= 7) fameChange += 0.8;
  else if (match.rating < 6) fameChange -= 1.6;
  fameChange += match.goals * 0.75 + match.assists * 0.45;
  if (fameChange >= 0) fameChange *= prestige.fameGain;
  else fameChange *= prestige.fameLoss;
  if (match.derby) fameChange *= 1.18;
  state.stats.fame = clamp(state.stats.fame + fameChange, 0, prestige.fameCap);
  const followerGain = Math.round((5 + match.goals * 8 + match.assists * 5) * (0.55 + prestige.level * 0.18));
  state.mediaFollowers = Math.max(0, state.mediaFollowers + followerGain);
  return fameChange;
}
function createPostMatchPressConference(match, roll = gameRandom()) {
  if ((!match.derby && state.leagueKind !== "europe" && state.careerStage !== "international") || roll >= 0.12) return null;
  if (roll < 0.006) {
    return {
      prompt: "Tartışmalı bir VAR kararı maçın önüne geçti. Muhabirler hakem kararını soruyor:",
      choices: [
        { id: "referee", title: "Hakem emeğimizi çaldı", description: "Taraftar desteği artabilir; yönetim ve hoca eleştirebilir.", fans: 4, coach: -3, president: -4 },
        { id: "opponent", title: "Hakem de insan, hata yapabilir", description: "Diplomatik açıklama · yönetim ve hoca takdiri.", fans: -1, coach: 3, president: 3 }
      ]
    };
  }
  return {
    prompt: `${match.derby ? "Derbi" : "Avrupa maçı"} sonrası muhabirler soruyor: ${match.rating >= 7 ? "Bu performansı nasıl değerlendiriyorsun?" : "Sonuç ve oyun hakkında ne söylemek istersin?"}`,
    choices: [
      { id: "referee", title: "Hakem hatalıydı", description: "Taraftar desteği artabilir; yönetim ve hoca eleştirebilir.", fans: 5, coach: -6, president: -7 },
      { id: "opponent", title: "Rakip bizden iyiydi", description: "Sportmen açıklama · hoca ve başkanın takdirini kazan.", fans: 2, coach: 5, president: 5 },
      { id: "title", title: "Şampiyonluk bizim olacak", description: "İddialı çıkış · taraftarın heyecanı ve beklenti yükselir.", fans: 7, coach: 1, president: 2 }
    ]
  };
}
function updateArchetypeMilestones(match) {
  const traits = state.storyTraits;
  const milestones = traits.archetypeMilestones || (traits.archetypeMilestones = []);
  const unlockPotential = amount => {
    traits.potentialCap = Math.min(traits.potential || 90, (traits.potentialCap || 0) + amount);
    traits.recoveryPhase = traits.potentialCap >= traits.potential
      ? "Dönüş tamamlandı · potansiyel kilidi açıldı"
      : `Kademeli dönüş · potansiyel tavanı ${traits.potentialCap}`;
  };
  if (state.start === "broken-captain") {
    const playedMinutes = Number.isFinite(match.minutesPlayed)
      ? match.minutesPlayed
      : match.playerEntered ? Math.max(0, 90 - (Number(match.entryMinute) || 1) + 1) : 0;
    if (playedMinutes >= 89 && !milestones.includes("captain-90")) {
      milestones.push("captain-90");
      unlockPotential(5);
      state.stats.morale = clamp(state.stats.morale + 8);
      state.stats.mental = clamp(state.stats.mental + 3);
      state.coachTrust = clamp(state.coachTrust + 5);
      addNews("Kırık Kaptan 90 dakikayı tamamladı", `${state.player.name}, 14 aylık tedavi sürecinin ardından ilk kez tam maç ritmini yakaladı. Sağlık ekibi yükü yine de yakından izleyecek.`, "Kişisel Dosya", "captain-first-90");
    }
    if ((match.goals > 0 || match.assists > 0) && !milestones.includes("captain-impact")) {
      milestones.push("captain-impact");
      unlockPotential(5);
      state.stats.morale = clamp(state.stats.morale + 7);
      traits.injuryConfidence = clamp((traits.injuryConfidence || 0) + 2, -10, 10);
      state.fanLove = clamp(state.fanLove + 5);
      addNews("Kırık Kaptan kritik anda sahne aldı", `${state.player.name}, dönüş yolculuğunda ilk gol veya asist katkısını yaptı. Tribündeki şüphe yerini temkinli umuda bırakıyor.`, "Kişisel Dosya", "captain-first-impact");
    }
    if (match.rating >= 8.5 && !milestones.includes("captain-breakthrough")) {
      milestones.push("captain-breakthrough");
      unlockPotential(6);
      traits.injuryConfidence = clamp((traits.injuryConfidence || 0) + 2, -10, 10);
      state.coachTrust = clamp(state.coachTrust + 4);
      addNews("Kendi hikâyesini yeniden yazıyor", `${state.player.name}, yüksek tempoda gösterdiği soğukkanlı oyunla dönüş sürecinde kritik bir eşiği geçti.`, "Kişisel Dosya", "captain-breakthrough");
    }
  } else if (state.start === "lower-league-warrior") {
    traits.strongPerformances = match.rating >= 7.3 ? (traits.strongPerformances || 0) + 1 : 0;
    traits.transferReadiness = clamp((Number(traits.transferReadiness) || 0) + (match.rating >= 7.3 ? 1 : -0.5), 0, 10);
    if (traits.strongPerformances >= 3 && traits.potentialCap < traits.potential) {
      traits.potentialCap = Math.min(traits.potential, traits.potentialCap + 5);
      traits.strongPerformances = 0;
      addNews("Alt ligden üst basamağa göz kırpıyor", `${state.player.name} üst üste iyi performanslarıyla TFF 1. Lig kulüplerinin scout raporlarına girdi.`, "Transfer Kulisi", `warrior-scout-${state.matches}`);
    }
  }
}
function calculateMatchRating(match, minutesPlayed) {
  const positionModifier = POSITION_ROLES[state.position] === "Hücum" ? match.goals * 0.06 :
    POSITION_ROLES[state.position] === "Defans" ? (match.scoreAgainst === 0 ? 0.12 : 0) :
    state.position === "Kaleci" ? (match.scoreAgainst === 0 ? 0.2 : 0) : 0;
  const playingFraction = clamp(minutesPlayed / 90, 0, 1);
  const fatigueModifier = Math.min(0.9, state.stats.fatigue / 130) * playingFraction;
  const minutesRatingModifier = playingFraction < 0.35 ? -0.3 : playingFraction < 0.75 ? -0.12 : 0;
  const resultModifier = match.scoreFor > match.scoreAgainst ? 0.3 : match.scoreFor === match.scoreAgainst ? 0.12 : -0.2;
  const formModifier = (state.stats.form - 72) / 50;
  const equippedBoot = state.equipped.boot ? getItem(state.equipped.boot) : null;
  const equipmentBonus = equippedBoot ? equippedBoot.bonus * 0.012 : 0;
  const supportRatingBonus = equippedSupportBonus() * 0.005;
  const mentalityRating = (match.mentality === "attack" ? 0.08 : match.mentality === "defend" ? 0.04 : match.mentality === "controlled" ? 0.03 : 0) +
    (match.derby && state.activePerk === "pressure" ? 0.15 : 0);
  const actionRatingModifier = LeagueSimulation.matchActionRatingModifier(match, state.position);
  const rating = Math.max(4.5, Math.min(10,
    6.2 + positionModifier + resultModifier - fatigueModifier + minutesRatingModifier +
    formModifier + equipmentBonus + supportRatingBonus + mentalityRating + actionRatingModifier +
    gameRandom() * 0.55 + match.goals * 0.6 + match.assists * 0.3
  ));
  return Number(rating.toFixed(1));
}
function updateRecentForm(matchRating) {
  if (!Number.isFinite(matchRating)) return 0;
  const previousRatings = Array.isArray(state.recentMatchRatings)
    ? state.recentMatchRatings.filter(rating => Number.isFinite(rating) && rating >= 4.5 && rating <= 10)
    : [];
  state.recentMatchRatings = [...previousRatings, clamp(matchRating, 4.5, 10)].slice(-5);
  const weightedTotal = state.recentMatchRatings.reduce((total, rating, index) =>
    total + rating * (index + 1), 0);
  const totalWeight = state.recentMatchRatings.length * (state.recentMatchRatings.length + 1) / 2;
  const weightedAverage = weightedTotal / totalWeight;
  const formChange = clamp((weightedAverage - 6.5) * 0.75, -1.5, 1.5);
  state.stats.form = clamp(state.stats.form + formChange);
  return formChange;
}
function finishMatch() {
  const match = state.match;
  if (!match || match.phase !== "live") return;
  stopMatchClock();
  applyTeamGoalsThroughMinute(match, 90);
  normalizeMatchStatistics(match);
  match.scoreFor = Math.max(0, Number.isFinite(match.scoreFor) ? Math.floor(match.scoreFor) : 0);
  match.scoreAgainst = Math.max(0, Number.isFinite(match.scoreAgainst) ? Math.floor(match.scoreAgainst) : 0);
  match.minute = Math.max(match.minute, 90);
  const minutesPlayed = Number.isFinite(match.playerMinutes)
    ? match.playerMinutes
    : match.playerEntered ? Math.max(0, 90 - (match.entryMinute || 1) + 1) : 0;
  const playingFraction = clamp(minutesPlayed / 90, 0, 1);
  match.minutesPlayed = minutesPlayed;
  const equippedBoot = state.equipped.boot ? getItem(state.equipped.boot) : null;
  match.rating = calculateMatchRating(match, minutesPlayed);
  match.award = determineMatchAward(match);
  state.matchAwards = Array.isArray(state.matchAwards) ? state.matchAwards : [];
  state.matchAwards.unshift({
    title: match.award,
    season: state.season,
    week: state.week,
    opponent: teamLabel(match.opponent),
    rating: match.rating,
    goals: match.goals,
    assists: match.assists
  });
  state.matchAwards = state.matchAwards.slice(0, 100);
  match.phase = "final";
  if (!state.injury && Number(match.injuryRisk) > 0 && gameRandom() < match.injuryRisk) applyInjury(true);
  evaluateCareerBreakpoints();
  match.highlight = null;
  state.matches++;
  state.stageMatches++;
  if (state.pro) state.proMatches++;
  if (state.matches >= 100) unlockAchievement("hundred-matches");
  if (match.goals > 0) unlockAchievement("first-goal");
  if (match.derby && match.goals >= 3) unlockAchievement("derby-hattrick");
  const won = match.scoreFor > match.scoreAgainst;
  state.lastResult = `${match.scoreFor}–${match.scoreAgainst} · ${won ? "Galibiyet" : match.scoreFor === match.scoreAgainst ? "Beraberlik" : "Mağlubiyet"}`;
  if (state.careerRival) {
    const rivalMatchChance = gameRandom();
    const rivalGoals = rivalMatchChance < 0.18 ? 2 : rivalMatchChance < 0.58 ? 1 : 0;
    const rivalAssists = gameRandom() < 0.35 ? 1 : 0;
    state.careerRival.seasonMatches = (Number(state.careerRival.seasonMatches) || 0) + 1;
    state.careerRival.seasonGoals = (Number(state.careerRival.seasonGoals) || 0) + rivalGoals;
    state.careerRival.seasonAssists = (Number(state.careerRival.seasonAssists) || 0) + rivalAssists;
    state.careerRival.rating = clamp(state.careerRival.rating + (rivalGoals ? 0.15 : -0.05), 50, 99);
    if (teamBaseName(match.opponent) === teamBaseName(state.careerRival.club) ||
        state.careerRival.club === match.opponent) {
      state.careerRival.encounters = (Number(state.careerRival.encounters) || 0) + 1;
      state.careerRival.playerWins = (Number(state.careerRival.playerWins) || 0) + (won ? 1 : 0);
      state.careerRival.rivalWins = (Number(state.careerRival.rivalWins) || 0) + (won ? 0 : match.scoreFor === match.scoreAgainst ? 0 : 1);
      state.stats.morale = clamp(state.stats.morale + (won ? 5 : match.scoreFor === match.scoreAgainst ? 1 : -6));
      state.stats.fame = clamp(state.stats.fame + (won ? 3 : -1));
      addNews("Özel maç: rakibinle karşılaşma",
        `${state.careerRival.name} ile aynı yaşta ve mevkiideki rakibin ${teamLabel(match.opponent)} formasıyla sahada. Maç ${state.lastResult}.`,
        "Kişisel Dosya");
    }
  }
  state.goals += match.goals;
  state.assists += match.assists;
  applyCareerMatchEffects(match, won);
  updateCareerScenarioFromMatch(match);
  state.ratingTotal += match.rating;
  state.seasonStats.matches++;
  state.seasonStats.goals += match.goals;
  state.seasonStats.assists += match.assists;
  state.seasonStats.ratingTotal += match.rating;
  state.seasonStats.minutes = (Number(state.seasonStats.minutes) || 0) + (Number(match.minutesPlayed) || 0);
  state.seasonStats.yellowCards = (Number(state.seasonStats.yellowCards) || 0) + (Number(match.yellowCardsThisMatch) || 0);
  state.seasonStats.bestRating = Math.max(Number(state.seasonStats.bestRating) || 0, Number(match.rating) || 0);
  state.seasonStats.worstRating = state.seasonStats.worstRating
    ? Math.min(Number(state.seasonStats.worstRating) || 10, Number(match.rating) || 10)
    : Number(match.rating) || 10;
  if (state.position === "Kaleci") {
    state.seasonStats.saves = (Number(state.seasonStats.saves) || 0) + (Number(match.saves) || 0);
    state.seasonStats.penaltiesSaved = (Number(state.seasonStats.penaltiesSaved) || 0) + (Number(match.penaltiesSaved) || 0);
  }
  if (["Kaleci", "Sağ Bek", "Sol Bek", "Stoper", "Sağ Kanat Bek", "Sol Kanat Bek"].includes(state.position) &&
      match.scoreAgainst === 0) {
    state.seasonStats.cleanSheets = (Number(state.seasonStats.cleanSheets) || 0) + 1;
  }
  if (["Sağ Bek", "Sol Bek", "Stoper", "Sağ Kanat Bek", "Sol Kanat Bek"].includes(state.position)) {
    state.seasonStats.tackles = (Number(state.seasonStats.tackles) || 0) + (Number(match.tackles) || 0);
  }
  state.stageRatingTotal += match.rating;
  state.lastRating = match.rating;
  state.matchPlayed = false;
  if (Array.isArray(state.teammates)) {
    state.teammates.forEach((teammate, index) => {
      teammate.bond = clamp((Number(teammate.bond) || 55) + (won ? 2 : -1) + (match.rating >= 8 ? 1 : index === 0 ? -1 : 0), 0, 100);
    });
  }
  match.outcome = state.lastResult;
  const oldClubKey = opponentMemoryKey(match.opponent);
  const oldClubRelationState = state.oldClubRelations?.[oldClubKey];
  if (oldClubRelationState) {
    oldClubRelationState.matches = (Number(oldClubRelationState.matches) || 0) + 1;
    oldClubRelationState.goals = (Number(oldClubRelationState.goals) || 0) + match.goals;
    oldClubRelationState.relation = won ? "positive" : match.scoreFor === match.scoreAgainst ? "neutral" : "tense";
    oldClubRelationState.fanReaction = match.goals > 0 ? "mixed" : won ? "positive" : "negative";
    match.oldClubRelation = { ...oldClubRelationState };
    addNews("Eski takımına karşı maç", `${state.player.name}, eski kulübü ${teamLabel(match.opponent)} karşısında ${state.lastResult}. Taraftar tepkisi ${oldClubRelationState.fanReaction === "positive" ? "alkış" : oldClubRelationState.fanReaction === "negative" ? "ıslık" : "karma"}.`, "Kişisel Dosya");
  }
  const derbyBonus = match.derby ? 9 : 0;
  const fatigueGain = Math.round((match.derby ? randomInt(12, 18) : randomInt(7, 12)) *
    (state.start === "lower-league-warrior" ? 0.78 : 1) * playingFraction);
  const tacticalFatigue = match.mentality === "attack" ? 12 : match.mentality === "defend" ? -3 : match.mentality === "controlled" ? -1 : 0;
  state.stats.fatigue = clamp(state.stats.fatigue + fatigueGain + tacticalFatigue * playingFraction +
    (equippedBoot ? (equippedBoot.matchFatigue || 0) * playingFraction : 0));
  state.stats.morale = clamp(state.stats.morale + (won ? 7 : match.scoreFor === match.scoreAgainst ? 2 : -5) + derbyBonus);
  if (match.atmosphere >= 90) {
    state.stats.stress = clamp(state.stats.stress + (won ? 2 : 5));
    state.stats.morale = clamp(state.stats.morale + (won ? 3 : -2));
  }
  const derbyStress = derbyStressLevel(match);
  state.stats.stress = clamp(state.stats.stress + (won ? -Math.round(derbyStress * 0.45) : Math.round(derbyStress * 0.38)));
  const matchSkillGain = (match.rating >= 7.5 ? 1 : 0) + (won ? 0.5 : 0);
  applySkillGain(matchSkillGain, state.start === "wonderkid" && match.rating >= 7.5 ? 1.2 : 1);
  updateArchetypeMilestones(match);
  if (state.start === "lower-league-warrior" && (match.derby || match.scoreAgainst > match.scoreFor)) {
    state.stats.morale = clamp(state.stats.morale + 2);
    state.stats.resilience = clamp(state.stats.resilience + 1);
  }
  state.stats.mental = clamp(state.stats.mental + (match.rating >= 7.5 ? 1 : match.rating < 5.5 ? -1 : 0));
  updateRecentForm(match.rating);
  if (state.returnFear) state.returnFear = false;
  applyLeagueFame(match, won);
  state.fanLove = clamp(state.fanLove + (match.rating >= 8 ? (state.start === "wonderkid" ? 5 : 4) : match.rating < 6 ? (state.start === "wonderkid" ? -8 : -5) : 1));
  state.presidentOpinion = clamp(state.presidentOpinion + (match.rating >= 8 ? 3 : match.rating < 6 ? -3 : won ? 1 : 0));
  if (hasCoachTrustTrack()) {
    const trustChange = (match.rating >= 8 ? 7 : match.rating >= 7 ? 4 : match.rating < 6 ? -6 : -2) + (won ? 2 : match.scoreFor === match.scoreAgainst ? 1 : -2);
    state.coachTrust = clamp(state.coachTrust + trustChange);
  }
  state.money += won ? 160 : match.scoreFor === match.scoreAgainst ? 80 : 30;
  state.money += match.goals * state.contract.goalBonus;
  const stageInjuryRisk = state.careerStage === "regional" ? 0.001 : state.careerStage === "international" ? 0.0008 : 0;
  const regionRisk = state.originRegion === "asia" ? 1.08 : state.originRegion === "europe" ? 1.12 : 1;
  const streetSurfaceRisk = (STREET_SURFACES[state.streetSurface] || STREET_SURFACES.school).injuryMultiplier;
  const bootInjuryModifier = equippedBoot && equippedBoot.injuryReduction ? 1 - equippedBoot.injuryReduction : equippedBoot && match.surface && match.surface.includes("çamur") && equippedBoot.mudSlipRisk ? equippedBoot.mudSlipRisk : 1;
  const resilienceRisk = 1 + Math.max(0, 70 - state.stats.resilience) / 100;
  const scenarioInjuryMultiplier = Number(activeCareerScenarioPath().injuryRiskMultiplier) || 1;
  const brokenCaptainRisk = (state.start === "broken-captain"
    ? 1.6 + Math.max(0, state.stats.fatigue - state.storyTraits.workloadLimit) / 30 + (state.stats.energy < 40 ? 0.5 : 0)
    : state.start === "lower-league-warrior" ? 0.88 : 1) * scenarioInjuryMultiplier;
  const injuryChance = Math.min(0.95, ((state.streetMatchRisk ? 0.01 : 0.001) + stageInjuryRisk + Math.max(0, state.stats.fatigue - 70) * 0.0006) * (match.weather && match.weather !== "Açık" ? 2 : 1) * regionRisk * streetSurfaceRisk * bootInjuryModifier * overtrainingMultiplier() * resilienceRisk * (state.storyTraits.injuryRisk ? 1.5 : 1) * brokenCaptainRisk);
  state.streetMatchRisk = false;
  state.storyTraits.injuryRisk = false;
  if (gameRandom() < injuryChance && !state.injury) applyInjury(true);
  if (match.sentOff) {
    state.coachTrust = clamp(state.coachTrust - 4);
    addNews("Disiplin cezası", `${state.player.name} bir sonraki maçta cezası nedeniyle forma giyemeyecek.`);
  }
  updateMarketValue(match);
  maybeNationalCallup();
  maybeCaptaincy();
  if (state.agent && state.agent.ambition >= 80 && gameRandom() < 0.006) {
    addNews("Menajerinden transfer hamlesi", `${state.agent.name}, ${state.player.name} için kulüplerle gizli bir nabız yokladı. Yönetim sözleşme görüşmesi bekliyor.`);
    state.presidentOpinion = clamp(state.presidentOpinion - 2);
  }
  state.stats.streetRating = clamp(state.stats.streetRating +
    (match.rating >= 7.5 ? 2 : match.rating >= 6.5 ? 1 : -1) + (won ? 1 : 0));
  if (state.pro || state.professionalAcademy) {
    generateNews(match, won);
  }
  state.pendingPressConference = state.pendingPressConference || createPostMatchPressConference(match);
  if (match.competition === "cup") {
    match.homeScore = match.home === currentClub() ? match.scoreFor : match.scoreAgainst;
    match.awayScore = match.away === currentClub() ? match.scoreFor : match.scoreAgainst;
    state.cupMatchPlayed = true;
    recordCupMatch(match);
  } else {
    state.leagueMatchPlayed = true;
    recordLeagueRound(match);
  }
  updateWeeklyMatchCompletion();
  evaluateSeasonObjectives();
  updatePerkUnlocks();
  addNewsIfPromoted();
  if (state.matchPlayed) {
    maybeLoanOffer();
    if (state.professionalAcademy || state.pro) checkScoutOffer();
  }

  if (Number.isFinite(match.coachTrustBefore)) {
    match.coachTrustChange = Math.round(state.coachTrust - match.coachTrustBefore);
  }
  render();
}
function addNews(title, text, category = "Kulüp Gündemi", id = null) {
  if (!Array.isArray(state.usedNews)) state.usedNews = [];
  if (!Array.isArray(state.newsArchive)) state.newsArchive = [];
  const reusableHeadline = id && NEWS_HEADLINES.some(headline => headline.id === id);
  if (reusableHeadline && state.usedNews.includes(id)) return false;
  const item = { id, title, text, category, week: state.week, season: state.season };
  if (reusableHeadline) state.usedNews.push(id);
  state.newsArchive.unshift(item);
  state.newsArchive = state.newsArchive.slice(0, 100);
  state.recentNews.unshift(item);
  state.recentNews = state.recentNews.slice(0, 4);
  return true;
}
function generateBulletin(match, won) {
  const archetype = state.start;
  let relevant = NEWS_HEADLINES.filter(item =>
    (!item.archetype || item.archetype === archetype) &&
    !state.usedNews.includes(item.id)
  );
  if (!relevant.length) {
    state.usedNews = [];
    relevant = NEWS_HEADLINES.filter(item => !item.archetype || item.archetype === archetype);
  }
  const targetCount = randomInt(2, 4) - (match ? 1 : 0);
  const chosen = [];
  const personal = relevant.filter(item => item.archetype === archetype);
  if (personal.length) chosen.push(personal[randomInt(0, personal.length - 1)]);
  const remaining = relevant.filter(item => !chosen.includes(item));
  while (chosen.length < targetCount && remaining.length) {
    const index = randomInt(0, remaining.length - 1);
    chosen.push(remaining.splice(index, 1)[0]);
  }
  for (const item of chosen) addNews(item.title, item.text, item.category, item.id);
  if (match) {
    const performanceTitle = match.rating >= 8.5 ? "Gecenin yıldızı manşetlerde" :
      match.rating >= 7.5 ? "İstikrarlı performans dikkat çekti" :
      match.rating < 6 ? "Maç sonu eleştirileri genç oyuncuya yöneldi" :
      "Teknik heyet gelişim mesajı verdi";
    const outcomeText = won ? "galibiyetle" : match.scoreFor === match.scoreAgainst ? "beraberlikle" : "mağlubiyetle";
    const contribution = [match.goals ? `${match.goals} gol` : "", match.assists ? `${match.assists} asist` : ""].filter(Boolean).join(" ve ") || "takım oyunu";
    addNews(performanceTitle,
      `${state.player.name}, ${teamLabel(match.opponent)} karşısında ${match.rating.toFixed(1)} reyting aldı. Maç ${outcomeText} sonuçlandı; katkısı: ${contribution}.`,
      "Maç Sonu", `performance-${state.season}-${state.week}`);
    if (archetype === "broken-captain" && state.stats.fatigue >= state.storyTraits.workloadLimit) {
      addNews("Sağlık ekibi yükü yakından izliyor", `${state.player.name} maç yükü sınırına yaklaştı; dönüş sürecinde toparlanma süresi kritik.`, "Sağlık Ekibi", `captain-load-${state.season}-${state.week}`);
    }
    if (archetype === "wonderkid" && match.rating < 6) {
      state.stats.stress = clamp(state.stats.stress + 2);
    }
    if (archetype === "lower-league-warrior" && match.rating >= 7.5 && gameRandom() < 0.3) {
      addNews("Üst lig scoutları tribünde", "TFF 1. Lig ve Süper Lig kulüplerinin gözlemcileri alt ligdeki istikrarlı mücadeleyi raporladı.", "Transfer Kulisi", `warrior-transfer-${state.season}-${state.week}`);
    }
  }
  return chosen.length;
}
function generateNews(match, won) {
  generateBulletin(match, won);
  const comments = match.rating >= 8.5
    ? ["GÜNDEMDE: Bu performans unutulmaz!", state.fanReputation >= 75 ? "Tribün artık onunla gurur duyuyor!" : "Avrupa scoutları tribünde, yıldızımızı izliyor!"]
    : match.rating < 6 ? ["Bugün sahada etkisiz kaldı, daha fazlasını bekliyoruz.", state.teamMorale <= 40 ? "Soyunma odasında güven yeniden kurulmalı." : "Bu formayla böyle oynanmaz; toparlanmalı."] :
    match.rating > 7 ? ["Büyük maç oyuncusu olacak gibi!", "Genç yaşına rağmen çok soğukkanlı."] :
    ["Bir sonraki maçta daha iyisi gelir.", "Takımın arkasındayız, çalışmaya devam!"];
  state.recentComments = shuffleArray(comments).slice(0, 2);
  if (state.stats.fame > 55 && gameRandom() < 0.03) {
    addNews("Transfer dedikodusu", `Sosyal medyada ${state.player.name} için doğrulanmamış transfer iddiaları dolaşıyor. Kulüpten henüz açıklama yok.`, "Transfer Kulisi", `rumour-${state.season}-${state.week}`);
  }
}
function resolvePressConference(index) {
  const conference = state.pendingPressConference;
  const choice = conference && conference.choices[index];
  if (!choice) return;
  recordDecision("Basın", "Maç sonrası basın toplantısı", choice.title, teamLabel(currentClub()));
  state.fanLove = clamp(state.fanLove + choice.fans);
  state.fanReputation = clamp(state.fanReputation + choice.fans);
  state.presidentOpinion = clamp(state.presidentOpinion + choice.president);
  if (hasCoachTrustTrack()) state.coachTrust = clamp(state.coachTrust + choice.coach);
  if (state.match && state.match.phase === "final" && Number.isFinite(state.match.coachTrustBefore)) {
    state.match.coachTrustChange = Math.round(state.coachTrust - state.match.coachTrustBefore);
  }
  state.pendingPressConference = null;
  state.recentComments.unshift(`Basın toplantısındaki açıklama: “${choice.title}.”`);
  state.recentComments = state.recentComments.slice(0, 4);
  addNews("Maç sonu açıklaması gündemde", `${state.player.name}: “${choice.title}.” Taraftar sevgisi, hoca güveni ve başkanın bakışı değişti.`);
  toast("Açıklaman taraftarları, hocayı ve kulüp başkanını etkiledi.");
  maybePromote();
  render();
}
function updatePerkUnlocks() {
  if (!state.professionalAcademy && !state.pro) return;
  const unlocked = PLAYER_PERKS.filter(perk => state.matches >= perk.unlockAt && !state.unlockedPerks.includes(perk.id));
  if (!unlocked.length) return;
  state.unlockedPerks.push(...unlocked.map(perk => perk.id));
  addNews("Yeni oyuncu uzmanlığı açıldı", `${unlocked.map(perk => perk.name).join(", ")} yeteneği artık Lig & Scout ekranından seçilebilir.`);
  toast(`${unlocked.map(perk => perk.name).join(", ")} yeteneğin açıldı!`);
}
function choosePerk(id) {
  if (!state.unlockedPerks.includes(id)) { toast("Bu uzmanlık henüz açılmadı."); return; }
  state.activePerk = id;
  toast(`${PLAYER_PERKS.find(perk => perk.id === id).name} aktif edildi.`);
  render();
}
function makeContractDemand(type) {
  const contract = state.contract;
  if ((!state.professionalAcademy && !state.pro) || state.matches < 5 || state.week - contract.lastNegotiationWeek < 5) {
    toast("Başkanla görüşmek için en az 5 maç ve görüşmeler arasında 5 hafta gerekir.");
    return;
  }
  const average = state.ratingTotal / Math.max(1, state.matches);
  const agentEdge = state.agent ? Math.floor(state.agent.reputation / 12) : 0;
  const accepted = type === "salary" ? average >= 7 && state.presidentOpinion + agentEdge >= 40 :
    type === "bonus" ? average >= 6.7 && state.presidentOpinion + agentEdge >= 35 :
    type === "clause" ? average >= 7 && state.presidentOpinion + agentEdge >= 45 :
    type === "starter" && average >= 7.4 && state.coachTrust >= 80;
  contract.lastNegotiationWeek = state.week;
  contract.negotiations++;
  recordDecision("Sözleşme", "Başkanla sözleşme görüşmesi", type, accepted ? "Talep kabul edildi" : "Talep reddedildi");
  if (!accepted) {
    state.presidentOpinion = clamp(state.presidentOpinion - 7);
    toast("Başkan talebini reddetti. Formunu yükseltip tekrar görüşebilirsin.");
  } else if (type === "salary") {
    contract.salary += 250;
    state.presidentOpinion = clamp(state.presidentOpinion - 4);
    toast(`Maaş zammı kabul edildi. Yeni haftalık maaşın ${moneyText(contract.salary)}.`);
  } else if (type === "bonus") {
    contract.goalBonus += 75;
    state.presidentOpinion = clamp(state.presidentOpinion - 3);
    toast(`Gol başına ${moneyText(contract.goalBonus)} prim kazandın.`);
  } else if (type === "clause") {
    contract.releaseClause = Math.max(contract.releaseClause, 12000000);
    state.presidentOpinion = clamp(state.presidentOpinion - 2);
    toast("₺12.000.000 serbest kalma maddesi sözleşmene eklendi.");
  } else {
    contract.starterGuaranteed = true;
    state.presidentOpinion = clamp(state.presidentOpinion - 4);
    toast("İlk 11 garantisi sözleşmene eklendi.");
  }
  render();
}
function addNewsIfPromoted() { maybePromote(); }
function checkScoutOffer() {
  if (state.transferOffer || state.loan || (!state.professionalAcademy && !state.pro) || state.matches < 4) return;
  const average = state.stageRatingTotal / state.stageMatches;
  const formSignal = clamp((Number(state.stats.form) - 60) / 100, -0.3, 0.4);
  const scenario = state.careerScenario || createScenarioState(state.start);
  const scoutVisibility = clamp(
    activeCareerScenarioProfile().scoutVisibility * (activeCareerScenarioPath().scoutVisibility || 1),
    0.75,
    1.25
  );
  const scoutingAverage = average + formSignal + Math.min(0.15, scenario.scoutInterest * 0.0015);
  if (!Number.isFinite(scoutingAverage) || scoutingAverage < 6.8) return;
  const domesticEligible = state.leagueCountry === "Türkiye" && state.proTier < 4 && state.matches >= 4;
  if (domesticEligible &&
      (scoutingAverage >= 7.2 || state.stats.fame >= 30) &&
      gameRandom() < (state.start === "lower-league-warrior" ? 0.22 : 0.10) *
        clamp(0.85 + formSignal / 2, 0.7, 1.2) * scoutVisibility) {
    const targetTier = state.proTier + 1;
    const clubs = Object.values(CLUB_DETAILS_BY_NAME).filter(club =>
      club.country === "Türkiye" && club.tier === targetTier && club.name !== state.club
    );
    if (clubs.length) {
      const target = clubs[randomInt(0, clubs.length - 1)];
      state.transferOffer = {
        club: target.name,
        team: target.name,
        transferType: "domestic",
        tier: targetTier,
        group: target.group || null,
        ...calculateTransferTerms(target.name, targetTier),
        note: `${target.name} performansını takip ediyor. ${state.player.name} için lig seviyesini yükselten transfer teklifi geldi.`
      };
      addNews("Yerel transfer teklifi", `${target.name}, ${state.player.name} için resmi ilgi gösterdi.`, "Transfer Kulisi", `domestic-offer-${state.season}-${state.matches}`);
      toast(`${target.name} transfer teklifi gönderdi. Lig & Scout ekranında incele.`);
      return;
    }
  }
  if (state.player.age < 18 || state.stats.fame < 25 || scoutingAverage < 7.2) return;
  const internationalTeams = ["Ajax", "Sporting CP", "Sevilla", "Atalanta", "PSV", "Benfica", "FC Porto", "AS Roma", "Borussia Dortmund", "Paris Saint-Germain"];
  const eligibleTeams = internationalTeams.filter(team =>
    teamBaseName(team) !== teamBaseName(currentClub()) &&
    CLUB_DETAILS_BY_NAME[team] &&
    CLUB_LEAGUE_DATA[CLUB_DETAILS_BY_NAME[team].country]
  );
  if (!eligibleTeams.length) return;
  const fameIndex = Math.min(eligibleTeams.length - 1, Math.floor(state.stats.fame / 18));
  const team = eligibleTeams[fameIndex];
  const club = CLUB_DETAILS_BY_NAME[team];
  if (!club) return;
  const europeanChance = Math.min(0.36,
    (0.06 + state.stats.fame * 0.0025 + (scoutingAverage - 7) * 0.08) * scoutVisibility);
  if (gameRandom() >= europeanChance) return;
  state.transferOffer = {
    club: team,
    team,
    transferType: "international",
    ...calculateTransferTerms(team, 4, true),
    note: `${club.country} kulübü ${team}, ${state.player.name} için performansa dayalı Avrupa teklifinde bulunuyor.`
  };
  addNews("Avrupa scoutları tribünde", `${team} gözlemcileri ${state.player.name} için resmi ilgi gösterdi.`);
  toast(`${team} teklif gönderebilir. Lig & Scout ekranını kontrol et.`);
}
function decideTransfer(accept) {
  if (!state.transferOffer) return;
  if (!accept) {
    const club = state.transferOffer.club;
    recordDecision("Transfer", "Teklif değerlendirmesi", "Teklifi reddet", club);
    recordCareerMoment("Transfer teklifi reddedildi", `${teamLabel(club)} teklifini reddetmen kariyer kararlarına bağlandı.`, "Transfer");
    state.agentTrust = clamp(state.agentTrust - 2);
    state.transferOffer = null;
    toast(`${club} teklifi reddedildi. Mevcut kulübünde devam ediyorsun.`);
    render();
    return;
  }
  const offer = state.transferOffer;
  recordDecision("Transfer", "Teklif değerlendirmesi", "Teklifi kabul et", offer.club);
  if (teamBaseName(offer.team) === teamBaseName(currentClub())) {
    state.transferOffer = null;
    toast("Zaten bu kulüpte oynuyorsun; aynı takıma yeniden transfer yapılamaz.");
    render();
    return;
  }
  if (offer.transferType === "domestic") {
    recordClubChange(currentClub(), offer.team);
    recordCareerMoment("Kulüp transferi", `${teamLabel(offer.team)} kulübüne transfer oldun.`, "Transfer");
    state.transferOffer = null;
    state.club = offer.team;
    state.proTier = offer.tier;
    state.leagueCountry = "Türkiye";
    state.leagueGroup = offer.group || null;
    state.firstTeam = true;
    state.contract.salary = Math.max(state.contract.salary, Number(offer.weeklySalary) || 0);
    state.contract.goalBonus = Math.max(state.contract.goalBonus, Number(offer.goalBonus) || 0);
    state.coachTrust = clamp(state.coachTrust + 4);
    state.fanLove = clamp(state.fanLove + 3);
    const oldDomesticOffset = state.leagueOffset;
    setupLeague(state.club, "professional", "U19");
    state.leagueOffset = Math.max(Number.isFinite(oldDomesticOffset) ? oldDomesticOffset : 0, state.week - totalLeagueRounds());
    simulateMissingLeagueRoundsBeforeCurrent(currentRound());
    prepareWeek();
    addNews("Üst lige transfer tamamlandı", `${state.player.name}, ${offer.club} ile kariyerinde yeni bir basamağa çıktı.`, "Transfer Kulisi", `warrior-transfer-complete-${state.matches}`);
    toast(`${offer.club} teklifini kabul ettin; üst ligde yeni yolculuğun başladı.`);
    render();
    return;
  }
  state.transferOffer = null;
  recordClubChange(currentClub(), offer.team);
  recordCareerMoment("Büyük kulübe transfer", `${teamLabel(offer.team)} ile Avrupa kariyerinde yeni bir döneme başladın.`, "Uluslararası transfer");
  state.careerStage = "international";
  state.club = offer.team;
  const location = teamLocation(offer.team);
  state.country = location.country;
  state.city = location.city;
  state.neighborhood = location.district;
  state.originRegion = CLUB_LEAGUE_DATA[location.country]?.region || "europe";
  state.leagueCountry = CLUB_LEAGUE_DATA[location.country] ? location.country : null;
  state.academyDivision = "A Takım";
  state.professionalAcademy = false;
  state.firstTeam = true;
  state.pro = true;
  state.proTier = 4;
  state.contract.salary = Math.max(state.contract.salary, Number(offer.weeklySalary) || 1500);
  state.contract.goalBonus = Math.max(state.contract.goalBonus, Number(offer.goalBonus) || 0);
  state.coachTrust = 55;
  state.contract.lastNegotiationWeek = 0;
  state.stats.fame = clamp(state.stats.fame + 8, 0, leaguePrestigeProfile().fameCap);
  const oldInternationalOffset = state.leagueOffset;
  setupLeague(state.club, "professional", "A Takım");
  state.leagueOffset = Math.max(Number.isFinite(oldInternationalOffset) ? oldInternationalOffset : 0, state.week - totalLeagueRounds());
  simulateMissingLeagueRoundsBeforeCurrent(currentRound());
  state.match = null;
  state.matchPlayed = true;
  state.pendingPressConference = null;
  state.selectedPlan = null;
  state.lastPlan = null;
  state.planSkipped = false;
  state.page = "league";
  prepareWeek();
  addNews("Yeni ülke, yeni hedef", `${state.player.name}, ${offer.club} altyapısına transfer oldu.`);
  toast(`${offer.club} teklifini kabul ettin. Avrupa kariyerin başladı!`);
  render();
}
function setMentality(mentality) {
  if (!["attack", "balanced", "controlled", "defend"].includes(mentality)) return;
  state.mentality = mentality;
  if (state.match && state.match.phase === "live") {
    const match = state.match;
    match.mentality = mentality;
    match.tacticalReaction = mentality === "attack"
      ? "Aşırı hücum emri: gol şansı ve yorgunluk artar."
      : mentality === "defend"
        ? "Defansif kapan: savunma güveni artar, faul riski yükselir."
        : mentality === "controlled"
          ? "Kontrollü oyun: topa sahip olma ve pas güveni artar."
          : "Dengeli mentalite: risk ve tempo dengede.";
    match.log.unshift({ text: `${match.minute}′ Taktik değişti`, value: match.tacticalReaction });
    if (mentality === "attack") state.stats.fatigue = clamp(state.stats.fatigue + 2);
    if (mentality === "defend") state.stats.stress = clamp(state.stats.stress + 1);
    if (Array.isArray(match.moments)) {
      const currentIndex = match.momentIndex;
      const preservedCount = Math.min(match.moments.length, currentIndex + (match.highlight ? 1 : 0));
      const preservedMoments = match.moments.slice(0, preservedCount);
      const preservedTypes = (match.momentTypes || []).slice(0, preservedCount);
      const preservedOffsets = (match.momentSecondOffsets || []).slice(0, preservedCount);
      const afterMinute = match.highlight ? match.highlight.minute : match.minute;
      const futureCriticalCount = criticalMomentCount(match, state.stats.energy, mentality);
      const futureInteractionCount = teammateInteractionMomentCount(match, state.stats.energy, mentality);
      const futureMoments = createCriticalMomentSchedule(
        futureCriticalCount + futureInteractionCount,
        state.stats.energy,
        mentality,
        afterMinute,
        match
      );
      const futureTypes = createMatchMomentTypes(futureMoments.length, futureInteractionCount);
      match.moments = [
        ...preservedMoments,
        ...futureMoments
      ];
      match.momentTypes = [...preservedTypes, ...futureTypes];
      match.momentSecondOffsets = [
        ...preservedOffsets,
        ...createCriticalMomentSecondOffsets(futureMoments)
      ];
      match.criticalMomentCount = match.momentTypes.filter(type => type === "critical").length;
      match.teamInteractionCount = match.momentTypes.filter(type => type === "teammate").length;
      match.maxCriticalMoments = match.moments.length;
      configureMatchDecisionMoments(match);
    }
  }
  render();
}
function downloadSeasonCard() {
  const season = state.seasonHistory && state.seasonHistory[0];
  if (!season) { toast("İndirilecek sezon sonucu bulunamadı."); return; }
  const rating = Number(season.average) || 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
    <rect width="1200" height="675" fill="#07152c"/><rect x="45" y="45" width="1110" height="585" rx="32" fill="#0d2347" stroke="#29d3c2" stroke-width="3"/>
    <text x="90" y="125" fill="#7fded3" font-size="28" font-family="Arial">SOKAĞIN YÜKSELEN YILDIZI</text>
    <text x="90" y="205" fill="#fff" font-size="58" font-family="Arial">${escapeHtml(teamLabel(season.club))}</text>
    <text x="90" y="260" fill="#b9c8dd" font-size="32" font-family="Arial">${season.season}. SEZON · ${season.rank}. SIRA</text>
    <text x="90" y="360" fill="#fff" font-size="68" font-family="Arial">${season.goals} GOL · ${season.assists} ASİST</text>
    <text x="90" y="430" fill="#29d3c2" font-size="44" font-family="Arial">ORTALAMA REYTİNG ${rating.toFixed(1)}</text>
    <text x="90" y="500" fill="#b9c8dd" font-size="28" font-family="Arial">${season.matches} MAÇ · ${season.objectivesCompleted}/${season.objectivesCompleted + 0} HEDEF · ${escapeHtml(season.leagueResult)}</text>
  </svg>`;
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sezon-${season.season}-sonu.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  toast("Sezon kartı indirildi.");
}
function advanceToImportantEvent(maxWeeks = 8) {
  if (!state.player || advanceWeekInProgress) return;
  if (state.injury || state.transferOffer || state.storyEvent ||
      state.nationalInvite || state.pendingPressConference) {
    toast("Önemli olay bekliyor; önce kararını tamamla.");
    render();
    return;
  }
  if (!state.matchPlayed) {
    if (!state.lastPlan && !state.planSkipped) {
      if (state.selectedPlan) applyPlan(state.selectedPlan);
      else skipPlan();
    } else {
      state.page = "match";
      render();
    }
    toast("Maçın başladığı ana geldin.");
    return;
  }
  for (let elapsed = 0; elapsed < maxWeeks; elapsed++) {
    advanceWeekCore();
    if (state.injury || state.transferOffer || state.storyEvent ||
        state.nationalInvite || state.pendingPressConference) break;
    break;
  }
  toast("Önemli olaya kadar ilerleme tamamlandı.");
  render();
}
function advanceWeek() {
  if (state.careerRetired) return;
  if (!state.matchPlayed) { toast("Önce haftanın maçını tamamla."); return; }
  if (state.pendingPressConference) { toast("Haftayı ilerletmeden önce basın toplantısındaki soruyu yanıtla."); return; }
  if (advanceWeekInProgress) return;
  advanceWeekInProgress = true;
  try {
    advanceWeekCore();
  } finally {
    advanceWeekInProgress = false;
  }
}
function advanceWeekCore() {
  generateBulletin(null, null);
  processWorldEvents();
  evaluateCareerBreakpoints();
  if (state.backupReminderWeek === undefined) state.backupReminderWeek = 0;
  if (state.week - state.backupReminderWeek >= 10) {
    state.backupReminderWeek = state.week;
    addNews("Kariyer yedeğini al", "Son yedeğin üzerinden uzun süre geçti. Ayarlar’dan 10 kariyer yuvasını tek JSON dosyası olarak indirebilirsin.", "Hesap Güvenliği");
  }
  const rival = ensureCareerRival();
  if (rival) {
    rival.age = state.player.age;
    rival.rating = clamp(rival.rating + randomInt(-1, 2), 50, 99);
    if (state.week - Number(state.rivalComparisonWeek || 0) >= randomInt(5, 8)) {
      const playerAverage = state.matches ? (state.ratingTotal / state.matches).toFixed(1) : "—";
      addNews("Rivalenle kıyas", `${rival.name} (${rival.club}) sezon istatistikleri seninle kıyaslanıyor. Sen: ${state.goals} gol · ${state.assists} asist · ${playerAverage} reyting. Rakip: ${rival.seasonGoals} gol · ${rival.seasonAssists} asist · ${rival.rating} reyting.`, "Kişisel Dosya");
      state.rivalComparisonWeek = state.week;
      rival.seasonMatches = 0;
    }
  }
  const activeSponsorPay = state.activeSponsor ? state.activeSponsor.weeklyIncome : 0;
  const sponsorWeeklyInvestment = Math.floor(activeSponsorPay * state.investments.sponsorAllocationPercent / 100);
  state.money += state.contract.salary + activeSponsorPay - sponsorWeeklyInvestment;
  if (state.activeSponsor) {
    state.activeSponsor.weeksLeft--;
    if (state.activeSponsor.weeksLeft <= 0) {
      addNews("Sponsorluk dönemi tamamlandı", `${state.activeSponsor.brand} iş birliğinin süresi sona erdi.`);
      state.activeSponsor = null;
    }
  }
  const leagueRoundCount = Math.max(1, totalLeagueRounds());
  const seasonEnded = state.week >= (state.leagueOffset || 0) + leagueRoundCount;
  if (seasonEnded) {
    if (state.careerRival) {
      state.careerRival.season = state.season + 1;
      state.careerRival.seasonGoals = 0;
      state.careerRival.seasonAssists = 0;
      state.careerRival.seasonMatches = 0;
      const rivalClubPool = professionalTeamPool(state.leagueCountry, state.proTier)
        .filter(team => teamBaseName(team) !== teamBaseName(currentClub()) &&
          teamBaseName(team) !== teamBaseName(state.careerRival.club));
      if (rivalClubPool.length) {
        state.careerRival.club = rivalClubPool[randomInt(0, rivalClubPool.length - 1)];
      }
    }
    calculateStandings();
    const ownRank = state.standings.findIndex(team => team.name === currentClub()) + 1;
    evaluateSeasonObjectives(ownRank, true);
    evolveLeagueTeamRatings();
    const champion = state.standings[0]?.name === currentClub();
    const relegationZone = state.pro && state.proTier > 0 && state.standings.length >= 10 && ownRank > state.standings.length - 3;
    if (relegationZone || ownRank > Math.ceil(state.standings.length * 0.75)) {
      state.coachProfile = { name: "Yeni Teknik Direktör", style: "Temponun yeniden kurulması", attitude: "Kararlı" };
      addNews("Teknik direktör değişikliği", `${teamLabel(currentClub())} kötü sezon sonucunun ardından teknik kadroyu değiştirdi. Yeni hoca: Yeni Teknik Direktör.`, "Kulüp Gündemi");
    }
    const promotionZone = state.pro && state.proTier < 4 && ownRank > 0 && ownRank <= 3;
    const leagueResult = champion ? "Şampiyon"
      : promotionZone ? "Üst lige çıkış"
      : relegationZone ? "Küme düşme bölgesi"
      : "Lig sonucunu tamamladı";
    const averageRating = state.seasonStats.matches
      ? Number((state.seasonStats.ratingTotal / state.seasonStats.matches).toFixed(1))
      : 0;
    const trophies = [
      ...(champion ? ["Lig şampiyonluğu"] : []),
      ...(state.competitions || []).filter(competition => competition.champion === currentClub())
        .map(competition => competition.name)
    ];
    const awards = [
      ...(state.seasonStats.goals >= 20 ? ["20+ gollü sezon"] : []),
      ...(state.seasonStats.assists >= 10 ? ["10+ asistli sezon"] : []),
      ...(state.seasonStats.matches >= 8 && averageRating >= 7.5 ? ["Yüksek form sezonu"] : [])
    ];
    state.seasonHistory = Array.isArray(state.seasonHistory) ? state.seasonHistory : [];
    state.seasonHistory.unshift({
      season: state.season,
      age: state.player.age,
      matches: state.seasonStats.matches,
      goals: state.seasonStats.goals,
      assists: state.seasonStats.assists,
      average: averageRating,
      club: teamLabel(currentClub()),
      minutes: Number(state.seasonStats.minutes) || 0,
      yellowCards: Number(state.seasonStats.yellowCards) || 0,
      bestRating: Number(state.seasonStats.bestRating) || 0,
      worstRating: Number(state.seasonStats.worstRating) || 0,
      marketValueStart: Number(state.seasonStats.marketValueStart) || state.marketValue,
      marketValueEnd: Number(state.marketValue) || 0,
      fanReputation: Number(state.fanReputation) || 50,
      teamMorale: Number(state.teamMorale) || 55,
      rank: ownRank,
      champion,
      leagueResult,
      objectivesCompleted: state.seasonObjectives.filter(objective => objective.status === "complete").length,
      teamStrength: getTeamStrength(currentClub()),
      europeanQualified: Boolean(state.pro && state.proTier === 4 && ownRank > 0 && ownRank <= 4),
      trophies,
      awards,
      matchAwards: state.matchAwards.filter(item => item.season === state.season).map(item => item.title),
      competitions: (state.competitions || []).map(competition => ({
        name: competition.name,
        champion: competition.champion,
        result: competition.completed
          ? competition.champion === currentClub() ? "Şampiyon" : competition.eliminated ? "Elendi" : "Tamamlandı"
          : competition.eliminated ? "Elendi" : "Sürüyordu"
      }))
    });
    state.seasonHistory = state.seasonHistory.slice(0, 40);
    createSeasonStory();
    state.europeanQualified = Boolean(state.pro && state.proTier === 4 && ownRank > 0 && ownRank <= 4);
    state.seasonResult = { rank: ownRank, champion, promotionZone, relegationZone, europeanQualified: state.europeanQualified };
    state.seasonStats = { matches: 0, goals: 0, assists: 0, ratingTotal: 0, saves: 0, cleanSheets: 0, penaltiesSaved: 0, tackles: 0, interceptions: 0, minutes: 0, yellowCards: 0, bestRating: 0, worstRating: 10, marketValueStart: Number(state.marketValue) || 0, marketValueEnd: Number(state.marketValue) || 0 };
    state.yellowCards = 0;
    state.season++;
  }
  state.week++;
  state.ageWeeks++;
  if (state.ageWeeks >= 52) {
    state.ageWeeks = 0;
    state.player.age = Math.min(40, state.player.age + 1);
    if (state.player.age >= 30) {
      const decline = state.player.age >= 36 ? 1.5 : state.player.age >= 33 ? 1 : 0.5;
      state.stats.skill = clamp(state.stats.skill - decline * 0.18, 0, skillPotentialCap());
      state.stats.speed = clamp(state.stats.speed - decline * 0.55);
      state.stats.resilience = clamp(state.stats.resilience - decline * 0.3);
    }
  }
  processInvestmentWeek(state.week);
  if (sponsorWeeklyInvestment > 0) sponsorFundContribution(sponsorWeeklyInvestment);
  updateInvestmentMilestones();
  state.matchPlayed = false;
  if (seasonEnded) {
    const leagueResult = state.seasonResult || {};
    if (state.pro && state.leagueKind === "professional") {
      if (leagueResult.promotionZone && state.proTier < 4) {
        state.proTier++;
        addNews("Ligde yükseldin", `${teamLabel(currentClub())}, sezon ${state.season - 1}'i ilk 3 içinde bitirerek üst basamağa çıktı.`);
      } else if (leagueResult.relegationZone && state.proTier > 0) {
        state.proTier = Math.max(0, state.proTier - 1);
        addNews("Küme düşme sonucu", `${teamLabel(currentClub())} sezon sonu sıralamasında küme düşme bölgesinde kaldı.`);
      }
    }
    const promoted = maybePromote();
    if (!promoted && state.leagueKind) setupLeague(currentClub(), state.leagueKind, state.academyDivision);
    if (!promoted) addNews("Yeni sezon başladı", `${state.season}. sezonda ${teamLabel(currentClub())} ile şampiyonluk yarışı yeniden başlıyor.`);
  }
  if (state.eventCooldown > 0) state.eventCooldown--;
  state.pendingEvents.forEach(event => { event.weeks--; });
  const readyEvents = state.pendingEvents.filter(event => event.weeks <= 0);
  for (const event of readyEvents) {
    if (event.type === "work") {
      state.stats.fame = clamp(state.stats.fame + 4);
      state.stats.chem = clamp(state.stats.chem + 3);
      state.money += 250;
      if (state.pro) addNews("Beklenmedik destek", `${event.name} çevresinden gelen destekle antrenman ekipmanı için ₺250 kazandın.`);
    } else if (event.type === "cafe") {
      state.stats.morale = clamp(state.stats.morale + 3);
      if (gameRandom() < 0.45) applySkillGain(1);
    } else if (event.type === "night") {
      state.stats.fame = clamp(state.stats.fame + 3);
      if (state.pro) addNews("Sosyal medyada gündem", `${state.player.name} hakkında gece paylaşımı sonrası çeşitli yorumlar yapıldı.`);
    } else if (event.type === "debt") {
      state.stats.stress = clamp(state.stats.stress + 8);
      if (state.money > 0) state.money = Math.max(0, state.money - 100);
    } else if (event.type === "street") state.stats.chem = clamp(state.stats.chem + 2);
  }
  state.pendingEvents = state.pendingEvents.filter(event => event.weeks > 0);
  if (state.injury) {
    if (!Number.isInteger(state.injury.injuredWeek)) state.injury.injuredWeek = state.week - 1;
    if (state.week > state.injury.injuredWeek) state.injury.weeks--;
    state.stats.fatigue = clamp(state.stats.fatigue - 9 - Math.max(0, state.storyTraits.facilityLevel - 1));
    state.stats.energy = clamp(state.stats.energy + 7);
    if (state.injury.weeks <= 0) {
      const healed = state.injury.name;
      const chronicChance = state.injury.physioUsed ? 0 : state.injury.severity === "serious" ? 0.06 : 0.025;
      if (gameRandom() < chronicChance) {
        state.chronicInjury = { name: healed, speedPenalty: 5 };
        state.stats.speed = clamp(state.stats.speed - 5);
        addNews("Sakatlık kronikleşme riski", `${healed} beklenen sürede iyileşmedi ve hızını etkiledi.`);
        toast(`${healed} kronikleşti. Hızın kalıcı olarak düştü.`);
      } else toast(`${healed} tamamen iyileşti. Antrenmana dönebilirsin.`);
      state.injury = null;
    }
  } else {
    state.stats.fatigue = clamp(state.stats.fatigue - randomInt(3, 7) - Math.max(0, state.storyTraits.facilityLevel - 1));
    state.stats.energy = clamp(state.stats.energy + randomInt(7, 12));
    state.stats.mental = clamp(state.stats.mental + 1);
  }
  if (state.familyVisitCooldown > 0) state.familyVisitCooldown--;
  if (state.loan) {
    state.loan.remainingWeeks--;
    if (state.loan.remainingWeeks <= 0) {
      const loan = state.loan;
      const returnedClub = loan.parentClub;
      state.proTier = loan.parentTier;
      state.leagueCountry = loan.parentCountry || state.leagueCountry;
      state.leagueGroup = loan.parentGroup || null;
      if (Number.isFinite(loan.parentSalary)) state.contract.salary = loan.parentSalary;
      if (Number.isFinite(loan.parentGoalBonus)) state.contract.goalBonus = loan.parentGoalBonus;
      state.loan = null;
      state.club = returnedClub;
      if (loan.parentSeason === state.season && Array.isArray(loan.parentFixtures) &&
          Array.isArray(loan.parentStandings) && loan.parentFixtures.length) {
        state.leagueKind = loan.parentLeagueKind || "professional";
        state.leagueOffset = Number.isFinite(loan.parentLeagueOffset) ? loan.parentLeagueOffset : 0;
        state.fixtures = loan.parentFixtures;
        state.standings = loan.parentStandings;
        state.competitions = Array.isArray(loan.parentCompetitions) ? loan.parentCompetitions : [];
        state.europeanQualified = Boolean(loan.parentEuropeanQualified);
        state.academyDivision = loan.parentAcademyDivision || state.academyDivision;
        simulateMissingLeagueRoundsBeforeCurrent();
      } else {
        setupLeague(state.club, "professional");
      }
      addNews("Kiralık dönem tamamlandı", `${state.player.name}, ${teamLabel(state.club)} kadrosuna geri döndü.`);
      toast("Kiralık süren bitti; ana kulübüne döndün.");
    }
  }
  const home = HOME_ASSETS.find(asset => asset.id === state.home);
  const vehicle = vehicleDetails(state.car);
  const entertainment = ENTERTAINMENT_ASSETS.find(asset => asset.id === state.entertainment);
  const weeklyCost = (home ? home.weeklyCost : 0) + (vehicle ? vehicle.weeklyCost : 0) + (entertainment ? entertainment.weeklyCost : 0);
  if (weeklyCost > state.money) {
    state.money = 0;
    state.stats.stress = clamp(state.stats.stress + 3);
    state.stats.morale = clamp(state.stats.morale - 2);
    toast(`Haftalık ${moneyText(weeklyCost)} yaşam giderini karşılayamadın; stresin arttı.`);
  } else state.money -= weeklyCost;
  state.stats.morale = clamp(state.stats.morale + (home ? home.weeklyMood : 0) + (entertainment ? entertainment.weeklyMood : 0));
  state.stats.stress = clamp(state.stats.stress + (home ? home.weeklyStress : 0) + (entertainment ? entertainment.weeklyStress : 0));
  if (vehicle && vehicle.weeklyCost) state.carCondition = Math.max(0, state.carCondition - 2);
  if (state.dietitianWeeks > 0) {
    state.stats.energy = clamp(state.stats.energy + 3);
    state.stats.fatigue = clamp(state.stats.fatigue - 2);
    state.dietitianWeeks--;
    if (state.dietitianWeeks === 0) toast("Diyetisyen programın tamamlandı.");
  }
  if (state.debt) {
    state.debtWeeks++;
    if (state.debtWeeks >= 3 && !state.pendingEvents.some(event => event.type === "debt")) {
      state.pendingEvents.push({ type: "debt", title: "Borç baskısı", weeks: 1, detail: "alacaklı ödeme için süre verdi; borcunu azaltmayı düşün." });
    }
  }
  state.matchPlayed = false;
  state.leagueMatchPlayed = false;
  state.cupMatchPlayed = false;
  state.match = null;
  state.selectedPlan = null;
  state.planSkipped = false;
  state.lastPlan = null;
  prepareWeek();
  maybeAgentOffer();
  maybeSponsorOffer();
  const followUps = Array.isArray(state.pendingStoryFollowUps) ? state.pendingStoryFollowUps : [];
  followUps.forEach(item => {
    item.weeks = Math.max(0, (Number(item.weeks) || 0) - 1);
    if (seasonEnded && Number(item.seasons) > 0) item.seasons = Math.max(0, item.seasons - 1);
  });
  const storyBlockedByOtherEvent = Boolean(state.injury || state.transferOffer ||
    state.nationalInvite || state.pendingPressConference);
  const readyFollowUp = storyBlockedByOtherEvent
    ? null
    : followUps.find(item => item.weeks <= 0 && (Number(item.seasons) || 0) <= 0);
  if (readyFollowUp) {
    state.pendingStoryFollowUps = followUps.filter(item => item !== readyFollowUp);
    const followUpEvent = STORY_EVENTS.find(item => item.id === readyFollowUp.id);
    const occurs = !Number.isFinite(readyFollowUp.chance) || gameRandom() < readyFollowUp.chance;
    if (followUpEvent && occurs) {
      state.storyEvent = {
        ...followUpEvent,
        reason: readyFollowUp.source
          ? `${readyFollowUp.source} kararının sonucu şimdi geri döndü.`
          : "Önceki kararının sonucu şimdi geri döndü."
      };
    } else if (!occurs) {
      addNews("Eski kararın sessiz kaldı", `${readyFollowUp.source || "Önceki kararının"} etkisi bu kez görünmedi; hikâyen yeni bir yön aldı.`, "Kariyer Hafızası");
    }
  } else {
    state.pendingStoryFollowUps = followUps.filter(item =>
      item.weeks > 0 || (Number(item.seasons) || 0) > 0 || storyBlockedByOtherEvent
    );
    if (!storyBlockedByOtherEvent) queueStoryEvent();
  }
  state.page = state.player.age >= 35 ? "dashboard" : "week";
  render();
}
function evaluateCareerBreakpoints() {
  if (!state.player) return;
  state.careerBreakpoints = Array.isArray(state.careerBreakpoints) ? state.careerBreakpoints : [];
  const existing = new Set(state.careerBreakpoints.map(item => item.id));
  const average = state.matches ? state.ratingTotal / state.matches : 0;
  const definitions = [
    { id: "first-professional", age: 18, chance: 0.85, condition: state.matches >= 1,
      title: "İlk profesyonel maçın", detail: "Profesyonel kariyerinin ilk resmi maçına çıktın." },
    { id: "big-offer", age: 19, chance: 0.45, condition: state.stats.fame >= 45 && average >= 7.2,
      title: "Büyük kulüpten teklif", detail: "Performansın büyük kulüplerin radarına girdi." },
    { id: "europe-first", age: 20, chance: 0.55, condition: state.careerStage === "international",
      title: "Avrupa'da ilk maç", detail: "Avrupa sahnesinde ilk profesyonel maçını oynadın." },
    { id: "captain-assistant", age: 21, chance: 0.50, condition: state.captain || state.coachTrust >= 85,
      title: "Kaptan yardımcısı", detail: "Teknik direktör seni kaptan yardımcısı için değerlendirdi." }
  ];
  definitions.forEach(item => {
    if (existing.has(item.id) || state.player.age < item.age || !item.condition || gameRandom() >= item.chance) return;
    const breakpoint = { id: item.id, title: item.title, detail: item.detail, age: state.player.age, season: state.season, week: state.week };
    state.careerBreakpoints.push(breakpoint);
    state.careerBreakpoints = state.careerBreakpoints.slice(-20);
    addNews("Kariyer kırılma noktası", `${item.title}: ${item.detail}`, "Kişisel Dosya");
    recordDecision("Kariyer kırılma noktası", item.title, "Kariyer yolu değişti", item.detail);
  });
}
function processWorldEvents() {
  state.worldState = state.worldState && typeof state.worldState === "object"
    ? state.worldState
    : { nextEventWeek: 8, transfers: [], managerChanges: [], teamDevelopment: {} };
  state.worldState.nextEventWeek = Number.isFinite(state.worldState.nextEventWeek)
    ? state.worldState.nextEventWeek
    : state.week + 8;
  if (state.week < state.worldState.nextEventWeek) return;
  state.worldState.nextEventWeek = state.week + randomInt(5, 10);
  const clubs = state.standings.map(team => team.name).filter(Boolean);
  if (!clubs.length) return;
  const club = clubs[randomInt(0, clubs.length - 1)];
  const roll = gameRandom();
  if (roll < 0.34) {
    const managers = ["Mauro Silva", "Daniel Weber", "Hakan Kaya", "Marco Rinaldi", "Lucien Moreau"];
    const manager = managers[randomInt(0, managers.length - 1)];
    const change = { club, manager, week: state.week, season: state.season };
    state.worldState.managerChanges.push(change);
    state.worldState.managerChanges = state.worldState.managerChanges.slice(-20);
    if (teamBaseName(club) === teamBaseName(currentClub())) {
      state.coachProfile = { name: manager, style: "Yeni sezon sistemi", attitude: "Kararlı" };
    }
    addNews("Teknik direktör değişikliği", `${teamLabel(club)} teknik direktörünü değiştirdi. Yeni hoca ${manager}.`, "Dünya Futbolu");
  } else if (roll < 0.68) {
    const targetPool = professionalTeamPool(state.leagueCountry, state.proTier)
      .filter(team => teamBaseName(team) !== teamBaseName(club));
    const target = targetPool.length ? targetPool[randomInt(0, targetPool.length - 1)] : "Avrupa kulübü";
    const transfer = { club, target, week: state.week, season: state.season };
    state.worldState.transfers.push(transfer);
    state.worldState.transfers = state.worldState.transfers.slice(-20);
    const sourceStrength = getTeamStrength(club, state.proTier);
    const targetStrength = getTeamStrength(target, state.proTier);
    state.teamRatings[club] = clamp(sourceStrength - randomInt(0, 2), 35, 100);
    state.teamRatings[target] = clamp(targetStrength + randomInt(0, 2), 35, 100);
    addNews("Dünya transfer hareketi", `${teamLabel(club)}, ${teamLabel(target)} ile transfer görüşmelerini gündeme taşıdı.`, "Dünya Futbolu");
  } else {
    const current = getTeamStrength(club, state.proTier);
    const change = randomInt(-1, 2);
    state.teamRatings[club] = clamp(current + change, 35, 100);
    state.worldState.teamDevelopment[club] = (Number(state.worldState.teamDevelopment[club]) || 0) + change;
    addNews("Rakip takım gelişimi", `${teamLabel(club)} genç kadrosu ve sezon performansıyla takım gücünü ${change >= 0 ? "artırdı" : "düşürdü"}.`, "Dünya Futbolu");
  }
}
function buyProduct(id) {
  const item = getItem(id);
  if (!item || state.inventory.includes(id)) return;
  if (state.match && state.match.phase === "live") { toast("Canlı maç sürerken market işlemleri kilitli."); return; }
  if (item.tier >= 3 && (!state.pro || state.proTier < item.tier)) { toast(`${productTierName(item.tier)} ürünler için aynı seviyedeki profesyonel lig gerekir.`); return; }
  if (state.money < item.cost) { toast("Bu ürün için bakiyen yetersiz."); return; }
  state.money -= item.cost;
  state.inventory.push(id);
  applyProductEffects(item.purchaseEffects);
  if (item.kind === "boot") state.equipped.boot = id;
  toast(`${item.name} gardırobuna eklendi.`);
  render();
}
function equipProduct(id) {
  const item = getItem(id);
  if (!item || !state.inventory.includes(id) || item.kind === "consumable") return;
  state.equipped[item.kind] = id;
  toast(`${item.name} kuşanıldı.`);
  render();
}
function useProduct(id) {
  const item = getItem(id);
  if (!item || item.kind !== "consumable" || !state.inventory.includes(id)) return;
  if (state.match && state.match.phase === "live") { toast("Canlı maç sürerken ürün kullanamazsın."); return; }
  state.consumableUseWeeks = state.consumableUseWeeks || {};
  if (state.consumableUseWeeks[id] === state.week) {
    toast("Bu ürünü bu hafta zaten kullandın.");
    return;
  }
  state.consumableUseWeeks[id] = state.week;
  applyProductEffects(item.consumeEffects);
  state.inventory = state.inventory.filter(itemId => itemId !== id);
  toast(`${item.name} kullanıldı; ürün envanterden çıkarıldı.`);
  render();
}
function buyAsset(value) {
  const [type, id] = value.split(":");
  const catalogs = { home: HOME_ASSETS, car: VEHICLES, entertainment: ENTERTAINMENT_ASSETS };
  const asset = catalogs[type] && catalogs[type].find(item => item.id === id);
  if (!asset || state[type] === id) return;
  if (state.proTier < asset.tier) { toast("Bu ev veya araç için üst liglere çıkmalısın."); return; }
  const previousVehicle = type === "car" && state.car ? vehicleDetails(state.car) : null;
  const tradeIn = previousVehicle ? Math.floor(previousVehicle.cost * 0.25) : 0;
  const netCost = Math.max(0, asset.cost - tradeIn);
  if (state.money < netCost) { toast("Bu satın alma için bakiyen yetersiz."); return; }
  state.money -= netCost;
  state[type] = id;
  if (type === "car") {
    state.carCondition = 100;
    state.carMirrorBroken = false;
  }
  applyProductEffects(asset.purchaseEffects);
  state.stats.morale = clamp(state.stats.morale + (type === "home" ? 2 : type === "entertainment" ? 3 : asset.type === "car" ? 1 : 0));
  state.stats.stress = clamp(state.stats.stress - (type === "home" || type === "entertainment" ? 2 : 0));
  render();
  toast(type === "home" ? "Yeni evin hayırlı olsun!" : type === "entertainment" ? "Eğlence setin hazır; dinlenme bonusu açıldı." : tradeIn ? `Araç takası tamamlandı; ${moneyText(tradeIn)} takas değeri düşüldü.` : "Garajına yeni araç eklendi!");
}
function buyDietitian() {
  if (state.dietitianWeeks || state.money < 2500) { toast("Diyetisyen programı için ₺2.500 gerekiyor ve mevcut programın bitmiş olmalı."); return; }
  state.money -= 2500;
  state.dietitianWeeks = 4;
  state.stats.energy = clamp(state.stats.energy + 10);
  state.stats.fatigue = clamp(state.stats.fatigue - 8);
  toast("Dört haftalık diyetisyen programın başladı.");
  render();
}
function deliveryShift() {
  const vehicle = vehicleDetails(state.car);
  if (!vehicle || vehicle.type !== "motorcycle" || state.carMirrorBroken || state.deliveryShiftWeek === state.week) return;
  if (state.pro || state.professionalAcademy) { toast("Profesyonel kariyerde kurye vardiyası yapamazsın."); return; }
  state.deliveryShiftWeek = state.week;
  state.money += vehicle.deliveryReward;
  state.stats.energy = clamp(state.stats.energy - 8);
  state.stats.fatigue = clamp(state.stats.fatigue + 5);
  if (gameRandom() < vehicle.crashRisk) {
    state.carMirrorBroken = true;
    state.carCondition = Math.max(0, state.carCondition - 25);
    addNews("Motorla küçük kaza", "Kurye vardiyasında aynan kırıldı; tamir edilene kadar yeni vardiya yapamazsın.");
    toast(`Vardiyan ₺${vehicle.deliveryReward} kazandırdı ama motor aynası kırıldı.`);
  } else toast(`Kurye vardiyası ₺${vehicle.deliveryReward} kazandırdı; enerji ve yorgunluğun etkilendi.`);
  render();
}
function shareMotorVlog() {
  const vehicle = vehicleDetails(state.car);
  if (!vehicle || vehicle.type !== "motorcycle" || state.motorVlogWeek === state.week) return;
  state.motorVlogWeek = state.week;
  const followers = vehicle.vlogFollowers || 25;
  state.mediaFollowers += followers;
  state.stats.fame = clamp(state.stats.fame + 1);
  state.recentComments.unshift("Motor vlogun mahallede ilgi gördü.");
  state.recentComments = state.recentComments.slice(0, 4);
  toast(`Motor vlogun ${followers} yeni takipçi getirdi.`);
  render();
}
function repairVehicle() {
  const vehicle = vehicleDetails(state.car);
  if (!vehicle || !state.carMirrorBroken) return;
  if (state.money < vehicle.repairCost) { toast(`Tamir için ${moneyText(vehicle.repairCost)} gerekiyor.`); return; }
  state.money -= vehicle.repairCost;
  state.carMirrorBroken = false;
  state.carCondition = Math.min(100, state.carCondition + 25);
  toast("Motor aynası tamir edildi; kurye vardiyalarına dönebilirsin.");
  render();
}
function maintenanceVehicle() {
  if (!state.car) { toast("Garajında bakım yaptırılacak araç yok."); return; }
  const cost = state.carCondition < 50 ? 1800 : 900;
  if (state.money < cost) { toast(`Bakım için ${moneyText(cost)} gerekiyor.`); return; }
  state.money -= cost;
  state.carCondition = Math.min(100, state.carCondition + 20);
  state.stats.stress = clamp(state.stats.stress - 2);
  toast(`Araç bakımı tamamlandı. Durum %${state.carCondition}.`);
  render();
}
function takeLoan() {
  if (state.money > EMERGENCY_LOAN_BALANCE_LIMIT || state.debt > 0) { toast("Bu oyun içi kredi şu an kullanılamıyor."); return; }
  state.money += 2000;
  state.debt = 2600;
  state.debtWeeks = 0;
  state.pendingEvents = Array.isArray(state.pendingEvents) ? state.pendingEvents : [];
  state.pendingEvents = state.pendingEvents.filter(event => event.type !== "debt");
  toast("₺2.000 oyun içi borç aldın. Geri ödeme ₺2.600.");
  render();
}
function repayDebt(amount) {
  if (!state.debt || amount <= 0) { toast("Aktif borç bulunmuyor."); return; }
  amount = Math.min(state.debt, state.money, amount, 5000);
  if (amount <= 0) { toast("Ödeme için yeterli bakiye yok."); return; }
  state.money -= amount;
  state.debt = Math.max(0, state.debt - amount);
  if (!state.debt) { state.debtWeeks = 0; state.pendingEvents = state.pendingEvents.filter(event => event.type !== "debt"); }
  toast("Borç ödemesi yapıldı.");
  render();
}
function psychologistSession() {
  if (state.psychSessionWeek === state.week) { toast("Bu hafta psikolog seansını zaten aldın."); return; }
  if (state.money < 500) { toast("Spor psikoloğu seansı için ₺500 gerekiyor."); return; }
  state.money -= 500;
  state.psychSessionWeek = state.week;
  state.stats.mental = clamp(state.stats.mental + 18);
  state.stats.stress = clamp(state.stats.stress - 12);
  state.stats.morale = clamp(state.stats.morale + 2);
  state.returnFear = false;
  toast("Spor psikoloğu seansı tamamlandı. Mental dayanıklılığın yükseldi.");
  render();
}
function visitFamily() {
  if (state.familyVisitCooldown > 0) return;
  state.familyVisitCooldown = 4;
  state.stats.family = clamp(state.stats.family + 8);
  state.stats.morale = clamp(state.stats.morale + 8);
  state.stats.stress = clamp(state.stats.stress - 8);
  state.stats.mental = clamp(state.stats.mental + 2);
  toast("Ailenle vakit geçirdin; moralin ve mental dayanıklılığın toparlandı.");
  render();
}
function supportCommunity() {
  if (state.supportCommunityWeek === state.week) { toast("Bu hafta mahalleye zaten destek verdin."); return; }
  if (state.money < 300) return;
  state.money -= 300;
  state.supportCommunityWeek = state.week;
  state.communitySupport++;
  state.stats.family = clamp(state.stats.family + 2);
  state.stats.fame = clamp(state.stats.fame + 1);
  state.fanLove = clamp(state.fanLove + 2);
  addNews("Mahallene destek oldun", `${state.player.name}, eski çevresine yaptığı katkıyla taraftarların takdirini kazandı.`);
  toast("Mahalle desteğin aile bağını ve taraftar sevgisini güçlendirdi.");
  render();
}
function retireFromFootball(role) {
  if (!["coach", "commentator", "continue"].includes(role) || state.player.age < 35) return;
  if (state.storyEvent && role !== "continue") { toast("Emeklilik kararından önce kariyer hikâyesindeki olayı yanıtla."); return; }
  if (role === "continue") {
    if (state.player.age >= 40) { toast("Futbolcu kariyerinin en fazla 40 yaşına kadar sürmesine izin verilir."); return; }
    state.retirementPromptSeason = state.season;
    state.page = "week";
    render();
    toast("Bir sezon daha futbolculuk kariyerine devam ediyorsun.");
    return;
  }
  state.careerRetired = true;
  state.retirementRole = role;
  state.coachCareer = role === "coach" ? { seasons: 0, wins: 0, trophies: 0, club: currentClub(), lastSeason: null } : null;
  state.retirementReview = {
    age: state.player.age, club: currentClub(), league: currentLeague(), matches: state.matches,
    goals: state.goals, assists: state.assists, average: state.matches ? Number((state.ratingTotal / state.matches).toFixed(1)) : 0,
    nationalCaps: state.nationalCaps, marketValue: state.marketValue, captain: state.captain,
    returnToRoots: state.storyTraits.returnToRoots
  };
  state.page = "retired";
  render();
  save();
}
function advanceRetiredInvestmentYear(renderAfter = true) {
  if (!state.careerRetired) return false;
  for (let weekIndex = 0; weekIndex < 34; weekIndex++) {
    state.week++;
    const sponsorPay = state.activeSponsor ? state.activeSponsor.weeklyIncome : 0;
    const sponsorInvestment = Math.floor(sponsorPay * state.investments.sponsorAllocationPercent / 100);
    state.money += sponsorPay - sponsorInvestment;
    if (state.activeSponsor) {
      state.activeSponsor.weeksLeft--;
      if (state.activeSponsor.weeksLeft <= 0) {
        addNews("Sponsorluk dönemi tamamlandı", `${state.activeSponsor.brand} iş birliğinin süresi sona erdi.`);
        state.activeSponsor = null;
      }
    }
    processInvestmentWeek(state.week);
    if (sponsorInvestment > 0) sponsorFundContribution(sponsorInvestment);
    updateInvestmentMilestones();
  }
  state.investments.postCareerYears++;
  addInvestmentHistory({
    type: "year",
    title: "Futbol sonrası bir yıl",
    text: "Portföy değerleri, kira gelirleri ve işletme payları güncellendi.",
    amount: 0
  });
  if (renderAfter) {
    render();
    toast("Bir yıl geçti; futbol sonrası yatırımların ve gelirlerin güncellendi.");
  }
  return true;
}
function playCoachSeason() {
  const career = state.coachCareer;
  if (!state.careerRetired || state.retirementRole !== "coach" || !career || career.seasons >= 3) return;
  advanceRetiredInvestmentYear(false);
  const wins = randomInt(7, 17) + Math.round((state.stats.mental + state.coachTrust) / 50);
  const finalWins = Math.min(20, wins);
  const champion = finalWins >= 15;
  career.seasons++;
  career.wins += finalWins;
  if (champion) career.trophies++;
  career.lastSeason = { wins: finalWins, champion };
  addNews(champion ? "Teknik direktör olarak şampiyonluk" : "İlk hocalık sezonu tamamlandı", `${teamLabel(career.club)} ile ${finalWins} galibiyet aldın${champion ? " ve kupayı kaldırdın" : ""}.`);
  toast(champion ? "Teknik direktörlük kariyerinde kupa kazandın!" : "Teknik direktörlük sezonun tamamlandı.");
  render();
}
function makePost() {
  if (!state.pro && !state.professionalAcademy) { toast("Sosyal medya akışı profesyonel ligde açılır."); return; }
  if (state.postWeek === state.week) { toast("Bu hafta zaten bir paylaşım yaptın."); return; }
  if (state.money < 50) { toast("Paylaşım için ₺50 gerekiyor."); return; }
  state.money -= 50;
  state.postWeek = state.week;
  const engagement = randomInt(60, 300);
  state.mediaFollowers += engagement;
  state.stats.fame = clamp(state.stats.fame + (engagement > 180 ? 2 : 1), 0, leaguePrestigeProfile().fameCap);
  state.fanLove = clamp(state.fanLove + (engagement > 180 ? 2 : 1));
  state.recentComments.unshift(engagement > 180 ? "Bu paylaşım kısa sürede yayıldı, tebrikler!" : "Yeni paylaşım geldi, başarılar!");
  state.recentComments = state.recentComments.slice(0, 4);
  render();
  toast(`Paylaşımın ${engagement} etkileşim aldı.`);
}
function confirmReset() {
  showConfirmationDialog({
    title: "Aktif kariyeri sil?",
    message: `Kariyer ${activeSlot + 1} kalıcı olarak silinecek. Diğer kayıt yuvaları korunur. Bu işlem geri alınamaz.`,
    confirmLabel: "Kariyeri sil",
    onConfirm: resetActiveCareer
  });
}
function resetActiveCareer() {
  try {
    const slots = readSaveSlots();
    slots[activeSlot] = null;
    writeSaveSlots(slots);
    localStorage.setItem(ACTIVE_SLOT_KEY, String(activeSlot));
    localStorage.removeItem(SAVE_KEY);
  }
  catch (error) { console.error("Kariyer silinemedi:", error); toast("Kariyer silinemedi. Tarayıcı depolama alanını kontrol et."); return; }
  clearTimeout(activeToast);
  state = freshState();
  advanceWeekInProgress = false;
  shopFilter = "all"; shopTierFilter = "all"; shopSearch = "";
  render();
  toast("Kariyer silindi. Yeni bir başlangıç yapabilirsin.");
  openDialogExclusively(document.getElementById("start-dialog"));
}
function bindEvents() {
  window.addEventListener("storage", event => {
    if (event.key !== SAVE_SLOTS_REVISION_KEY || !state.player || event.newValue === lastSavedSlotsRaw) return;
    saveConflictNotified = true;
    toast("Kariyer başka bir sekmede değişti; bu sekmeden otomatik kayıt durduruldu.");
  });
  const confirmationDialog = document.getElementById("confirm-dialog");
  const dismissConfirmation = () => {
    pendingConfirmation = null;
    if (confirmationDialog.open) confirmationDialog.close();
  };
  document.getElementById("confirm-cancel").addEventListener("click", dismissConfirmation);
  document.getElementById("confirm-accept").addEventListener("click", () => {
    const action = pendingConfirmation;
    pendingConfirmation = null;
    confirmationDialog.close();
    if (action) action();
  });
  confirmationDialog.addEventListener("cancel", event => {
    event.preventDefault();
    dismissConfirmation();
  });
  const welcomeDialog = document.getElementById("welcome-dialog");
  if (welcomeDialog) welcomeDialog.addEventListener("cancel", event => event.preventDefault());
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !confirmationDialog.open) return;
    event.preventDefault();
    dismissConfirmation();
  });
  document.addEventListener("click", event => {
    if (event.target.closest("#toggle-sidebar")) {
      if (window.innerWidth < 1024) return;
      document.querySelector(".app-shell")?.classList.toggle("sidebar-collapsed");
      return;
    }
    if (event.target.closest("#mobile-save-game")) {
      if (!state.player) { toast("Önce bir kariyer başlat."); return; }
      if (save()) toast("Kariyerin kaydedildi.");
      return;
    }
    if (event.target.closest("#mobile-manage-careers")) {
      openCareerManager();
      return;
    }
    if (event.target.closest("#mobile-reset-game")) {
      confirmReset();
      return;
    }
    if (event.target.closest("[data-profile='open']")) {
      event.preventDefault();
      openProfileDialog();
      return;
    }
    if (event.target.closest("#close-profile")) {
      document.getElementById("profile-dialog").close();
      return;
    }
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) { event.preventDefault(); activatePage(pageButton.dataset.page); return; }
    if (event.target.closest("#manage-careers") || event.target.closest("#manage-careers-start")) {
      openCareerManager();
      return;
    }
    if (event.target.closest("#close-careers")) {
      document.getElementById("career-dialog").close();
      const returnToWelcome = careerManagerReturnToWelcome;
      careerManagerReturnToWelcome = false;
      if (!state.player) openDialogExclusively(returnToWelcome
        ? document.getElementById("welcome-dialog")
        : document.getElementById("start-dialog"));
      return;
    }
    const deleteSlotButton = event.target.closest("[data-slot-delete]");
    if (deleteSlotButton) {
      deleteCareerSlot(Number(deleteSlotButton.dataset.slotDelete));
      return;
    }
    const slotButton = event.target.closest("[data-slot-open]");
    if (slotButton) {
      switchCareerSlot(Number(slotButton.dataset.slotOpen));
      return;
    }
    if (event.target.closest("#save-game")) {
      if (!state.player) { toast("Önce bir kariyer başlat."); return; }
      if (save()) toast("Kariyerin kaydedildi.");
      return;
    }
    const planButton = event.target.closest("[data-plan]");
    if (planButton) {
      if (state.matchPlayed || state.planSkipped) return;
      state.selectedPlan = state.selectedPlan === planButton.dataset.plan ? null : planButton.dataset.plan;
      render();
      return;
    }
    if (event.target.closest("#fast-forward-week")) {
      advanceToImportantEvent();
      return;
    }
    if (event.target.closest("[data-download-season-card]")) {
      downloadSeasonCard();
      return;
    }
    const trainingFocusButton = event.target.closest("[data-training-focus]");
    if (trainingFocusButton) {
      if (!TRAINING_FOCI.some(focus => focus.id === trainingFocusButton.dataset.trainingFocus)) return;
      state.trainingFocus = trainingFocusButton.dataset.trainingFocus;
      render();
      return;
    }
    if (event.target.closest("[data-shop-more]")) {
      shopVisibleCount += 48;
      render();
      return;
    }
    const buyButton = event.target.closest("[data-buy]");
    if (buyButton) { buyProduct(buyButton.dataset.buy); return; }
    const useButton = event.target.closest("[data-use]");
    if (useButton) { useProduct(useButton.dataset.use); return; }
    const equipButton = event.target.closest("[data-equip]");
    if (equipButton) { equipProduct(equipButton.dataset.equip); return; }
    const assetButton = event.target.closest("[data-asset]");
    if (assetButton) { buyAsset(assetButton.dataset.asset); return; }
    const investmentBuyButton = event.target.closest("[data-investment-buy]");
    if (investmentBuyButton) { buyInvestment(investmentBuyButton.dataset.investmentBuy); return; }
    const investmentSaleButton = event.target.closest("[data-investment-sale]");
    if (investmentSaleButton) { requestInvestmentSale(investmentSaleButton.dataset.investmentSale); return; }
    const investmentCancelButton = event.target.closest("[data-investment-cancel-sale]");
    if (investmentCancelButton) { cancelInvestmentSale(investmentCancelButton.dataset.investmentCancelSale); return; }
    const choiceButton = event.target.closest("[data-match-choice]");
    if (choiceButton) { resolveHighlight(Number(choiceButton.dataset.matchChoice)); return; }
    const teamCommunicationButton = event.target.closest("[data-team-communication]");
    if (teamCommunicationButton) {
      resolveTeamCommunication(Number(teamCommunicationButton.dataset.teamCommunication));
      return;
    }
    const storyChoiceButton = event.target.closest("[data-story-choice]");
    if (storyChoiceButton) { resolveStoryChoice(Number(storyChoiceButton.dataset.storyChoice)); return; }
    const mentalityButton = event.target.closest("[data-mentality]");
    if (mentalityButton) { setMentality(mentalityButton.dataset.mentality); return; }
    const matchModeButton = event.target.closest("[data-match-mode]");
    if (matchModeButton) {
      if (!["interactive", "simulate", "critical"].includes(matchModeButton.dataset.matchMode)) return;
      state.matchPlayMode = matchModeButton.dataset.matchMode;
      render();
      return;
    }
    const matchSpeedButton = event.target.closest("[data-match-speed]");
    if (matchSpeedButton) {
      if (!Object.prototype.hasOwnProperty.call(MATCH_CLOCK_SPEEDS, matchSpeedButton.dataset.matchSpeed)) return;
      state.matchSpeed = matchSpeedButton.dataset.matchSpeed;
      render();
      return;
    }
    const transferButton = event.target.closest("[data-transfer]");
    if (transferButton) { decideTransfer(transferButton.dataset.transfer === "accept"); return; }
    const pressButton = event.target.closest("[data-press]");
    if (pressButton) { resolvePressConference(Number(pressButton.dataset.press)); return; }
    const perkButton = event.target.closest("[data-perk]");
    if (perkButton) { choosePerk(perkButton.dataset.perk); return; }
    const contractButton = event.target.closest("[data-contract]");
    if (contractButton) { makeContractDemand(contractButton.dataset.contract); return; }
    const agentButton = event.target.closest("[data-agent]");
    if (agentButton) { answerAgentOffer(agentButton.dataset.agent === "accept"); return; }
    const sponsorButton = event.target.closest("[data-sponsor]");
    if (sponsorButton) { answerSponsorOffer(sponsorButton.dataset.sponsor === "accept"); return; }
    const nationalButton = event.target.closest("[data-national]");
    if (nationalButton) { resolveNationalInvite(nationalButton.dataset.national === "accept"); return; }
    const loanButton = event.target.closest("[data-loan]");
    if (loanButton) { decideLoan(loanButton.dataset.loan === "accept"); return; }
    const retireButton = event.target.closest("[data-retire]");
    if (retireButton) { retireFromFootball(retireButton.dataset.retire); return; }
    if (event.target.closest("#complete-week")) { applyPlan(state.selectedPlan); return; }
    if (event.target.closest("#skip-plan")) { skipPlan(); return; }
    if (event.target.closest("#continue-week")) {
      if (state.selectedPlan && !state.planSkipped) applyPlan(state.selectedPlan);
      else skipPlan();
      return;
    }
    if (event.target.closest("#substitution-entry")) { enterMatchAsSubstitute(); return; }
    if (event.target.closest("#kickoff")) { beginMatch(); return; }
    if (event.target.closest("#play-cup")) { beginMatch(); return; }
    if (event.target.closest("#advance-week")) { advanceWeek(); return; }
    if (event.target.closest("#skip-match")) {
      const cupMatch = prepareCupWeek();
      if (!state.leagueMatchPlayed) {
        const opponent = nextOpponent();
        const fixture = fixtureForCurrentRound();
        const fixtureExists = !state.leagueKind || !state.fixtures.length || Boolean(fixture);
        const result = fixtureExists
          ? simulatePlayerFixture(opponent, false, fixture)
          : { scoreFor: 0, scoreAgainst: 0 };
        const scoreLabel = fixtureExists ? `${result.scoreFor}-${result.scoreAgainst} · Maç dışı` : "Maçsız hafta";
        state.match = {
          phase: "final", competition: "league", opponent, home: result.home, away: result.away,
          scoreFor: result.scoreFor, scoreAgainst: result.scoreAgainst,
          minute: fixtureExists ? 90 : 0, goals: 0, assists: 0,
          log: [{ text: fixtureExists ? "Sakatlık nedeniyle kadroda yer almadın." : "Fikstürde maçın yok; dinlendin.", value: scoreLabel }],
          rating: 0, outcome: fixtureExists ? "Sakatlık · maç dışı" : "Maçsız hafta"
        };
        recordLeagueRound(state.match);
        state.leagueMatchPlayed = true;
      }
      if (cupMatch) {
        const fixture = cupMatch.fixture;
        const result = simulatePlayerFixture(
          fixture.home === currentClub() ? fixture.away : fixture.home,
          false, fixture, cupMatch.competition.id
        );
        recordCupMatch({
          competitionId: cupMatch.competition.id,
          home: fixture.home,
          away: fixture.away,
          homeScore: fixture.home === currentClub() ? result.scoreFor : result.scoreAgainst,
          awayScore: fixture.away === currentClub() ? result.scoreFor : result.scoreAgainst
        });
        state.cupMatchPlayed = true;
      }
      updateWeeklyMatchCompletion();
      advanceWeek();
      return;
    }
    if (event.target.closest("#take-loan")) { takeLoan(); return; }
    if (event.target.closest("#repay-debt")) { repayDebt(Math.min(state.debt, 5000)); return; }
    if (event.target.closest("#pay-all-debt")) { repayDebt(state.debt); return; }
    if (event.target.closest("#private-physio")) { treatInjury(); return; }
    if (event.target.closest("#early-return")) { earlyReturn(); return; }
    if (event.target.closest("#psych-session")) { psychologistSession(); return; }
    if (event.target.closest("#buy-dietitian")) { buyDietitian(); return; }
    if (event.target.closest("#delivery-shift")) { deliveryShift(); return; }
    if (event.target.closest("#motor-vlog")) { shareMotorVlog(); return; }
    if (event.target.closest("#repair-vehicle")) { repairVehicle(); return; }
    if (event.target.closest("#maintenance-vehicle")) { maintenanceVehicle(); return; }
    if (event.target.closest("#visit-family")) { visitFamily(); return; }
    if (event.target.closest("#support-community")) { supportCommunity(); return; }
    if (event.target.closest("#team-talk")) { captainTeamTalk(); return; }
    if (event.target.closest("#coach-season")) { playCoachSeason(); return; }
    if (event.target.closest("#advance-retired-year")) { advanceRetiredInvestmentYear(); return; }
    if (event.target.closest("#make-post")) { makePost(); return; }
    if (event.target.closest("#archive-career")) {
      state.careerArchived = true;
      if (save()) toast("Tamamlanan kariyer kaydedildi.");
      render();
      return;
    }
    if (event.target.closest("#delete-career")) { confirmReset(); return; }
    if (event.target.closest("#reset-game")) { confirmReset(); return; }
  });
  document.addEventListener("change", event => {
    if (event.target.id === "shop-filter") { shopFilter = event.target.value; shopVisibleCount = 48; render(); }
    if (event.target.id === "shop-tier") { shopTierFilter = event.target.value; shopVisibleCount = 48; render(); }
    if (event.target.id === "sponsor-investment-allocation") {
      const percent = Number(event.target.value);
      if (![0, 25, 50, 75].includes(percent)) { toast("Bu sponsorluk yatırım oranı desteklenmiyor."); return; }
      state.investments.sponsorAllocationPercent = percent;
      render();
      toast(`Sponsorluk gelirinin %${percent} oranı ${percent ? "fon hesabına aktarılacak" : "yatırıma ayrılmayacak"}.`);
    }
    if (event.target.dataset.appearance) {
      const field = event.target.dataset.appearance;
      if (["match", "street", "grooming"].includes(field)) {
        state.appearance[field] = event.target.value;
        save();
        render();
        toast("Görünüm tercihlerin kaydedildi.");
      }
    }
  });
  document.addEventListener("input", event => {
    if (event.target.id === "shop-search") {
      shopSearch = event.target.value;
      shopVisibleCount = 48;
      clearTimeout(shopSearchTimer);
      shopSearchTimer = setTimeout(() => render({ saveState: false }), 140);
    }
  });
}
let feedbackFormBound = false;
let runtimeErrorSummary = "";
function bindFeedbackForm() {
  if (feedbackFormBound) return;
  const feedbackForm = document.querySelector(".feedback-form");
  if (!feedbackForm) return;
  feedbackFormBound = true;
  feedbackForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!feedbackForm.reportValidity()) return;
    const submitButton = feedbackForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    try {
      const body = new URLSearchParams(new FormData(feedbackForm)).toString();
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body
      });
      if (!response.ok) throw new Error(`Sunucu ${response.status} yanıtı verdi.`);
      feedbackForm.reset();
      toast("Geri bildirimin gönderildi. Teşekkürler.");
    } catch (error) {
      console.error("Geri bildirim gönderilemedi:", error);
      if (["localhost", "127.0.0.1", "::1"].includes(location.hostname)) {
        toast("Yerel sunucu geri bildirim almaz (HTTP 405). Gönderimi yayımlanmış sürümde deneyebilirsin.");
      } else if (navigator.onLine) {
        toast("Geri bildirim sunucusu isteği kabul etmedi. Biraz sonra tekrar dene.");
      } else {
        toast("İnternet bağlantısı yok. Bağlantı kurulduğunda tekrar gönderebilirsin.");
      }
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}
function reportRuntimeError(error) {
  console.error("Yakalanmamış oyun hatası:", error);
  clearTimeout(autoSaveTimer);
  autoSaveTimer = null;
  runtimeRecoveryRequired = true;
  let stateRecovered = false;
  if (lastStableStateSnapshot) {
    try {
      state = JSON.parse(lastStableStateSnapshot);
      stateRecovered = true;
    } catch (recoveryError) {
      console.error("Son güvenli oyun durumu geri yüklenemedi:", recoveryError);
    }
  }
  runtimeStateRecovered = stateRecovered;
  const message = error instanceof Error
    ? error.message
    : typeof error === "string" ? error : "Beklenmeyen bir oyun hatası.";
  runtimeErrorSummary = message.replace(/\s+/g, " ").trim().slice(0, 320) || "Beklenmeyen bir oyun hatası.";
  const dialog = document.getElementById("runtime-error-dialog");
  if (dialog && !dialog.open) dialog.showModal();
}
function bindRuntimeErrorDialog() {
  const dialog = document.getElementById("runtime-error-dialog");
  const dismiss = document.getElementById("runtime-error-dismiss");
  const reload = document.getElementById("runtime-error-reload");
  const feedback = document.getElementById("runtime-error-feedback");
  if (!dialog) return;
  if (dismiss) dismiss.addEventListener("click", () => {
    dialog.close();
    if (runtimeStateRecovered) {
      runtimeRecoveryRequired = false;
      runtimeStateRecovered = false;
      render();
    }
  });
  if (reload) reload.addEventListener("click", () => location.reload());
  if (!feedback) return;
  feedback.addEventListener("click", () => {
    bindFeedbackForm();
    const form = document.querySelector(".feedback-form");
    const messageField = form && form.querySelector('[name="message"]');
    const typeField = form && form.querySelector('[name="type"]');
    if (messageField) messageField.value = `Hata özeti: ${runtimeErrorSummary}`.slice(0, 1000);
    if (typeField) typeField.value = "Hata bildirimi";
    feedbackReturnToSettings = false;
    feedbackReturnToWelcome = false;
    dialog.close();
    const feedbackDialog = document.getElementById("feedback-dialog");
    if (!feedbackDialog.open) feedbackDialog.showModal();
    if (messageField) messageField.focus();
  });
}
window.addEventListener("error", event => {
  if (event.target !== window) return;
  if (!event.error && /^Script error/i.test(event.message)) return;
  reportRuntimeError(event.error || event.message);
  event.preventDefault();
});
window.addEventListener("unhandledrejection", event => {
  reportRuntimeError(event.reason);
  event.preventDefault();
});

function boot() {
  try {
    initializeApp();
  } catch (error) {
    reportRuntimeError(error);
  }
}
function initializeApp() {
  bindRuntimeErrorDialog();
  const requiredLeagueMethods = [
    "teamStrength", "evolveTeamStrength", "simulateMatch", "createRandom",
    "createGoalSchedule", "playerScoringChance", "playerConcessionChance"
  ];
  const leagueSimulation = window.LeagueSimulation;
  const missingLeagueMethods = requiredLeagueMethods.filter(method =>
    typeof (leagueSimulation && leagueSimulation[method]) !== "function"
  );
  if (missingLeagueMethods.length) {
    throw new Error(`Lig simülasyonu yüklenemedi (${missingLeagueMethods.join(", ")}). Sayfayı yenile.`);
  }
  const requiredInvestmentMethods = ["weeklyReturn", "updateAssetValue", "normalizePortfolio", "summarizePortfolio", "calculateNetWorth"];
  const missingInvestmentMethods = requiredInvestmentMethods.filter(method =>
    typeof (window.InvestmentSimulation && window.InvestmentSimulation[method]) !== "function"
  );
  if (missingInvestmentMethods.length) {
    throw new Error(`Yatırım simülasyonu yüklenemedi (${missingInvestmentMethods.join(", ")}). Sayfayı yenile.`);
  }
  initializeGameLogos();
  load();
  bindEvents();
  bindFeedbackForm();
  if ("serviceWorker" in navigator) {
    const isLocalDevelopment = ["localhost", "127.0.0.1", "::1"].includes(location.hostname);
    if (isLocalDevelopment) {
      navigator.serviceWorker.getRegistrations().then(registrations =>
        Promise.all(registrations.map(registration => registration.unregister()))
      ).catch(error => console.error("Yerel servis çalışanı kaldırılamadı:", error));
    } else {
      initializeServiceWorkerUpdates();
    }
  }
  window.addEventListener("pagehide", () => {
    if (state.player) save();
  });
  initStartDialog();
  render();
}
function initializeServiceWorkerUpdates() {
  let reloadAfterUpdate = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloadAfterUpdate) location.reload();
  });
  const updateNotice = document.getElementById("update-notice");
  const applyUpdate = document.getElementById("apply-update");
  const announceUpdate = registration => {
    if (!registration.waiting || !updateNotice || !applyUpdate) return;
    updateNotice.hidden = false;
    applyUpdate.onclick = () => {
      reloadAfterUpdate = true;
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
    };
  };
  navigator.serviceWorker.register("./sw.js").then(registration => {
    announceUpdate(registration);
    registration.addEventListener("updatefound", () => {
      const installing = registration.installing;
      if (!installing) return;
      installing.addEventListener("statechange", () => {
        if (installing.state === "installed" && navigator.serviceWorker.controller) announceUpdate(registration);
      });
    });
  }).catch(error => console.error("Çevrimdışı önbellek etkinleştirilemedi:", error));
}
boot();
