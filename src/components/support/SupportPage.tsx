"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { SitePageShell } from "@/components/layout/SitePageShell";
import { withBasePath } from "@/lib/site-data";
import { Certificate } from "@/components/support/Certificate";
import { AmountPicker } from "@/components/support/AmountPicker";
import { MedalRing } from "@/components/support/MedalRing";
import { GoalMeter, Invitation, PartnerWall, StickyCta, SupporterWall } from "@/components/support/Extras";
import { shots, type Shot } from "@/components/support/photos";
import {
  alignment,
  domains,
  faqs,
  jump,
  matrix,
  metrics,
  fundUses,
  plans,
  policies,
  program,
  semesters,
  updates,
  semester,
  formatAmount,
  tierForAmount,
  sources,
  steps,
  tierOrder,
  tiers,
  wins,
  type TierKey,
} from "@/components/support/data";
import "./support.css";

const PRIMARY_JUMP = ["about", "wins", "plans", "tiers", "flow", "pay"];
const TAX_PDF = "https://donation.nccu.edu.tw/uploads/root/tax_description.pdf";
const RULE_PDF = "https://donation.nccu.edu.tw/uploads/root/regulation_and_law/NCCU_Fund_Regulation.pdf";

export function SupportPage() {
  const [tier, setTier] = useState<TierKey>("platinum");
  const [holder, setHolder] = useState("");
  const [step, setStep] = useState(0);
  const [pay, setPay] = useState<"A" | "B">("A");
  const [section, setSection] = useState("about");
  const holderId = useId();
  const [amount, setAmount] = useState<number | null>(null);
  const selected = tiers[tier];
  const amountMatchesTier = amount !== null && tierForAmount(amount) === tier;
  const selectedLabel = `${selected.name} ${amountMatchesTier ? `NT$${formatAmount(amount ?? 0)}` : selected.amount}`;

  // 選級別時把金額帶到該級門檻
  const chooseTier = (key: TierKey) => {
    setTier(key);
    setAmount(tiers[key].minimum);
  };
  const chooseAmount = (value: number | null) => {
    setAmount(value);
    const key = value === null ? null : tierForAmount(value);
    if (key) setTier(key);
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
        <section className="sp-kv" aria-labelledby="support-hero-title">
          <svg className="sp-kv__lines" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-20 836C300 800 560 728 790 640S1180 452 1440 404" stroke="rgba(198,78,61,.95)" />
            <path d="M-20 858C320 826 580 750 806 662S1196 478 1452 430" stroke="rgba(198,78,61,.7)" />
            <path d="M-20 812C280 778 540 704 774 618S1166 428 1430 380" stroke="rgba(198,78,61,.45)" />
            <path d="M-20 760C320 744 620 668 880 560S1260 330 1520 280" stroke="rgba(157,181,236,.32)" />
            <path d="M-20 884C420 862 740 790 1000 676S1350 470 1620 440" stroke="rgba(157,181,236,.22)" />
          </svg>
          <div className="wrap sp-kv__strip">
            <span>
              {/* eslint-disable-next-line @next/next/no-img-element -- 透明標誌 */}
              <img src={withBasePath("/assets/ftl-logo-light.png")} alt="" width={732} height={690} />
              NCCU FinTech Innovation Lab
            </span>
            <span className="sp-kv__no">No. FTL-2027-SUPPORT</span>
          </div>
          <div className="wrap sp-kv__body">
            <div className="sp-kv__tw">
              <h1 id="support-hero-title" className="sp-kv__title">
                <span>連結</span>
                <span>未來</span>
                <span className="sp-sr">FTL 2027 支持會員</span>
              </h1>
              <span className="sp-stamp" aria-hidden="true">支持會員</span>
            </div>
            <div className="sp-kv__text">
              <p className="sp-kv__en" lang="en">
                <span>SUPPORT</span>
                <span>THE FUTURE</span>
              </p>
              <p className="sp-kv__o">政大金融科技創新實驗室</p>
              <p className="sp-kv__ev">
                2027 支持會員
                <br />
                <span>暨</span>第一次公開募集
              </p>
              <p className="sp-kv__lead">
                <span className="sp-phrase">我們是一群來自 14 個系所的政大學生，</span>
                <span className="sp-phrase">把課堂上學的金融科技做成真的作品。</span>
                <span className="sp-phrase">2027 年要辦年會、辦黑客松，</span>
                <span className="sp-phrase">也把金融科技教育帶給資源較少的學生。</span>
              </p>
              <div className="sp-kv__date">
                <span className="sp-kv__dd">12.09</span>
                <span className="sp-kv__ds">
                  <b>2026</b>
                  <span>成果展當晚</span>
                  <span>首度對外公開</span>
                </span>
              </div>
              <div className="sp-kv__cta">
                <a className="sp-btn sp-btn--foil" href="#tiers">成為 2027 支持者</a>
                <a className="sp-btn sp-btn--ghost" href="#invite">12/9 邀請函</a>
              </div>
            </div>
            <figure className="sp-kv__poster">
              <img
                src={withBasePath(`/support-photos/${shots.cantonGroup.file}`)}
                alt={shots.cantonGroup.alt}
                width={shots.cantonGroup.width}
                height={shots.cantonGroup.height}
                fetchPriority="high"
              />
              <figcaption>
                {shots.cantonGroup.activity}
                <time dateTime={shots.cantonGroup.date}>{shots.cantonGroup.date}</time>
              </figcaption>
            </figure>
          </div>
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

        <Invitation />

        <nav className="sp-jump" aria-label="本頁章節">
          <div className="wrap sp-jump__row">
            {jump.filter((item) => PRIMARY_JUMP.includes(item.id)).map((item) => (
              <a key={item.id} href={`#${item.id}`} aria-current={section === item.id ? "true" : undefined}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <section className="sp-section" id="about" data-nav-section>
          <div className="wrap sp-about">
            <div>
              <header className="sp-head">
                <p className="sp-kicker">About FTL</p>
                <h2>我們是誰</h2>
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
        </section>

        <div className="sp-duo">
          <Frame shot={shots.defiGroup} size="lead" />
          <Frame shot={shots.ibmGroup} size="lead" />
        </div>

        <section className="sp-section sp-section--warm" id="wins" data-nav-section>
          <div className="wrap">
            <header className="sp-head">
              <p className="sp-kicker">First semester</p>
              <h2>第一學期的成績</h2>
              <p>成立半年，已經在全國舞台被看見。</p>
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
        </section>

        <PartnerWall />

        <section className="sp-section" id="scene" aria-labelledby="scene-title">
          <div className="wrap">
            <header className="sp-head">
              <p className="sp-kicker">This semester</p>
              <h2 id="scene-title">課堂上的樣子</h2>
            </header>
            <div className="sp-edit">
              <Frame shot={shots.designThinking} size="lead" />
              <div className="sp-edit__stack">
                <Frame shot={shots.teagan} size="fill" />
                <Frame shot={shots.listening} size="fill" />
              </div>
            </div>
            <div className="sp-trio">
              <Frame shot={shots.lin} size="fill" />
              <Frame shot={shots.web3} size="fill" />
              <Frame shot={shots.esgDiscussion} size="fill" />
            </div>
          </div>
        </section>

        <section className="sp-section" id="edu" data-nav-section>
          <div className="wrap sp-narrow">
            <header className="sp-head">
              <p className="sp-kicker">Financial education</p>
              <h2>未來方向：金融科技教育</h2>
              <p>
                <Keep text="金管會正把金融教育從「宣導」推向「系統化扎根」，並明確點名青年、校園、數位金融與弱勢族群。這正是 FTL 下一步要投入的地方。" />
              </p>
            </header>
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
            <details className="sp-more">
              <summary>看 FTL 的對應提案與政策來源</summary>
            <h3 className="sp-sub">FTL 怎麼接上這個趨勢（提案）</h3>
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

        <section className="sp-section sp-section--cloud" id="plans" data-nav-section>
          <div className="wrap">
            <header className="sp-head">
              <p className="sp-kicker">2027</p>
              <h2>2027 計畫與經費用途</h2>
              <p>
                <Keep text="支持會員的經費用在年會、金融科技黑客松，以及金融科技教育。各項日期、規模與合作對象確認後公布；還沒有數字的地方標成規劃中。" />
              </p>
            </header>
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

            <details className="sp-more">
              <summary>看完整計畫：六項持續活動、經費用途、兩個學期</summary>
            <h3 className="sp-sub">2027 年會繼續跑的六件事</h3>
            <div className="sp-bento">
              {program.map((item) => {
                const parts = splitSentence(item.body);
                return (
                  <article key={item.title}>
                    <h3>
                      <Keep text={item.title} />
                    </h3>
                    <p>
                      <Keep text={parts.lead} />
                    </p>
                    {parts.more ? (
                      <details>
                        <summary>完整說明</summary>
                        <p>
                          <Keep text={item.body} />
                        </p>
                      </details>
                    ) : null}
                  </article>
                );
              })}
            </div>

            <h3 className="sp-sub">經費怎麼用</h3>
            <p className="sp-note">不列百分比，也不列各項金額。確認之後才公布。</p>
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

            <h3 className="sp-sub">支持者怎麼收到消息</h3>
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
            </ol>
          </div>
          <div className="sp-duo sp-duo--inset">
            <Frame shot={shots.esgPitch} size="lead" />
            <Frame shot={shots.cantonPitch} size="lead" />
          </div>
          <div className="wrap sp-wide">
            <Frame shot={shots.demo} size="wide" />
          </div>
        </section>

        <section className="sp-section" id="why" data-nav-section>
          <div className="wrap sp-why">
            <p className="sp-kicker">Why now</p>
            <h2>為什麼是現在</h2>
              <p>
                <Keep text="成立以來，FTL 靠社員的投入，以及校友、師長的支持一步步走到今天。我們還沒有建立企業支持制度，今天是第一次對外開放支持方案。" />
              </p>
              <p className="sp-why__invite">
                <Keep text="下一年的年會、黑客松與教育計畫已經準備好起跑，誠摯邀請您成為第一批與我們同行的夥伴。" />
              </p>
          </div>
        </section>

        <section className="sp-section sp-section--cloud" id="tiers" data-nav-section>
          <div className="wrap">
            <header className="sp-head">
              <p className="sp-kicker">Membership</p>
              <h2>支持方案</h2>
              <p>權益為提案版本，最終以 FTL 公告為準。會員效期暫定至 2027/12/31，續約方式確認後公布。以下權益適用於方案 A；方案 B 只致謝，不附對價。</p>
            </header>
            <MedalRing tier={tier} onPick={chooseTier} />
            <GoalMeter />
            <AmountPicker amount={amount} onChange={chooseAmount} />
            <div className="sp-tiers" role="group" aria-label="選擇支持級別">
              {tierOrder.map((key) => {
                const item = tiers[key];
                const on = tier === key;
                return (
                  <button key={key} className={`sp-tier sp-tier--${key}${key === "platinum" ? " is-rec" : ""}`} type="button" aria-pressed={on} onClick={() => chooseTier(key)}>
                    <span className="sp-tier__top">
                      <span className="sp-tier__name">{item.name}</span>
                      {key === "platinum" ? <span className="sp-tier__rec">建議</span> : null}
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
                      {item.short.map((benefit) => (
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

            <div className="sp-compareblock">
              <div className="sp-compareblock__head">
                <h3>完整權益比較</h3>
                <p>
                  目前預覽：<strong>{selected.name}</strong> {amountMatchesTier ? `NT$${formatAmount(amount ?? 0)}` : selected.amount}
                </p>
              </div>
              <div className="sp-matrix-wrap" tabIndex={0} role="region" aria-label="支持方案權益比較表">
                <table className="sp-matrix">
                  <caption className="sp-sr">金級、白金級、翡翠級、鑽石級權益比較。點欄位標題可切換預覽。</caption>
                  <thead>
                    <tr>
                      <th scope="col">權益</th>
                      {tierOrder.map((key) => (
                        <th key={key} scope="col" className={tier === key ? "is-on" : undefined}>
                          <button type="button" aria-pressed={tier === key} onClick={() => chooseTier(key)}>
                            <span className="sp-matrix__name">
                              {tiers[key].name}
                              {key === "platinum" ? <em>建議</em> : null}
                            </span>
                            <span className="sp-matrix__price">{tiers[key].amount}</span>
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {matrix.map((row) => (
                      <tr key={row.benefit}>
                        <th scope="row">
                          <Keep text={row.benefit} />
                        </th>
                        {tierOrder.map((key) => (
                          <td key={key} className={tier === key ? "is-on" : undefined}>
                            <Keep text={row.values[key]} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="sp-compare">
                {matrix.map((row) => (
                  <li key={row.benefit}>
                    <p>
                      <Keep text={row.benefit} />
                    </p>
                    <div>
                      {tierOrder.map((key) => (
                        <span key={key} className={`sp-compare__cell sp-compare__cell--${key}`} data-on={tier === key ? "true" : "false"}>
                          <b>
                            {tiers[key].name}
                            {key === "platinum" ? " · 建議" : ""}
                          </b>
                          <Keep text={row.values[key]} />
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="sp-note">新聞刊登與否由媒體決定；業師場次由 FTL 依課程安排。</p>
            </div>
          </div>
        </section>

        <SupporterWall />

        <section className="sp-section" id="cert" data-nav-section>
          <div className="wrap">
            <header className="sp-head">
              <p className="sp-kicker">Certificate</p>
              <h2>分級感謝狀</h2>
              <p>
                莊重、值得收藏的版面，依級別蓋上
                <span className="sp-phrase">金、</span>
                <span className="sp-phrase">白金、</span>
                <span className="sp-phrase">翡翠、</span>
                <span className="sp-phrase">鑽石</span>
                專屬印章。此為示意，正式版另行設計。
              </p>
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
                <ul className="sp-plain">
                  {selected.benefits.map((item) => (
                    <li key={item}>
                      <Keep text={item} />
                    </li>
                  ))}
                </ul>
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

        <section className="sp-section sp-section--cloud" id="flow" data-nav-section>
          <div className="wrap">
            <header className="sp-head">
              <p className="sp-kicker">How to support</p>
              <h2>支持流程</h2>
              <p>五個步驟。點一步，看這一階段要做什麼。</p>
            </header>
            <ol className="sp-flow">
              {steps.map((item, index) => {
                const on = step === index;
                return (
                  <li key={item.title}>
                    <button type="button" aria-current={on ? "step" : undefined} onClick={() => setStep(index)}>
                      <span>{index + 1}</span>
                      <Keep text={item.title} />
                    </button>
                  </li>
                );
              })}
            </ol>
            <article className="sp-flow__panel">
              <p className="sp-kicker">Step {step + 1}</p>
              <h3>
                <Keep text={steps[step].title} />
              </h3>
              <p>
                <Keep text={steps[step].detail} />
              </p>
              {step === 0 ? (
                <div className="sp-picks" role="group" aria-label="在流程中選擇級別">
                  {tierOrder.map((key) => (
                    <button key={key} type="button" aria-pressed={tier === key} onClick={() => chooseTier(key)}>
                      <strong>{tiers[key].name}</strong>
                      <span>{tiers[key].amount}</span>
                    </button>
                  ))}
                </div>
              ) : null}
              {step === 1 ? <QrPlaceholder /> : null}
              {step === 2 ? (
                <div className="sp-picks" role="group" aria-label="選擇付款方式">
                  <button type="button" aria-pressed={pay === "A"} onClick={() => setPay("A")}>
                    <strong>方案 A</strong>
                    <span>社團郵局轉帳 · 不可抵稅</span>
                  </button>
                  <button type="button" aria-pressed={pay === "B"} onClick={() => setPay("B")}>
                    <strong>方案 B</strong>
                    <span>政大正式捐款 · 只致謝</span>
                  </button>
                </div>
              ) : null}
              <p className="sp-flow__now">
                目前選擇：{selectedLabel} · {pay === "A" ? "方案 A" : "方案 B"}
              </p>
            </article>
          </div>
        </section>

        <section className="sp-section" id="pay" data-nav-section>
          <div className="wrap">
            <header className="sp-head">
              <p className="sp-kicker">Payment</p>
              <h2>兩種付款方式</h2>
              <p>帳號不放在這個頁面上。請向配戴識別證的工作人員索取，或來信詢問。</p>
            </header>
            <div className="sp-pays" role="group" aria-label="付款方式">
              <button className="sp-pay" type="button" aria-pressed={pay === "A"} onClick={() => setPay("A")}>
                <span className="sp-badge sp-badge--no">不可抵稅</span>
                <h3>方案 A　社團郵局帳戶</h3>
                <p className="sp-pay__fit">適合想快速完成、不需要抵稅收據的朋友。</p>
                <dl>
                  <div><dt>怎麼付</dt><dd>工作人員以紙卡或私訊提供帳戶資訊。轉帳後於登記表填帳號末 5 碼。頁面不放帳號。</dd></div>
                  <div><dt>證明</dt><dd>社團收款證明。</dd></div>
                  <div><dt>抵稅</dt><dd>不可抵稅。這筆款項不是捐給學校，拿不到政大收據。</dd></div>
                  <div><dt>經費到位</dt><dd>立即。</dd></div>
                  <div><dt>權益</dt><dd>所選級別的完整權益。</dd></div>
                </dl>
              </button>
              <button className="sp-pay" type="button" aria-pressed={pay === "B"} onClick={() => setPay("B")}>
                <span className="sp-badge">學校收據 · 只致謝</span>
                <h3>方案 B　政大正式捐款</h3>
                <p className="sp-pay__fit">適合需要正式收據的個人或企業。致謝而已，沒有對價回饋。</p>
                <dl>
                  <div><dt>怎麼付</dt><dd>透過政大捐政網或捐政意願書，用途指定「政大金融科技創新實驗室社團活動」。</dd></div>
                  <div><dt>證明</dt><dd>政大秘書處正式收據。</dd></div>
                  <div><dt>抵稅</dt><dd>政大收據依所得稅法第 17、36 條可全額列舉扣除。指定給 FTL 是否照常開立，向秘書處確認中。</dd></div>
                  <div><dt>經費到位</dt><dd>進校務基金，社團依校內程序動支（時程待確認）。</dd></div>
                  <div><dt>權益</dt><dd>只有致謝：感謝狀與感謝名單。不提供品牌露出、主講、評審或職缺轉發。</dd></div>
                </dl>
              </button>
            </div>
            <aside className="sp-callout">
              <h3>關於抵稅</h3>
              <p>直接匯入社團郵局帳戶的款項不是捐給學校，拿不到政大收據，不能抵稅。需要收據的朋友，請在現場告訴工作人員，我們協助轉介政大正式捐款管道。</p>
              <p>
                <a href={TAX_PDF} target="_blank" rel="noopener noreferrer">政大捐政網：抵稅說明（PDF，另開新頁）</a>
                <span aria-hidden="true"> · </span>
                <a href={RULE_PDF} target="_blank" rel="noopener noreferrer">政大捐贈規定（PDF，另開新頁）</a>
              </p>
            </aside>
          </div>
        </section>

        <section className="sp-section sp-section--warm" id="faq" data-nav-section>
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

        <section className="sp-section" id="contact" data-nav-section>
          <div className="wrap sp-contact">
            <div>
              <p className="sp-kicker">Contact</p>
              <h2>聯絡我們</h2>
              <p className="sp-prose">謝謝您，讓金融科技的未來有您一份。</p>
              <dl className="sp-contact__list">
                <div><dt>Email</dt><dd><a href="mailto:nccufintechlab@gmail.com">nccufintechlab@gmail.com</a></dd></div>
                <div><dt>官網</dt><dd><a href="https://nccufintechlab.tw" target="_blank" rel="noopener noreferrer">nccufintechlab.tw</a></dd></div>
                <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/nccufintechlab/" target="_blank" rel="noopener noreferrer">@nccufintechlab</a></dd></div>
                <div><dt>指導單位</dt><dd>政治大學商學院金融科技研究中心</dd></div>
              </dl>
            </div>
            <QrPlaceholder />
          </div>
        </section>

        <section className="sp-close">
          <div className="wrap">
            <h2>
              <Keep text="2027，從第一批支持者開始。" />
            </h2>
            <a className="sp-btn" href="#tiers">回到支持方案</a>
            <p>本頁由 FTL 學生社團製作，並非國立政治大學官方網頁。</p>
          </div>
        </section>
        <StickyCta amount={amount} />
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

function QrPlaceholder() {
  return (
    <div className="sp-qr">
      <div className="sp-qr__mark" aria-hidden="true"><span>尚未提供</span></div>
      <div>
        <p className="sp-qr__title">登記 QR Code 尚未建立</p>
        <p>這是佔位，不是可掃描的條碼。請洽現場配戴識別證的 FTL 工作人員，或寫信至 nccufintechlab@gmail.com。</p>
      </div>
    </div>
  );
}
