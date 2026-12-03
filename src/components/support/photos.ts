// 圖說只取活動名稱與日期。檔名與說明來自社團照片清單，不另寫情節。

export type Shot = {
  file: string;
  activity: string;
  date: string;
  alt: string;
  width: number;
  height: number;
};

export const shots = {
  cantonGroup: {
    file: "2026-10-21-canton-talk-group.jpg",
    activity: "Canton Foundation 專題講座",
    date: "2026-10-21",
    alt: "2026-10-21 Canton Foundation 專題講座大合照，講堂前排為來賓與幹部，後排為聽眾",
    width: 1800,
    height: 1012,
  },
  esgGroup: {
    file: "2026-10-14-esg-class-group.jpg",
    activity: "ESG 永續數據與普惠金融",
    date: "2026-10-14",
    alt: "2026-10-14 ESG 永續數據與普惠金融全體站立合照",
    width: 1448,
    height: 1086,
  },
  defiGroup: {
    file: "2026-11-25-defi-quant-group.jpg",
    activity: "去中心化金融量化投資",
    date: "2026-11-25",
    alt: "2026-11-25 去中心化金融量化投資講座結束後合影",
    width: 1800,
    height: 1012,
  },
  ibmGroup: {
    file: "2026-12-02-ibm-intelligent-bank-group.jpg",
    activity: "智慧銀行",
    date: "2026-12-02",
    alt: "2026-12-02 智慧銀行社課，台灣 IBM 諮詢合夥人陳昌裕與同學現場合影",
    width: 1706,
    height: 960,
  },
  listening: {
    file: "2026-09-23-students-listening.jpg",
    activity: "AI 時代商業模式創新",
    date: "2026-09-23",
    alt: "2026-09-23 社課，同學專注聽講",
    width: 1800,
    height: 1012,
  },
  designThinking: {
    file: "2026-09-16-design-thinking-workshop.jpg",
    activity: "設計思考工作坊",
    date: "2026-09-16",
    alt: "2026-09-16 設計思考工作坊全景，小組討論進行中",
    width: 1800,
    height: 1012,
  },
  esgDiscussion: {
    file: "2026-10-14-esg-group-discussion.jpg",
    activity: "ESG 永續數據與普惠金融",
    date: "2026-10-14",
    alt: "2026-10-14 ESG 社課小組討論",
    width: 1800,
    height: 1012,
  },
  web3: {
    file: "2026-10-19-web3-class-in-session.jpg",
    activity: "區塊鏈／Web3 合作社課",
    date: "2026-10-19",
    alt: "2026-10-19 區塊鏈／Web3 合作社課，從講台望向使用筆電的同學",
    width: 1800,
    height: 1012,
  },
  teagan: {
    file: "2026-10-21-canton-teagan-buckley-speaking.jpg",
    activity: "Canton Foundation 專題講座",
    date: "2026-10-21",
    alt: "2026-10-21 Canton Foundation 專題講座，主講人 Teagan Buckley 在講台演講",
    width: 1800,
    height: 1012,
  },
  lin: {
    file: "2026-10-14-esg-lin-speaking.jpg",
    activity: "ESG 永續數據與普惠金融",
    date: "2026-10-14",
    alt: "2026-10-14 ESG 永續數據與普惠金融，講者林庠序在講台演講",
    width: 1800,
    height: 1012,
  },
  demo: {
    file: "2026-10-07-fintech-workshop-demo.jpg",
    activity: "AI × 金融科技實作工作坊",
    date: "2026-10-07",
    alt: "2026-10-07 AI × 金融科技實作工作坊，小組上台展示 Web App",
    width: 1590,
    height: 1068,
  },
  esgPitch: {
    file: "2026-10-14-esg-student-pitch.jpg",
    activity: "ESG 永續數據與普惠金融",
    date: "2026-10-14",
    alt: "2026-10-14 同學上台發表創意提案「蓋亞造界：校園任務經濟平台」",
    width: 1433,
    height: 1098,
  },
  cantonPitch: {
    file: "2026-10-21-canton-student-pitch.jpg",
    activity: "Canton Foundation 專題講座",
    date: "2026-10-21",
    alt: "2026-10-21 Canton 講座，同學在講台分享分組提案",
    width: 1800,
    height: 1012,
  },
} as const satisfies Record<string, Shot>;

export type ShotKey = keyof typeof shots;
