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
    short: ["金章感謝狀", "官網與年度感謝名單", "年度支出報告"],
    benefits: ["FTL 分級感謝狀（金章）", "官網與年度感謝名單（可選匿名）", "年度支出報告", "公開成果展邀請"],
  },
  platinum: {
    key: "platinum",
    name: "白金級",
    amount: "NT$30,000",
    figure: "30,000",
    minimum: 30000,
    line: "讓一整學期的社課與工作坊開下去",
    seal: "#E4EAF0",
    sealDeep: "#5E6974",
    short: ["白金章感謝狀", "官網與年度感謝名單", "年度支出報告"],
    benefits: ["FTL 分級感謝狀（白金章）", "官網與年度感謝名單（可選匿名）", "年度支出報告", "公開成果展邀請"],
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
    short: ["翡翠章感謝狀", "官網與年度感謝名單", "年度支出報告"],
    benefits: ["FTL 分級感謝狀（翡翠章）", "官網與年度感謝名單（可選匿名）", "年度支出報告", "公開成果展邀請"],
  },
  diamond: {
    key: "diamond",
    name: "鑽石級",
    amount: "NT$160,000 以上",
    figure: "160,000",
    minimum: 160000,
    suffix: "以上",
    note: "約 US$5,000",
    line: "把金融科技教育帶給資源較少的學生",
    seal: "#D7E4FF",
    sealDeep: "#08256B",
    short: ["鑽石章感謝狀", "官網與年度感謝名單", "年度支出報告"],
    benefits: ["FTL 分級感謝狀（鑽石章）", "官網與年度感謝名單（可選匿名）", "年度支出報告", "公開成果展邀請"],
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
  { title: "確認信與收據", detail: "政大確認入帳後開立正式捐款收據；FTL 以 Email 與 LINE 寄出確認。" },
  { title: "感謝狀", detail: "確認入帳後寄出，或在下次活動當面致贈。寄送時程待確認。" },
  { title: "公開致謝", detail: "依級別列入官網與年度感謝名單。登記時可以選擇匿名。" },
  { title: "年度支出報告", detail: "每年結束後，把收入、各項支出與結餘寄給所有支持者。" },
];

export const steps = [
  { title: "加 FTL 的 LINE", detail: "掃 QR Code 或點按鈕加入 FTL 官方 LINE，點「我要支持 FTL」留下姓名、Email 與想支持的金額。" },
  { title: "到政大捐款，用途指定 FTL", detail: "LINE 會傳政大捐款網站與捐款單連結。用途選「其他指定用途」，寫上「政大金融科技創新實驗室（B148）社團活動」。可以單筆，也可以信用卡每月定期定額。" },
  { title: "收到收據與感謝狀", detail: "政大秘書處開立正式捐款收據；FTL 寄出確認信、分級感謝狀，並依您的意願列入感謝名單。" },
];

export const faqs = [
  {
    q: "捐款可以抵稅嗎？",
    a: "可以。捐款透過政大並指定用於 FTL，由政大秘書處開立正式收據。依政大捐款網站的抵稅說明，政大是國立大學，對政大的捐款屬於對政府之捐獻，個人列舉扣除不受金額限制。實際申報請以國稅局規定為準。",
  },
  {
    q: "錢真的會用在 FTL 嗎？",
    a: "會。捐款單上的用途指定給政大金融科技創新實驗室，款項進校務基金專款專用，FTL 依學校程序申請動支。每年我們會寄出支出報告給所有支持者。",
  },
  {
    q: "可以每月小額支持嗎？",
    a: "可以。政大接受信用卡每月定期定額捐款，一樣可以指定用途給 FTL。每月 NT$300 起，就是 FTL 之友。",
  },
  {
    q: "可以匿名支持嗎？",
    a: "可以。在 LINE 登記時選擇匿名，我們就不會在感謝名單或貼文中公開您的姓名或公司；政大的捐款芳名錄也可以用「政大之友」列示。",
  },
  {
    q: "支持者會拿到什麼？",
    a: "分級感謝狀、官網與年度感謝名單、年度支出報告，以及公開成果展的邀請。政大捐款規定捐贈不得附帶對價，所以我們不提供廣告曝光或其他回饋。",
  },
  {
    q: "企業想談課程合作或黑客松命題呢？",
    a: "歡迎來信 nccufintechlab@gmail.com。這類合作有對價，不走捐款、不可抵稅，會另外簽合作文件。",
  },
];

export const jump = [
  { id: "story", label: "我們的故事" },
  { id: "impact", label: "支持會變成" },
  { id: "tiers", label: "支持 FTL" },
  { id: "flow", label: "怎麼捐" },
  { id: "trust", label: "錢用在哪" },
  { id: "about", label: "認識 FTL" },
  { id: "faq", label: "常見問題" },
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

/** 每月定期定額的建議金額（政大信用卡定期定額捐款） */
export const MONTHLY_STEPS = [300, 500, 1000, 3000] as const;

/** FTL 官方 LINE */
export const LINE_URL = "https://page.line.me/nccufintechlab";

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
  50000: { title: "競賽隊伍輔導", body: "支持全英文讀書會與參賽隊伍的輔導，帶更多隊伍站上全國賽。", shot: "esgDiscussion" },
  100000: { title: "年會與黑客松", body: "與 FTL 一起打造 2027 年會與金融科技黑客松，用企業真實題目出題。", shot: "teagan" },
  150000: { title: "高中職金融教育", body: "把課程帶到高中職與資源較少的學生，從校園開始扎根金融素養。", shot: "demo" },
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
