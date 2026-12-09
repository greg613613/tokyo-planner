const mapLists = {
  "Tokyo shops": ["https://maps.app.goo.gl/HmFs1LMZTXBbS1Z5A", "Shopping", "HINOYA|Kappabashi Kitchen Supply Town|beller鎌倉店|Uniqlo Ginza Flagship Store|Onitsuka Tiger Yellow Concept Store|cas:pace 殼空間|FU WA RI|Yohji Yamamoto Pour Homme (Seibu Shibuya Department Store)|ABC-MART GRAND STAGE Lumine Yurakucho shop|Kapital|Dengama|glänta kichijoji|Loft|Don Quijote Asakusa|Junky Special|BicCamera Shinjuku West Store|YushaKobo Custom Keyboard Shop|B-SIDE LABEL 原宿店|ABC-MART Shinjuku Honten Shop|GU Ginza Store|Seisuke Knife - Asakusa|Donguri Republic (Ghibli Store in Tokyo Skytree Town Solamachi)|Mori Art Museum Shop|TRAVELER’S FACTORY STATION|Nagaike Water Park|Sapporo Draft Beer Black Label THE BAR|Pokémon Store Tokyo Station Shop|Ginza Itoya|HANDS Ginza|BicCamera AKIBA|Animate Akihabara|2nd Street Shinjuku 2|Shinjuku Golden-Gai|Evisu Daikanyama Tokyo|2nd Street Daikanyama|SECOND HAND wholesale|Book-Off Shinjuku|GENERAL STORE RAILYARD 秋葉原|Nezu Shrine|Akihabara Radio Kaikan|Tokyo Solamachi|Yodobashi Ueno|Lawson Fujikawaguchiko Town hall|The Art of Tea TOKYO|Antiques Kimono Lily|Iwakiya|Tsurugaoka Hachiman-gu|Kiddy Land|HANDS Shinjuku Store|BicCamera Yurakucho Store|Daiso Marronnier Gate Ginza Store|Yanaka Ginza|77384 Miles Ave|Don Quijote Ginza Honkan|Chiikawa Bakery|9090 東京店|Levi’s Harajuku Store|Kirin City Plus Yokohama Bay Quarter|Ginza Loft|Pokémon Center DX|Nihombashi Takashimaya Shopping Center - New Building|Astop Akiba Culture's Zone shop|amiami Akihabara Figure Tower|FAMIMA FLAGSHIP STORE"],
  "Tokyo Monuments": ["https://maps.app.goo.gl/bzE1jo1neQvt3XYTA", "Sightseeing", "Takagi Shrine|Takeshita Street|Meguro River Cherry Blossoms Promenade|Cat St|Godzilla Head|Daikoku Parking Area|Zojo-ji|Hamarikyu Gardens|Suga Shrine Otokodan|Tsurugaoka Hachiman-gu|Karasumori Shrine|Yasukuni Shrine|Sakura Jingū Shrine|Koami Shrine|Lawson Fujikawaguchiko Town hall|Kawaguchi Asama Shrine|Yodobashi Ueno|Goryo Shrine|Akihabara Radio Kaikan|Evisu Daikanyama Tokyo|Ginza Itoya|Pokémon Store Tokyo Station Shop|Sapporo Draft Beer Black Label THE BAR|MUJI Ginza|Nagaike Water Park|Gōtoku-ji Temple|Akihabara Electric Town|Hachiko Statue|Tokyo Skytree|Kotoku-in|Kamakurakōkō-Mae Station|Shibuya Sky|Hie Shrine|Shibuya Scramble Crossing|Meiji Jingu|Sensō-ji|Akiba Shrine|Nezu Shrine"],
  "Tokyo Food": ["https://maps.app.goo.gl/848L4ajY2t5pHj3S7", "Food & drink", "Age.3|Ginza Tsubo-Yakiimo|Iyoshi Cola|Melon & Roman|YAKITORI Torikizoku Shibuya Mark City Mae Store|Jambo Hanare|牛たんの檸檬 秋葉原店|Maguroya Kurogin|Kasagawa Seafood Bowls|Jikasei MENSHO|Kaiten Sushi Numazuko|The Art of Tea TOKYO|Suzukien Asakusa matcha gelato|Imo Pippi|Ginkado|Gyukatsu Motomura Ueno Branch|Omoide Yokocho Memory Lane|Ichinoya Japanese Black Wagyu Asakusa|Chacha Koubou Futatsume|Kagetsudō Melon Pan|浅草うなな Asakusa Unana 国産鰻焼おにぎり"]
};

const tiktokCollection = "https://www.tiktok.com/@gfar2000/collection/Jap-7710095939142159135";
const tiktokPlaces = [
 ["Ginza","Food & drink","asukunavi.tokyo_food/video/7653816612549692693","Ginza Kagari~Creamy chicken paitan ramen"],
 ["Ginza","Food & drink","japan.munching/video/7712456709368712469","Maguro & Sakana Kaisenmeshi Nakamata~Seafood rice bowls"],
 ["Ginza","Food & drink","oneblogram/video/7705585911840509205","Tokyo Yakiniku Inoue Ginza~Wagyu hitsumabushi lunch"],
 ["Ginza","Food & drink","_jpproduction/video/7666119345809952014","Ginza Sand~Late-night beef filet katsu sandwich"],
 ["Ginza","Food & drink","alaybowker/video/7709539269362158866","Ginza Tsubo-Yakiimo~Clay-pot roasted sweet potatoes"],
 ["Ginza","Food & drink","baeareamunchies/video/7710659718565383454","Ginza Akebono~Shine Muscat daifuku is seasonal and listed through November 30"],
 ["Ginza","Food & drink","sushipotatoofficial/video/7645286639551663380","Book Cafe Bar Zikkai~Underground book café and bar"],
 ["Ginza","Food & drink","lavivienyc/video/7707129848107404557","Ginza Music Bar~Vinyl listening bar"],
 ["Ginza","Nightlife","makoto.mizuhara7/video/7701971703793978645","Rocky Top Ginza~Live bluegrass. Check the performance calendar"],
 ["Yurakucho","Food & drink","_dianainjapan/video/7342049675899374881","Yurakucho Sanchoku Inshokugai~Izakaya alley near the train tracks"],
 ["Tokyo Station","Food & drink","baeareamunchies/video/7711839474099031327","Tokyo Banana Shake~Saved as a Tokyo Station snack"],
 ["Shinjuku","Food & drink","withtokki/video/7710363805502541070","Doroyama~Charcoal yakitori or duck shabu-shabu"],
 ["Shinjuku","Food & drink","asukunavi.tokyo_food/video/7694629861821811986","Gindaco Highball Sakaba Shinjuku Nishiguchi~Takoyaki and highballs"],
 ["Shibuya","Food & drink","noahsanti00/photo/7707723476752272672","Ginger Grass~Dinner|Youth Specialty Coffee & Matcha~Coffee and matcha"],
 ["Meguro","Food & drink","noahsanti00/photo/7707723476752272672","H.A.L. Café~Bagel sandwiches"],
 ["Shibuya","Shopping","noahsanti00/photo/7707723476752272672","00 Shibuya~Designer vintage"],
 ["Meguro","Shopping","noahsanti00/photo/7707723476752272672","BRING Meguro~Secondhand designer clothing"],
 ["Ginza","Food & drink","tramtravel/photo/7687820609933380878","Age.3~Cream-filled fried bread"],
 ["Shibuya","Food & drink","tramtravel/photo/7687820609933380878","I’m donut? Shibuya~Chewy doughnuts|Gyukatsu Motomura Shibuya~Beef cutlet finished at the table"],
 ["Nihonbashi","Food & drink","tramtravel/photo/7687820609933380878","Tonkatsu Hajime Nihonbashi~Pork cutlet and egg rice bowl"],
 ["Asakusa","Food & drink","tramtravel/photo/7687820609933380878","Ichinoya Japanese Black Wagyu Asakusa~Wagyu over rice with egg"],
 ["Asakusa","Shopping","scentlegacy/video/7699481409823509768","INIMU~Independent perfume"],
 ["Kagurazaka","Food & drink","try.tryjapan/video/7699792654762003719","Canal Café~Waterfront café|Le Bretagne Crêperie~Galettes and crêpes|Melon & Roman~Melon bread"],
 ["Kagurazaka","Food & drink","hiro_no_tabi/video/7712892816417901831","Bistro Nonki~Neighborhood bistro"],
 ["Jiyugaoka","Food & drink","hiro_no_tabi/video/7712892816417901831","Kakitsubata~Japanese set meal"],
 ["Jimbocho","Food & drink","hiro_no_tabi/video/7712892816417901831","Bondy Curry~Japanese curry"],
 ["Jimbocho","Shopping","hiro_no_tabi/video/7712892816417901831","Jimbocho used bookstores"],
 ["Yanaka","Sightseeing","hiro_no_tabi/video/7712892816417901831","Yanaka Ginza~Old Tokyo neighborhood walk"],
 ["Kiyosumi-Shirakawa","Food & drink","hiro_no_tabi/video/7712892816417901831","Blue Bottle Coffee Kiyosumi Shirakawa~Coffee flagship|Fukagawa-juku~Fukagawa-style rice"],
 ["Kichijoji","Food & drink","mimimichi_/video/7685578506813721887","Kiku Sushi~Neighborhood sushi"],
 ["Kichijoji","Sightseeing","mimimichi_/video/7685578506813721887","Inokashira Park~Lakeside walk"],
 ["Nakano","Nightlife","mattjhannan/video/7631959963572964629","Bar Zazie~Small neighborhood bar"],
 ["Ginza","Shopping","jeffyamazaki/video/7524509943437856014","Fire Kids Ginza~Vintage Seiko, King Seiko and Grand Seiko"],
 ["Ueno","Shopping","montereygolfguy/video/7634355731285757198","Mizutani Camera~Vintage watches"],
 ["Harajuku","Shopping","jeffyamazaki/video/7589441622379613453","BEAMS PLUS Harajuku~Americana|BEAMS T Harajuku~Graphic tees|BEAMS RECORDS / bPr BEAMS~Records and lifestyle goods; now at the old Limited Store address"],
 ["Harajuku","Shopping","cody27739/photo/7708014257941974292","BRING Harajuku~Designer resale|#FR2 Ume~Streetwear|Liberty Walk Tokyo~Custom-car merch|Schott Harajuku~Leather jackets|Arc’teryx Harajuku~Outdoor gear"],
 ["Shimokitazawa","Shopping","kittykworld/video/7428589200708029726","Sukonbu Mikan Shimokita~Handmade jewelry and accessories"],
 ["Yokohama","Shopping","kittykworld/video/7428589200708029726","Sukonbu JOINUS~Branch at Yokohama Station"],
 ["Kawagoe","Shopping","laurajaye/video/7709289081435393302","Woodworks Kawagoe~Custom chopsticks"],
 ["Oshiage","Sightseeing","passportarchives/video/7710276906800647455","Takagi Shrine~Onigiri-themed charms and fortunes"],
 ["Oshiage","Sightseeing","noahsanti00/photo/7707723476752272672","Tokyo Skytree~Skyline views"],
 ["Shibuya","Shopping","routeo.jp/photo/7709885193569553696","Shibuya PARCO~Nintendo Tokyo and Pokémon Center"],
 ["Azabudai","Sightseeing","routeo.jp/photo/7709885193569553696","teamLab Borderless~Immersive digital art"],
 ["Setagaya","Sightseeing","routeo.jp/photo/7709885193569553696","Gōtoku-ji Temple~Lucky cats"],
 ["Odaiba","Sightseeing","routeo.jp/photo/7709885193569553696","Odaiba Waterfront~Rainbow Bridge views"],
 ["Akihabara","Sightseeing","marissamichelletravel/video/7711577511481707807","Akihabara Electric Town~Allow one to two hours for a quick circuit"],
 ["Anywhere","Tips","aii.japan/video/7691667846107008264","Japan travel apps~GO Taxi, Flush and Kuli Kuli"],
 ["Anywhere","Tips","vikawilwer/video/7699526254692814113","Konbini drinks~Kireto Lemon Mukumi, Lipovitan D, Chocola BB and Suntory Tokusui"],
 ["Anywhere","Tips","gourmet_channel/video/7713968367241137429","7-Eleven Stella cookie ice cream cup~Product featured in the saved clip"],
 ["Anywhere","Tips","hamajineo/video/7522891959275441415","Japanese clothing brands~UNIQLO and CLEL were visible in the clip"]
];

const areaGroups = {
 "Ginza":"Onitsuka Tiger Yellow Concept Store|Uniqlo Ginza Flagship Store|GU Ginza Store|Ginza Itoya|HANDS Ginza|Ginza Loft|MUJI Ginza|Daiso Marronnier Gate Ginza Store|Don Quijote Ginza Honkan|Sapporo Draft Beer Black Label THE BAR",
 "Harajuku":"9090 東京店|Levi’s Harajuku Store|B-SIDE LABEL 原宿店|Kiddy Land|Takeshita Street|Cat St|Meiji Jingu|cas:pace 殼空間",
 "Shinjuku":"Godzilla Head|Junky Special|BicCamera Shinjuku West Store|ABC-MART Shinjuku Honten Shop|2nd Street Shinjuku 2|Shinjuku Golden-Gai|Book-Off Shinjuku|HANDS Shinjuku Store|Omoide Yokocho Memory Lane|Suga Shrine Otokodan|Kaiten Sushi Numazuko",
 "Shibuya":"Iyoshi Cola|Yohji Yamamoto Pour Homme (Seibu Shibuya Department Store)|Shibuya Sky|Shibuya Scramble Crossing|Hachiko Statue|Jikasei MENSHO|YAKITORI Torikizoku Shibuya Mark City Mae Store",
 "Asakusa":"Ginkado|Antiques Kimono Lily|Kappabashi Kitchen Supply Town|Dengama|Don Quijote Asakusa|Seisuke Knife - Asakusa|Sensō-ji|Ichinoya Japanese Black Wagyu Asakusa|Chacha Koubou Futatsume|Kagetsudō Melon Pan|浅草うなな Asakusa Unana 国産鰻焼おにぎり|Suzukien Asakusa matcha gelato|Imo Pippi|Akiba Shrine",
 "Akihabara":"Akihabara Electric Town|Akihabara Radio Kaikan|YushaKobo Custom Keyboard Shop|BicCamera AKIBA|Animate Akihabara|GENERAL STORE RAILYARD 秋葉原|牛たんの檸檬 秋葉原店|Astop Akiba Culture's Zone shop|amiami Akihabara Figure Tower",
 "Azabudai":"FAMIMA FLAGSHIP STORE",
 "Oshiage":"Tokyo Skytree|Takagi Shrine|Tokyo Solamachi|Donguri Republic (Ghibli Store in Tokyo Skytree Town Solamachi)",
 "Yurakucho":"ABC-MART GRAND STAGE Lumine Yurakucho shop|BicCamera Yurakucho Store",
 "Tokyo Station":"TRAVELER’S FACTORY STATION|Pokémon Store Tokyo Station Shop",
 "Nihonbashi":"Pokémon Center DX|Nihombashi Takashimaya Shopping Center - New Building|Koami Shrine",
 "Ueno":"HINOYA|Yodobashi Ueno|Gyukatsu Motomura Ueno Branch",
 "Daikanyama":"Evisu Daikanyama Tokyo|2nd Street Daikanyama",
 "Kichijoji":"glänta kichijoji",
 "Yanaka":"Nezu Shrine|Yanaka Ginza",
 "Tsukiji":"Maguroya Kurogin|Kasagawa Seafood Bowls|Hamarikyu Gardens",
 "Roppongi":"Mori Art Museum Shop",
 "Yokohama":"Daikoku Parking Area|Kirin City Plus Yokohama Bay Quarter",
 "Kamakura":"beller鎌倉店|Tsurugaoka Hachiman-gu|Goryo Shrine|Kotoku-in|Kamakurakōkō-Mae Station",
 "Fuji area":"Kawaguchi Asama Shrine|Lawson Fujikawaguchiko Town hall|Nagaike Water Park",
 "Meguro":"Meguro River Cherry Blossoms Promenade",
 "Ebisu":"Kapital",
 "Shinbashi":"Karasumori Shrine",
 "Shiba":"Zojo-ji",
 "Akasaka":"Hie Shrine",
 "Kudanshita":"Yasukuni Shrine",
 "Setagaya":"Sakura Jingū Shrine|Gōtoku-ji Temple",
 "Hongo":"Jambo Hanare",
 "Kagurazaka":"Melon & Roman"
};

const placeNotes = {
 "Astop Akiba Culture's Zone shop":"Browse rental display cases for secondhand anime figures and collectibles in Akihabara.",
 "amiami Akihabara Figure Tower":"Browse figures and collectibles near Akihabara Station. Pair with Astop if you make an Akihabara outing.",
 "FAMIMA FLAGSHIP STORE":"FAMIMA P ARK in Azabudai Hills. An optional konbini snack stop if you visit teamLab Borderless.",
 "Ginza Tsubo-Yakiimo":"Warm clay-pot roasted sweet potato. Opens at 13:30 Tuesday–Friday and noon on weekends and public holidays. Check year-end closures.",
 "Loft":"This pin is labeled corporate office. The retail branch is saved separately as Ginza Loft.",
 "Yohji Yamamoto Pour Homme (Seibu Shibuya Department Store)":"Google Maps lists this branch as permanently closed.",
 "77384 Miles Ave":"This address does not identify a Japan trip stop. Open the original list to inspect the pin.",
 "Daikoku Parking Area":"Expressway rest area. Keep as an optional car outing.",
 "Levi’s Harajuku Store":"Ask in store about embroidery availability.",
 "Woodworks Kawagoe":"Custom chopsticks. Allow extra time if there is a wait.",
 "Jikasei MENSHO":"Ramen in Shibuya PARCO. Useful lunch choice on the Shibuya day."
};

const tripSources = {
 lights:"https://www.gotokyo.org/en/spot/ev002/index.html",
 fuunji:"https://fu-unji.com/",
 sky:"https://shibuya-scramble-square.com/sky/ticket/",
 ding:"https://www.instagram.com/dingzuyin/",
 pier:"https://osanbashi.jp/en/rooftop/",
 rink:"https://akarenga-artrink.yafjp.org/archive/2026/en/",
 manyo:"https://tokyo-toyosu.manyo.co.jp/",
 skytree:"https://www.tokyo-skytree.jp/open-hours/20261230/",
 restaurant:"https://www.tobuhotel.co.jp/skyrestaurant634/"
};

const starterDays = [
 {
  "date": "2026-12-25",
  "short": "Ginza",
  "title": "Ginza, Harajuku & Shiba Park",
  "areas": [
   "Ginza",
   "Tsukiji",
   "Harajuku",
   "Shiba Park"
  ],
  "summary": "Ginza, Harajuku & Shiba Park",
  "items": [
   [
    "05:05",
    "Haneda arrival",
    "Travel",
    "Booked",
    "Land at Haneda. Allow time for immigration, bags and the transfer.",
    "https://www.google.com/maps/search/?api=1&query=Haneda%20Airport%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "06:25",
    "Haneda to the hotel",
    "Travel",
    "Planned",
    "Head out once you have your bags. Allow 45–60 min door to door. Take an airport train serving Higashi-ginza, then walk from Exit 6. The departure time is an estimate after landing and immigration.",
    "https://www.google.com/maps/dir/?api=1&origin=Haneda+Airport&destination=Mitsui+Garden+Hotel+Ginza+Tsukiji&travelmode=transit",
    "",
    "07:25",
    "",
    "",
    ""
   ],
   [
    "07:30",
    "Rest at the hotel",
    "Break",
    "Planned",
    "Rest for about an hour after reaching the hotel. The room is booked from Dec 24 for early access.",
    "https://www.google.com/maps/search/?api=1&query=Mitsui%20Garden%20Hotel%20Ginza%20Tsukiji%20Japan",
    "",
    "08:30",
    "",
    "",
    ""
   ],
   [
    "08:30",
    "Walk to Tsukiji Outer Market",
    "Travel",
    "Planned",
    "Allow about 10–15 minutes on foot from the hotel.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Maguroya+Kurogin+Tsukiji+Main+Shop&travelmode=walking",
    "",
    "08:45",
    "",
    "",
    ""
   ],
   [
    "08:45",
    "Maguroya Kurogin Tsukiji Honten",
    "Food & drink",
    "Planned",
    "Breakfast of tuna sushi and/or sashimi. The shop is in the website food list. The market listing gives opening around 8:00–8:30 AM until 12:30 PM, while stocks last. Allow for a possible queue and check holiday updates.",
    "https://www.google.com/maps/search/?api=1&query=Maguroya+Kurogin+Tsukiji+Honten+4-10-12+Tsukiji+Tokyo",
    "",
    "09:45",
    "",
    "",
    ""
   ],
   [
    "09:45",
    "Walk to Ginza shopping",
    "Travel",
    "Planned",
    "Walk from Tsukiji toward Ginza; allow about 10–15 minutes.",
    "https://www.google.com/maps/dir/?api=1&origin=Maguroya+Kurogin+Tsukiji+Main+Shop&destination=Uniqlo+Ginza+Flagship+Store&travelmode=walking",
    "",
    "10:00",
    "",
    "",
    ""
   ],
   [
    "10:00",
    "Ginza shopping",
    "Shopping",
    "Planned",
    "Spend a solid morning shopping. Uniqlo Ginza, Ginza Loft, Don Quijote Ginza Honkan and nearby stores are options. Some shops may open closer to 11:00, so use the earlier time for walking or stores that are open.",
    "https://www.google.com/maps/search/?api=1&query=Uniqlo+Ginza+Flagship+Store+Ginza+Loft+Don+Quijote+Ginza",
    "",
    "12:30",
    "",
    "",
    ""
   ],
   [
    "12:30",
    "Ginza to Harajuku",
    "Travel",
    "Planned",
    "Allow about 25–30 minutes by transit, including station walks and transfers.",
    "https://www.google.com/maps/dir/?api=1&origin=Ginza+Tokyo&destination=Harajuku+Station+Tokyo&travelmode=transit",
    "",
    "13:00",
    "",
    "",
    ""
   ],
   [
    "13:00",
    "Lunch bite in Harajuku",
    "Food & drink",
    "Planned",
    "Choose a quick lunch in the Harajuku shopping area. Keep it flexible so you have time for the shops.",
    "https://www.google.com/maps/search/?api=1&query=restaurants+Harajuku+Tokyo",
    "",
    "14:00",
    "",
    "",
    ""
   ],
   [
    "14:00",
    "Harajuku shopping",
    "Shopping",
    "Planned",
    "Continue shopping around Harajuku. Website-list options include 9090 Tokyo, Levi’s Harajuku for embroidery, B-SIDE LABEL and Kiddy Land. Check embroidery availability in store.",
    "https://www.google.com/maps/search/?api=1&query=9090+Tokyo+Harajuku+Levis+Harajuku+Store",
    "",
    "16:00",
    "",
    "",
    ""
   ],
   [
    "16:00",
    "Harajuku to Shiba Park",
    "Travel",
    "Planned",
    "Allow about 25–30 minutes by transit and on foot.",
    "https://www.google.com/maps/dir/?api=1&origin=Harajuku+Station+Tokyo&destination=Tokyo+Christmas+Market+Shiba+Park&travelmode=transit",
    "",
    "16:30",
    "",
    "",
    ""
   ],
   [
    "16:30",
    "Tokyo Christmas Market at Shiba Park",
    "Sightseeing",
    "Optional",
    "Christmas-village style stop with lights, food stalls and market stands. The 2026 market runs through Dec 25. Check the official site and arrange entry tickets in advance if needed.",
    "https://www.google.com/maps/search/?api=1&query=Tokyo+Christmas+Market+Shiba+Park+Onarimon+Station",
    "",
    "19:30",
    "",
    "",
    ""
   ],
   [
    "19:30",
    "Shiba Park to the hotel area",
    "Travel",
    "Planned",
    "Allow about 20–30 minutes by transit or taxi, depending on crowds and route.",
    "https://www.google.com/maps/dir/?api=1&origin=Tokyo+Christmas+Market+Shiba+Park&destination=Mitsui+Garden+Hotel+Ginza+Tsukiji&travelmode=transit",
    "",
    "20:00",
    "",
    "",
    ""
   ],
   [
    "20:00",
    "Open evening near the hotel",
    "Break",
    "Optional",
    "Leave this three-hour block open for dinner, a nearby stroll or rest, depending on energy. No activity is committed.",
    "https://www.google.com/maps/search/?api=1&query=restaurants+near+Mitsui+Garden+Hotel+Ginza+Tsukiji",
    "",
    "23:00",
    "",
    "",
    ""
   ]
  ]
 },
 {
  "date": "2026-12-26",
  "short": "Shinjuku",
  "title": "Shinjuku",
  "areas": [
   "Shinjuku",
   "Yoyogi"
  ],
  "summary": "Shinjuku",
  "items": [
   [
    "10:00",
    "Slow morning at the hotel",
    "Break",
    "Optional",
    "Breakfast and downtime in Ginza before heading to Shinjuku.",
    "",
    "",
    "11:30",
    "",
    "",
    ""
   ],
   [
    "11:30",
    "Hotel to Yoyogi / Shinjuku",
    "Travel",
    "Planned",
    "Allow about 35–45 minutes door to door, including station walks and transfers.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Udonya+Shimbori+Tokyo&travelmode=transit",
    "",
    "12:15",
    "",
    "",
    ""
   ],
   [
    "12:15",
    "Udonya Shimbori",
    "Food & drink",
    "Check first",
    "Alternative to Fuunji. Current listings show Saturday lunch hours 11:30 AM–3:30 PM, with the shop about 3 minutes from Yoyogi Station East Exit. Allow queue time. Confirm year-end hours closer to the date.",
    "https://www.google.com/maps/search/?api=1&query=Udonya+Shimbori+5-23-9+Sendagaya+Tokyo",
    "",
    "14:00",
    "",
    "",
    ""
   ],
   [
    "14:00",
    "Walk toward BicCamera Shinjuku West",
    "Travel",
    "Planned",
    "Walk or use a short local transit hop depending on your route and how long lunch takes.",
    "https://www.google.com/maps/dir/?api=1&origin=Udonya+Shimbori+Tokyo&destination=BicCamera+Shinjuku+West+Store&travelmode=walking",
    "",
    "14:15",
    "",
    "",
    ""
   ],
   [
    "14:15",
    "BicCamera Shinjuku West",
    "Shopping",
    "Optional",
    "Browse electronics, cameras and travel gear. Keep or shorten this based on how much time you want for Kabukicho.",
    "https://www.google.com/maps/search/?api=1&query=BicCamera+Shinjuku+West+Store",
    "",
    "15:30",
    "",
    "",
    ""
   ],
   [
    "15:30",
    "Junky Special or 2nd Street Shinjuku 2",
    "Shopping",
    "Optional",
    "Choose one for denim and secondhand shopping, or continue at BicCamera if that is more useful.",
    "https://www.google.com/maps/search/?api=1&query=Junky+Special+Shinjuku+2nd+Street+Shinjuku+2",
    "",
    "16:30",
    "",
    "",
    ""
   ],
   [
    "16:30",
    "Sit-down break in Shinjuku",
    "Break",
    "Optional",
    "Take a café break before spending more time around Kabukicho.",
    "",
    "",
    "17:00",
    "",
    "",
    ""
   ],
   [
    "17:00",
    "Kabukicho walk",
    "Sightseeing",
    "Planned",
    "Spend a longer block walking around Kabukicho. Include the Godzilla Head and nearby streets; keep the pace flexible.",
    "https://www.google.com/maps/search/?api=1&query=Kabukicho+Godzilla+Head+Shinjuku+Tokyo",
    "",
    "19:00",
    "",
    "",
    ""
   ],
   [
    "19:00",
    "Omoide Yokocho (Piss Alley) dinner",
    "Food & drink",
    "Planned",
    "Have yakitori and drinks in the alley. Doroyama remains a sit-down alternative if you decide you want a full restaurant meal.",
    "https://www.google.com/maps/search/?api=1&query=Omoide+Yokocho+Shinjuku+Tokyo",
    "",
    "20:30",
    "",
    "",
    ""
   ],
   [
    "20:30",
    "BAR CROSSING",
    "Nightlife",
    "Optional",
    "Cocktail stop on the west side of Shinjuku. Current Saturday listing shows 6:00 PM–3:00 AM; the bar specializes in pisco, cognac and whisky. Confirm holiday hours and address before going.",
    "https://www.google.com/maps/search/?api=1&query=BAR+CROSSING+7-22-29+Nishi-Shinjuku+Tokyo",
    "",
    "21:30",
    "",
    "",
    ""
   ],
   [
    "21:45",
    "Shinjuku Golden-Gai",
    "Nightlife",
    "Optional",
    "Continue into Kabukicho for the tiny bars and alley atmosphere. Many bars open around 8 PM, but individual hours and cover charges vary. Stay as late as you like; check the last train before leaving or plan on a taxi.",
    "https://www.google.com/maps/search/?api=1&query=Shinjuku+Golden-Gai+Tokyo",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "",
    "Late return to the hotel",
    "Travel",
    "Optional",
    "Return when you are ready. Check the last train for your route; if service has ended, take a taxi.",
    "https://www.google.com/maps/dir/?api=1&origin=Shinjuku+Golden-Gai&destination=Mitsui+Garden+Hotel+Ginza+Tsukiji&travelmode=transit",
    "",
    "",
    "",
    "",
    ""
   ]
  ]
 },
 {
  "date": "2026-12-27",
  "short": "Kawagoe",
  "title": "Kawagoe",
  "areas": [
   "Kawagoe",
   "Yurakucho",
   "Ginza"
  ],
  "summary": "Kawagoe",
  "items": [
   [
    "09:00",
    "Train to Kawagoe",
    "Travel",
    "Planned",
    "Walk to Ginza Station or use a live route to Ikebukuro, then take a Tobu Tojo Line express to Kawagoe. The express is about 30 min. Budget 80–90 min total with the Tokyo leg and a bus or walk into the old town.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Toki+no+Kane+Kawagoe&travelmode=transit",
    "",
    "10:30",
    "",
    "",
    ""
   ],
   [
    "10:30",
    "Kawagoe old town",
    "Sightseeing",
    "Planned",
    "Walk Kurazukuri Street past the Time Bell and Candy Alley.",
    "https://www.google.com/maps/search/?api=1&query=Kurazukuri%20Street%20Kawagoe%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "10:45",
    "Kawagoe Festival Museum",
    "Sightseeing",
    "Optional",
    "A compact indoor stop with real festival floats and a short film; the museum says a visit takes about 30 minutes. October–March hours are 9:30 AM–5:30 PM. It is normally closed Dec 29–Jan 1, so it should be open Dec 27. Use this instead of some old-town wandering.",
    "https://www.google.com/maps/search/?api=1&query=Kawagoe+Festival+Museum+1-1-10+Motomachi+Kawagoe",
    "",
    "11:15",
    "",
    "",
    ""
   ],
   [
    "10:45",
    "Kawagoe Castle Honmaru Goten",
    "Sightseeing",
    "Optional",
    "Visit the surviving palace building of Kawagoe Castle. Allow about 30–40 minutes; it is roughly a 10-minute walk from the warehouse district. It is scheduled to close Dec 28–Jan 4, so it should be open on Dec 27. Choose this or the Festival Museum if you want a history stop, rather than trying to fit both.",
    "https://www.google.com/maps/search/?api=1&query=Kawagoe+Castle+Honmaru+Goten+10-1+Kuruwamachi+Kawagoe",
    "",
    "11:25",
    "",
    "",
    ""
   ],
   [
    "11:30",
    "Woodworks Kawagoe",
    "Shopping",
    "Check first",
    "Get custom chopsticks if the shop is open and timing works.",
    "https://www.google.com/maps/search/?api=1&query=Wood%20Works%20Kawagoe%20%E5%94%90%E6%9C%A8%E6%9C%A8%E5%B7%A5%2014-3%20Saiwaicho%20Kawagoe%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "12:45",
    "Lunch & sweet-potato snack",
    "Food & drink",
    "Optional",
    "Pick something along the old-town route, then head back to Tokyo.",
    "https://www.google.com/maps/search/?api=1&query=Kashiya%20Yokocho%20Kawagoe%20Japan",
    "",
    "13:30",
    "",
    "",
    ""
   ],
   [
    "13:40",
    "Kawagoe to the hotel",
    "Travel",
    "Planned",
    "Bus or walk to Kawagoe Station, then Tobu Tojo Line to Ikebukuro and onward to Ginza. Allow 80–95 min from the old town.",
    "https://www.google.com/maps/dir/?api=1&origin=Toki+no+Kane+Kawagoe&destination=Mitsui+Garden+Hotel+Ginza+Tsukiji&travelmode=transit",
    "",
    "15:15",
    "",
    "",
    ""
   ],
   [
    "15:15",
    "Hotel break before dinner",
    "Break",
    "Planned",
    "Rest after Kawagoe and drop off your chopsticks before dinner.",
    "",
    "",
    "17:40",
    "",
    "",
    ""
   ],
   [
    "17:40",
    "Walk from hotel to Ramu-chan Yurakucho",
    "Travel",
    "Planned",
    "Walk about 20–30 minutes via Ginza and Yurakucho.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Taishu+Jingisukan+Sakaba+Ramu-chan+Yurakucho%2C+3-6-15+Marunouchi%2C+Chiyoda+City%2C+Tokyo&travelmode=walking",
    "",
    "18:10",
    "",
    "",
    ""
   ],
   [
    "18:30",
    "Ramu-chan Yurakucho",
    "Food & drink",
    "Check first",
    "Try salt-aged lamb shoulder and grill it at the table. Each table has a self-pour highball tower. Highballs are ¥660 per person for 60 minutes, with ice and lemon. Allow 60–90 minutes and confirm hours or reserve.",
    "https://www.google.com/maps/search/?api=1&query=Taishu+Jingisukan+Sakaba+Ramu-chan+Yurakucho%2C+3-6-15+Marunouchi%2C+Chiyoda+City%2C+Tokyo",
    "",
    "",
    "",
    "",
    ""
   ]
  ]
 },
 {
  "date": "2026-12-28",
  "short": "Asakusa & Ueno",
  "title": "Asakusa & Ueno",
  "areas": [
   "Asakusa",
   "Ueno",
   "Ginza"
  ],
  "summary": "Asakusa & Ueno",
  "items": [
   [
    "12:15",
    "Hotel break & change",
    "Break",
    "Planned",
    "Change at the hotel before heading to Asakusa for the afternoon.",
    "",
    "",
    "12:55",
    "",
    "",
    ""
   ],
   [
    "12:55",
    "Hotel to The Gate Hotel Kaminarimon",
    "Travel",
    "Planned",
    "Take the Asakusa Line from Higashi-ginza to Asakusa. Walk to the hotel and take the elevator to the 13th floor.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=THE+GATE+HOTEL+Kaminarimon+by+HULIC%2C+Asakusa%2C+Tokyo&travelmode=transit",
    "",
    "13:50",
    "",
    "",
    ""
   ],
   [
    "14:00",
    "R Restaurant & Bar at The Gate Hotel Kaminarimon",
    "Food & drink",
    "Booked",
    "TableCheck reservation for two at 14:00 JST, 13F. Planned departure at 14:45. Mention your timing when seated.",
    "https://www.google.com/maps/search/?api=1&query=THE+GATE+HOTEL+Kaminarimon+by+HULIC%2C+Asakusa%2C+Tokyo",
    "",
    "14:45",
    "",
    "",
    ""
   ],
   [
    "14:45",
    "Walk toward the Sumida River",
    "Travel",
    "Planned",
    "Allow 25 minutes from the restaurant to the riverside near Kototoi Bridge.",
    "https://www.google.com/maps/dir/?api=1&origin=THE+GATE+HOTEL+Kaminarimon+by+HULIC%2C+Asakusa%2C+Tokyo&destination=Kototoi+Bridge%2C+Tokyo&travelmode=walking",
    "",
    "15:10",
    "",
    "",
    ""
   ],
   [
    "15:15",
    "Sumida River walk",
    "Sightseeing",
    "Planned",
    "Take a walk along the river before dinner in Ueno.",
    "",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "17:00",
    "Asakusa café or neighborhood walk",
    "Break",
    "Optional",
    "If you have time, sit down in Asakusa or take a short walk. Leave for Ueno by 18:10.",
    "",
    "",
    "18:10",
    "",
    "",
    ""
   ],
   [
    "18:10",
    "Asakusa to Sushi Jinsei",
    "Travel",
    "Planned",
    "Allow 30–40 min including the walk to the station, Ginza Line to Ueno, and finding the elevator. Sushi Jinsei is on the 8th floor at 6-14-7 Ueno.",
    "https://www.google.com/maps/dir/?api=1&origin=Asakusa+Station+Tokyo+Metro+Ginza+Line&destination=Sushi+Jinsei+Ueno+6-14-7+Ueno+Tokyo&travelmode=transit",
    "",
    "18:50",
    "",
    "",
    ""
   ],
   [
    "19:00",
    "Sushi Jinsei",
    "Food & drink",
    "Booked",
    "19:00 JST reservation. 8F, Delicious Plaza, 6-14-7 Ueno. The restaurant is near Ueno Station’s Hirokoji Exit and subway Exit 5b.",
    "https://www.google.com/maps/search/?api=1&query=Sushi%20Jinsei%20Ueno%206-14-7%20Ueno%20Tokyo%20Japan",
    "",
    "",
    "",
    "",
    ""
   ]
  ]
 },
 {
  "date": "2026-12-29",
  "short": "Yokohama",
  "title": "Yokohama",
  "areas": [
   "Yokohama",
   "Ginza",
   "Azabudai",
   "Roppongi",
   "Shibuya"
  ],
  "summary": "Choose one evening route: nearby Ginza, Roppongi/Azabudai, or Shibuya. These are optional recommendations, not a sequence to do all at once.",
  "items": [
   [
    "08:45",
    "Hotel to Yokohama waterfront",
    "Travel",
    "Planned",
    "Walk to Shimbashi, take JR to Yokohama, then change to the Minatomirai Line for Motomachi-Chūkagai. Allow 60–75 min with transfers and the park walk.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Yamashita+Park+Yokohama&travelmode=transit",
    "",
    "10:00",
    "",
    "",
    ""
   ],
   [
    "10:00",
    "Yamashita Park & Osanbashi Pier",
    "Sightseeing",
    "Planned",
    "Start at the waterfront. Take the pier rooftop for the Minato Mirai view.",
    "https://www.google.com/maps/search/?api=1&query=Yamashita%20Park%20Yokohama%20Japan",
    "",
    "10:55",
    "",
    "",
    ""
   ],
   [
    "10:55",
    "Walk from the pier to Chinatown",
    "Travel",
    "Planned",
    "Allow 15–20 min to reach Yokohama Bazaar near Kanteibyo.",
    "https://www.google.com/maps/dir/?api=1&origin=Osanbashi+Pier&destination=Yokohama+Bazaar+166+Yamashitacho&travelmode=walking",
    "",
    "11:15",
    "",
    "",
    ""
   ],
   [
    "11:15",
    "Ding Zuyin at Yokohama Bazaar",
    "Shopping",
    "Check first",
    "First floor, 166 Yamashitacho, across from Kanteibyo. Confirm the engraver’s Dec 29 hours and turnaround via the Instagram profile.",
    "https://www.google.com/maps/search/?api=1&query=Yokohama%20Bazaar%20%E6%A8%AA%E6%BF%B1%E3%83%90%E3%82%B6%E3%83%BC%E3%83%AB%20166%20Yamashitacho%20Yokohama%20Japan",
    "",
    "11:40",
    "",
    "",
    ""
   ],
   [
    "11:50",
    "Houtenkaku Shinkan",
    "Food & drink",
    "Planned",
    "Share pan-fried soup dumplings. Try pork and seafood.",
    "https://www.google.com/maps/search/?api=1&query=%E9%B5%AC%E5%A4%A9%E9%96%A3%20%E6%96%B0%E9%A4%A8%20192-15%20Yamashitacho%20Yokohama%20Japan",
    "",
    "12:25",
    "",
    "",
    ""
   ],
   [
    "12:40",
    "Kyōkarō Honkan",
    "Food & drink",
    "Planned",
    "Share Sichuan mapo tofu and knife-cut dan dan noodles. Pick up a Douhatsu egg tart if you have room.",
    "https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E8%8F%AF%E6%A8%93%20%E6%9C%AC%E9%A4%A8%20138%20Yamashitacho%20Yokohama%20Japan",
    "",
    "13:25",
    "",
    "",
    ""
   ],
   [
    "13:30",
    "Walk to Red Brick Warehouse",
    "Travel",
    "Optional",
    "Allow 20–25 min from the lunch stop. Skip this walk if you need time to collect the engraving.",
    "https://www.google.com/maps/dir/?api=1&origin=%E4%BA%AC%E8%8F%AF%E6%A8%93+%E6%9C%AC%E9%A4%A8+138+Yamashitacho+Yokohama&destination=Yokohama+Red+Brick+Warehouse&travelmode=walking",
    "",
    "13:55",
    "",
    "",
    ""
   ],
   [
    "13:55",
    "Yokohama Red Brick Warehouse",
    "Sightseeing",
    "Optional",
    "Browse the shops or skate briefly. If the engraving runs long, swap this stop for a café break or head straight to the train.",
    "https://www.google.com/maps/search/?api=1&query=Yokohama%20Red%20Brick%20Warehouse%201-1%20Shinko%20Yokohama%20Japan",
    "",
    "14:40",
    "",
    "",
    ""
   ],
   [
    "14:45",
    "Yokohama to the hotel",
    "Travel",
    "Planned",
    "Walk to Bashamichi, take the Minatomirai Line to Yokohama, then JR to Shimbashi. If you finish in Chinatown, start at Motomachi-Chūkagai instead.",
    "https://www.google.com/maps/dir/?api=1&origin=Yokohama+Red+Brick+Warehouse&destination=Mitsui+Garden+Hotel+Ginza+Tsukiji&travelmode=transit",
    "",
    "16:00",
    "",
    "",
    ""
   ],
   [
    "16:00",
    "Hotel break after Yokohama",
    "Break",
    "Planned",
    "Drop off purchases and rest before deciding on dinner in Tokyo.",
    "",
    "",
    "17:45",
    "",
    "",
    ""
   ],
   [
    "18:00",
    "Ginza Kagari Honten",
    "Food & drink",
    "Optional",
    "Saved-list ramen dinner near the hotel: creamy chicken paitan. Current listings show service until about 9:30 PM; it is popular, does not take reservations, and year-end hours may differ.",
    "https://www.google.com/maps/search/?api=1&query=Ginza+Kagari+Honten+6-4-12+Ginza+Tokyo",
    "",
    "19:30",
    "",
    "",
    ""
   ],
   [
    "18:00",
    "Tokyo Yakiniku Inoue Ginza",
    "Food & drink",
    "Optional",
    "Saved-list higher-budget dinner choice. Current listings show weekday dinner 5–11 PM with reservations available. Check Dec 29 hours and reserve if choosing this.",
    "https://www.google.com/maps/search/?api=1&query=Tokyo+Yakiniku+Inoue+Ginza+1-6-6+Ginza+Tokyo",
    "",
    "20:00",
    "",
    "",
    ""
   ],
   [
    "18:00",
    "Sapporo Black Label THE BAR Ginza",
    "Food & drink",
    "Optional",
    "Saved-list quick stop for a standing beer tasting and Ginza sandwich. Current listed Tuesday hours run until 10 PM.",
    "https://www.google.com/maps/search/?api=1&query=Sapporo+Draft+Beer+Black+Label+THE+BAR+Ginza",
    "",
    "19:00",
    "",
    "",
    ""
   ],
   [
    "18:00",
    "teamLab Borderless, Azabudai Hills",
    "Sightseeing",
    "Optional",
    "Saved-list immersive digital art option near Roppongi. On Dec 29 the official calendar lists extended hours until 10 PM, with last entry at 9 PM; ticket calendar starts at ¥4,800. Choose this if you want an activity-focused night.",
    "https://www.google.com/maps/search/?api=1&query=teamLab+Borderless+Azabudai+Hills+Tokyo",
    "",
    "21:00",
    "",
    "",
    ""
   ],
   [
    "18:00",
    "Tokyo City View, Roppongi Hills",
    "Sightseeing",
    "Optional",
    "Roppongi skyline alternative to teamLab. Official hours are 10 AM–10 PM, last admission 9:30 PM. The Roppongi Christmas illuminations end Dec 25, so this is the better Roppongi night option for Dec 29.",
    "https://www.google.com/maps/search/?api=1&query=Tokyo+City+View+Roppongi+Hills+Mori+Tower",
    "",
    "20:00",
    "",
    "",
    ""
   ],
   [
    "18:00",
    "Narukiyo Shibuya",
    "Food & drink",
    "Optional",
    "Outside-Ginza dinner option from your saved list. Current listing shows Tuesday dinner service 6 PM–midnight. Your saved note says the chef may choose the meal, but I have not verified that; check the menu and year-end hours.",
    "https://www.google.com/maps/search/?api=1&query=Narukiyo+2-7-14+Shibuya+Tokyo",
    "",
    "20:00",
    "",
    "",
    ""
   ],
   [
    "19:00",
    "Ginza Music Bar",
    "Nightlife",
    "Optional",
    "Saved-list vinyl listening bar for an easy Ginza night. Official hours list Tuesday 7 PM–4 AM.",
    "https://www.google.com/maps/search/?api=1&query=Ginza+Music+Bar+7-8-13+Ginza+Tokyo",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "20:00",
    "INC Cocktails Shibuya",
    "Nightlife",
    "Optional",
    "Pair with Narukiyo if choosing the Shibuya route. The official site lists hours 6 PM–2 AM and a cocktail/listening-bar atmosphere. This adds a trip across town after a day in Yokohama.",
    "https://www.google.com/maps/search/?api=1&query=INC+Cocktails+1-5-6+Shibuya+Tokyo",
    "",
    "22:00",
    "",
    "",
    ""
   ],
   [
    "21:00",
    "Ginza Sand",
    "Food & drink",
    "Optional",
    "Saved TikTok pick for a late katsu sandwich, including beef filet. Takeout window only, no seating; current listings show Tuesday 5 PM–3 AM. Better as a snack to take away than a sit-down dinner.",
    "https://www.google.com/maps/search/?api=1&query=Ginza+Sand+7-6-4+Ginza+Tokyo",
    "",
    "21:30",
    "",
    "",
    ""
   ]
  ]
 },
 {
  "date": "2026-12-30",
  "short": "Meiji Shrine & Skytree",
  "title": "Meiji Shrine & Skytree",
  "areas": [
   "Meiji Shrine",
   "Harajuku",
   "Shibuya",
   "Oshiage"
  ],
  "summary": "Meiji Shrine & Skytree",
  "items": [
   [
    "09:30",
    "Hotel to Meiji Shrine",
    "Travel",
    "Planned",
    "Take the train to Harajuku/Meiji-jingumae and walk to the shrine entrance. Allow about 40–45 minutes door to door.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Meiji+Jingu+Harajuku+Entrance&travelmode=transit",
    "",
    "10:15",
    "",
    "",
    ""
   ],
   [
    "10:15",
    "Meiji Shrine",
    "Sightseeing",
    "Planned",
    "Walk the forest approach and visit the main shrine. Meiji Jingu is open daily and in December closes at 4:00 PM, so this morning visit leaves a comfortable margin.",
    "https://www.google.com/maps/search/?api=1&query=Meiji+Jingu+Tokyo",
    "",
    "12:15",
    "",
    "",
    ""
   ],
   [
    "12:15",
    "Mori no Terrace café",
    "Food & drink",
    "Optional",
    "Café by the Harajuku-side shrine entrance, with coffee, tea, cakes and sandwiches. Official hours start at 9:00 AM and end with the shrine gate closing; confirm year-end service.",
    "https://www.google.com/maps/search/?api=1&query=Mori+no+Terrace+Meiji+Jingu+Tokyo",
    "",
    "12:45",
    "",
    "",
    ""
   ],
   [
    "12:45",
    "Lunch in Harajuku / Omotesando",
    "Food & drink",
    "Planned",
    "Choose a savory lunch nearby. Saved-list alternative: Gyukatsu Motomura Shibuya, where beef cutlet is finished on a hot stone at the table; it is south of Harajuku, so allow for the detour.",
    "https://www.google.com/maps/search/?api=1&query=restaurants+Harajuku+Omotesando+Tokyo",
    "",
    "14:00",
    "",
    "",
    ""
   ],
   [
    "12:45",
    "Gyukatsu Motomura Shibuya Branch",
    "Food & drink",
    "Optional",
    "Saved-list lunch alternative: medium-rare beef cutlet served with a hot stone to sear each piece. Official listing shows 11:00 AM–10:00 PM; check for year-end changes and queues. If you choose this, take the direct Hanzomon Line from Shibuya toward Oshiage afterward.",
    "https://www.google.com/maps/search/?api=1&query=Gyukatsu+Motomura+Shibuya+3-18-10+Shibuya+Tokyo",
    "",
    "14:00",
    "",
    "",
    ""
   ],
   [
    "14:00",
    "I’m donut? Harajuku",
    "Food & drink",
    "Optional",
    "New nearby sweet stop for soft nama doughnuts; expect a possible queue. Current listings show daytime service, but check Dec 30 hours and sell-outs.",
    "https://www.google.com/maps/search/?api=1&query=Im+donut+Harajuku+1-14-24+Jingumae+Tokyo",
    "",
    "15:00",
    "",
    "",
    ""
   ],
   [
    "15:00",
    "Harajuku / Shibuya to Oshiage",
    "Travel",
    "Planned",
    "Allow up to an hour for station walks and transfers. If lunch is at Gyukatsu Motomura Shibuya, the Hanzomon Line gives a direct route to Oshiage.",
    "https://www.google.com/maps/dir/?api=1&origin=Harajuku+Station+Tokyo&destination=Oshiage+Station+Tokyo+Skytree&travelmode=transit",
    "",
    "16:00",
    "",
    "",
    ""
   ],
   [
    "16:00",
    "Tokyo Solamachi",
    "Shopping",
    "Optional",
    "Browse the shops, including the saved Donguri Republic Ghibli shop, and get a snack or café stop before the booked tower entry. Keep this flexible based on how long lunch and travel take.",
    "https://www.google.com/maps/search/?api=1&query=Tokyo+Solamachi+Oshiage+Japan",
    "",
    "18:30",
    "",
    "",
    ""
   ],
   [
    "18:30",
    "Skytree arrival buffer",
    "Break",
    "Planned",
    "Be near the tower entrance by 6:30 PM. Allow time to find the correct boarding area and have tickets ready.",
    "",
    "",
    "19:00",
    "",
    "",
    ""
   ],
   [
    "19:00",
    "Tokyo Skytree",
    "Sightseeing",
    "Booked",
    "Booked entry window is 7:00–7:29 PM. Enter near 7:00 and head to the restaurant for the 7:30 PM table.",
    "https://www.google.com/maps/search/?api=1&query=Tokyo+Skytree+Oshiage+Tokyo",
    "",
    "19:25",
    "",
    "",
    ""
   ],
   [
    "19:30",
    "Sky Restaurant 634",
    "Food & drink",
    "Booked",
    "Dinner for two.",
    "https://www.google.com/maps/search/?api=1&query=Sky+Restaurant+634+Tokyo+Skytree+1-1-2+Oshiage+Tokyo",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "21:30",
    "Oshiage to the hotel",
    "Travel",
    "Optional",
    "Timing depends on dinner. The Toei Asakusa Line connects Oshiage and Higashi-ginza.",
    "https://www.google.com/maps/dir/?api=1&origin=Tokyo+Skytree&destination=Mitsui+Garden+Hotel+Ginza+Tsukiji&travelmode=transit",
    "",
    "22:15",
    "",
    "",
    ""
   ]
  ]
 },
 {
  "date": "2026-12-31",
  "short": "New Year’s Eve",
  "title": "New Year’s Eve",
  "areas": [
   "Tsukiji",
   "Shibuya",
   "Ginza",
   "Yurakucho",
   "Zojoji"
  ],
  "summary": "New Year’s Eve",
  "items": [
   [
    "11:20",
    "Walk to Tsukiji Outer Market",
    "Travel",
    "Tentative",
    "Allow 5–10 min from the hotel.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Tsukiji+Outer+Market&travelmode=walking",
    "",
    "11:30",
    "",
    "",
    ""
   ],
   [
    "11:30",
    "Tsukiji Outer Market",
    "Food & drink",
    "Tentative",
    "Try Maguroya Kurogin or Kasagawa Seafood Bowls if their holiday hours fit. Arrive on the early side.",
    "https://www.google.com/maps/search/?api=1&query=Tsukiji%20Outer%20Market%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "12:45",
    "Hotel break",
    "Break",
    "Tentative",
    "Reset after lunch. If you book Shibuya Sky at 15:15, leave the hotel by 14:15 and allow time for the Ginza Line, the station walk, and entry.",
    "",
    "",
    "14:15",
    "",
    "",
    ""
   ],
   [
    "14:15",
    "Optional Shibuya transfer",
    "Travel",
    "Tentative",
    "Use only if going to Shibuya Sky. Allow up to 55 min from the hotel to the entrance. If you go, return toward Ginza by about 17:45 for dinner.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=SHIBUYA+SKY&travelmode=transit",
    "",
    "15:10",
    "",
    "",
    ""
   ],
   [
    "15:15",
    "Skyline if you missed Shibuya Sky",
    "Sightseeing",
    "Tentative",
    "Check short holiday hours and book if needed.",
    "https://www.google.com/maps/search/?api=1&query=Shibuya%20Sky%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "18:30",
    "Dinner near Ginza or Yurakucho",
    "Food & drink",
    "Tentative",
    "Choose somewhere with confirmed New Year’s Eve hours. The Yurakucho izakaya alley is one candidate.",
    "https://www.google.com/maps/search/?api=1&query=Yurakucho%20Sanchoku%20Inshokugai%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "20:00",
    "Hotel downtime before midnight",
    "Break",
    "Tentative",
    "Return after dinner for a long break. Skip the late outing if everyone is tired.",
    "",
    "",
    "22:35",
    "",
    "",
    ""
   ],
   [
    "22:45",
    "Optional trip to Zojo-ji",
    "Travel",
    "Tentative",
    "Allow about 35–40 min with the late-night walk and crowds. Check holiday service and the trip back before leaving.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Zojo-ji+Tokyo&travelmode=walking",
    "",
    "23:25",
    "",
    "",
    ""
   ],
   [
    "23:30",
    "Optional New Year temple visit",
    "Sightseeing",
    "Tentative",
    "Zojo-ji is a saved candidate. Check the 2026 schedule and return transport.",
    "https://www.google.com/maps/search/?api=1&query=Zojo-ji%20Japan",
    "",
    "",
    "",
    "",
    ""
   ]
  ]
 },
 {
  "date": "2027-01-01",
  "short": "New Year’s Day",
  "title": "New Year’s Day",
  "areas": [
   "Ginza",
   "Shimbashi"
  ],
  "summary": "New Year’s Day",
  "items": [
   [
    "10:30",
    "Breakfast near the hotel",
    "Food & drink",
    "Tentative",
    "Start with the hotel or a café you confirm is open.",
    "",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "12:35",
    "Walk toward Karasumori Shrine",
    "Travel",
    "Tentative",
    "Allow roughly 20–25 min to walk from the hotel toward Shimbashi.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Karasumori+Shrine&travelmode=walking",
    "",
    "13:00",
    "",
    "",
    ""
   ],
   [
    "13:00",
    "Karasumori Shrine & Ginza walk",
    "Sightseeing",
    "Tentative",
    "A small shrine in the saved list. Allow for hatsumode crowds and change course if the line is long.",
    "https://www.google.com/maps/search/?api=1&query=Karasumori%20Shrine%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "14:30",
    "Hotel rest or open time",
    "Break",
    "Tentative",
    "Return to Ginza at your own pace. Leave the afternoon open around holiday queues and closures.",
    "",
    "",
    "17:00",
    "",
    "",
    ""
   ],
   [
    "17:30",
    "Flexible New Year’s Day dinner",
    "Food & drink",
    "Tentative",
    "Choose based on confirmed openings. Keep a hotel restaurant as a backup.",
    "",
    "",
    "",
    "",
    "",
    ""
   ]
  ]
 },
 {
  "date": "2027-01-02",
  "short": "Ginza & Haneda",
  "title": "Ginza & Haneda",
  "areas": [
   "Ginza",
   "Tsukiji",
   "Haneda"
  ],
  "summary": "Ginza & Haneda",
  "items": [
   [
    "09:30",
    "Breakfast in Ginza",
    "Food & drink",
    "Planned",
    "Keep breakfast close to the hotel.",
    "https://www.google.com/maps/search/?api=1&query=Mitsui%20Garden%20Hotel%20Ginza%20Tsukiji%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "10:45",
    "Walk to Ginza Itoya",
    "Travel",
    "Optional",
    "Allow about 15 min. Keep shopping close to the hotel this morning.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Ginza+Itoya&travelmode=walking",
    "",
    "11:00",
    "",
    "",
    ""
   ],
   [
    "11:00",
    "Ginza Itoya",
    "Shopping",
    "Optional",
    "One last store if holiday hours work. Ginza Loft is an alternative.",
    "https://www.google.com/maps/search/?api=1&query=Ginza%20Itoya%20Ginza%20Japan",
    "",
    "",
    "",
    "",
    ""
   ],
   [
    "13:05",
    "Walk back to the hotel",
    "Travel",
    "Planned",
    "Leave time to get back to Tsukiji before collecting bags.",
    "https://www.google.com/maps/dir/?api=1&origin=Ginza+Itoya&destination=Mitsui+Garden+Hotel+Ginza+Tsukiji&travelmode=walking",
    "",
    "13:25",
    "",
    "",
    ""
   ],
   [
    "13:30",
    "Collect bags & leave for Haneda",
    "Travel",
    "Planned",
    "Pick up bags at the hotel. Be ready to leave by 14:00 for the airport.",
    "https://www.google.com/maps/search/?api=1&query=Mitsui%20Garden%20Hotel%20Ginza%20Tsukiji%20Japan",
    "",
    "14:00",
    "",
    "",
    ""
   ],
   [
    "14:00",
    "Hotel to Haneda",
    "Travel",
    "Planned",
    "Budget up to 60 min with luggage and waits. Walk to Higashi-ginza and take a train that serves Haneda. Check the terminal against your booking before you go.",
    "https://www.google.com/maps/dir/?api=1&origin=Mitsui+Garden+Hotel+Ginza+Tsukiji&destination=Haneda+Airport&travelmode=transit",
    "",
    "15:00",
    "",
    "",
    ""
   ],
   [
    "15:00",
    "Airport check-in, security and boarding",
    "Break",
    "Planned",
    "Target airport arrival around 15:00 for the 18:00 flight. Allow the full three-hour planning buffer for holiday lines and your airline’s boarding cutoff.",
    "",
    "",
    "18:00",
    "",
    "",
    ""
   ],
   [
    "18:00",
    "Haneda departure",
    "Travel",
    "Booked",
    "Return flight. Confirm the terminal from your booking.",
    "https://www.google.com/maps/search/?api=1&query=Haneda%20Airport%20Japan",
    "",
    "",
    "",
    "",
    ""
   ]
  ]
 }
];

const planIdeas = [
 ["Asakusa","Food & drink","Sky View Afternoon Tea at Hanabi~Winter afternoon tea at Asakusa View Hotel, 28F. Advance reservation required."],
 ["Ueno","Food & drink","Sushi Jinsei~Sushi omakase near Ueno Station."],
 ["Ginza","Shopping","Ginza Loft|Don Quijote Ginza Honkan"],
 ["Ginza","Food & drink","Sembikiya dessert"],
 ["Harajuku","Shopping","9090 東京店|Levi’s Harajuku Store"],
 ["Shinjuku","Food & drink","Fuunji Shinjuku Honten|Hayashida Shinjuku~Hot shoyu ramen if you arrive during Fuunji’s break|Aorun tsukemen~Name from the outline. Verify the shop and hours"],
 ["Yokohama","Sightseeing","Yamashita Park|Osanbashi Pier|Yokohama Red Brick Warehouse|Kanteibyo Temple"],
 ["Yokohama","Shopping","Yokohama Bazaar~Ding Zuyin’s engraving stop"],
 ["Yokohama","Food & drink","Houtenkaku Shinkan~Pan-fried soup dumplings|Kyōkarō Honkan~Mapo tofu and knife-cut dan dan noodles|Douhatsu Shinkan~Egg tarts|Hotel New Grand The Café~Pudding à la mode"],
 ["Toyosu","Travel","Toyosu Manyo Club"],
 ["Itabashi","Travel","Saya no Yudokoro"],
 ["Ginza","Travel","KUDOCHI Sauna Ginza"],
 ["Oshiage","Food & drink","Sky Restaurant 634"],
 ["Kawagoe","Sightseeing","Kawagoe old town"],
 ["Tokyo Station","Sightseeing","Marunouchi winter lights"]
];

// Use street addresses for similarly named branches and make unresolved saves
// accessible through their original list instead of guessing a destination.
const mapQueries = {
 "Sky View Afternoon Tea at Hanabi":"THE TOP BAR Hanabi Asakusa View Hotel 3-17-1 Nishiasakusa Tokyo",
 "Sushi Jinsei":"Sushi Jinsei Ueno 6-14-7 Ueno Tokyo",
 "Sumida River walk":null,
 "Astop Akiba Culture's Zone shop":"Astop AKIBA Culture's ZONE Akihabara Tokyo",
 "amiami Akihabara Figure Tower":"AmiAmi Akihabara Figure Tower Akihabara Tokyo",
 "FAMIMA FLAGSHIP STORE":"FAMIMA PARK AZABUDAI 5-2-10 Toranomon Tokyo",
 "Age.3":"Age.3 GINZA 1-24-11 Ginza Tokyo",
 "Ginza Tsubo-Yakiimo":"Ginza Tsuboyaki-imo 7-6-4 Ginza Tokyo",
 "Haneda arrival":"Haneda Airport Tokyo",
 "Onitsuka Tiger Yellow Concept Store":"Onitsuka Tiger Yellow Concept Store 5-6-2 Ginza Tokyo",
 "HINOYA":"HINOYA 6-10-14 Ueno Taito Tokyo",
 "Kasagawa Seafood Bowls":"Kasagawa Seafood Bowls 4-9-10 Tsukiji Tokyo",
 "Cat St":"Cat Street Shibuya Tokyo",
 "Iyoshi Cola":"IYOSHI COLA Shibuya Store 5-29-12 Jingumae Tokyo",
 "Kaiten Sushi Numazuko":"Kaiten Sushi Numazuko 3-34-16 Shinjuku Tokyo",
 "Ginkado":"Ginkado 1-30-1 Asakusa Tokyo",
 "Yokohama Bazaar":"Yokohama Bazaar 横濱バザール 166 Yamashitacho Yokohama",
 "Ding Zuyin at Yokohama Bazaar":"Yokohama Bazaar 横濱バザール 166 Yamashitacho Yokohama",
 "Houtenkaku Shinkan":"鵬天閣 新館 192-15 Yamashitacho Yokohama",
 "Kyōkarō Honkan":"京華樓 本館 138 Yamashitacho Yokohama",
 "Woodworks Kawagoe":"Wood Works Kawagoe 唐木木工 14-3 Saiwaicho Kawagoe",
 "Yokohama Red Brick Warehouse":"Yokohama Red Brick Warehouse 1-1 Shinko Yokohama",
 "Sembikiya dessert":"Ginza Sembikiya Main Store Fruit Parlor 5-5-1 Ginza Tokyo",
 "Sky Restaurant 634":"Sky Restaurant 634 Tokyo Skytree 1-1-2 Oshiage Tokyo",
 "Ginza Kagari":"Ginza Kagari Honten 6-4-12 Ginza Tokyo",
 "Fuunji Shinjuku Honten":"Fuunji Shinjuku Honten 2-14-3 Yoyogi Tokyo",
 "Toyosu Manyo Club":"Tokyo Toyosu Manyo Club Toyosu Senkyaku Banrai Tokyo",
 "Loft":null,
 "77384 Miles Ave":null,
 "Aorun tsukemen":null,
 "Yohji Yamamoto Pour Homme (Seibu Shibuya Department Store)":null,
 "SECOND HAND wholesale":null,
 "Iwakiya":null,
 "Sushi or omakase in Tokyo":null,
 "Breakfast near the hotel":null,
 "Flexible New Year’s Day dinner":null
};
const officialPlaceLinks = {
 "Sky View Afternoon Tea at Hanabi":["https://www.viewhotels.co.jp/asakusa/restaurant/hanabi/","Lounge and hours"],
 "Sushi Jinsei":["https://tabelog.com/en/tokyo/A1311/A131101/13233806/","Restaurant and hours"],
 "Astop Akiba Culture's Zone shop":["https://www.astop.co.jp/zone/en/about/","Store details"],
 "FAMIMA FLAGSHIP STORE":["https://www.family.co.jp/famima/english/flagship.html","Store and hours"],
 "Ginza Tsubo-Yakiimo":["https://www.imo-tsubo.com/","Shop and hours"],
 "Sembikiya dessert":["https://www.ginza.jp/en/shop/845","Fruit parlor"],
 "Woodworks Kawagoe":["https://www.kawagoe-kankou.net/en/taiken/","Workshop guide"],
 "Yokohama Bazaar":["https://www.chinatown.or.jp/shop/%E6%A8%AA%E6%BF%B1%E3%83%90%E3%82%B6%E3%83%BC%E3%83%AB%E4%BA%8B%E5%8B%99%E5%AE%A4/","Bazaar hours"],
 "Ding Zuyin at Yokohama Bazaar":[tripSources.ding,"Engraver’s Instagram"],
 "Houtenkaku Shinkan":["https://houtenkaku.com/shinkan/","Official shop"],
 "Kyōkarō Honkan":["https://kyokarou.com/pages/kyokarou-honkan","Official shop"],
 "Marunouchi winter lights":[tripSources.lights,"Illumination hours"],
 "Fuunji Shinjuku Honten":[tripSources.fuunji,"Menu and hours"],
 "Shibuya Sky":[tripSources.sky,"Official tickets"],
 "Skyline if you missed Shibuya Sky":[tripSources.sky,"Official tickets"],
 "Yamashita Park & Osanbashi Pier":[tripSources.pier,"Pier rooftop"],
 "Yokohama Red Brick Warehouse":[tripSources.rink,"Art Rink hours"],
 "Toyosu Manyo Club":[tripSources.manyo,"Official spa"],
 "Tokyo Skytree":[tripSources.skytree,"Dec 30 operating hours"],
 "Sky Restaurant 634":[tripSources.restaurant,"Official restaurant"]
};
const redirectedDetailLinks = {
 "https://www.shibuya-scramble-square.com/sky/ticket/":tripSources.sky,
 "https://akarenga.yafjp.org/archive/2026/en/":tripSources.rink,
 "https://www.tokyo-skytree.jp/en/":tripSources.skytree,
 "https://restaurant.tokyo-skytree.jp/en/":tripSources.restaurant
};

const legacyMapQueries = {
 "Sembikiya dessert":["Sembikiya Ginza Tokyo","Ginza Sembikiya Main Store Fruit Parlor"],
 "Ding Zuyin at Yokohama Bazaar":["Yokohama Bazaar"],
 "Sushi or omakase in Tokyo":["sushi Ginza Tokyo"],
 "Flexible New Year’s Day dinner":["Ginza restaurants"],
 "Breakfast near the hotel":["Mitsui Garden Hotel Ginza Tsukiji"],
 "Haneda arrival":["Haneda Airport Terminal 3"]
};

const hotelBase = "Mitsui Garden Hotel Ginza Tsukiji";
const tripAccess = {
 hotel:"https://www.gardenhotels.co.jp/ginza-tsukiji/eng/access/",
 metro:"https://www.tokyometro.jp/en/subwaymap/index.html",
 tobu:"https://www.tobu.co.jp/en/access/kawagoe/?version=en",
 yokohama:"https://www.motomachi.or.jp/en/access/",
 toyosu:"https://www.gotokyo.org/en/spot/1858/index.html"
};

// Estimates are door to door. The time ranges include walks, transfers, and ordinary waits.
const tripTiming = {};

// Nearby backups from the saved places, keyed by the stop they can cover.
const alternatePlaces = {
 "Akihabara Electric Town":[["Astop Akiba Culture's Zone shop","Browse the display cases for secondhand figures."],["amiami Akihabara Figure Tower","A dedicated figure stop near the station."]],
 "teamLab Borderless":[["FAMIMA FLAGSHIP STORE","Pick up a snack at the Azabudai Hills flagship if you’re already there."]],
 "Slow morning at the hotel":[["Age.3","An 11:00 sweet bite near the hotel if you have time before leaving for Shinjuku."]],
 "Uniqlo Ginza Flagship Store":[["GU Ginza Store","Another Ginza clothing stop."],["Ginza Loft","A nearby option for stationery, home goods and gifts."]],
 "Sembikiya dessert":[["Age.3","A portable dessert if you want a shorter stop."],["Ginza Tsubo-Yakiimo","Share a warm clay-pot sweet potato in Ginza. The shop opens at 13:30 on Fridays."]],
 "Marunouchi winter lights":[["Pokémon Store Tokyo Station Shop","Stay near Tokyo Station and go indoors if the weather is poor."],["TRAVELER’S FACTORY STATION","Small stationery stop in Tokyo Station."]],
 "Fuunji Shinjuku Honten":[["Hayashida Shinjuku","A hot shoyu ramen backup if the tsukemen line is too long or lunch service has ended."],["Kaiten Sushi Numazuko","A Shinjuku sushi option if the group wants a different lunch."]],
 "Lunch arrival and queue buffer":[["Hayashida Shinjuku","Switch lunch spots if the Fuunji queue would run past its lunch service."]],
 "Junky Special":[["2nd Street Shinjuku 2","Browse secondhand clothing in Shinjuku."],["HANDS Shinjuku Store","A good indoor fallback for gifts and supplies."]],
 "Godzilla Head":[["Shinjuku Golden-Gai","Take an alley walk in the same part of Shinjuku."],["Book-Off Shinjuku","Indoor browsing if you want to get out of the cold."]],
 "Omoide Yokocho Memory Lane":[["Doroyama","A sit-down Shinjuku option for charcoal yakitori or duck shabu-shabu."],["Gindaco Highball Sakaba Shinjuku Nishiguchi","A casual takoyaki and highball stop on the west side."]],
 "Shinjuku Golden-Gai":[["Gindaco Highball Sakaba Shinjuku Nishiguchi","Takoyaki and drinks if you want an easy group stop."],["Doroyama","An option if you would prefer a longer sit-down meal."]],
 "Sit-down break in Shinjuku":[["Gindaco Highball Sakaba Shinjuku Nishiguchi","Sit down for a small snack if the timing works."]],
 "Kawagoe old town":[["Woodworks Kawagoe","Focus on the chopstick workshop if you want a shorter old-town visit."]],
 "Woodworks Kawagoe":[["Kawagoe old town","Spend the workshop slot around the Time Bell or Candy Alley if the shop is busy."]],
 "Lunch & sweet-potato snack":[["Kawagoe old town","Choose a quick snack on the old-town route and keep the train home flexible."]],
 "Sushi or omakase in Tokyo":[["Maguro & Sakana Kaisenmeshi Nakamata","Seafood rice bowls near the hotel. Check dinner service first."],["Gyukatsu Motomura Ueno Branch","A saved Ueno dinner option if sushi does not work out."]],
 "9090 Tokyo & Levi’s Harajuku":[["BEAMS PLUS Harajuku","Americana and menswear in the same neighborhood."],["BRING Harajuku","Designer resale for a different style of shopping."],["B-SIDE LABEL 原宿店","A quick gift stop near the Harajuku shops."]],
 "Shibuya PARCO":[["00 Shibuya","Vintage clothing if the group would rather keep shopping."],["Youth Specialty Coffee & Matcha","A shorter stop if you need time before Shibuya Sky."]],
 "Shibuya Sky":[["Shibuya Scramble Crossing","Stay in Shibuya and see the evening street scene if the rooftop closes."],["Tokyo Skytree","Use the already booked Dec. 30 skyline outing if you skip this one."]],
 "Shibuya Scramble Crossing":[["Hachiko Statue","A quick landmark stop by the station."],["Shibuya PARCO","Go indoors if the area is crowded or cold."]],
 "Dinner in Shibuya":[["Gyukatsu Motomura Shibuya","Beef cutlet if you want a straightforward sit-down meal."],["Ginger Grass","A different sit-down Shibuya dinner option."],["Jikasei MENSHO","Ramen in PARCO if the group wants something quicker."]],
 "Karaoke, arcades or live music":[["Ginza Music Bar","A listening bar closer to the hotel if you want to end the evening in Ginza."],["Rocky Top Ginza","Check the performance schedule if you want live music near the hotel."]],
 "Café break in Shibuya":[["Youth Specialty Coffee & Matcha","Coffee or matcha during the existing break window."]],
 "Yamashita Park & Osanbashi Pier":[["Yokohama Red Brick Warehouse","Go indoors near the harbor if the waterfront is too windy."],["Kanteibyo Temple","Stay in Chinatown and shorten the walk before the engraving stop."]],
 "Ding Zuyin at Yokohama Bazaar":[["Kanteibyo Temple","A nearby stop if the engraver is unavailable."],["Sukonbu JOINUS","Handmade accessories at Yokohama Station if you still want a souvenir."]],
 "Houtenkaku Shinkan":[["Douhatsu Shinkan","Pick up an egg tart if you prefer a lighter snack or the dumpling line is long."]],
 "Kyōkarō Honkan":[["Houtenkaku Shinkan","Make the dumplings your main stop if you want a quicker meal."],["Hotel New Grand The Café","Sit down by Yamashita Park if you would rather take a longer café break."]],
 "Yokohama Red Brick Warehouse":[["Hotel New Grand The Café","Swap browsing or skating for a sit-down pudding stop."],["Sukonbu JOINUS","Shop at Yokohama Station on the return leg."]],
 "Walk to Red Brick Warehouse":[["Hotel New Grand The Café","A waterfront break if you decide to skip Red Brick Warehouse."]],
 "Toyosu Manyo Club":[["KUDOCHI Sauna Ginza","A spa option near the hotel. Update the onward route to Skytree if you switch."],["Saya no Yudokoro","The other saved bathhouse option. Allow a fresh route and buffer to Oshiage."]],
 "Hotel to Toyosu Manyo Club":[["KUDOCHI Sauna Ginza","Stay near Ginza if you choose the saved sauna option instead of going to Toyosu."]],
 "Takagi Shrine":[["Tokyo Solamachi","Go straight to the tower complex if the spa runs late."],["Donguri Republic (Ghibli Store in Tokyo Skytree Town Solamachi)","Use the slot for a quick indoor browse before your tower entry."]],
 "Tokyo Solamachi":[["Donguri Republic (Ghibli Store in Tokyo Skytree Town Solamachi)","Keep it to one shop inside the complex if you are short on time."]],
 "Tokyo Skytree":[["Tokyo Solamachi","An indoor stop before the booked tower entry."],["Takagi Shrine","A short detour only if there is time before the entry window."]],
 "Sky Restaurant 634":[["Tokyo Solamachi","Stay close to the tower while waiting for your booked table."]],
 "Skytree arrival buffer":[["Tokyo Solamachi","Wait inside the tower complex and keep the full check-in buffer."]],
 "Tsukiji Outer Market":[["Maguroya Kurogin","A specific seafood stop inside the market. Verify holiday service."],["Kasagawa Seafood Bowls","Another market option if it is open."],["Maguro & Sakana Kaisenmeshi Nakamata","A seafood alternative in Ginza if the market is winding down."]],
 "Skyline if you missed Shibuya Sky":[["Marunouchi winter lights","Stay close to Ginza for an evening walk if you skip the observation deck."]],
 "Dinner near Ginza or Yurakucho":[["Yurakucho Sanchoku Inshokugai","Check holiday service for the izakaya alley."],["Ginza Kagari","A near-hotel ramen backup if the shop is open."]],
 "Optional New Year temple visit":[["Karasumori Shrine","A shrine closer to the hotel. Verify New Year access before heading out."]],
 "Breakfast near the hotel":[["Kasagawa Seafood Bowls","A market breakfast option if the shop confirms holiday service."]],
 "Karasumori Shrine & Ginza walk":[["Marunouchi winter lights","Use the afternoon for a walk near Tokyo Station and stay for the lights if timing works."]],
 "Flexible New Year’s Day dinner":[["Ginza Kagari","Try the saved chicken paitan ramen only if holiday hours work."],["Yurakucho Sanchoku Inshokugai","A nearby choice if vendors confirm they are open."]],
 "Breakfast in Ginza":[["Maguroya Kurogin","A short walk from the hotel if the market vendor is open."]],
 "Ginza Itoya":[["Ginza Loft","Another nearby stationery and gifts stop."],["HANDS Ginza","One indoor stop before collecting bags."]],
 "Walk to Ginza Itoya":[["Ginza Loft","A different last-morning shop if Itoya has holiday restrictions."]]
};

const alternateNotes = {
 "Haneda arrival":["Airport transfer","Use the hotel’s Haneda access page to compare the Keikyu route and limousine bus before leaving the terminal.",tripAccess.hotel],
 "Haneda departure":["Earlier airport transfer","If holiday service looks slow, leave Ginza earlier and keep the airport buffer.",tripAccess.hotel],
 "Haneda to the hotel":["Limousine bus option","Compare the bus route via the Ginza stop on the hotel’s access page if the train is inconvenient with luggage.",tripAccess.hotel],
 "Walk to Ginza shopping":["Stay close to the hotel","Pick one nearby Ginza shop if you are tired after the flight."],
 "Ginza to Marunouchi":["Shorten the evening","Stay in Ginza if the group wants a shorter walk or an early night."],
 "Return to the hotel":["Subway back to Ginza","Check a subway route from Tokyo Station if everyone is tired after the lights.",tripAccess.metro],
 "Hotel to Shinjuku":["Later ramen or a shorter shopping loop","If you leave late, use the Shinjuku ramen backup and keep the evening stops together.",tripAccess.metro],
 "Shinjuku to the hotel":["Taxi after the last train","Check live rail service before leaving Golden-Gai. Use the taxi fallback already noted if you stay out later."],
 "Train to Kawagoe":["Shorter old-town visit","Keep the Tobu route and use the last part of the morning for the Time Bell and main street if the outbound transfer runs long.",tripAccess.tobu],
 "Kawagoe to the hotel":["Leave the old town earlier","Skip the final snack stop if you want more downtime before sushi.",tripAccess.tobu],
 "Leave for dinner":["Choose a nearby Ginza table","Keep the dinner transfer short if you need a longer hotel break."],
 "Hotel to Harajuku":["Direct to Shibuya","If you skip Harajuku, take the Ginza Line directly to Shibuya and keep the same skyline window.",tripAccess.metro],
 "Walk Cat Street to Shibuya":["Train to Shibuya","Use a live transit route if the weather makes the walk unappealing.",tripAccess.metro],
 "Walk to Shibuya Sky and check in":["Skip the rooftop if tickets fall through","Stay around the station and see Shibuya Crossing. Keep the booked Skytree visit as the skyline outing."],
 "Shibuya to the hotel":["Earlier return from Shibuya","Skip the optional nightlife and use the Ginza Line back after dinner.",tripAccess.metro],
 "Hotel to Yokohama waterfront":["Start in Chinatown","Use Motomachi-Chūkagai as planned and head to Yokohama Bazaar first if the engraver confirms an early slot.",tripAccess.yokohama],
 "Walk from the pier to Chinatown":["Direct to Yokohama Bazaar","Shorten the pier walk if you need to arrive at the engraver on time."],
 "Yokohama to the hotel":["Return via Motomachi-Chūkagai","Use this station if you finish in Chinatown. Keep Bashamichi if you finish by Red Brick Warehouse.",tripAccess.yokohama],
 "Toyosu to Oshiage":["Go straight to Solamachi","If the transfer runs late, skip Takagi Shrine and go directly to the tower complex.",tripAccess.metro],
 "Oshiage to the hotel":["Taxi if dinner runs late","Check the Asakusa Line departure first. A taxi is the fallback if you prefer to avoid the station transfer.",tripAccess.metro],
 "Walk to Tsukiji Outer Market":["Check vendor hours before leaving","Use a nearby hotel breakfast or café if the market places you saved are closed."],
 "Optional Shibuya transfer":["Keep the afternoon near Ginza","If Shibuya Sky is off the plan, the Marunouchi walk keeps the next leg short."],
 "Optional trip to Zojo-ji":["Stay closer to the hotel","Check Karasumori Shrine’s New Year access if you want a shorter outing."],
 "Walk toward Karasumori Shrine":["Short Ginza walk","Stay near the hotel and browse the neighborhood if the shrine queues are long."],
 "Walk back to the hotel":["End shopping near the hotel","Use a nearby Ginza store and head back early to collect luggage."],
 "Collect bags & leave for Haneda":["Collect your bags earlier","Move the luggage pickup forward if shopping finishes early or rail service looks slow."],
 "Hotel to Haneda":["Compare the bus and train","Use the hotel’s airport access information to check the bus fallback and keep the 15:00 airport target.",tripAccess.hotel],
 "Airport check-in, security and boarding":["Earlier airport arrival","Use the first convenient transfer if you want more time for security, food or boarding.",tripAccess.hotel]
};

// Previous Monday defaults for updating itineraries already saved in a browser.
const previousMondayStops = {
 "2026-12-28-0":["12:30","9090 Tokyo & Levi’s Harajuku","Pair the shops with a walk down Cat Street. Ask Levi’s about embroidery.","Optional","9090 東京店 Harajuku","","13:40","Shopping"],
 "2026-12-28-1":["14:15","Shibuya PARCO","Nintendo Tokyo and Pokémon Center. Jikasei MENSHO is a lunch option here.","Planned","","","15:15","Shopping"],
 "2026-12-28-2":["16:00","Shibuya Sky","Target a pre-sunset slot. The official site sells admission up to two weeks ahead.","Check first","","https://shibuya-scramble-square.com/sky/ticket/","17:10","Sightseeing"],
 "2026-12-28-3":["17:30","Shibuya Scramble Crossing","Walk past Hachiko and take in the evening street scene.","Planned","","","","Sightseeing"],
 "2026-12-28-4":["18:45","Dinner in Shibuya","Try Torikizoku or Gyukatsu Motomura. If you book the Ueno omakase mentioned in your outline, move dinner and allow for the transfer.","Planned","YAKITORI Torikizoku Shibuya Mark City Mae Store","","","Food & drink"],
 "2026-12-28-5":["20:15","Karaoke, arcades or live music","Choose one after dinner and keep the evening flexible.","Optional","karaoke arcade Shibuya","","","Nightlife"],
 "2026-12-28-logistics-shibuya-out":["11:40","Hotel to Harajuku","Allow 35–45 min. One option is the Ginza Line to Omote-sando, then walk toward Cat Street.","Planned","","https://www.tokyometro.jp/en/subwaymap/index.html","12:25","Travel"],
 "2026-12-28-logistics-cat-street-walk":["13:40","Walk Cat Street to Shibuya","Allow 20–30 min from the Harajuku shops to PARCO, including crossings and browsing.","Planned","","","14:10","Travel"],
 "2026-12-28-logistics-shibuya-sky-buffer":["15:15","Walk to Shibuya Sky and check in","Allow 15–20 min to walk and find the entrance, with extra time for lockers and timed admission.","Planned","","","16:00","Travel"],
 "2026-12-28-logistics-shibuya-rest":["17:55","Café break in Shibuya","Sit down after the skyline and crossing. If dinner is in Ueno, use this time to take the Ginza Line instead.","Optional","","","18:35","Break"],
 "2026-12-28-logistics-shibuya-return":["21:45","Shibuya to the hotel","Ginza Line back to Ginza, then walk. Shift this block earlier if you skip the evening stop.","Optional","","https://www.tokyometro.jp/en/subwaymap/index.html","22:30","Travel"]
};

const breakfastVenues = {
 "Age.3": {
  area:"Ginza", style:"Sweet", map:"Age.3 GINZA 1-24-11 Ginza Tokyo",
  detail:"From your Tokyo Food list. Try a freshly fried sandwich filled with whipped cream. The Ginza counter opens at 11:00.",
  url:"https://age3sando.com/en/shop"
 },
 "Kasagawa Seafood Bowls": {
  area:"Tsukiji", style:"Savory", map:"Kasagawa Suisan 4-9-10 Tsukiji Tokyo",
  detail:"From your Tokyo Food list. Order a kaisendon (seafood rice bowl). The restaurant lists a 07:00 opening and says Jan 1 is its only year-end closure.",
  url:"https://tabelog.com/en/tokyo/A1313/A131301/13303209/"
 },
 "Ginza ONO Gratia": {
  area:"Tsukiji", style:"Sweet or savory", map:"GINZA ONO Gratia Mitsui Garden Hotel Ginza Tsukiji 4-7-1 Tsukiji",
  detail:"Order the overnight-soaked ONO French toast, or the Japanese plate with kabosu somen. Your hotel’s posted breakfast hours are 07:00–11:00, last order 10:30.",
  url:"https://www.gardenhotels.co.jp/ginza-tsukiji/eng/breakfast/"
 },
 "Tsukiji Marutake": {
  area:"Tsukiji", style:"Sweet-salty", map:"Tsukiji Marutake 4-10-10 Tsukiji Tokyo",
  detail:"Try a piece of thick, sweet-salty tamagoyaki from the market. It’s a quick bite before a hotel rest or an early train. The shop closes on market holidays.",
  url:"https://www.tsukiji-marutake.com/shop/"
 },
 "Tricolore Honten": {
  area:"Ginza", style:"Sweet", map:"Ginza Tricolore Honten 5-9-17 Ginza Tokyo",
  detail:"Order the house apple pie with a café au lait, or add the toast set for a fuller breakfast. The classic Ginza kissaten usually opens at 08:00. Pastry availability and holiday hours can vary.",
  url:"https://www.celestinehotels.jp/ginza/journal/20250225/"
 },
 "Maguroya Kurogin": {
  area:"Tsukiji", style:"Savory", map:"Maguroya Kurogin Tsukijihonten 4-10-12 Tsukiji Tokyo",
  detail:"From your Tokyo Food list. Try the three-cut bluefin tuna rice bowl. Tsukiji lists opening as 08:00 or 08:30. Check the shop’s latest hours before heading over.",
  url:"https://www.tsukiji.or.jp/english/shoplist/cat-d/cat-13/449/"
 },
 "Kasho Umon Tokinokane": {
  area:"Kawagoe", style:"Sweet", map:"Kasho Umon Tokinokane 15-13 Saiwaicho Kawagoe",
  detail:"Get a warm imokoi, a steamed sweet potato and red bean bun. This Time Bell branch normally opens at 10:00. Check its year-end hours.",
  url:"https://imokoi.com/"
 },
 "Kimuraya Sohonten Ginza": {
  area:"Ginza", style:"Sweet", map:"Kimuraya Sohonten Ginza Main Store 4-5-7 Ginza Tokyo",
  detail:"Get sakura anpan, a sakadane-leavened red bean bun with a salted cherry blossom, or an an-butter bun. The flagship opens at 10:00 and lists Dec 31 and Jan 1 as closures.",
  url:"https://www.kimuraya-sohonten.co.jp/shoplist/detail/29"
 },
 "Bread, Espresso & Omotesando": {
  area:"Harajuku", style:"Sweet or savory", map:"Bread Espresso and Omotesando 3-4-9 Jingumae Tokyo",
  detail:"Try the buttery Mou shokupan with red bean paste and butter, or with four jams. The weekday morning menu runs from 08:00 to 11:00. Bacon and eggs or a French-toast croque monsieur are savory options.",
  url:"https://bread-espresso.jp/shop/omotesando.html"
 },
 "Douhatsu Shinkan": {
  area:"Yokohama", style:"Sweet", map:"Douhatsu Shinkan 164 Yamashitacho Yokohama",
  detail:"From your Chinatown shortlist. Grab a custard egg tart from the bakery counter. The shop lists a 10:30 opening and is next to the engraving stop.",
  url:"https://www.douhatsu.co.jp/sinkan/"
 },
 "Shatenki Nigo-ten": {
  area:"Yokohama", style:"Savory", map:"Shatenki Nigouten 謝甜記 貮号店 189-9 Yamashitacho Yokohama",
  detail:"Try seafood congee. The regular Tuesday opening is 08:30, but the shop asks visitors to confirm changes to its hours.",
  url:"https://www.shatenki-nigouten.co.jp/view/page/chinatown"
 },
 "Tsukiji Hongwanji Café Tsumugi": {
  area:"Tsukiji", style:"Savory", map:"Tsukiji Hongwanji Cafe Tsumugi 3-15-1 Tsukiji Tokyo",
  detail:"Order the temple café’s 18-dish Japanese breakfast with rice porridge. The breakfast window is 08:00–10:30, and the café takes reservations.",
  url:"https://tsukijihongwanji.jp/news/6056/"
 },
 "bills Ginza": {
  area:"Ginza", style:"Sweet or savory", map:"bills Ginza Okura House 2-6-12 Ginza Tokyo",
  detail:"Try ricotta hotcakes with banana and honeycomb butter, or soft scrambled eggs for a savory breakfast. Breakfast ends at 11:00. The venue’s holiday page lists an 08:30 opening on Dec 31 and closure on Jan 1.",
  url:"https://www.billsjapan.com/en/locations/ginza"
 }
};

const breakfastByDate = {
 "2026-12-25": [
  ["Ginza ONO Gratia","After check-in. Take the French-toast option if you want to eat and rest in the same building."],
  ["Tsukiji Marutake","Early market bite near the hotel, if you have energy after dropping your bags."]
 ],
 "2026-12-26": [
  ["Tricolore Honten","Around 08:45 before the slow morning at the hotel. A light breakfast leaves room for Shinjuku tsukemen."],
  ["Maguroya Kurogin","Around 08:45 for the savory option. Share a tuna bowl if you want to keep lunch on schedule."],
  ["Age.3","Go at 11:00 for a sweet late breakfast before the 12:10 train outing. Share one if you want room for tsukemen, and skip it if the line cuts into travel time."]
 ],
 "2026-12-27": [
  ["Kasho Umon Tokinokane","Around 10:30 as you start the old-town walk. Pick up the bun by the Time Bell and keep moving toward the chopstick shop."],
  ["Ginza ONO Gratia","Around 07:30 if you want a full breakfast before the 09:00 departure to Kawagoe."]
 ],
 "2026-12-28": [
  ["Kimuraya Sohonten Ginza","Around 10:00 for a light bite before changing at the hotel. Save room for the afternoon tea."],
  ["Ginza ONO Gratia","Around 09:00 for a sit-down breakfast at the hotel before changing. Share French toast or try the Japanese plate."]
 ],
 "2026-12-29": [
  ["Douhatsu Shinkan","Pick up an egg tart around 11:00 after the waterfront walk. It’s right by Yokohama Bazaar."],
  ["Shatenki Nigo-ten","Around 10:00 if you prefer a sit-down congee breakfast. Shorten the waterfront walk and keep the 11:15 engraving stop. Skip it if the queue threatens that window."]
 ],
 "2026-12-30": [
  ["Tsukiji Hongwanji Café Tsumugi","Around 09:00, with plenty of time before leaving for Toyosu. This is my first pick for a distinctive savory breakfast."],
  ["Tsukiji Marutake","A quick market bite in place of a full breakfast if you want lunch at the spa."]
 ],
 "2026-12-31": [
  ["bills Ginza","Around 09:15. Use this in place of the late market meal if vendors take New Year’s Eve off. The market calendar marks Dec 31 as a closure day. Individual vendors set their own hours."],
  ["Ginza ONO Gratia","Around 09:30 for a shorter outing. Confirm the hotel’s holiday service and whether breakfast is included."],
  ["Kasagawa Seafood Bowls","Around 09:00 for a savory breakfast, or use the existing 11:30 market slot. The shop lists its own holiday hours separately from the market calendar."]
 ],
 "2027-01-01": [
  ["Ginza ONO Gratia","Aim for 09:30–10:00 and ask the hotel to confirm Jan 1 service. Choose French toast or the Japanese plate. Bills is closed on New Year’s Day."],
  ["Kimuraya Sohonten Ginza","Buy a sakura anpan on Dec 30 for an easy New Year’s Day breakfast. The flagship is closed Dec 31 and Jan 1."]
 ],
 "2027-01-02": [
  ["bills Ginza","Around 09:30. The Ginza location lists Jan 1 as closed, with regular breakfast from 08:30. Check Jan 2 service before heading over and keep the shopping and airport buffer."],
  ["Ginza ONO Gratia","Around 09:30 if you want to stay near your luggage. Confirm holiday hours with the hotel."]
 ]
};
