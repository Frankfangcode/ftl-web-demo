"use client";

import { useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AMOUNT_STEPS, formatAmount, impacts, tierForAmount, tierOrder, tiers } from "@/components/support/data";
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

type Props = {
  /** null 表示欄位還是空白 */
  amount: number | null;
  onChange: (amount: number | null) => void;
};

const MAX = 10000000;

export function AmountPicker({ amount, onChange }: Props) {
  const inputId = useId();
  const hintId = useId();
  const key = amount === null ? null : tierForAmount(amount);
  const tier = key ? tiers[key] : null;
  const nextKey = amount === null ? null : tierOrder.find((k) => tiers[k].minimum > amount) ?? null;
  const next = nextKey ? tiers[nextKey] : null;
  const last = AMOUNT_STEPS.length - 1;
  const upTo = AMOUNT_STEPS.find((v) => amount === null || v > amount);
  const downTo = amount === null ? undefined : [...AMOUNT_STEPS].reverse().find((v) => v < amount);
  // 進度條：以目前金額在五個檔位間的位置計算
  const reached = amount === null ? -1 : AMOUNT_STEPS.filter((v) => v <= amount).length - 1;
  const fill = reached < 0 ? 0 : reached / last;
  const impactKey = reached < 0 ? undefined : AMOUNT_STEPS[reached];

  const draft = amount === null ? "" : formatAmount(amount);

  // 換到更高級別時放一次閃光；往下調不放（在 render 中比對前一次級別）
  const [burst, setBurst] = useState(0);
  const [lastTier, setLastTier] = useState(key);
  if (key !== lastTier) {
    const order = (k: typeof key) => (k ? tierOrder.indexOf(k) : -1);
    if (order(key) > order(lastTier)) setBurst(burst + 1);
    setLastTier(key);
  }

  function commit(text: string) {
    const digits = text.replace(/[^\d]/g, "");
    if (!digits) return onChange(null);
    onChange(Math.min(MAX, Number(digits)));
  }

  function onType(text: string) {
    commit(text.replace(/[^\d]/g, "").slice(0, 8));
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

  return (
    <div className={`sp-amount sp-amount--${tone}`}>
      <div className="sp-amount__sparks" aria-hidden="true">
        {SPARKS.map((spark, i) => (
          <Star key={i} style={{ left: `${spark.x}%`, top: `${spark.y}%`, width: spark.s, height: spark.s, animationDelay: `${spark.d}s` }} />
        ))}
      </div>

      <div className="sp-amount__head">
        <p className="sp-kicker">Your support</p>
        <h3>您想支持多少？</h3>
        <p>直接輸入金額，或用上下箭頭在 1 萬、3 萬、5 萬、10 萬、15 萬之間切換。</p>
      </div>

      <div className="sp-amount__dial">
        <button className="sp-amount__step" type="button" aria-label="降低金額" disabled={downTo === undefined} onClick={() => downTo !== undefined && onChange(downTo)}>
          <Chevron down />
        </button>

        <label className="sp-amount__value" htmlFor={inputId}>
          <span className="sp-sr">自訂金額（新台幣）</span>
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
          <span className="sp-amount__burst" key={`b${burst}`} aria-hidden="true">
            {burst > 0 ? BURST.map((i) => <i key={i} style={{ "--a": `${i * 30}deg` } as CSSProperties} />) : null}
          </span>
        </label>

        <button className="sp-amount__step" type="button" aria-label="提高金額" disabled={upTo === undefined} onClick={() => upTo !== undefined && onChange(upTo)}>
          <Chevron />
        </button>
      </div>

      <div className="sp-amount__status" id={hintId} aria-live="polite">
        {amount === null ? (
          <span className="sp-amount__msg">輸入金額後，這裡會顯示對應的支持級別</span>
        ) : (
          <>
            <span className={`sp-amount__badge sp-amount__badge--${tone}`}>{tier ? tier.name : "自由支持"}</span>
            <span className="sp-amount__msg">
              {next ? `再 NT$${formatAmount(next.minimum - amount)} 即為${next.name}` : "已達最高級別，可洽談客製合作"}
            </span>
          </>
        )}
      </div>

      <div className="sp-amount__rail" role="group" aria-label="快速選擇金額">
        <span className="sp-amount__fill" aria-hidden="true" style={{ transform: `scaleX(${fill})` }} />
        {AMOUNT_STEPS.map((value, i) => (
          <button
            key={value}
            type="button"
            className="sp-amount__stop"
            aria-pressed={amount === value}
            data-passed={i <= reached}
            onClick={() => onChange(value)}
          >
            <i aria-hidden="true" />
            <span>{value / 10000} 萬</span>
          </button>
        ))}
      </div>

      {impactKey !== undefined ? (
        <figure className="sp-impact" key={impactKey}>
          {/* eslint-disable-next-line @next/next/no-img-element -- 社課照片，靜態檔 */}
          <img src={withBasePath(`/support-photos/${shots[impacts[impactKey].shot].file}`)} alt={shots[impacts[impactKey].shot].alt} loading="lazy" />
          <figcaption>
            <span className="sp-impact__kicker">這筆支持會用在</span>
            <strong>{impacts[impactKey].title}</strong>
            <span>{impacts[impactKey].body}</span>
            <small>
              照片：{shots[impacts[impactKey].shot].activity}。用途為方向，實際分配以年度支出報告為準。
            </small>
          </figcaption>
        </figure>
      ) : null}

      <p className="sp-amount__note">
        {amount !== null && !tier
          ? "未達金級（NT$10,000）的支持也非常感謝，請來信與社團確認方式："
          : "這裡不會扣款，金額與付款方式由社團與您確認。其他安排請來信："}{" "}
        <a href="mailto:nccufintechlab@gmail.com">nccufintechlab@gmail.com</a>
      </p>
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
