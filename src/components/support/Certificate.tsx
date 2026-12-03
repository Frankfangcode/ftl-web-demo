"use client";

import { useId, useRef } from "react";
import type { Tier, TierKey } from "@/components/support/data";
import { withBasePath } from "@/lib/site-data";
import "./certificate.css";

type CertificateProps = {
  tier: Tier;
  holder: string;
};

const TIER_EN: Record<TierKey, string> = {
  gold: "Gold Supporter",
  platinum: "Platinum Supporter",
  jade: "Jade Supporter",
  diamond: "Diamond Supporter",
};

export function Certificate({ tier, holder }: CertificateProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="cert-preview">
      <CertificateSheet tier={tier} holder={holder} />
      <button type="button" className="cert-preview__zoom" onClick={() => dialogRef.current?.showModal()}>
        放大預覽
      </button>
      <p className="cert-preview__hint">版面會整張縮小。放大後可左右滑動閱讀。</p>
      <dialog
        ref={dialogRef}
        className="cert-preview__dialog"
        aria-label="感謝狀放大預覽"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="cert-preview__bar">
          <div className="cert-preview__bar-copy">
            <p>預覽示意，非正式文件</p>
            <p className="cert-preview__scrollhint">左右滑動，看完整版面</p>
          </div>
          <button type="button" onClick={() => dialogRef.current?.close()}>
            關閉
          </button>
        </div>
        <div className="cert-preview__stage">
          <CertificateSheet tier={tier} holder={holder} />
        </div>
      </dialog>
    </div>
  );
}

function CertificateSheet({ tier, holder }: CertificateProps) {
  const rawId = useId().replace(/:/g, "");
  const waveId = `cert-wave-${rawId}`;
  const name = holder.trim();
  const empty = name.length === 0;
  const shown = empty ? "您的姓名" : name;
  const tierEn = TIER_EN[tier.key];
  const label = empty
    ? `預覽示意：${tier.name}支持會員感謝狀，姓名尚未填寫，非正式文件`
    : `預覽示意：${shown}的${tier.name}支持會員感謝狀，非正式文件`;

  return (
    <article className="cert" aria-label={label}>
      <div className="cert__paper">
        <svg className="cert__wave" viewBox="0 0 220 1000" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={waveId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#06153f" />
              <stop offset="42%" stopColor="#08256b" />
              <stop offset="100%" stopColor="#0b4fbe" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${waveId})`}
            d="M0 0H118C168 120 62 250 128 400C186 530 48 680 124 820C156 900 92 960 140 1000H0Z"
          />
          <path
            fill="none"
            stroke="#c4a15a"
            strokeWidth="3"
            d="M122 0C174 120 68 250 134 400C192 530 54 680 130 820C162 900 98 960 146 1000"
          />
        </svg>
        <img className="cert__wm" src={withBasePath("/assets/ftl-logo.png")} alt="" />
        <div className="cert__frame" aria-hidden="true">
          <i className="cert__c cert__c--tl" />
          <i className="cert__c cert__c--tr" />
          <i className="cert__c cert__c--bl" />
          <i className="cert__c cert__c--br" />
        </div>
        <p className="cert__badge">預覽示意</p>

        <header className="cert__head">
          <div className="cert__brand">
            <span className="cert__brand-mark">
              <img src={withBasePath("/assets/ftl-logo.png")} alt="" />
            </span>
            <span>
              <span className="cert__brand-en" lang="en">
                FinTech Lab
              </span>
              <span className="cert__brand-zh">國立政治大學 金融科技創新實驗室</span>
            </span>
          </div>
          <div className="cert__date">
            <span className="cert__date-k">發證日期</span>
            <span className="cert__date-v">2027 年 __ 月 __ 日</span>
            <span className="cert__date-k" lang="en">
              Date of Issue
            </span>
            <span className="cert__date-v cert__date-v--en" lang="en">
              — —, 2027
            </span>
          </div>
        </header>

        <div className="cert__main">
          <p className="cert__eye" lang="en">
            <span />
            FTL Supporter Membership · 2027
            <span />
          </p>
          <p className="cert__title">感謝狀</p>
          <p className="cert__subtitle" lang="en">
            Certificate of Appreciation
          </p>
          <p className="cert__salute">
            <span>謹致此狀</span>
            <em lang="en">This is to express our sincere appreciation to</em>
          </p>
          <p className={empty ? "cert__name is-empty" : "cert__name"} style={{ fontSize: nameSize(shown) }}>
            {shown}
          </p>
          <div className="cert__role">
            <p className="cert__role-zh">
              <span>
                {tier.name} 支持會員
              </span>
            </p>
            <p className="cert__role-en" lang="en">
              {tierEn}
            </p>
          </div>
          <div className="cert__copy">
            <p>感謝您支持國立政治大學金融科技創新實驗室（FTL）2027 年的金融科技教育與學生活動。特頒此狀，謹致謝意。</p>
            <p lang="en">
              <em>
                In sincere appreciation of your support for the 2027 fintech education and student activities of FinTech
                Lab, National Chengchi University.
              </em>
            </p>
          </div>
        </div>

        <footer className="cert__foot">
          <div className="cert__sign">
            <span className="cert__sign-line" aria-hidden="true" />
            <p className="cert__sign-name">方澤享</p>
            <p className="cert__sign-role">國立政治大學金融科技創新實驗室　社長</p>
          </div>
          <div className="cert__org">
            <p>金融科技創新實驗室</p>
            <p lang="en">
              <em>FinTech Lab, National Chengchi University</em>
            </p>
          </div>
          <img className="cert__logo" src={withBasePath("/assets/ftl-logo.png")} alt="" />
        </footer>
      </div>
    </article>
  );
}

function nameSize(name: string) {
  const length = [...name].length;
  if (length <= 6) return "2.35em";
  if (length <= 10) return "1.9em";
  if (length <= 14) return "1.5em";
  if (length <= 18) return "1.22em";
  return "1.02em";
}
