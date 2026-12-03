"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { withBasePath } from "@/lib/site-data";
import { tierOrder, tiers, type TierKey } from "@/components/support/data";

/*
 * 3D 徽章轉盤：四枚分級徽章排成一圈，拖曳或按左右鍵旋轉，
 * 轉到正面的那枚就是目前的級別。純 CSS 3D，不需要 WebGL。
 */

const STEP = 360 / tierOrder.length;
const LAYERS = 7; // 疊幾層做出徽章厚度

type Props = {
  tier: TierKey;
  onPick: (key: TierKey) => void;
};

export function MedalRing({ tier, onPick }: Props) {
  const index = tierOrder.indexOf(tier);
  // 角度用累加值，避免從 270° 轉到 0° 時繞一大圈
  const [angle, setAngle] = useState(-index * STEP);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  // 外部改了級別（金額選擇器、級別卡）時，轉到那一枚
  const [lastTier, setLastTier] = useState(tier);
  if (tier !== lastTier) {
    setLastTier(tier);
    const target = -tierOrder.indexOf(tier) * STEP;
    const turns = Math.round((angle - target) / 360);
    setAngle(target + turns * 360);
  }

  function frontIndex(a: number) {
    return ((Math.round(-a / STEP) % tierOrder.length) + tierOrder.length) % tierOrder.length;
  }

  function rotate(by: number) {
    const next = Math.round(angle / STEP) * STEP + by * STEP;
    setAngle(next);
    onPick(tierOrder[frontIndex(next)]);
  }

  function onDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, start: angle, moved: false };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onMove(e: PointerEvent<HTMLDivElement>) {
    // 游標位置驅動光澤，拖曳時旋轉
    const box = stage.current?.getBoundingClientRect();
    if (box) {
      stage.current!.style.setProperty("--mx", `${((e.clientX - box.left) / box.width) * 100}%`);
      stage.current!.style.setProperty("--my", `${((e.clientY - box.top) / box.height) * 100}%`);
    }
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    setAngle(drag.current.start + dx * 0.4);
  }
  function onUp() {
    if (!drag.current) return;
    const moved = drag.current.moved;
    drag.current = null;
    setDragging(false);
    if (!moved) return;
    const snapped = Math.round(angle / STEP) * STEP;
    setAngle(snapped);
    onPick(tierOrder[frontIndex(snapped)]);
  }
  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      rotate(-1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotate(1);
    }
  }

  // 第一次捲到這區時，轉盤從側面轉進來
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const front = tierOrder[frontIndex(angle)];

  return (
    <div className="sp-medals">
      <div
        ref={stage}
        className={`sp-medals__stage${dragging ? " is-dragging" : ""}${seen ? " is-seen" : ""}`}
        role="group"
        aria-roledescription="3D 徽章轉盤"
        aria-label={`支持級別徽章，目前正面是${tiers[front].name}。用左右方向鍵旋轉。`}
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
      >
        <div className="sp-medals__floor" aria-hidden="true" />
        <div className="sp-medals__ring" style={{ "--rot": `${angle}deg` } as CSSProperties}>
          {tierOrder.map((key, i) => {
            const t = tiers[key];
            const isFront = key === front;
            return (
              <div
                key={key}
                className={`sp-medal sp-medal--${key}${isFront ? " is-front" : ""}`}
                style={{ "--i": i, "--a": `${i * STEP}deg` } as CSSProperties}
                aria-hidden={!isFront}
              >
                <div className="sp-medal__spin">
                  {Array.from({ length: LAYERS }, (_, l) => (
                    <span key={l} className="sp-medal__layer" style={{ "--z": `${(l - (LAYERS - 1) / 2) * 1.6}px` } as CSSProperties} />
                  ))}
                  <div className="sp-medal__face sp-medal__face--front">
                    <span className="sp-medal__ring" />
                    <small>FTL · 2027</small>
                    <strong>{t.name}</strong>
                    <em>
                      NT${t.figure}
                      {t.suffix ? "+" : ""}
                    </em>
                    <span className="sp-medal__glare" />
                  </div>
                  <div className="sp-medal__face sp-medal__face--back">
                    <span className="sp-medal__ring" />
                    {/* eslint-disable-next-line @next/next/no-img-element -- 社團標誌 */}
                    <img src={withBasePath("/assets/ftl-logo-light.png")} alt="" />
                    <small>Supporter</small>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sp-medals__ctrl">
        <button type="button" className="sp-medals__arrow" aria-label="上一枚徽章" onClick={() => rotate(1)}>
          ‹
        </button>
        <div className="sp-medals__caption" aria-live="polite">
          <strong>{tiers[front].name}</strong>
          <span>{tiers[front].line}</span>
        </div>
        <button type="button" className="sp-medals__arrow" aria-label="下一枚徽章" onClick={() => rotate(-1)}>
          ›
        </button>
      </div>
      <p className="sp-medals__hint">拖曳轉動徽章，正面那枚就是您的級別；下方金額會跟著變。</p>
    </div>
  );
}
