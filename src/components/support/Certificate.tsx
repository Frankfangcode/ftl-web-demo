import type { Tier } from "@/components/support/data";

type CertificateProps = {
  tier: Tier;
  holder: string;
};

export function Certificate({ tier, holder }: CertificateProps) {
  const name = holder.trim() || "○○○";
  const nameSize = name.length > 12 ? 14 : 16;
  const label = `${name}的${tier.name}感謝狀設計示意，非正式文件`;

  return (
    <svg className="sp-cert__svg" viewBox="0 0 640 460" role="img" aria-label={label}>
      <rect width="640" height="460" rx="18" fill="#FFFFFF" />
      <rect x="14" y="14" width="612" height="432" rx="10" fill="none" stroke="#08256B" strokeWidth="2" />
      <rect x="24" y="24" width="592" height="412" rx="6" fill="none" stroke="#FFC64A" strokeWidth="1.25" />
      <rect x="40" y="44" width="5" height="372" rx="2" fill="#0866FF" />
      <text x="348" y="78" textAnchor="middle" fill="#0866FF" fontFamily="Inter, sans-serif" fontSize="12" letterSpacing="3.2">
        NCCU FINTECH INNOVATION LAB
      </text>
      <text x="348" y="132" textAnchor="middle" fill="#08256B" fontFamily="Noto Sans TC, sans-serif" fontSize="40" fontWeight="700" letterSpacing="16">
        感謝狀
      </text>
      <text x="348" y="168" textAnchor="middle" fill="#0866FF" fontFamily="Noto Sans TC, sans-serif" fontSize="13" fontWeight="500">
        {`2027 支持會員 · ${tier.name}`}
      </text>
      <text x="348" y="214" textAnchor="middle" fill="#08256B" fontFamily="Noto Sans TC, sans-serif" fontSize={nameSize}>
        {`茲感謝　${name}　先生／女士（貴公司）`}
      </text>
      <text x="348" y="246" textAnchor="middle" fill="#08256B" fontFamily="Noto Sans TC, sans-serif" fontSize="16">
        {`成為政大金融科技創新實驗室 2027 ${tier.name}支持會員`}
      </text>
      <text x="348" y="278" textAnchor="middle" fill="#08256B" fontFamily="Noto Sans TC, sans-serif" fontSize="16">
        支持金融科技教育與學生實作，特此致謝
      </text>
      <line x1="96" y1="348" x2="292" y2="348" stroke="#08256B" strokeWidth="1" />
      <text x="194" y="372" textAnchor="middle" fill="#08256B" fontFamily="Noto Sans TC, sans-serif" fontSize="13">
        政大金融科技創新實驗室 社長
      </text>
      <text x="194" y="396" textAnchor="middle" fill="#3E4F70" fontFamily="Noto Sans TC, sans-serif" fontSize="12">
        中華民國　年　月　日
      </text>
      <g transform="translate(500 348)">
        <circle r="72" fill={tier.seal} opacity="0.2" />
        <circle r="64" fill="none" stroke={tier.sealDeep} strokeWidth="3" />
        <circle r="46" fill="none" stroke={tier.sealDeep} strokeWidth="1.25" />
        <text textAnchor="middle" y="-4" fill={tier.sealDeep} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700">
          FTL
        </text>
        <text textAnchor="middle" y="18" fill={tier.sealDeep} fontFamily="Noto Sans TC, sans-serif" fontSize="14" fontWeight="700">
          {tier.name}
        </text>
        <text textAnchor="middle" y="38" fill={tier.sealDeep} fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="1.5">
          2027
        </text>
      </g>
    </svg>
  );
}
