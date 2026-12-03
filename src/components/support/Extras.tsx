"use client";

import { useEffect, useState } from "react";
import { withBasePath } from "@/lib/site-data";
import { partners } from "@/lib/content";
import { campaign, formatAmount, gala, supporters, tierForAmount, tiers } from "@/components/support/data";

/* ── 12/9 邀請卡：深藍底、金箔字，像一張晚宴邀請函 ── */
export function Invitation() {
  const daysLeft = useDaysLeft(gala.dateISO);
  return (
    <section className="sp-invite" id="invite" aria-labelledby="invite-title">
      <div className="wrap">
        <div className="sp-invite__card">
          <div className="sp-invite__corner sp-invite__corner--tl" aria-hidden="true" />
          <div className="sp-invite__corner sp-invite__corner--br" aria-hidden="true" />
          <p className="sp-invite__kicker">You&rsquo;re invited</p>
          <h2 id="invite-title" className="sp-invite__title">
            <span>{gala.title}</span>
          </h2>
          <p className="sp-invite__sub">{gala.subtitle}</p>
          {daysLeft !== null && daysLeft >= 0 ? (
            <p className="sp-invite__count">{daysLeft === 0 ? "就是今晚" : `倒數 ${daysLeft} 天`}</p>
          ) : null}

          <dl className="sp-invite__facts">
            <div>
              <dt>日期</dt>
              <dd>{gala.date}</dd>
            </div>
            <div>
              <dt>時間</dt>
              <dd>{gala.time}</dd>
            </div>
            <div>
              <dt>地點</dt>
              <dd>
                {gala.venue}
                <small>{gala.address}</small>
              </dd>
            </div>
            <div>
              <dt>服裝</dt>
              <dd>{gala.dress}</dd>
            </div>
          </dl>

          <p className="sp-invite__lead">
            {gala.format}。出席貴賓：{gala.guests}。<strong>2027 支持會員當晚首度對外公開。</strong>
          </p>

          <ol className="sp-invite__agenda" aria-label="當晚流程">
            {gala.agenda.map((row) => (
              <li key={row.time}>
                <time>{row.time}</time>
                <span>{row.item}</span>
              </li>
            ))}
          </ol>

          <div className="sp-invite__cta">
            <a className="sp-btn sp-btn--foil" href={gala.register} target="_blank" rel="noopener noreferrer">
              ACCUPASS 報名
            </a>
            <a className="sp-invite__link" href={gala.expo} target="_blank" rel="noopener noreferrer">
              先逛線上海報展 →
            </a>
          </div>
        </div>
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
          <p className="sp-kicker">2027 Supporters</p>
          <h2 id="wall-title">第一批支持者，名字會留在這裡</h2>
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
          <a className="sp-btn" href="#tiers">成為第一批支持者</a>
        </div>
      </div>
    </section>
  );
}

/* ── 固定在底部的支持按鈕：過了首屏才出現，看到級別區或頁尾時收起 ── */
export function StickyCta({ amount }: { amount: number | null }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hide = Array.from(document.querySelectorAll<HTMLElement>("#invite, #tiers, #wall, #flow, #pay, .sp-close"));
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

  const key = amount === null ? null : tierForAmount(amount);
  const label = amount !== null ? `NT$${formatAmount(amount)} · ${key ? tiers[key].name : "自由支持"}` : "選一個金額開始";
  return (
    <div className={`sp-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <div className="sp-sticky__inner">
        <span className="sp-sticky__label">
          <small>2027 支持會員</small>
          {label}
        </span>
        <a className="sp-btn sp-btn--foil" href="#tiers" tabIndex={show ? 0 : -1}>
          成為支持者
        </a>
      </div>
    </div>
  );
}
