import type { ShotKey } from "./photos.ts";

// 文案來自 FTL 2027 支持會員方案初稿。給內部看的註記不進頁面。
// 方案 B 只致謝、不附對價；抵稅只按初稿對「政大正式捐款」的寫法描述。

export type TierKey = "gold" | "platinum" | "jade" | "diamond";

export type Tier = {
  key: TierKey;
  name: string;
  amount: string;
  figure: string;
  /** 此級最低金額（新台幣），金額選擇器用來判斷級別 */
  minimum: number;
  suffix?: string;
  note?: string;
  line: string;
  seal: string;
  sealDeep: string;
  short: string[];
  benefits: string[];
};

export const tierOrder: TierKey[] = ["gold", "platinum", "jade", "diamond"];

export const tiers: Record<TierKey, Tier> = {
  gold: {
    key: "gold",
    name: "金級",
    amount: "NT$10,000",
    figure: "10,000",
    minimum: 10000,
    line: "成為 FTL 的第一批支持者",
    seal: "#F0C85A",
    sealDeep: "#8A6A12",
    short: ["金章感謝狀", "官網與 IG 感謝名單", "FTL 活動邀請"],
    benefits: [
      "FTL 分級感謝狀（金章）",
      "官網與 IG 年度感謝名單（姓名或公司名）",
      "受邀參加 FTL 公開活動（成果展、年會）",
      "活動現場與政大學生交流",
    ],
  },
  platinum: {
    key: "platinum",
    name: "白金級",
    amount: "NT$30,000",
    figure: "30,000",
    minimum: 30000,
    line: "走進課堂，認識下一代金融科技人才",
    seal: "#E4EAF0",
    sealDeep: "#5E6974",
    short: ["所有金級回饋，感謝狀改為白金章", "IG 感謝貼文", "優先受邀擔任社課業師"],
    benefits: [
      "所有金級回饋，感謝狀改為白金章",
      "IG 感謝貼文（合併貼文）",
      "優先受邀擔任社課業師或工作坊評審",
      "在業師課與工作坊中直接與學生交流",
    ],
  },
  jade: {
    key: "jade",
    name: "翡翠級",
    amount: "NT$100,000",
    figure: "100,000",
    minimum: 100000,
    note: "約 US$3,000",
    line: "與 FTL 一起打造年會與黑客松",
    seal: "#7DCEC4",
    sealDeep: "#0E6E68",
    short: ["所有白金級回饋", "年會與黑客松主視覺列名", "專屬貼文與新聞稿致謝"],
    benefits: [
      "所有白金級回饋，感謝狀改為翡翠章",
      "IG 專屬感謝貼文，新聞稿與校內新聞投稿致謝列名",
      "年會、黑客松主視覺與感謝牆列名（品牌 Logo 或姓名）",
      "可主講一場社課，或擔任黑客松評審",
      "專屬交流時段，職缺與實習資訊轉發給社員",
    ],
  },
  diamond: {
    key: "diamond",
    name: "鑽石級",
    amount: "NT$160,000 以上",
    figure: "160,000",
    minimum: 160000,
    suffix: "以上",
    note: "約 US$5,000",
    line: "可洽談客製合作",
    seal: "#D7E4FF",
    sealDeep: "#08256B",
    short: ["所有翡翠級回饋", "可洽談客製合作"],
    benefits: ["所有翡翠級回饋，感謝狀改為鑽石章", "可洽談客製合作"],
  },
};

export const matrix: { benefit: string; values: Record<TierKey, string> }[] = [
  { benefit: "FTL 感謝狀（分級蓋章）", values: { gold: "金章", platinum: "白金章", jade: "翡翠章", diamond: "鑽石章" } },
  { benefit: "官網＋IG 年度感謝名單", values: { gold: "✓", platinum: "✓", jade: "✓", diamond: "✓" } },
  { benefit: "FTL 公開活動邀請", values: { gold: "✓", platinum: "✓", jade: "✓", diamond: "✓" } },
  { benefit: "IG 感謝貼文", values: { gold: "—", platinum: "合併貼文", jade: "專屬貼文", diamond: "專屬貼文" } },
  { benefit: "新聞稿／校內新聞投稿致謝列名", values: { gold: "—", platinum: "—", jade: "✓", diamond: "✓" } },
  { benefit: "年會、黑客松主視覺與感謝牆列名", values: { gold: "—", platinum: "—", jade: "✓", diamond: "✓" } },
  { benefit: "受邀擔任社課業師／評審", values: { gold: "—", platinum: "優先邀請", jade: "可主講一場或擔任黑客松評審", diamond: "可主講一場或擔任黑客松評審" } },
  { benefit: "接觸政大學生", values: { gold: "活動現場交流", platinum: "業師課與工作坊", jade: "專屬交流時段＋職缺轉發", diamond: "專屬交流時段＋職缺轉發" } },
  { benefit: "客製合作", values: { gold: "—", platinum: "—", jade: "—", diamond: "可洽談" } },
];

export const metrics = [
  { value: "14", label: "個系所", detail: "成員來源" },
  { value: "13", label: "位幹部", detail: "社長 方澤享 Frank" },
  { value: "20", label: "位專案生", detail: "另有旁聽生 6 位" },
  { value: "5", label: "個專案組", detail: "本學期" },
];

export const domains = ["投資財富管理", "永續金融", "數位資產", "支付與轉帳", "保險科技", "Web3"];

export const semester = [
  "5 場業界講座",
  "3 場實作工作坊",
  "全英文國際讀書會，本地生與國際生一起參加",
  "合作夥伴：臺灣區塊鏈愛好者協會（TABEI）、好廣告數據、市民永續、台灣金融研訓院、Canton Network",
];

export const wins = [
  {
    kicker: "全國賽事",
    title: "全國金融科技校園創新創意競賽",
    body: "2026 年朝陽科技大學主辦，全國 62 隊、9 校參賽。「政好有我」隊作品《ClaimMate 理賠有伴》獲優良獎。",
  },
  {
    kicker: "產學黑客松",
    title: "法國巴黎人壽 Cardif InsurHack",
    body: "第四屆校園黑客松，FTL 兩隊通過初賽，晉級下一階段。",
  },
  {
    kicker: "課堂回饋",
    title: "社課的口碑",
    body: "9/23 校友講座課後滿意度 96%；9/30《Nexus》全英文讀書會 49 人參與，其中 13 位國際生。",
  },
];

export const policies = [
  {
    date: "2026-12-01",
    title: "金融知識普及工作第八期推動計畫（116–118 年）",
    detail:
      "新設「投資教育、校園教育、社會教育、數位金融」四大工作群；宣導結合 AI 應用與 AI 詐騙辨識；落實青年基本法強化青年金融素養；協助培育校外金融教育講師、辦理金融教育營隊。第七期已辦 2 萬餘場、逾 200 萬人次參加。",
  },
  {
    date: "2026-12-01",
    title: "金融教育納入永續金融評鑑「社會支柱指標」",
    detail:
      "同一計畫將金融機構跨域合作推動金融教育列入永續金融評鑑項目，也規劃與教育部合作，替完成金融教育課程或競賽得獎的學生核發學習證明。",
  },
  {
    date: "2023-08-15",
    title: "金融科技發展路徑圖（2.0）",
    detail:
      "4 大推動面向包含「深化輔導資源及人才培育」與「提升金融包容性及數位金融普及」；推動「數位金融無障礙推展計畫」，並提醒弱勢消費者可能面臨更大的數位金融落差。",
  },
  {
    date: "2025-11-13",
    title: "數位金融服務包容性指引",
    detail: "讓樂齡者、身心障礙者與不熟悉數位操作的民眾，都能以簡單易懂、無障礙、可負擔的方式使用數位金融服務。",
  },
];

export const alignment: { policy: string; plan: string }[] = [
  { policy: "青年金融素養", plan: "大學生帶大學生：把講座與工作坊整理成金融科技入門課程，開放給全校" },
  { policy: "校外講師與金融教育營隊", plan: "社員擔任助教，到資源較少的高中職辦金融科技營（合作學校確認中）" },
  { policy: "數位金融包容", plan: "為弱勢學生設計數位金融體驗課：電子支付、數位帳戶、防詐" },
  { policy: "AI 應用與詐騙辨識", plan: "結合保險科技、AI 專案組的作品，做成看得懂的教材" },
  { policy: "競賽與學習證明", plan: "黑客松設普惠金融與金融教育題目，讓好點子變成原型" },
];

export const sources = [
  {
    title: "金管會發布「金融知識普及工作第八期推動計畫」",
    site: "金融監督管理委員會",
    date: "2026-12-01",
    href: "https://www.fsc.gov.tw/ch/home.jsp?dataserno=202612010002&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0",
  },
  {
    title: "金融科技發展路徑圖（2.0）",
    site: "金融監督管理委員會",
    date: "2023-08-15",
    href: "https://www.fsc.gov.tw/websitedowndoc?file=chfsc%2F202308161025340.pdf&filedisplay=%E9%87%91%E8%9E%8D%E7%A7%91%E6%8A%80%E7%99%BC%E5%B1%95%E8%B7%AF%E5%BE%91%E5%9C%96%282.0%29.pdf",
  },
  {
    title: "金管會發布「數位金融服務包容性指引」",
    site: "金融監督管理委員會",
    date: "2025-11-13",
    href: "https://www.fsc.gov.tw/ch/home.jsp?dataserno=202511130002&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0",
  },
  {
    title: "金融教育數位體驗課程（針對數位金融弱勢族群）",
    site: "金融監督管理委員會",
    date: "2024-07-01",
    href: "https://www.fsc.gov.tw/ch/home.jsp?dataserno=202407010001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0",
  },
];

export const plans = [
  { n: "01", title: "FTL 年會", body: "匯集校友、業師與學生，展示年度專案成果，也讓企業直接認識人才。日期、規模與合作對象規劃中。" },
  { n: "02", title: "金融科技黑客松", body: "以企業真實題目出題，跨系組隊、限時實作，產出可以落地的原型。題目方向包含普惠金融與金融教育。日期與合作對象規劃中。" },
  { n: "03", title: "金融科技教育", body: "把講座和工作坊變成入門課程，開放給全校，也帶給資源較少的學生。合作學校確認中，規模規劃中。" },
];

export const program: { icon: "users" | "mic" | "form" | "seal" | "book" | "flag"; title: string; body: string }[] = [
  {
    icon: "users",
    title: "社課",
    body: "維持跨系社課。本學期已經做過的題目包括設計思考、AI 時代的商業模式、ESG 與普惠金融、Web3、穩定幣與 RWA、去中心化金融量化，以及智慧銀行。2027 年沿用社課節奏，各場日期與講者規劃中。",
  },
  {
    icon: "mic",
    title: "業界講座",
    body: "請業師進課堂。本學期的講座形式包括 Canton Foundation 專題、ESG 與普惠金融、去中心化金融量化投資，以及智慧銀行。2027 年繼續辦業界講座，場次規劃中。",
  },
  {
    icon: "form",
    title: "實作工作坊",
    body: "從痛點到原型。本學期有設計思考工作坊，以及 AI × 金融科技實作工作坊，小組上台展示作品。2027 年繼續辦實作，場次規劃中。",
  },
  {
    icon: "seal",
    title: "競賽輔導",
    body: "本學期「政好有我」隊在朝陽科技大學全國金融科技校園創新創意競賽獲優良獎，另有兩隊通過法國巴黎人壽 Cardif InsurHack 初賽。2027 年持續輔導競賽，並辦一場以企業真實題目出題的黑客松，普惠金融與金融教育會放進題目。賽事檔期規劃中。",
  },
  {
    icon: "book",
    title: "讀書會／交流",
    body: "全英文讀書會與交流繼續辦。9/30《Nexus》讀書會有 49 人參加，其中 13 位國際生。2027 年的書單與場次規劃中。",
  },
  {
    icon: "flag",
    title: "成果發表",
    body: "2026.12.09 期末成果展「連結未來 CONNECT FUTURE」是這個學期的發表。2027 年以年會匯集校友、業師與學生，展示年度專案。日期規劃中。",
  },
];

export const fundUses = [
  { title: "年會與成果發表", detail: "場地、成果展示與交流。金額規劃中。" },
  { title: "黑客松與競賽輔導", detail: "出題、評審與學生實作。金額規劃中。" },
  { title: "社課、業界講座與工作坊", detail: "把本學期已經在跑的社課節奏繼續辦下去。金額規劃中。" },
  { title: "讀書會與交流", detail: "全英文讀書會與社員交流。金額規劃中。" },
  { title: "金融科技教育", detail: "入門課程、高中職營與弱勢學生的數位金融體驗課。合作學校確認中，金額規劃中。" },
];

export const semesters = [
  {
    code: "115-2",
    when: "2027 年春季",
    body: "社課、業界講座、實作工作坊、讀書會與交流繼續進行。年會、黑客松的日期、規模與合作對象規劃中。",
  },
  {
    code: "116-1",
    when: "2027 年秋季",
    body: "成果發表，以及把講座與工作坊整理成入門課程。高中職金融科技營的合作學校確認中，時程規劃中。",
  },
];

export const updates = [
  { title: "確認信", detail: "入帳流程走完後，以 Email 寄出確認。方案 A 由社團開立收款證明，方案 B 由政大秘書處開立收據。" },
  { title: "感謝狀", detail: "確認入帳後寄出，或在下次活動當面致贈。寄送時程待確認。" },
  { title: "公開致謝", detail: "依所選級別安排感謝名單與貼文。登記時可以選擇匿名。" },
  { title: "經費報告", detail: "年度結束後，向支持會員報告經費用途。" },
];

export const steps = [
  { title: "選擇級別", detail: "金級 NT$10,000、白金級 NT$30,000、翡翠級 NT$100,000、鑽石級 NT$160,000 以上。其他金額请来信安排。" },
  {
    title: "填寫支持登記",
    detail: "掃描現場 QR Code 或洽 FTL 工作人員：姓名／公司、級別、聯絡方式、收據或感謝狀抬頭、是否同意公開致謝。",
  },
  {
    title: "選擇付款方式",
    detail: "方案 A 社團郵局帳戶，或方案 B 政大正式捐款。付款資訊由配戴識別證的工作人員私下提供，頁面不放帳號。",
  },
  { title: "收到確認", detail: "我們以 Email 寄送確認信；方案 A 由社團開立收款證明，方案 B 由政大秘書處開立收據。" },
  {
    title: "感謝狀與致謝",
    detail: "確認入帳後寄出或在下次活動當面致贈分級感謝狀（時程待確認）。方案 A 再依級別安排感謝名單、貼文與業師邀約；方案 B 只做致謝，不附對價權益。",
  },
];

export const faqs = [
  {
    q: "捐款可以抵稅嗎？",
    a: "捐給政大並由政大開立收據的款項，依政大捐政網說明屬於對政府之捐獻，個人依所得稅法第 17 條列舉扣除不受金額限制，營利事業依第 36 條列為費用。指定給 FTL 社團活動能否照常開立同樣的收據，我們正在向政大秘書處確認。匯入社團郵局帳戶的款項不能抵稅。",
  },
  {
    q: "為什麼頁面上沒有帳號？",
    a: "為了安全，付款資訊只由現場配戴識別證的 FTL 工作人員私下提供，不公開在任何簡報、看板或網頁上。",
  },
  {
    q: "經費會怎麼使用？",
    a: "用於 2027 年 FTL 年會、金融科技黑客松，以及金融科技教育（包含弱勢學生的金融科技教育）。年度結束後，我們會向支持會員報告經費用途。",
  },
  {
    q: "會員效期多久？",
    a: "暫定至 2027 年 12 月 31 日，續約方式確認後公布。",
  },
  {
    q: "可以匿名支持嗎？",
    a: "可以。登記時選擇「匿名」，我們就不會在感謝名單或貼文中公開您的姓名或公司。",
  },
  {
    q: "走政大正式捐款，還有分級權益嗎？",
    a: "沒有對價權益。政大捐贈規定要求捐贈不得與贈與人有不當利益之聯結，因此方案 B 只以感謝狀與感謝名單致謝，不提供品牌露出、主講場次、評審、職缺轉發或其他回饋。分級權益只適用於方案 A。",
  },
];

export const jump = [
  { id: "about", label: "我們是誰" },
  { id: "wins", label: "第一學期" },
  { id: "edu", label: "金融科技教育" },
  { id: "plans", label: "2027 計畫" },
  { id: "why", label: "為什麼是現在" },
  { id: "tiers", label: "支持方案" },
  { id: "cert", label: "感謝狀" },
  { id: "flow", label: "支持流程" },
  { id: "pay", label: "付款方式" },
  { id: "faq", label: "常見問題" },
  { id: "contact", label: "聯絡我們" },
];

/** 金額對應的級別；未達金級回傳 null */
export function tierForAmount(amount: number): TierKey | null {
  let found: TierKey | null = null;
  for (const key of tierOrder) {
    if (amount >= tiers[key].minimum) found = key;
  }
  return found;
}

/** 金額選擇器的五個檔位（上下鍵在這五個之間切換） */
export const AMOUNT_STEPS = [10000, 30000, 50000, 100000, 150000] as const;

export function formatAmount(amount: number): string {
  return amount.toLocaleString("en-US");
}

/** 12/9 成果展資訊，與社團官網 /expo-2026/ 展廳頁一致 */
export const gala = {
  title: "連結未來 Connect Future",
  subtitle: "2026 年度成果展暨金融科技人才交流會",
  dateISO: "2026-12-09T18:10:00+08:00",
  date: "2026.12.09（三）",
  time: "18:10 入場 · 18:40 開始 · 21:30 散場",
  venue: "N24 台北方舟 1F",
  address: "台北市南港區市民大道七段 100 號",
  dress: "Smart casual，建議穿有領上衣",
  format: "雞尾酒會形式的輕食交流，五大展區海報作者都在現場",
  guests: "政大李蔡彥校長、蔡炎龍學務長，以及勤業眾信、元大、台新、新光、國泰、IBM 等金融科技相關主管",
  register: "https://www.accupass.com/event/2611260605301250721080",
  expo: "https://nccufintechlab.tw/expo-2026/",
  agenda: [
    { time: "18:10", item: "報到、自由參觀" },
    { time: "18:40", item: "開幕與貴賓致詞" },
    { time: "19:10", item: "海報展示與自由交流" },
    { time: "20:40", item: "頒發結業證書與感謝狀" },
    { time: "20:55", item: "Casino 兌獎與抽獎" },
    { time: "21:10", item: "大合照" },
  ],
};

/**
 * 每個金額檔位對應的用途方向（對應「經費怎麼用」的類別）。
 * 只是方向，不是單價；實際分配以年度支出報告為準。社團確認後可改這裡。
 */
export const impacts: Record<number, { title: string; body: string; shot: ShotKey }> = {
  10000: { title: "社課與業界講座", body: "讓每週社課和業界講座繼續開，校內外學生都能來聽。", shot: "listening" },
  30000: { title: "實作工作坊", body: "支持設計思考、AI 與金融科技實作工作坊，讓學生做出原型。", shot: "designThinking" },
  50000: { title: "讀書會與競賽輔導", body: "支持全英文讀書會與參賽隊伍的輔導，帶更多隊伍站上全國賽。", shot: "esgDiscussion" },
  100000: { title: "年會與黑客松", body: "與 FTL 一起打造 2027 年會與金融科技黑客松，用企業真實題目出題。", shot: "teagan" },
  150000: { title: "金融科技教育", body: "把課程帶到高中職與資源較少的學生，從校園開始扎根金融素養。", shot: "demo" },
};

/**
 * 募資目標。goal 為 null 時頁面不顯示進度條，避免放出還沒定案的數字。
 * 定案後填入 goal（目標金額）、raised（已確認金額）、supporters（支持者數）。
 */
export const campaign: { goal: number | null; raised: number; supporters: number; until: string } = {
  goal: null,
  raised: 0,
  supporters: 0,
  until: "2027/12/31",
};

/** 公開列名的支持者（同意具名者才放）。目前尚無，頁面顯示空位。 */
export const supporters: { name: string; tier: TierKey }[] = [];
