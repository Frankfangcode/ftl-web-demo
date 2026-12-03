"use client";

import { useEffect, useState } from "react";
import { withBasePath } from "@/lib/site-data";
import { partners } from "@/lib/content";
import { campaign, formatAmount, gala, LINE_URL, supporters, tierForAmount, tiers } from "@/components/support/data";
import type { GiveMode } from "@/components/support/AmountPicker";

/* ── 12/9 邀請卡：深藍底、金箔字，像一張晚宴邀請函 ── */
export function Invitation() {
  const daysLeft = useDaysLeft(gala.dateISO);
  return (
    <section className="sp-ev" id="invite" aria-labelledby="invite-title">
      <div className="wrap sp-ev__grid">
        <div className="sp-ev__info">
          <p className="sp-ev__kicker">
            You&rsquo;re invited
            {daysLeft !== null && daysLeft >= 0 ? <span className="sp-ev__count">{daysLeft === 0 ? "就是今晚" : `倒數 ${daysLeft} 天`}</span> : null}
          </p>
          <h2 id="invite-title" className="sp-ev__title">
            {gala.title}
          </h2>
          <p className="sp-ev__sub">{gala.subtitle}</p>
          <dl className="sp-ev__facts">
            <div>
              <dt>時間</dt>
              <dd>{gala.date} {gala.time}</dd>
            </div>
            <div>
              <dt>地點</dt>
              <dd>
                {gala.venue}（{gala.address}）
              </dd>
            </div>
            <div>
              <dt>形式</dt>
              <dd>{gala.format}</dd>
            </div>
            <div>
              <dt>貴賓</dt>
              <dd>{gala.guests}</dd>
            </div>
            <div>
              <dt>服裝</dt>
              <dd>{gala.dress}</dd>
            </div>
          </dl>
          <p className="sp-ev__note">當晚也歡迎掃現場 QR Code 加 LINE，了解怎麼成為 FTL 之友。</p>
          <div className="sp-ev__cta">
            <a className="sp-btn" href={gala.register} target="_blank" rel="noopener noreferrer">
              立即報名（ACCUPASS）
            </a>
            <a className="sp-btn sp-btn--ghost" href={gala.expo} target="_blank" rel="noopener noreferrer">
              逛線上展區
            </a>
          </div>
        </div>
        <ol className="sp-ev__run" aria-label="當晚流程">
          {gala.agenda.map((row) => (
            <li key={row.time}>
              <time>{row.time}</time>
              <span>{row.item}</span>
            </li>
          ))}
          <li>
            <time>21:30</time>
            <span>散場</span>
          </li>
        </ol>
      </div>
      <div className="wrap sp-ev__org">
        <p>
          <small>主辦</small>
          <b>政大金融科技創新實驗室</b>
        </p>
        <p>
          <small>共同主辦</small>
          <b>臺灣區塊鏈愛好者協會</b>
        </p>
        <p>
          <small>指導單位</small>
          <b>政大商學院金融科技研究中心</b>
        </p>
      </div>
    </section>
  );
}

function useDaysLeft(iso: string) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    // 以台北日期計算，只在瀏覽器算，靜態輸出不帶日期
    const day = (d: Date) => Math.floor((d.getTime() + 8 * 3600 * 1000) / 86400000);
    const id = window.setTimeout(() => setDays(day(new Date(iso)) - day(new Date())), 0);
    return () => window.clearTimeout(id);
  }, [iso]);
  return days;
}

/* ── 合作夥伴牆：與首頁同一份資料 ── */
export function PartnerWall() {
  return (
    <section className="sp-section sp-partners" aria-labelledby="partners-title">
      <div className="wrap">
        <header className="sp-head sp-head--center">
          <p className="sp-kicker">Trusted by</p>
          <h2 id="partners-title">一起合作過的夥伴</h2>
        </header>
        <ul className="sp-partners__grid">
          {partners.map((partner) => (
            <li key={partner.en}>
              <a href={partner.href} target="_blank" rel="noopener noreferrer" title={partner.zh}>
                {partner.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- 合作單位 logo，靜態檔
                  <img src={withBasePath(partner.logo)} alt={partner.zh} loading="lazy" />
                ) : (
                  <span>{partner.zh}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 募資進度：目標還沒定案時整塊不顯示 ── */
export function GoalMeter() {
  if (!campaign.goal) return null;
  const ratio = Math.min(1, campaign.raised / campaign.goal);
  return (
    <div className="sp-goal">
      <div className="sp-goal__nums">
        <p>
          <strong>NT${formatAmount(campaign.raised)}</strong>
          <span> / 目標 NT${formatAmount(campaign.goal)}</span>
        </p>
        <p>{campaign.supporters} 位支持者 · 會員效期至 {campaign.until}</p>
      </div>
      <div className="sp-goal__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(ratio * 100)} aria-label="募資進度">
        <span style={{ transform: `scaleX(${ratio})` }} />
      </div>
    </div>
  );
}

/* ── 支持者牆：有人同意具名才放名字，其餘是等待入座的空位 ── */
const SEATS = 8;

export function SupporterWall() {
  const empty = Math.max(0, SEATS - supporters.length);
  return (
    <section className="sp-section sp-wall" id="wall" aria-labelledby="wall-title">
      <div className="wrap">
        <header className="sp-head sp-head--center">
          <p className="sp-kicker">FTL Friends</p>
          <h2 id="wall-title">第一批 FTL 之友，名字會留在這裡</h2>
          <p>同意具名的支持者會列在這面牆與年度感謝名單；選擇匿名也完全可以。</p>
        </header>
        <ul className="sp-wall__grid">
          {supporters.map((s) => (
            <li key={s.name} className={`sp-seat sp-seat--${s.tier}`}>
              <span className="sp-seat__tier">{tiers[s.tier].name}</span>
              <strong>{s.name}</strong>
            </li>
          ))}
          {Array.from({ length: empty }, (_, i) => (
            <li key={`empty-${i}`} className="sp-seat sp-seat--empty">
              <span aria-hidden="true">✦</span>
              <strong>{i === 0 && supporters.length === 0 ? "第一位支持者" : "虛位以待"}</strong>
            </li>
          ))}
        </ul>
        <div className="sp-wall__cta">
          <a className="sp-btn" href="#tiers">成為 FTL 之友</a>
        </div>
      </div>
    </section>
  );
}

/* ── 固定在底部的支持按鈕：過了首屏才出現，看到級別區或頁尾時收起 ── */
export function StickyCta({ amount, mode }: { amount: number | null; mode: GiveMode }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hide = Array.from(document.querySelectorAll<HTMLElement>("#tiers, #flow, .sp-close"));
    const visible = new Set<Element>();
    let pastHero = false;
    const update = () => setShow(pastHero && visible.size === 0);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      update();
    });
    hide.forEach((el) => io.observe(el));
    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.8;
      update();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const yearly = amount === null ? null : mode === "monthly" ? amount * 12 : amount;
  const key = yearly === null ? null : tierForAmount(yearly);
  const label = amount !== null ? `NT$${formatAmount(amount)}${mode === "monthly" ? "／月" : ""} · ${key ? tiers[key].name : "FTL 之友"}` : "選一個金額開始";
  return (
    <div className={`sp-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <div className="sp-sticky__inner">
        <span className="sp-sticky__label">
          <small>FTL 之友</small>
          {label}
        </span>
        <a className="sp-btn sp-btn--foil" href={LINE_URL} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1}>
          加 LINE 支持
        </a>
      </div>
    </div>
  );
}
