"use client";

import { useEffect, useId, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { tierOrder, tiers, type TierKey } from "@/components/support/data";

/*
 * 可以互動的 3D 獎章：拖曳會帶慣性旋轉，放開後慢慢轉回正面或背面；
 * 點一下翻面；光澤隨角度在金屬上滑動。邊緣用 60 片窄條拼出真的厚度。
 * 純 CSS 3D + requestAnimationFrame，不需要 WebGL。
 */

const SEGMENTS = 60;

type Look = { enamel: string; enamel2: string; field: string; metal: [string, string, string]; edge: [string, string] };

const LOOKS: Record<TierKey, Look> = {
  gold: { enamel: "#1f3f8f", enamel2: "#3d66c9", field: "#efe8d6", metal: ["#7a5a10", "#f3d27a", "#b8891c"], edge: ["#6b4e0a", "#e9b949"] },
  platinum: { enamel: "#4d6482", enamel2: "#7d97b8", field: "#f2f4f6", metal: ["#5e6974", "#ffffff", "#9aa6b2"], edge: ["#4b5560", "#dfe6ee"] },
  jade: { enamel: "#0e7a61", enamel2: "#2bb38f", field: "#eef3ea", metal: ["#7a5a10", "#f3d27a", "#b8891c"], edge: ["#6b4e0a", "#e9b949"] },
  diamond: { enamel: "#4a52c8", enamel2: "#9b7cf6", field: "#f3f4ff", metal: ["#55607a", "#ffffff", "#a9b7d6"], edge: ["#46506a", "#e3e9ff"] },
};

type Props = {
  tier: TierKey;
  holder: string;
  onPick: (key: TierKey) => void;
  onHolder: (name: string) => void;
};

export function Medal3D({ tier, holder, onPick, onHolder }: Props) {
  const obj = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const nameId = useId();
  // 物理狀態放在 ref，每格直接改 style，不觸發 React 重繪
  const m = useRef({ ry: 0, rx: 0, vy: 0, vx: 0, dragging: false, moved: 0, lastX: 0, lastY: 0, target: 0, t: 0, reduced: false });

  useEffect(() => {
    const s = m.current;
    s.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const tick = () => {
      s.t += 1 / 60;
      if (!s.dragging) {
        if (Math.abs(s.vy) > 0.25) {
          s.ry += s.vy;
          s.vy *= 0.955;
          s.target = Math.round(s.ry / 180) * 180;
        } else {
          s.vy = 0;
          s.ry += (s.target - s.ry) * 0.07;
        }
        s.rx += (0 - s.rx) * 0.08;
      }
      const idle = s.dragging || s.reduced ? 0 : 1;
      const ry = s.ry + Math.sin(s.t * 0.9) * 7 * idle;
      const rx = s.rx + Math.cos(s.t * 0.7) * 4 * idle;
      const el = obj.current;
      if (el) {
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
        const rad = (ry * Math.PI) / 180;
        // 光帶隨角度橫向滑過；側轉時表面變暗
        el.style.setProperty("--shine", `${50 - Math.sin(rad) * 70}%`);
        el.style.setProperty("--dim", `${(1 - Math.abs(Math.cos(rad))) * 0.55}`);
        el.style.setProperty("--tilt", `${50 + rx * 2}%`);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // 換級別時轉一圈半，像獎章翻出來
  const lastTier = useRef(tier);
  useEffect(() => {
    if (lastTier.current !== tier) {
      lastTier.current = tier;
      if (!m.current.reduced) m.current.vy = 16;
    }
  }, [tier]);

  function onDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    const s = m.current;
    s.dragging = true;
    s.moved = 0;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.vy = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const s = m.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.moved += Math.abs(dx) + Math.abs(dy);
    s.ry += dx * 0.55;
    s.rx = Math.max(-28, Math.min(28, s.rx - dy * 0.35));
    s.vy = dx * 0.55;
  }
  function onUp() {
    const s = m.current;
    if (!s.dragging) return;
    s.dragging = false;
    if (s.moved < 6) {
      // 點一下：翻到另一面
      s.target = Math.round(s.ry / 180) * 180 + 180;
      s.vy = 0;
    }
  }
  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const s = m.current;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      s.vy = e.key === "ArrowRight" ? 14 : -14;
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      s.target = Math.round(s.ry / 180) * 180 + 180;
    }
  }

  const look = LOOKS[tier];
  const t = tiers[tier];
  const style = {
    "--enamel": look.enamel,
    "--enamel2": look.enamel2,
    "--field": look.field,
    "--m0": look.metal[0],
    "--m1": look.metal[1],
    "--m2": look.metal[2],
    "--e0": look.edge[0],
    "--e1": look.edge[1],
  } as CSSProperties;

  return (
    <div className="sp-award">
      <div
        ref={stage}
        className="sp-award__stage"
        role="img"
        aria-label={`${t.name}支持獎章。拖曳可旋轉，點一下或按 Enter 翻面看背面刻字。`}
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
      >
        <div className="sp-award__glow" style={style} aria-hidden="true" />
        <div ref={obj} className="sp-award__obj" style={style}>
          {Array.from({ length: SEGMENTS }, (_, i) => {
            const a = (i * 360) / SEGMENTS;
            const light = 0.5 + 0.5 * Math.cos(((a - 35) * Math.PI) / 180);
            return (
              <span
                key={i}
                className="sp-award__edge"
                style={{ "--a": `${a}deg`, "--l": light.toFixed(3) } as CSSProperties}
              />
            );
          })}
          <div className="sp-award__face sp-award__face--front">
            <Emblem tier={tier} />
            <span className="sp-award__shine" />
            <span className="sp-award__dim" />
          </div>
          <div className="sp-award__face sp-award__face--back">
            <div className="sp-award__engrave">
              <small>Awarded to</small>
              <strong>{holder.trim() || "您的名字"}</strong>
              <span className="sp-award__rule" />
              <small>FTL 2027 Supporter</small>
              <em>{t.name}</em>
              <small className="sp-award__date">NCCU FinTech Innovation Lab</small>
            </div>
            <span className="sp-award__shine" />
            <span className="sp-award__dim" />
          </div>
        </div>
        <div className="sp-award__floor" aria-hidden="true" />
      </div>

      <div className="sp-award__info">
        <p className="sp-kicker">Your medal</p>
        <h3>{t.name}支持獎章</h3>
        <p className="sp-award__amount">
          NT${t.figure}
          {t.suffix ? ` ${t.suffix}` : ""}
        </p>
        <p className="sp-award__line">{t.line}</p>
        <div className="sp-award__pick" role="group" aria-label="切換獎章級別">
          {tierOrder.map((key) => (
            <button key={key} type="button" className={`sp-award__chip sp-award__chip--${key}`} aria-pressed={key === tier} onClick={() => onPick(key)}>
              <i aria-hidden="true" />
              {tiers[key].name}
            </button>
          ))}
        </div>
        <label className="sp-award__name" htmlFor={nameId}>
          <span>刻上您的名字（會出現在獎章背面與感謝狀預覽）</span>
          <input id={nameId} type="text" maxLength={20} value={holder} placeholder="例如：王小明／某某公司" onChange={(e) => onHolder(e.target.value)} />
        </label>
        <p className="sp-award__hint">拖曳旋轉獎章，點一下翻到背面。實體感謝狀以社團寄出的版本為準。</p>
      </div>
    </div>
  );
}

/* 正面琺瑯圖樣：兩個相扣的圓（連結）＋一道上升的弧線（未來），原創設計 */
function Emblem({ tier }: { tier: TierKey }) {
  const id = `em-${tier}`;
  return (
    <svg className="sp-award__emblem" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--m1)" />
          <stop offset="0.35" stopColor="var(--m2)" />
          <stop offset="0.55" stopColor="var(--m1)" />
          <stop offset="1" stopColor="var(--m0)" />
        </linearGradient>
        <radialGradient id={`${id}-enamel`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="var(--enamel2)" />
          <stop offset="1" stopColor="var(--enamel)" />
        </radialGradient>
        <radialGradient id={`${id}-field`} cx="0.4" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="var(--field)" />
        </radialGradient>
        <filter id={`${id}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.07" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" />
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
        <clipPath id={`${id}-clip`}>
          <circle cx="100" cy="100" r="90" />
        </clipPath>
      </defs>

      {/* 底：外框金屬 */}
      <circle cx="100" cy="100" r="99" fill={`url(#${id}-metal)`} />
      <g clipPath={`url(#${id}-clip)`} filter={`url(#${id}-grain)`}>
        <rect width="200" height="200" fill={`url(#${id}-field)`} />
        {/* 上升的弧帶 */}
        <path d="M0 150 C 50 140 90 110 120 70 S 180 10 210 0 L 210 40 C 180 50 150 90 125 120 S 60 180 0 190 Z" fill={`url(#${id}-enamel)`} opacity="0.9" />
        {/* 相扣的兩個圓 */}
        <circle cx="80" cy="108" r="36" fill={`url(#${id}-enamel)`} />
        <circle cx="122" cy="96" r="36" fill={`url(#${id}-field)`} />
        <path d="M101.6 77.2 A36 36 0 0 1 102 136.2 A36 36 0 0 1 101.6 77.2 Z" fill={`url(#${id}-enamel)`} />
      </g>
      {/* 凸起的金屬線：先畫一道深色做立體，再畫亮面 */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="rgba(0,0,0,0.35)" strokeWidth="6" transform="translate(1.2 1.6)">
          <circle cx="100" cy="100" r="90" />
          <circle cx="80" cy="108" r="36" />
          <circle cx="122" cy="96" r="36" />
          <path d="M10 150 C 50 140 90 110 120 70 S 175 15 196 8" />
          <path d="M14 186 C 60 180 100 150 125 120 S 170 55 199 44" />
        </g>
        <g stroke={`url(#${id}-metal)`} strokeWidth="5">
          <circle cx="100" cy="100" r="90" />
          <circle cx="80" cy="108" r="36" />
          <circle cx="122" cy="96" r="36" />
          <path d="M10 150 C 50 140 90 110 120 70 S 175 15 196 8" />
          <path d="M14 186 C 60 180 100 150 125 120 S 170 55 199 44" />
        </g>
        <g stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" transform="translate(-0.8 -1)">
          <circle cx="100" cy="100" r="90" />
          <circle cx="80" cy="108" r="36" />
          <circle cx="122" cy="96" r="36" />
        </g>
      </g>
    </svg>
  );
}
