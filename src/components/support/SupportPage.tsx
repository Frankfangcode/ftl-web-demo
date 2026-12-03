"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { SitePageShell } from "@/components/layout/SitePageShell";
import { withBasePath } from "@/lib/site-data";
import { Certificate } from "@/components/support/Certificate";
import { AmountPicker, type GiveMode } from "@/components/support/AmountPicker";
import { MedalRing } from "@/components/support/MedalRing";
import { GoalMeter, Invitation, PartnerWall, StickyCta, SupporterWall } from "@/components/support/Extras";
import { shots, type Shot } from "@/components/support/photos";
import {
  alignment,
  domains,
  faqs,
  fundUses,
  impacts,
  jump,
  LINE_URL,
  metrics,
  plans,
  policies,
  program,
  semester,
  semesters,
  sources,
  steps,
  tierForAmount,
  tierOrder,
  tiers,
  updates,
  wins,
  type TierKey,
} from "@/components/support/data";
import "./support.css";

const TAX_PDF = "https://donation.nccu.edu.tw/uploads/root/tax_description.pdf";
const RULE_PDF = "https://donation.nccu.edu.tw/uploads/root/regulation_and_law/NCCU_Fund_Regulation.pdf";
const DONATE = "http://donation.nccu.edu.tw";

export function SupportPage() {
  const [tier, setTier] = useState<TierKey>("gold");
  const [holder, setHolder] = useState("");
  const [mode, setMode] = useState<GiveMode>("monthly");
  const [amount, setAmount] = useState<number | null>(500);
  const [section, setSection] = useState("story");
  const holderId = useId();
  const selected = tiers[tier];

  // 選級別：切到單筆，金額帶到該級門檻
  const chooseTier = (key: TierKey) => {
    setTier(key);
    setMode("once");
    setAmount(tiers[key].minimum);
  };
  const chooseAmount = (value: number | null) => {
    setAmount(value);
    const yearly = value === null ? null : mode === "monthly" ? value * 12 : value;
    const key = yearly === null ? null : tierForAmount(yearly);
    if (key) setTier(key);
  };
  const chooseMode = (next: GiveMode) => {
    setMode(next);
    setAmount(next === "monthly" ? 500 : 10000);
    if (next === "once") setTier("gold");
  };

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".sp [data-nav-section]"));
    if (!nodes.length) return;
    let frame = 0;
    const update = () => {
      const line = window.scrollY + 140;
      let current = nodes[0].id;
      for (const node of nodes) {
        if (node.offsetTop <= line) current = node.id;
      }
      setSection((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <SitePageShell>
      <main id="main" className="page sp">
        {/* 首屏：用真實社課照片和一句話開場，像 NGO 的捐款頁 */}
        <section className="sp-hero2" aria-labelledby="support-hero-title">
          <img
            className="sp-hero2__photo"
            src={withBasePath(`/support-photos/${shots.cantonGroup.file}`)}
            alt={shots.cantonGroup.alt}
            width={shots.cantonGroup.width}
            height={shots.cantonGroup.height}
            fetchPriority="high"
          />
          <div className="wrap sp-hero2__inner">
            <p className="sp-hero2__kicker">FTL 2027 支持計畫</p>
            <h1 id="support-hero-title">
              <span>讓下一堂金融科技課，</span>
              <span>繼續開下去</span>
            </h1>
            <p className="sp-hero2__lead">
              FTL 是 14 個系所的政大學生一起經營的學生社團。每週社課、實作工作坊、全國競賽，都靠校友與夥伴支持。您的捐款經由政大指定給 FTL，政大開立正式收據。
            </p>
            <div className="sp-hero2__cta">
              <a className="sp-btn sp-btn--foil" href={LINE_URL} target="_blank" rel="noopener noreferrer">
                加 LINE 支持 FTL
              </a>
              <a className="sp-btn sp-btn--ghost" href="#impact">
                看看支持會變成什麼
              </a>
            </div>
            <ul className="sp-hero2__trust">
              <li>政大開立收據・可抵稅</li>
              <li>用途指定給 FTL</li>
              <li>每年公開支出報告</li>
            </ul>
          </div>
          <p className="sp-hero2__cap">
            {shots.cantonGroup.activity}
            <time dateTime={shots.cantonGroup.date}>{shots.cantonGroup.date}</time>
          </p>
        </section>

        <section className="sp-metrics" aria-label="社團規模">
          <dl className="wrap sp-metrics__row">
            {metrics.map((item) => (
              <div key={item.label}>
                <dt>
                  <span className="sp-metrics__value">{item.value}</span>
                  <span className="sp-metrics__label">{item.label}</span>
                </dt>
                <dd>
                  <Keep text={item.detail} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <nav className="sp-jump" aria-label="本頁章節">
          <div className="wrap sp-jump__row">
            {jump.map((item) => (
              <a key={item.id} href={`#${item.id}`} aria-current={section === item.id ? "true" : undefined}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* 故事：第一學期的成績 */}
        <section className="sp-section" id="story" data-nav-section>
          <div className="wrap sp-story">
            <div>
              <header className="sp-head">
                <p className="sp-kicker">Our story</p>
                <h2>成立半年，從一堂社課走到全國舞台</h2>
                <p>2026 年 5 月成立的 FTL，第一學期就有隊伍在全國賽得獎、兩隊晉級產學黑客松。這些成果，都從每週一堂社課開始。</p>
              </header>
              <ol className="sp-index">
                {wins.map((item, index) => (
                  <li key={item.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="sp-kicker">{item.kicker}</p>
                      <h3>
                        <Keep text={item.title} />
                      </h3>
                      <p>
                        <Keep text={item.body} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="sp-story__photos">
              <Frame shot={shots.esgPitch} size="lead" />
              <Frame shot={shots.demo} size="lead" />
            </div>
          </div>
        </section>

        {/* 支持會變成什麼 */}
        <section className="sp-section sp-section--cloud" id="impact" data-nav-section>
          <div className="wrap">
            <header className="sp-head sp-head--center">
              <p className="sp-kicker">Your impact</p>
              <h2>您的支持會變成</h2>
              <p>捐款用在這五件事上。每一年，我們都會把錢花在哪裡寄給您看。</p>
            </header>
            <ul className="sp-units">
              {Object.values(impacts).map((item) => (
                <li key={item.title} className="sp-unit">
                  {/* eslint-disable-next-line @next/next/no-img-element -- 社課照片，靜態檔 */}
                  <img src={withBasePath(`/support-photos/${shots[item.shot].file}`)} alt={shots[item.shot].alt} loading="lazy" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 支持 FTL：每月／單筆、獎章、級別 */}
        <section className="sp-section" id="tiers" data-nav-section>
          <div className="wrap">
            <header className="sp-head sp-head--center">
              <p className="sp-kicker">Support FTL</p>
              <h2>成為 FTL 之友</h2>
              <p>每月小額或單筆支持都可以。依一年合計金額，我們以分級感謝狀致謝；政大捐款規定捐贈不附對價，所以沒有廣告曝光等回饋。</p>
            </header>
            <GoalMeter />
            <AmountPicker mode={mode} onMode={chooseMode} amount={amount} onChange={chooseAmount} />
            <div className="sp-give__cta">
              <a className="sp-btn sp-btn--foil sp-btn--lg" href={LINE_URL} target="_blank" rel="noopener noreferrer">
                加 LINE 支持 FTL
              </a>
              <p>
                已經知道怎麼捐？直接到 <a href={DONATE} target="_blank" rel="noopener noreferrer">政大捐款網站</a>，用途寫「政大金融科技創新實驗室（B148）社團活動」。
              </p>
            </div>

            <h3 className="sp-sub sp-sub--center">分級感謝</h3>
            <MedalRing tier={tier} onPick={chooseTier} />
            <div className="sp-tiers" role="group" aria-label="選擇感謝級別">
              {tierOrder.map((key) => {
                const item = tiers[key];
                const on = tier === key;
                return (
                  <button key={key} className={`sp-tier sp-tier--${key}`} type="button" aria-pressed={on} onClick={() => chooseTier(key)}>
                    <span className="sp-tier__top">
                      <span className="sp-tier__name">{item.name}</span>
                    </span>
                    <span className="sp-tier__amount">
                      <span>NT$</span>
                      {item.figure}
                      {item.suffix ? <small>{item.suffix}</small> : null}
                    </span>
                    {item.note ? <span className="sp-tier__note">{item.note}</span> : null}
                    <span className="sp-tier__line">
                      <Keep text={item.line} />
                    </span>
                    <ul>
                      {item.benefits.map((benefit) => (
                        <li key={benefit}>
                          <Keep text={benefit} />
                        </li>
                      ))}
                    </ul>
                    <span className="sp-tier__state">{on ? "已選擇" : "選擇此級"}</span>
                  </button>
                );
              })}
            </div>
            <p className="sp-note sp-note--center">級別以一年合計金額計算，每月定期的支持者也適用。自訂金額同樣歡迎。</p>
          </div>
        </section>

        {/* 怎麼捐：三步 */}
        <section className="sp-section sp-section--cloud" id="flow" data-nav-section>
          <div className="wrap">
            <header className="sp-head sp-head--center">
              <p className="sp-kicker">How to give</p>
              <h2>三步完成支持</h2>
            </header>
            <ol className="sp-steps">
              {steps.map((item, index) => (
                <li key={item.title}>
                  <span className="sp-steps__n">{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>
                    <Keep text={item.detail} />
                  </p>
                </li>
              ))}
            </ol>
            <div className="sp-line">
              <div>
                <h3>從 LINE 開始</h3>
                <p>加入 FTL 官方 LINE，點「我要支持 FTL」。我們會傳政大捐款連結和指定用途的寫法，有問題也可以直接問。</p>
                <a className="sp-btn sp-btn--line" href={LINE_URL} target="_blank" rel="noopener noreferrer">
                  加入 FTL 官方 LINE
                </a>
              </div>
              <ul className="sp-line__notes">
                <li>付款都在政大捐款網站完成，FTL 不會在 LINE 傳帳號，也不會用個人帳戶收款。</li>
                <li>
                  抵稅說明見 <a href={TAX_PDF} target="_blank" rel="noopener noreferrer">政大抵稅說明（PDF）</a>
                  <span aria-hidden="true"> · </span>
                  <a href={RULE_PDF} target="_blank" rel="noopener noreferrer">政大捐贈規定（PDF）</a>
                </li>
                <li>企業想談課程合作或黑客松命題，請來信 nccufintechlab@gmail.com。這類合作有對價，不走捐款、不可抵稅，另簽合作文件。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 錢用在哪：透明度 */}
        <section className="sp-section" id="trust" data-nav-section>
          <div className="wrap sp-trust">
            <div>
              <header className="sp-head">
                <p className="sp-kicker">Where it goes</p>
                <h2>每一塊錢用在哪，我們都公開</h2>
                <p>捐款進政大校務基金、專款專用於 FTL，社團依學校程序申請動支。</p>
              </header>
              <dl className="sp-funds">
                {fundUses.map((item) => (
                  <div key={item.title}>
                    <dt>
                      <Keep text={item.title} />
                    </dt>
                    <dd>
                      <Keep text={item.detail} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <ol className="sp-updates">
              {updates.map((item, index) => (
                <li key={item.title}>
                  <span>{index + 1}</span>
                  <div>
                    <h3>
                      <Keep text={item.title} />
                    </h3>
                    <p>
                      <Keep text={item.detail} />
                    </p>
                  </div>
                </li>
              ))}
              <li>
                <span>{updates.length + 1}</span>
                <div>
                  <h3>歡迎來旁聽一堂社課</h3>
                  <p>親眼看看您支持的課堂。想來的話，在 LINE 跟我們說一聲。</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <PartnerWall />

        <SupporterWall />

        {/* 認識 FTL */}
        <section className="sp-section sp-section--cloud" id="about" data-nav-section>
          <div className="wrap sp-about">
            <div>
              <header className="sp-head">
                <p className="sp-kicker">About FTL</p>
                <h2>認識 FTL</h2>
              </header>
              <p className="sp-prose">
                FTL 於 2026 年 5 月成立（社團代碼 B148），由政大商學院金融科技研究中心指導，指導老師為王儷玲教授。成員橫跨大學部與研究所，一起做真實的金融科技專案。
              </p>
              <h3>六大領域</h3>
              <ul className="sp-domains">
                {domains.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3>本學期做了什麼</h3>
              <ul className="sp-plain">
                {semester.map((item) => (
                  <li key={item}>
                    <Keep text={item} />
                  </li>
                ))}
              </ul>
            </div>
            <Frame shot={shots.esgGroup} size="lead" />
          </div>
          <div className="wrap sp-trio">
            <Frame shot={shots.designThinking} size="fill" />
            <Frame shot={shots.teagan} size="fill" />
            <Frame shot={shots.web3} size="fill" />
          </div>
          <div className="wrap">
            <details className="sp-more">
              <summary>2027 計畫：年會、黑客松與金融科技教育</summary>
              <ol className="sp-track">
                {plans.map((item) => (
                  <li key={item.n}>
                    <span>{item.n}</span>
                    <h3>
                      <Keep text={item.title} />
                    </h3>
                    <p>
                      <Keep text={item.body} />
                    </p>
                  </li>
                ))}
              </ol>
              <h3 className="sp-sub">持續進行的六件事</h3>
              <div className="sp-bento">
                {program.map((item) => (
                  <article key={item.title}>
                    <h3>
                      <Keep text={item.title} />
                    </h3>
                    <p>
                      <Keep text={splitSentence(item.body).lead} />
                    </p>
                  </article>
                ))}
              </div>
              <h3 className="sp-sub">兩個學期</h3>
              <div className="sp-two">
                {semesters.map((item) => (
                  <article key={item.code}>
                    <p className="sp-kicker">{item.code}</p>
                    <h3>
                      <Keep text={item.when} />
                    </h3>
                    <p>
                      <Keep text={item.body} />
                    </p>
                  </article>
                ))}
              </div>
            </details>
            <details className="sp-more">
              <summary>為什麼是金融科技教育：金管會政策與 FTL 的對應</summary>
              <div className="sp-fold">
                {policies.map((item) => (
                  <details key={item.title}>
                    <summary>
                      <time dateTime={item.date}>{item.date}</time>
                      <Keep text={item.title} />
                    </summary>
                    <p>
                      <Keep text={item.detail} />
                    </p>
                  </details>
                ))}
              </div>
              <div className="sp-map">
                {alignment.map((row) => (
                  <div className="sp-map__row" key={row.policy}>
                    <p>
                      <Keep text={row.policy} />
                    </p>
                    <p>
                      <Keep text={row.plan} />
                    </p>
                  </div>
                ))}
              </div>
              <div className="sp-sources">
                {sources.map((item) => (
                  <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                    <span>
                      {item.site}
                      <span aria-hidden="true"> · </span>
                      <time dateTime={item.date}>{item.date}</time>
                    </span>
                    <Keep text={item.title} />
                  </a>
                ))}
              </div>
            </details>
          </div>
        </section>

        <Invitation />

        <section className="sp-section" id="cert" data-nav-section>
          <div className="wrap">
            <header className="sp-head">
              <p className="sp-kicker">Certificate</p>
              <h2>分級感謝狀</h2>
              <p>依一年合計金額，蓋上金、白金、翡翠、鑽石專屬印章。此為示意，正式版另行設計。</p>
            </header>
            <div className="sp-cert">
              <div className="sp-cert__copy">
                <div className="sp-seg" role="group" aria-label="感謝狀級別">
                  {tierOrder.map((key) => (
                    <button key={key} type="button" aria-pressed={tier === key} onClick={() => chooseTier(key)}>
                      {tiers[key].name}
                    </button>
                  ))}
                </div>
                <p className="sp-cert__amount">
                  {selected.name}
                  <span>{selected.amount}</span>
                </p>
                <p className="sp-cert__line">{selected.line}</p>
                <div className="sp-field">
                  <label htmlFor={holderId}>預覽感謝狀抬頭</label>
                  <input id={holderId} value={holder} maxLength={24} placeholder="○○○　或公司名稱" autoComplete="off" onChange={(event) => setHolder(event.target.value)} />
                  <p>只改畫面上的示意，不會送出，也不會被儲存。</p>
                </div>
              </div>
              <div className="sp-cert__sheet" aria-live="polite">
                <Certificate tier={selected} holder={holder} />
              </div>
            </div>
          </div>
        </section>

        <section className="sp-section sp-section--cloud" id="faq" data-nav-section>
          <div className="wrap sp-narrow">
            <header className="sp-head">
              <p className="sp-kicker">FAQ</p>
              <h2>常見問題</h2>
            </header>
            <div className="sp-faq">
              {faqs.map((item) => (
                <details key={item.q}>
                  <summary>
                    <Keep text={item.q} />
                  </summary>
                  <p>
                    <Keep text={item.a} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sp-section" id="contact">
          <div className="wrap sp-contact">
            <div>
              <p className="sp-kicker">Contact</p>
              <h2>聯絡我們</h2>
              <p className="sp-prose">謝謝您，讓金融科技的未來有您一份。</p>
              <dl className="sp-contact__list">
                <div><dt>LINE</dt><dd><a href={LINE_URL} target="_blank" rel="noopener noreferrer">FTL 官方 LINE</a></dd></div>
                <div><dt>Email</dt><dd><a href="mailto:nccufintechlab@gmail.com">nccufintechlab@gmail.com</a></dd></div>
                <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/nccufintechlab/" target="_blank" rel="noopener noreferrer">@nccufintechlab</a></dd></div>
                <div><dt>指導單位</dt><dd>政治大學商學院金融科技研究中心</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="sp-close">
          <div className="wrap">
            <h2>
              <Keep text="2027，從第一批 FTL 之友開始。" />
            </h2>
            <a className="sp-btn sp-btn--foil" href={LINE_URL} target="_blank" rel="noopener noreferrer">
              加 LINE 支持 FTL
            </a>
            <p>本頁由 FTL 學生社團製作，並非國立政治大學官方網頁。</p>
          </div>
        </section>
        <StickyCta amount={amount} mode={mode} />
      </main>
    </SitePageShell>
  );
}

const PHRASES = [
  "Canton Foundation",
  "CONNECT FUTURE",
  "Cardif InsurHack",
  "金融科技",
  "創新創意",
  "永續數據",
  "普惠金融",
  "專題講座",
  "客製合作",
  "感謝狀",
  "黑客松",
  "白金章",
  "白金級",
  "翡翠章",
  "鑽石章",
  "金章",
  "白金",
  "翡翠",
  "鑽石",
  "校園",
  "蓋章",
  "金級",
  "支持者",
].sort((a, b) => b.length - a.length);

const BREAK_AFTER = "，、。；：！？＋+／/";

function Keep({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let i = 0;
  let key = 0;
  while (i < text.length) {
    const phrase = PHRASES.find((item) => text.startsWith(item, i));
    if (phrase) {
      nodes.push(
        <span className="sp-keep" key={key++}>
          {phrase}
        </span>,
      );
      i += phrase.length;
      if (i < text.length && !BREAK_AFTER.includes(text[i]) && text[i] !== "」" && text[i] !== "）") {
        nodes.push(<wbr key={key++} />);
      }
      continue;
    }
    if (BREAK_AFTER.includes(text[i])) {
      nodes.push(<span key={key++}>{text[i]}</span>);
      nodes.push(<wbr key={key++} />);
      i += 1;
      continue;
    }
    let j = i + 1;
    while (j < text.length && !BREAK_AFTER.includes(text[j]) && !PHRASES.some((item) => text.startsWith(item, j))) j += 1;
    nodes.push(<span key={key++}>{text.slice(i, j)}</span>);
    if (j < text.length && !BREAK_AFTER.includes(text[j])) nodes.push(<wbr key={key++} />);
    i = j;
  }
  return <span className="sp-keeptext">{nodes}</span>;
}

function splitSentence(text: string) {
  const end = text.indexOf("。");
  if (end === -1 || end >= text.length - 1) return { lead: text, more: "" };
  return { lead: text.slice(0, end + 1), more: text.slice(end + 1).trim() };
}

function Frame({ shot, size = "plain" }: { shot: Shot; size?: "plain" | "lead" | "fill" | "wide" }) {
  return (
    <figure className={`sp-shot sp-shot--${size}`}>
      <img
        src={withBasePath(`/support-photos/${shot.file}`)}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading="eager"
      />
      <figcaption>
        <span>
          <Keep text={shot.activity} />
        </span>
        <time dateTime={shot.date}>{shot.date}</time>
      </figcaption>
    </figure>
  );
}
