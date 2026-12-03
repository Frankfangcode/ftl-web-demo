"use client";

import { useEffect, useId, useState } from "react";
import { SitePageShell } from "@/components/layout/SitePageShell";
import { withBasePath } from "@/lib/site-data";
import { Certificate } from "@/components/support/Certificate";
import {
  alignment,
  domains,
  faqs,
  jump,
  matrix,
  metrics,
  plans,
  policies,
  semester,
  sources,
  steps,
  tierOrder,
  tiers,
  wins,
  type TierKey,
} from "@/components/support/data";
import "./support.css";

const TAX_PDF = "https://donation.nccu.edu.tw/uploads/root/tax_description.pdf";
const RULE_PDF = "https://donation.nccu.edu.tw/uploads/root/regulation_and_law/NCCU_Fund_Regulation.pdf";

export function SupportPage() {
  const [tier, setTier] = useState<TierKey>("gold");
  const [holder, setHolder] = useState("");
  const [step, setStep] = useState(0);
  const [pay, setPay] = useState<"A" | "B">("A");
  const [section, setSection] = useState("about");
  const holderId = useId();
  const selected = tiers[tier];

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".sp [data-nav-section]"));
    if (!nodes.length) return;
    let frame = 0;
    const update = () => {
      const line = window.scrollY + 120;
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
        <section className="sp-hero">
          <div className="wrap sp-hero__grid">
            <div className="reveal">
              <p className="sp-kicker">NCCU FinTech Innovation Lab · Sponsorship 2027</p>
              <h1 className="sp-hero__title">
                與 FTL 一起，
                <br />
                連結未來
              </h1>
              <p className="sp-hero__lead">
                我們是一群來自 14 個系所的政大學生，把課堂上學的金融科技做成真的作品。2027 年，我們要把這份能量帶出校園：辦年會、辦黑客松，也把金融科技教育帶給資源較少的學生。
              </p>
              <p className="sp-hero__when">2026.12.09 期末成果展「連結未來 CONNECT FUTURE」・首度對外開放支持會員</p>
              <div className="sp-hero__cta">
                <a className="sp-btn sp-btn--gold" href="#tiers">
                  選擇支持級別
                </a>
                <a className="sp-btn sp-btn--ghost" href="#flow">
                  看支持流程
                </a>
              </div>
            </div>
            <div className="sp-hero__mark reveal">
              {/* eslint-disable-next-line @next/next/no-img-element -- 深色底用淺色透明 logo */}
              <img src={withBasePath("/assets/ftl-logo-light.png")} alt="FTL 政大金融科技創新實驗室" width={732} height={690} />
            </div>
          </div>
        </section>

        <div className="sp-stats">
          <div className="wrap">
            <dl className="sp-stats__grid">
              {metrics.map((item) => (
                <div className="sp-stat reveal" key={item.label}>
                  <dt>
                    <span className="sp-stat__value">{item.value}</span>
                    <span className="sp-stat__label">{item.label}</span>
                  </dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <nav className="sp-jump" aria-label="本頁章節">
          <div className="wrap sp-jump__row">
            {jump.map((item) => (
              <a key={item.id} href={`#${item.id}`} aria-current={section === item.id ? "true" : undefined}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <section className="sp-section" id="about" data-nav-section>
          <div className="wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">About FTL</p>
              <h2>我們是誰</h2>
            </header>
            <p className="sp-prose reveal">
              FTL 於 2026 年 5 月成立（社團代碼 B148），由政大商學院金融科技研究中心指導，指導老師為王儷玲教授。成員橫跨大學部與研究所，一起做真實的金融科技專案。
            </p>
            <div className="sp-split">
              <article className="sp-card reveal">
                <h3>六大領域</h3>
                <ul className="sp-pills">
                  {domains.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="sp-card reveal">
                <h3>本學期做了什麼</h3>
                <ul className="sp-list">
                  {semester.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="sp-section sp-section--band" id="wins" data-nav-section>
          <div className="wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">First semester</p>
              <h2>第一學期的成績</h2>
              <p>成立半年，已經在全國舞台被看見。</p>
            </header>
            <div className="sp-cards sp-cards--3">
              {wins.map((item) => (
                <article className="sp-card sp-card--win reveal" key={item.title}>
                  <p className="sp-kicker sp-kicker--ink">{item.kicker}</p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sp-section" id="edu" data-nav-section>
          <div className="wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">Financial education</p>
              <h2>未來方向：金融科技教育</h2>
              <p>金管會正把金融教育從「宣導」推向「系統化扎根」，並明確點名青年、校園、數位金融與弱勢族群。這正是 FTL 下一步要投入的地方。</p>
            </header>
            <ol className="sp-timeline">
              {policies.map((item) => (
                <li className="reveal" key={item.title}>
                  <time dateTime={item.date}>{item.date}</time>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ol>
            <div className="sp-block reveal">
              <h3>FTL 怎麼接上這個趨勢（提案）</h3>
              <div className="sp-map">
                {alignment.map((row) => (
                  <div className="sp-map__row" key={row.policy}>
                    <p>{row.policy}</p>
                    <p>{row.plan}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="sp-sources">
              {sources.map((item) => (
                <a className="sp-source reveal" href={item.href} target="_blank" rel="noopener noreferrer" key={item.href}>
                  <span className="sp-source__meta">
                    {item.site}
                    <span aria-hidden="true"> · </span>
                    <time dateTime={item.date}>{item.date}</time>
                  </span>
                  <span className="sp-source__title">{item.title}</span>
                  <span className="sp-source__go">
                    另開新頁
                    <span aria-hidden="true"> ↗</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sp-section sp-section--band" id="plans" data-nav-section>
          <div className="wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">2027</p>
              <h2>2027 計畫與經費用途</h2>
              <p>支持會員的經費將用在以下三件事。各項日期、規模與合作對象確認後公布。</p>
            </header>
            <div className="sp-cards sp-cards--3">
              {plans.map((item) => (
                <article className="sp-card sp-plan reveal" key={item.n}>
                  <span className="sp-plan__n">{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sp-section" id="why" data-nav-section>
          <div className="wrap">
            <div className="sp-why reveal">
              <p className="sp-kicker">Why now</p>
              <h2>為什麼是現在</h2>
              <p>
                成立以來，FTL 靠社員的投入，以及校友、師長的支持一步步走到今天。我們還沒有建立企業支持制度，今天是第一次對外開放支持方案。
              </p>
              <p className="sp-why__invite">下一年的年會、黑客松與教育計畫已經準備好起跑，誠摯邀請您成為第一批與我們同行的夥伴。</p>
            </div>
          </div>
        </section>

        <section className="sp-section sp-section--band" id="tiers" data-nav-section>
          <div className="wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">Membership</p>
              <h2>三級支持方案</h2>
              <p>權益為提案版本，最終以 FTL 公告為準。會員效期暫定至 2027/12/31，續約方式確認後公布。以下權益適用於方案 A；方案 B 只致謝，不附對價。</p>
            </header>
            <div className="sp-tiers" role="group" aria-label="選擇支持級別">
              {tierOrder.map((key) => {
                const item = tiers[key];
                const on = tier === key;
                return (
                  <button
                    key={key}
                    className={`sp-tier sp-tier--${key}`}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setTier(key)}
                  >
                    <span className="sp-tier__name">{item.name}</span>
                    <span className="sp-tier__amount">
                      <span className="sp-tier__currency">NT$</span>
                      {item.figure}
                    </span>
                    <span className="sp-tier__line">{item.line}</span>
                    <ul>
                      {item.short.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                    <span className="sp-tier__state">{on ? "已選擇" : "選擇此級"}</span>
                  </button>
                );
              })}
            </div>
            <div className="sp-block reveal">
              <div className="sp-block__head">
                <h3>完整權益比較</h3>
                <p>
                  目前預覽：<strong>{selected.name}</strong> {selected.amount}
                </p>
              </div>
              <p className="sp-scrollhint">欄位較多時可左右滑動比較。</p>
              <div className="sp-matrix-wrap" tabIndex={0} role="region" aria-label="三級權益比較表">
                <table className={`sp-matrix sp-matrix--${tier}`}>
                  <caption className="sp-sr">銅級、銀級、金級權益比較。點欄位標題可切換預覽。</caption>
                  <thead>
                    <tr>
                      <th scope="col">權益</th>
                      {tierOrder.map((key) => (
                        <th key={key} scope="col" aria-current={tier === key ? "true" : undefined}>
                          <button type="button" onClick={() => setTier(key)}>
                            {tiers[key].name}
                            <span>{tiers[key].amount}</span>
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {matrix.map((row) => (
                      <tr key={row.benefit}>
                        <th scope="row">{row.benefit}</th>
                        <td>{row.bronze}</td>
                        <td>{row.silver}</td>
                        <td>{row.gold}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="sp-compare">
                {matrix.map((row) => (
                  <li key={row.benefit}>
                    <p>{row.benefit}</p>
                    <div>
                      {tierOrder.map((key) => (
                        <span key={key} data-on={tier === key ? "true" : "false"}>
                          <b>{tiers[key].name}</b>
                          {row[key]}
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

        <section className="sp-section" id="cert" data-nav-section>
          <div className="wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">Certificate</p>
              <h2>分級感謝狀</h2>
              <p>莊重、值得收藏的版面，依級別蓋上銅、銀、金專屬印章。此為示意，正式版另行設計。</p>
            </header>
            <div className="sp-cert">
              <div className="sp-cert__copy reveal">
                <div className="sp-seg" role="group" aria-label="感謝狀級別">
                  {tierOrder.map((key) => (
                    <button key={key} type="button" aria-pressed={tier === key} onClick={() => setTier(key)}>
                      {tiers[key].name}
                    </button>
                  ))}
                </div>
                <p className="sp-cert__amount">
                  {selected.name}
                  <span>{selected.amount}</span>
                </p>
                <p className="sp-cert__line">{selected.line}</p>
                <ul className="sp-list">
                  {selected.benefits.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="sp-field">
                  <label htmlFor={holderId}>預覽感謝狀抬頭</label>
                  <input
                    id={holderId}
                    value={holder}
                    maxLength={24}
                    placeholder="○○○　或公司名稱"
                    autoComplete="off"
                    onChange={(event) => setHolder(event.target.value)}
                  />
                  <p id={`${holderId}-hint`}>只改畫面上的示意，不會送出，也不會被儲存。</p>
                </div>
              </div>
              <div className="sp-cert__sheet reveal" aria-live="polite">
                <Certificate tier={selected} holder={holder} />
              </div>
            </div>
          </div>
        </section>

        <section className="sp-section sp-section--band" id="flow" data-nav-section>
          <div className="wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">How to support</p>
              <h2>支持流程</h2>
              <p>五個步驟。點一步，看這一階段要做什麼。</p>
            </header>
            <ol className="sp-flow">
              {steps.map((item, index) => {
                const on = step === index;
                return (
                  <li key={item.title}>
                    <button type="button" aria-current={on ? "step" : undefined} onClick={() => setStep(index)}>
                      <span className="sp-flow__n">{index + 1}</span>
                      <span>{item.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <article className="sp-flow__panel reveal">
              <p className="sp-kicker sp-kicker--ink">Step {step + 1}</p>
              <h3>{steps[step].title}</h3>
              <p>{steps[step].detail}</p>
              {step === 0 ? (
                <div className="sp-flow__picks" role="group" aria-label="在流程中選擇級別">
                  {tierOrder.map((key) => (
                    <button key={key} type="button" aria-pressed={tier === key} onClick={() => setTier(key)}>
                      <strong>{tiers[key].name}</strong>
                      <span>{tiers[key].amount}</span>
                    </button>
                  ))}
                </div>
              ) : null}
              {step === 1 ? <QrPlaceholder /> : null}
              {step === 2 ? (
                <div className="sp-flow__picks" role="group" aria-label="選擇付款方式">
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
                目前選擇：{selected.name} {selected.amount}
                <span aria-hidden="true"> · </span>
                {pay === "A" ? "方案 A" : "方案 B"}
              </p>
            </article>
          </div>
        </section>

        <section className="sp-section" id="pay" data-nav-section>
          <div className="wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">Payment</p>
              <h2>兩種付款方式</h2>
              <p>帳號不放在這個頁面上。請向配戴識別證的工作人員索取，或來信詢問。</p>
            </header>
            <div className="sp-pays" role="group" aria-label="付款方式">
              <button className="sp-pay sp-pay--a" type="button" aria-pressed={pay === "A"} onClick={() => setPay("A")}>
                <span className="sp-badge sp-badge--no">不可抵稅</span>
                <h3>方案 A　社團郵局帳戶</h3>
                <p className="sp-pay__fit">適合想快速完成、不需要抵稅收據的朋友。</p>
                <dl>
                  <div>
                    <dt>怎麼付</dt>
                    <dd>工作人員以紙卡或私訊提供帳戶資訊。轉帳後於登記表填帳號末 5 碼。頁面不放帳號。</dd>
                  </div>
                  <div>
                    <dt>證明</dt>
                    <dd>社團收款證明。</dd>
                  </div>
                  <div>
                    <dt>抵稅</dt>
                    <dd>不可抵稅。這筆款項不是捐給學校，拿不到政大收據。</dd>
                  </div>
                  <div>
                    <dt>經費到位</dt>
                    <dd>立即。</dd>
                  </div>
                  <div>
                    <dt>權益</dt>
                    <dd>所選級別的完整權益。</dd>
                  </div>
                </dl>
              </button>
              <button className="sp-pay sp-pay--b" type="button" aria-pressed={pay === "B"} onClick={() => setPay("B")}>
                <span className="sp-badge sp-badge--yes">學校收據 · 只致謝</span>
                <h3>方案 B　政大正式捐款</h3>
                <p className="sp-pay__fit">適合需要正式收據的個人或企業。致謝而已，沒有對價回饋。</p>
                <dl>
                  <div>
                    <dt>怎麼付</dt>
                    <dd>透過政大捐政網或捐政意願書，用途指定「政大金融科技創新實驗室社團活動」。</dd>
                  </div>
                  <div>
                    <dt>證明</dt>
                    <dd>政大秘書處正式收據。</dd>
                  </div>
                  <div>
                    <dt>抵稅</dt>
                    <dd>
                      政大收據依所得稅法第 17、36 條可全額列舉扣除。指定給 FTL 是否照常開立，待向秘書處確認。
                    </dd>
                  </div>
                  <div>
                    <dt>經費到位</dt>
                    <dd>進校務基金，社團依校內程序動支（時程待確認）。</dd>
                  </div>
                  <div>
                    <dt>權益</dt>
                    <dd>只有致謝：感謝狀與感謝名單。不提供品牌露出、主講、評審或職缺轉發。</dd>
                  </div>
                </dl>
              </button>
            </div>
            <aside className="sp-callout reveal">
              <h3>關於抵稅</h3>
              <p>
                直接匯入社團郵局帳戶的款項不是捐給學校，拿不到政大收據，不能抵稅。需要收據的朋友，請在現場告訴工作人員，我們協助轉介政大正式捐款管道。
              </p>
              <p>
                <a href={TAX_PDF} target="_blank" rel="noopener noreferrer">
                  政大捐政網：抵稅說明（PDF，另開新頁）
                </a>
                <span aria-hidden="true"> · </span>
                <a href={RULE_PDF} target="_blank" rel="noopener noreferrer">
                  政大捐贈規定（PDF，另開新頁）
                </a>
              </p>
            </aside>
          </div>
        </section>

        <section className="sp-section sp-section--band" id="faq" data-nav-section>
          <div className="wrap sp-faq-wrap">
            <header className="sp-sec reveal">
              <p className="sp-kicker sp-kicker--ink">FAQ</p>
              <h2>常見問題</h2>
            </header>
            <div className="sp-faq">
              {faqs.map((item) => (
                <details key={item.q} className="reveal">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sp-section" id="contact" data-nav-section>
          <div className="wrap sp-contact">
            <div className="reveal">
              <p className="sp-kicker sp-kicker--ink">Contact</p>
              <h2>聯絡我們</h2>
              <p className="sp-prose">謝謝您，讓金融科技的未來有您一份。</p>
              <dl className="sp-contact__list">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:nccufintechlab@gmail.com">nccufintechlab@gmail.com</a>
                  </dd>
                </div>
                <div>
                  <dt>官網</dt>
                  <dd>
                    <a href="https://nccufintechlab.tw" target="_blank" rel="noopener noreferrer">
                      nccufintechlab.tw
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Instagram</dt>
                  <dd>
                    <a href="https://www.instagram.com/nccufintechlab/" target="_blank" rel="noopener noreferrer">
                      @nccufintechlab
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>指導單位</dt>
                  <dd>政治大學商學院金融科技研究中心</dd>
                </div>
              </dl>
            </div>
            <div className="reveal">
              <QrPlaceholder />
            </div>
          </div>
        </section>

        <section className="sp-close">
          <div className="wrap">
            <h2>2027，從第一批支持者開始。</h2>
            <a className="sp-btn sp-btn--gold" href="#tiers">
              回到三級方案
            </a>
            <p>本頁由 FTL 學生社團製作，並非國立政治大學官方網頁。</p>
          </div>
        </section>
      </main>
    </SitePageShell>
  );
}

function QrPlaceholder() {
  return (
    <div className="sp-qr">
      <div className="sp-qr__mark" aria-hidden="true">
        <span>準備中</span>
      </div>
      <div>
        <p className="sp-qr__title">登記 QR Code 尚未建立</p>
        <p>這是佔位，不是可掃描的條碼。請洽現場配戴識別證的 FTL 工作人員，或寫信至 nccufintechlab@gmail.com。</p>
      </div>
    </div>
  );
}
