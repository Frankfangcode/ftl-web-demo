"use client";

import { useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AMOUNT_STEPS, MONTHLY_STEPS, formatAmount, impacts, tierForAmount, tierOrder, tiers } from "@/components/support/data";
import { shots } from "@/components/support/photos";
import { withBasePath } from "@/lib/site-data";

// 閃光點的位置固定寫死，伺服器與瀏覽器輸出才一致。
const SPARKS = [
  { x: 5, y: 16, s: 14, d: 0 },
  { x: 93, y: 10, s: 18, d: 0.6 },
  { x: 86, y: 74, s: 12, d: 1.2 },
  { x: 9, y: 80, s: 16, d: 1.8 },
  { x: 52, y: 3, s: 10, d: 0.9 },
  { x: 72, y: 36, s: 9, d: 2.3 },
  { x: 26, y: 44, s: 8, d: 1.5 },
];

const BURST = Array.from({ length: 12 }, (_, i) => i);
const MAX = 10000000;

export type GiveMode = "monthly" | "once";

type Props = {
  mode: GiveMode;
  onMode: (mode: GiveMode) => void;
  /** null 表示欄位還是空白 */
  amount: number | null;
  onChange: (amount: number | null) => void;
};

export function AmountPicker({ mode, onMode, amount, onChange }: Props) {
  const inputId = useId();
  const hintId = useId();
  const monthly = mode === "monthly";
  const steps: readonly number[] = monthly ? MONTHLY_STEPS : AMOUNT_STEPS;
  // 每月的級別以一年合計判斷
  const yearly = amount === null ? null : monthly ? amount * 12 : amount;
  const key = yearly === null ? null : tierForAmount(yearly);
  const tier = key ? tiers[key] : null;
  const nextKey = yearly === null ? null : (tierOrder.find((k) => tiers[k].minimum > yearly) ?? null);
  const next = nextKey ? tiers[nextKey] : null;
  const last = steps.length - 1;
  const upTo = steps.find((v) => amount === null || v > amount);
  const downTo = amount === null ? undefined : [...steps].reverse().find((v) => v < amount);
  const reached = amount === null ? -1 : steps.filter((v) => v <= amount).length - 1;
  const fill = reached < 0 ? 0 : reached / last;
  const impactKey = yearly === null ? undefined : ([...AMOUNT_STEPS].reverse().find((v) => v <= yearly) ?? AMOUNT_STEPS[0]);
  const draft = amount === null ? "" : formatAmount(amount);

  // 換到更高級別時放一次閃光；往下調不放（在 render 中比對前一次級別）
  const [burst, setBurst] = useState(0);
  const [lastTier, setLastTier] = useState(key);
  if (key !== lastTier) {
    const order = (k: typeof key) => (k ? tierOrder.indexOf(k) : -1);
    if (order(key) > order(lastTier)) setBurst(burst + 1);
    setLastTier(key);
  }

  function onType(text: string) {
    const digits = text.replace(/[^\d]/g, "").slice(0, 8);
    onChange(digits ? Math.min(MAX, Number(digits)) : null);
  }

  function onKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp" && upTo !== undefined) {
      event.preventDefault();
      onChange(upTo);
    } else if (event.key === "ArrowDown" && downTo !== undefined) {
      event.preventDefault();
      onChange(downTo);
    }
  }

  const tone = key ?? "free";
  const label = (v: number) => (v >= 10000 ? `${v / 10000} 萬` : formatAmount(v));
  let msg = "";
  if (yearly !== null) {
    const parts: string[] = [];
    if (monthly) parts.push(`一年合計 NT$${formatAmount(yearly)}`);
    parts.push(next ? `再 NT$${formatAmount(next.minimum - yearly)}${monthly ? "／年" : ""} 即為${next.name}` : "已達最高級別");
    msg = parts.join("，");
  }

  return (
    <div className={`sp-amount sp-amount--${tone}`}>
      <div className="sp-amount__sparks" aria-hidden="true">
        {SPARKS.map((spark, i) => (
          <Star key={i} style={{ left: `${spark.x}%`, top: `${spark.y}%`, width: spark.s, height: spark.s, animationDelay: `${spark.d}s` }} />
        ))}
      </div>

      <div className="sp-amount__head">
        <p className="sp-kicker">Your support</p>
        <h3>您想怎麼支持？</h3>
        <div className="sp-amount__mode" role="radiogroup" aria-label="捐款方式">
          <button type="button" role="radio" aria-checked={monthly} onClick={() => onMode("monthly")}>
            每月定期
          </button>
          <button type="button" role="radio" aria-checked={!monthly} onClick={() => onMode("once")}>
            單筆支持
          </button>
        </div>
        <p>{monthly ? "政大信用卡每月定期定額，一樣指定給 FTL。每月 NT$300 起，就是 FTL 之友。" : "直接輸入金額，或用上下箭頭在常見金額之間切換。"}</p>
      </div>

      <div className="sp-amount__dial">
        <button className="sp-amount__step" type="button" aria-label="降低金額" disabled={downTo === undefined} onClick={() => downTo !== undefined && onChange(downTo)}>
          <Chevron down />
        </button>

        <label className="sp-amount__value" htmlFor={inputId}>
          <span className="sp-sr">自訂金額（新台幣{monthly ? "，每月" : ""}）</span>
          <span className="sp-amount__cur" aria-hidden="true">NT$</span>
          <input
            id={inputId}
            className="sp-amount__num"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="輸入金額"
            aria-describedby={hintId}
            value={draft}
            onChange={(e) => onType(e.target.value)}
            onKeyDown={onKey}
          />
          {monthly ? <span className="sp-amount__per">/ 月</span> : null}
          <span className="sp-amount__burst" key={`b${burst}`} aria-hidden="true">
            {burst > 0 ? BURST.map((i) => <i key={i} style={{ "--a": `${i * 30}deg` } as CSSProperties} />) : null}
          </span>
        </label>

        <button className="sp-amount__step" type="button" aria-label="提高金額" disabled={upTo === undefined} onClick={() => upTo !== undefined && onChange(upTo)}>
          <Chevron />
        </button>
      </div>

      <div className="sp-amount__status" id={hintId} aria-live="polite">
        {yearly === null ? (
          <span className="sp-amount__msg">輸入金額後，這裡會顯示對應的感謝級別</span>
        ) : (
          <>
            <span className={`sp-amount__badge sp-amount__badge--${tone}`}>{tier ? tier.name : "FTL 之友"}</span>
            <span className="sp-amount__msg">{msg}</span>
          </>
        )}
      </div>

      <div className="sp-amount__rail" role="group" aria-label="快速選擇金額" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
        <span className="sp-amount__fill" aria-hidden="true" style={{ transform: `scaleX(${fill})`, left: `${50 / steps.length}%`, right: `${50 / steps.length}%` }} />
        {steps.map((value, i) => (
          <button key={value} type="button" className="sp-amount__stop" aria-pressed={amount === value} data-passed={i <= reached} onClick={() => onChange(value)}>
            <i aria-hidden="true" />
            <span>{label(value)}</span>
          </button>
        ))}
      </div>

      {impactKey !== undefined ? (
        <figure className="sp-impact" key={impactKey}>
          {/* eslint-disable-next-line @next/next/no-img-element -- 社課照片，靜態檔 */}
          <img src={withBasePath(`/support-photos/${shots[impacts[impactKey].shot].file}`)} alt={shots[impacts[impactKey].shot].alt} loading="lazy" />
          <figcaption>
            <span className="sp-impact__kicker">這份支持會用在</span>
            <strong>{impacts[impactKey].title}</strong>
            <span>{impacts[impactKey].body}</span>
            <small>照片：{shots[impacts[impactKey].shot].activity}。用途為方向，實際分配以年度支出報告為準。</small>
          </figcaption>
        </figure>
      ) : null}

      <p className="sp-amount__note">這裡不會扣款。按「加 LINE 支持」，我們會帶您到政大捐款網站完成捐款，用途指定 FTL。</p>
    </div>
  );
}

function Star({ style }: { style: CSSProperties }) {
  return (
    <svg className="sp-star" viewBox="0 0 24 24" style={style}>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

function Chevron({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" style={down ? { transform: "rotate(180deg)" } : undefined}>
      <path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
