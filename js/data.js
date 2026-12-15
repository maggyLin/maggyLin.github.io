/* 米蘭 × Club Med 行程資料
   資料來源：doc/Italy_Milan_clubmed.docx
   全部為靜態資料，無任何 API 呼叫。 */

const TRIP = {
  title: '米蘭 × Club Med Pragelato 滑雪行程',
  subtitle: '2026.12.30 – 2027.01.12 ｜ 義大利 米蘭 + 跨年 + 阿爾卑斯滑雪',
  departISO: '2026-12-30T23:00:00+08:00',
  returnISO: '2027-01-12T06:00:00+08:00',

  /* ---------- 每日行程 ---------- */
  days: [
    {
      date: '12/30', weekday: '三', tag: '出發', tagClass: 'tag-move',
      title: '桃園 → 米蘭（紅眼班機）',
      items: [
        { time: '23:00', text: '桃園機場起飛，飛往米蘭', note: '長榮航空（EVA Air）' },
        { text: '行李、轉接頭、滑雪裝備最後確認', note: '義大利電壓 230V，插座 Type C / F / L' }
      ]
    },
    {
      date: '12/31', weekday: '四', tag: '米蘭 · 跨年', tagClass: 'tag-city',
      title: '抵達米蘭 → 大教堂跨年',
      items: [
        { time: '06:50', text: '預計抵達 MXP T1（馬爾彭薩機場）', note: '行李等待時間未知，抓寬一點' },
        { time: '07:30', text: '現場購票搭 Bus 或 Malpensa Express 進市區', note: '時間充足 → 建議搭 Bus（便宜）；詳見「交通」分頁', link: '#transport' },
        { time: '中午前', text: '飯店寄放行李，先吃午餐', note: '太早 check-in 通常不行，行李先寄放' },
        { text: 'Burton店', note: '買帽子' },
        { text: '《L.O.V.E.》中指雕塑', note: '義大利證券交易所前廣場 Piazza Affari', place: 'love' },
        { text: 'Starbucks Reserve Roastery Milano', note: '世界最美星巴克之一', place: 'starbucks' },
        { text: '埃馬努埃萊二世拱廊 Galleria Vittorio Emanuele II', note: '記得去「踩牛蛋」轉三圈', place: 'galleria' },
        { text: '米蘭大教堂 Duomo di Milano', note: '聖誕市集開放至 2027/1/6（主顯節）', place: 'duomo' },
        { time: '跨年', text: '米蘭大教堂廣場跨年', note: '⚠️ 可能有演唱會，務必提早到；散場後大眾運輸可能停駛，回程要有走路回飯店的心理準備', warn: true }
      ],
      figure: {
        src: 'assets/walk-duomo-love.png',
        alt: '米蘭市區步行路線地圖：從米蘭大教堂經埃馬努埃萊二世拱廊、Starbucks Reserve Roastery，走到《L.O.V.E.》中指雕塑',
        caption: '《L.O.V.E.》中指雕塑 → 星巴克烘焙工 → 坊拱廊 → 大教堂，四個點都在步行範圍內，一條路順走不用搭車。'
      }
    },
    {
      date: '1/1', weekday: '五', tag: '米蘭', tagClass: 'tag-city',
      title: '米蘭市區 或 科莫湖（看天氣決定）',
      flex: true,
      items: [
        { text: '1/1 與 1/2 兩天彈性互換，依天氣狀況決定順序', note: '晴天優先去科莫湖，陰雨天留在市區' },
        { text: 'A 方案：科莫湖 Lago di Como 一日遊', note: '米蘭近郊最夢幻湖區，建議購買一日遊行程', place: 'como' },
        { text: 'B 方案：米蘭市區路線（城堡 → 公園 → Navigli）', note: '詳見 1/2 的路線規劃' }
      ]
    },
    {
      date: '1/2', weekday: '六', tag: '米蘭', tagClass: 'tag-city',
      title: '斯福爾扎城堡 → 聖盎博羅削 → Navigli 運河區',
      items: [
        { text: '路線很順，全程主要搭 M2 綠線，約來回 3 趟（去 2 + 回 1）', note: '城堡與聖母教堂距離很近' },
        { text: '斯福爾扎城堡 Castello Sforzesco', place: 'castello' },
        { text: '和平之門 Arco della Pace、森皮奧內公園 Parco Sempione', note: '就在城堡旁邊，散步可達', place: 'arco' },
        { text: '達文西《最後的晚餐》｜聖母教堂 Santa Maria delle Grazie', note: '⚠️ 必須提前線上訂票，現場幾乎買不到。M2 綠線 Cadorna FN 下車', warn: true, place: 'cenacolo' },
        { text: '聖盎博羅削聖殿 Basilica di Sant\u2019Ambrogio', note: '看當天腿力狀況，可彈性跳過', place: 'ambrogio' },
        { time: '傍晚', text: 'Navigli 運河區：晚餐 + 夜景', note: 'M2 綠線 Porta Genova 下車；體驗北義 Aperitivo 開胃酒文化', place: 'navigli', link: 'https://wanderlustannie.com.tw/navigli/', linkText: 'Navigli 攻略' }
      ]
    },
    {
      date: '1/3', weekday: '日', tag: '移動', tagClass: 'tag-move',
      title: '米蘭 Check out → MXP → Club Med 接駁',
      items: [
        { text: '飯店 check out，前往 MXP 機場', note: '回程搭飛機／接駁車風險考量，建議搭 Malpensa Express 較準時', link: '#transport' },
        { text: '於 MXP 機場搭乘 Club Med 專屬接駁車上山', note: '⚠️ 接駁車班次固定，務必確認集合時間與地點', warn: true },
        { text: '抵達 Club Med Pragelato Sestriere，入住', place: 'clubmed' }
      ]
    },
    {
      date: '1/4 – 1/9', weekday: '一～六', tag: 'Club Med', tagClass: 'tag-ski',
      title: 'Club Med Pragelato Sestriere 滑雪',
      span: true,
      items: [
        { text: '滑雪 Via Lattea（銀河雪場）區域', note: 'Sestriere 為 2006 杜林冬奧賽場之一' },
        { text: 'Club Med 全包式：雪票、教練課程、三餐、酒水多已含在內', note: '裝備租借費用另計，可參考資料夾內「snowboard_租借費用.jpg」' },
        { text: '雪場地圖請見「2025-2026-雪地圖.pdf」', note: '在上層資料夾' }
      ]
    },
    {
      date: '1/10', weekday: '日', tag: '移動', tagClass: 'tag-move',
      title: 'Club Med Check out → Novara 半日遊',
      items: [
        { text: 'Club Med check out，搭接駁車回 MXP 機場' },
        { time: '約 10 分', text: 'MXP 搭機場快捷（RE）到 BUSTO ARSIZIO FN 站', note: '住宿訂在火車站附近，先寄放行李' },
        { time: '約 30 分', text: '轉區域火車（Trenitalia Regionale，R）到 Novara', note: '⚠️ Busto Arsizio Nord → Novara Nord，注意 R 車的站點名稱有 Nord', warn: true, place: 'novara' },
        { text: '預計都現場買火車票，逛 Novara', note: '⚠️ 務必注意回程班次時間' },
        { text: '備案：若時間很趕，就在 Busto Arsizio 或 RE 線可達的城市走走' }
      ]
    },
    {
      date: '1/11', weekday: '一', tag: '回程', tagClass: 'tag-move',
      title: '米蘭 → 桃園',
      items: [
        { time: '早上', text: '搭機場快捷（RE）回 MXP 機場', note: '住在 Busto Arsizio 車站附近，約 10 分鐘車程' },
        { time: '11:00', text: '班機起飛回台' }
      ]
    },
    {
      date: '1/12', weekday: '二', tag: '抵台', tagClass: 'tag-home',
      title: '抵達台灣',
      items: [
        { time: '06:00', text: '抵達桃園機場' }
      ]
    }
  ],

  /* ---------- 交通 ---------- */
  airport: {
    note: '去程（12/31 一早抵達）時間充足 → 可選 Bus，比較便宜。回程（1/3、1/11）要趕飛機／接駁車 → 搭機場快捷風險較小。',
    options: [
      {
        name: 'Terravision 巴士（直達）',
        badge: '最便宜', badgeClass: 'badge-green',
        price: '€4 – €10',
        duration: '約 50–60 分',
        freq: '班次非常多，24 小時營運',
        pros: ['直達 Milano Centrale', '可官網先訂位，現場也能買票', 'Klook 票價常比官網便宜'],
        cons: ['會受路上交通狀況影響，時間不固定'],
        tips: '抵達 1 號航站樓後，請前往 -1 層，喜來登飯店對面搭車。行李：T1 在左側、T2 在右側。',
        links: [
          { url: 'https://book.terravision.eu/book-now', text: 'Terravision 官網訂票' },
          { url: 'https://www.klook.com/zh-TW/activity/15966-malpensa-airport-transfers-milan/', text: 'Klook（常較便宜）' }
        ]
      },
      {
        name: 'Autostradale 巴士（非直達）',
        badge: '價格固定', badgeClass: 'badge-amber',
        price: '約 €5',
        duration: '約 60 分以上',
        freq: '班次多',
        pros: ['票價幾乎固定在 5 歐左右'],
        cons: ['非直達，中途會停靠', '同樣受路況影響'],
        tips: '',
        links: [{ url: 'https://autostradale.it/en/', text: 'Autostradale 官網' }]
      },
      {
        name: 'Malpensa Express 機場快捷（RE）',
        badge: '最準時', badgeClass: 'badge-blue',
        price: '約 €15',
        duration: '約 60 分',
        freq: '最早約 AM 5:00 從米蘭車站發車',
        pros: ['火車準時，不受路況影響', '跟著機場內火車標示走就找得到', '回程趕飛機時風險最低'],
        cons: ['票價是巴士的 2–3 倍'],
        tips: '路線同時連接 Milano Centrale 與 Milano Cadorna，中途會經過 Busto Arsizio FN（1/10 Novara 轉乘就在這站）。',
        links: [{ url: 'https://www.malpensaexpress.it/en/', text: 'Malpensa Express 官網' }]
      }
    ]
  },

  cityTransit: {
    operator: '米蘭交通集團 ATM（Azienda Trasporti Milanesi）',
    scope: '可無限搭乘 Mi1–Mi3 範圍內的公車、地鐵、路面輕軌電車、市區鐵路',
    tickets: [
      { name: '市區單程票', price: '€2.20', note: '單趟使用' },
      { name: '一日票', price: '€7.60', note: '搭 4 趟以上就划算', best: true },
      { name: '三日票', price: '€13.00', note: '12/31–1/2 三天留在米蘭最適合', best: true }
    ],
    warning: '進站前、或轉乘新的交通工具時，都必須先找打票機打票（閘門前右側的機台）。沒打票被查到會罰款。',
    links: [{ url: 'https://giromilano.atm.it/#', text: 'ATM 路線查詢 GiroMilano' }],
    routes: [
      { line: 'M3', color: '#f5c400', from: 'Milano Centrale', to: 'Duomo', note: '火車站直達大教堂' },
      { line: 'M2', color: '#1a9e4b', from: '市區', to: 'Cadorna FN', note: '《最後的晚餐》聖母教堂' },
      { line: 'M2', color: '#1a9e4b', from: '市區', to: 'Porta Genova', note: 'Navigli 運河區' },
      { line: 'M1', color: '#d52b1e', from: '市區', to: 'Cairoli / Cadorna', note: '斯福爾扎城堡' }
    ]
  },

  novara: {
    steps: [
      { leg: '① MXP 機場 → Busto Arsizio FN', mode: '機場快捷 RE', time: '約 10 分' },
      { leg: '② 住宿處寄放行李', mode: '步行', time: '住宿訂在車站附近' },
      { leg: '③ Busto Arsizio Nord → Novara Nord', mode: '區域火車 Regionale（R）', time: '約 30 分' },
      { leg: '④ 原路折返回 Busto Arsizio', mode: '區域火車 R', time: '約 30 分' },
      { leg: '⑤ 隔日 Busto Arsizio FN → MXP', mode: '機場快捷 RE', time: '約 10 分' }
    ],
    warning: '注意 R 車的站點名稱要認「Nord」：Busto Arsizio Nord → Novara Nord。預計現場買票，務必先查好回程班次時間。'
  },

  /* ---------- 美食 ---------- */
  foods: [
    { name: 'Spontini Pizza', en: '米蘭式超厚起司厚片披薩', where: '米蘭大教堂周邊', icon: '🍕', must: true,
      desc: '米蘭在地連鎖名店，招牌是厚到爆的起司厚片披薩，論片賣，站著吃就很滿足。' },
    { name: 'Panzerotti Luini', en: '炸起司餡餅', where: '米蘭大教堂周邊', icon: '🥟', must: true,
      desc: '百年排隊名店，炸得金黃的半月形餡餅，經典口味是番茄 + 莫札瑞拉。' },
    { name: 'Risotto alla Milanese', en: '米蘭番紅花燉飯', where: '各餐廳', icon: '🍚', must: true,
      desc: '米飯加入番紅花、起司與奶油熬煮，金黃色、香氣濃郁，是米蘭的代表菜。常與燉牛膝搭配。' },
    { name: 'Ossobuco alla Milanese', en: '米蘭燉牛膝', where: 'Ristorante Galleria（艾曼紐二世迴廊內）', icon: '🍖', must: true,
      desc: '燉到軟爛的小牛膝，搭配番紅花燉飯（Ossobuco alla vecchia con Risotto alla Milanese），是米蘭雙拼經典。' },
    { name: 'Cotoletta alla Milanese', en: '米蘭炸牛排', where: '各餐廳', icon: '🥩',
      desc: '帶骨小牛排裹麵包粉以奶油香煎，外酥內嫩，份量通常很大，可兩人分食。' },
    { name: 'Tiramisù', en: '提拉米蘇', where: '咖啡館 / 餐廳甜點', icon: '🍰',
      desc: '義大利國民甜點，配一杯濃縮咖啡剛好。' },
    { name: 'Gelato / Affogato', en: '義式冰淇淋 / 冰淇淋淋濃縮咖啡', where: '街邊冰淇淋店', icon: '🍨',
      desc: 'Affogato 是把一球 Gelato 淋上熱濃縮咖啡，冬天也值得吃一份。' },
    { name: 'Cappuccino', en: '卡布奇諾', where: '任何 Bar', icon: '☕',
      desc: '在地規矩：卡布奇諾只在早上喝，中午過後義大利人只點 Espresso。站在吧檯喝比坐下便宜很多。' },
    { name: 'Aperitivo', en: '北義開胃酒文化', where: 'Navigli 運河區', icon: '🍹', must: true,
      desc: '傍晚點一杯調酒（經典是 Spritz），附贈吧檯自助小點，Navigli 運河邊是米蘭最經典的 Aperitivo 區。' }
  ],

  /* ---------- 景點（同時供地圖使用） ---------- */
  places: [
    { id: 'duomo', name: '米蘭大教堂', en: 'Duomo di Milano', lat: 45.4642, lng: 9.1900, cat: 'sight', day: '12/31',
      desc: '米蘭地標，歷時近六百年才完工的哥德式教堂。教堂內供奉著一枚據說是耶穌受難時使用的聖釘（Sacred Nail），高高懸掛在主祭壇上方。',
      tips: [
        '⚠️ 服裝規定：避免無袖、露出膝蓋的短褲短裙，會被擋在門外',
        '⚠️ 進入前要過安檢，不要帶大型背包和行李箱',
        '開放時間 AM9–PM7；早上人較少，傍晚日落時最美',
        '聖誕市集開放至 2027/1/6（主顯節）'
      ],
      links: [{ url: 'https://ticket.duomomilano.it/en/categoria/biglietti/', text: '官方購票' }] },
    { id: 'galleria', name: '埃馬努埃萊二世拱廊', en: 'Galleria Vittorio Emanuele II', lat: 45.4659, lng: 9.1899, cat: 'sight', day: '12/31',
      desc: '世界最古老的購物拱廊之一，玻璃穹頂與馬賽克地板華麗無比，就在大教堂旁邊。',
      tips: ['地板上杜林公牛馬賽克的「牛蛋」位置，用腳跟踩住轉三圈會帶來好運', 'Ristorante Galleria 就在迴廊內'] },
    { id: 'starbucks', name: 'Starbucks Reserve Roastery', en: 'Starbucks Reserve Roastery Milano', lat: 45.4655, lng: 9.1856, cat: 'food', day: '12/31',
      desc: '由舊郵政大樓改建，世界最美星巴克之一，店內有完整的咖啡烘焙設備。',
      tips: ['從大教堂步行約 5 分鐘', '人潮多，建議避開正午'] },
    { id: 'love', name: '《L.O.V.E.》中指雕塑', en: 'L.O.V.E. — Piazza Affari', lat: 45.4651, lng: 9.1783, cat: 'sight', day: '12/31',
      desc: '藝術家 Maurizio Cattelan 作品，矗立在義大利證券交易所前廣場（Piazza Affari），對著金融大樓比中指，諷刺意味十足。',
      tips: ['從 Starbucks Roastery 再步行約 6 分鐘'] },
    { id: 'castello', name: '斯福爾扎城堡', en: 'Castello Sforzesco', lat: 45.4705, lng: 9.1795, cat: 'sight', day: '1/2',
      desc: '米蘭公爵的城堡，內有多座博物館，收藏米開朗基羅未完成的最後遺作《隆達尼尼聖殤》。',
      tips: ['城堡中庭免費進入', '穿過城堡就接到森皮奧內公園'] },
    { id: 'arco', name: '和平之門 / 森皮奧內公園', en: 'Arco della Pace / Parco Sempione', lat: 45.4750, lng: 9.1730, cat: 'sight', day: '1/2',
      desc: '城堡後方的大型公園，底端是拿破崙時期建造的凱旋門「和平之門」。',
      tips: ['公園散步約 15–20 分鐘可穿越'] },
    { id: 'cenacolo', name: '《最後的晚餐》聖母教堂', en: 'Santa Maria delle Grazie — Il Cenacolo', lat: 45.4659, lng: 9.1709, cat: 'sight', day: '1/2',
      desc: '達文西《最後的晚餐》真跡所在地，壁畫畫在修道院餐廳的牆上，每梯次限時 15 分鐘參觀。',
      tips: ['⚠️ 必須提前線上訂票，門票極難搶，請儘早處理', 'M2 綠線 Cadorna FN 下車步行可達'] },
    { id: 'ambrogio', name: '聖盎博羅削聖殿', en: 'Basilica di Sant\u2019Ambrogio', lat: 45.4624, lng: 9.1754, cat: 'sight', day: '1/2',
      desc: '米蘭守護聖人安博羅修創建的羅馬式教堂，是米蘭最古老的教堂之一，風格與大教堂截然不同。',
      tips: ['行程彈性點，當天腿力不夠可跳過'] },
    { id: 'navigli', name: 'Navigli 運河區', en: 'Navigli', lat: 45.4510, lng: 9.1730, cat: 'food', day: '1/2',
      desc: '達文西參與設計的古運河區，兩側餐廳酒吧林立，是米蘭夜生活與 Aperitivo 文化的中心。',
      tips: ['M2 綠線 Porta Genova 下車', '傍晚日落後最有氣氛'],
      links: [{ url: 'https://wanderlustannie.com.tw/navigli/', text: 'Navigli 開胃酒攻略' }] },
    { id: 'como', name: '科莫湖', en: 'Lago di Como', lat: 45.8081, lng: 9.0852, cat: 'sight', day: '1/1 或 1/2',
      desc: '米蘭近郊最夢幻的湖區，阿爾卑斯群山環繞，沿湖有 Como、Bellagio、Varenna 等小鎮。',
      tips: ['建議直接購買一日遊行程', '冬天湖上渡輪班次較少，出發前先確認'] },
    { id: 'centrale', name: '米蘭中央車站', en: 'Milano Centrale', lat: 45.4869, lng: 9.2050, cat: 'transit',
      desc: '米蘭主火車站，Malpensa Express 與 Terravision 巴士的市區端點，M2 / M3 交會站。' },
    { id: 'mxp', name: 'MXP 馬爾彭薩機場 T1', en: 'Milan Malpensa Airport T1', lat: 45.6306, lng: 8.7281, cat: 'transit',
      desc: '進出米蘭的主要國際機場，也是 Club Med 接駁車的集合地點。',
      tips: ['巴士在 -1 層、喜來登飯店對面搭', '火車站在航廈內，跟著標示走'] },
    { id: 'busto', name: 'Busto Arsizio', en: 'Busto Arsizio Nord', lat: 45.6125, lng: 8.8498, cat: 'transit', day: '1/10',
      desc: '1/10–1/11 的住宿地點，在 Malpensa Express 線上，距機場僅約 10 分鐘，也是轉往 Novara 的轉乘站。' },
    { id: 'novara', name: 'Novara', en: 'Novara', lat: 45.4455, 'lng': 8.6216, cat: 'sight', day: '1/10',
      desc: '米蘭與杜林之間的古城，以聖高登齊奧大教堂（Basilica di San Gaudenzio）的高聳圓頂聞名。',
      tips: ['從 Busto Arsizio Nord 搭 R 車約 30 分', '半日遊足夠，務必確認回程班次'] },
    { id: 'clubmed', name: 'Club Med Pragelato Sestriere', en: 'Pragelato, Via Lattea', lat: 44.9440, lng: 6.9430, cat: 'ski', day: '1/3 – 1/10',
      desc: '位於義大利阿爾卑斯山區 Pragelato，連通 Via Lattea（銀河）雪場，鄰近 2006 杜林冬奧賽場 Sestriere。',
      tips: ['從 MXP 搭 Club Med 專屬接駁車上山', '全包式：雪票、教練課、餐飲多已含；裝備租借另計'] }
  ]
};
