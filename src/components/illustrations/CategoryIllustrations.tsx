interface CategoryIllustrationProps {
  categoryId: string;
}

export function CategoryIllustration({ categoryId }: CategoryIllustrationProps) {
  switch (categoryId) {
    case "business-website":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="34" y="22" width="172" height="90" rx="10" fill="#FFFFFF" stroke="#DCE6F5" />
          <rect x="34" y="22" width="172" height="16" rx="10" fill="#14213D" />
          <rect x="34" y="30" width="172" height="8" fill="#14213D" />
          <circle cx="48" cy="30" r="2.5" fill="#93C5FD" />
          <circle cx="57" cy="30" r="2.5" fill="#DBEAFE" />
          <rect x="48" y="48" width="84" height="8" rx="4" fill="#14213D" />
          <rect x="48" y="61" width="96" height="4.5" rx="2.25" fill="#94A3B8" />
          <rect x="48" y="70" width="76" height="4.5" rx="2.25" fill="#CBD5E1" />
          <rect x="48" y="84" width="44" height="14" rx="7" fill="#2563EB" />
          <rect x="152" y="48" width="40" height="50" rx="8" fill="#DBEAFE" />
          <rect x="160" y="58" width="24" height="30" rx="3" fill="#2563EB" opacity="0.25" />
          <rect x="165" y="63" width="6" height="6" rx="1.5" fill="#2563EB" />
          <rect x="174" y="63" width="6" height="6" rx="1.5" fill="#2563EB" />
          <rect x="165" y="73" width="6" height="6" rx="1.5" fill="#2563EB" />
          <rect x="174" y="73" width="6" height="6" rx="1.5" fill="#2563EB" />
        </svg>
      );

    case "ecommerce-website":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="30" y="20" width="160" height="92" rx="10" fill="#FFFFFF" stroke="#DCE6F5" />
          <rect x="44" y="32" width="132" height="10" rx="5" fill="#F1F5F9" />
          <rect x="44" y="50" width="38" height="46" rx="7" fill="#DBEAFE" />
          <rect x="91" y="50" width="38" height="46" rx="7" fill="#EFF6FF" stroke="#BFDBFE" />
          <rect x="138" y="50" width="38" height="46" rx="7" fill="#FEF3C7" />
          <rect x="51" y="82" width="24" height="7" rx="3.5" fill="#2563EB" />
          <rect x="98" y="82" width="24" height="7" rx="3.5" fill="#14213D" />
          <rect x="145" y="82" width="24" height="7" rx="3.5" fill="#D97706" />
          <circle cx="192" cy="84" r="22" fill="#2563EB" />
          <path
            d="M182 77H186L189 89H199L201.5 81H187.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="190" cy="94" r="2" fill="#FFFFFF" />
          <circle cx="198" cy="94" r="2" fill="#FFFFFF" />
        </svg>
      );

    case "portfolio-website":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="34" y="20" width="172" height="92" rx="10" fill="#FFFFFF" stroke="#DCE6F5" />
          <rect x="48" y="34" width="66" height="62" rx="8" fill="#14213D" />
          <circle cx="66" cy="54" r="8" fill="#60A5FA" />
          <path d="M52 88L68 70L82 81L96 66L110 88H52Z" fill="#2563EB" />
          <rect x="126" y="34" width="66" height="28" rx="7" fill="#DBEAFE" />
          <rect x="136" y="43" width="34" height="4.5" rx="2.25" fill="#14213D" opacity="0.7" />
          <rect x="136" y="51" width="24" height="3.5" rx="1.75" fill="#64748B" />
          <rect x="126" y="68" width="30" height="28" rx="7" fill="#DCFCE7" />
          <rect x="162" y="68" width="30" height="28" rx="7" fill="#FEF3C7" />
          <circle cx="141" cy="82" r="6" fill="#16A34A" opacity="0.75" />
          <rect x="171" y="76" width="12" height="12" rx="3" fill="#D97706" opacity="0.75" />
        </svg>
      );

    case "personal-website":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="40" y="20" width="160" height="92" rx="10" fill="#FFFFFF" stroke="#DCE6F5" />
          <circle cx="88" cy="64" r="24" fill="#DBEAFE" />
          <circle cx="88" cy="57" r="9" fill="#2563EB" />
          <path d="M72 80C75 71 101 71 104 80" fill="#14213D" />
          <rect x="126" y="44" width="56" height="8" rx="4" fill="#14213D" />
          <rect x="126" y="57" width="44" height="4.5" rx="2.25" fill="#64748B" />
          <rect x="126" y="66" width="52" height="4.5" rx="2.25" fill="#CBD5E1" />
          <rect x="126" y="78" width="38" height="13" rx="6.5" fill="#2563EB" />
          <circle cx="182" cy="34" r="7" fill="#DCFCE7" />
          <path d="M179 34L181 36L185.5 31.5" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "school-college-website":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="34" y="22" width="172" height="90" rx="10" fill="#FFFFFF" stroke="#DCE6F5" />
          <path d="M120 34L154 48L120 62L86 48L120 34Z" fill="#14213D" />
          <path d="M100 54V66C100 71 140 71 140 66V54L120 62L100 54Z" fill="#2563EB" />
          <line x1="154" y1="48" x2="154" y2="68" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="154" cy="70" r="3" fill="#D97706" />
          <rect x="52" y="80" width="40" height="18" rx="6" fill="#EFF6FF" />
          <rect x="100" y="80" width="40" height="18" rx="6" fill="#DBEAFE" />
          <rect x="148" y="80" width="40" height="18" rx="6" fill="#EFF6FF" />
          <rect x="60" y="87" width="24" height="4" rx="2" fill="#2563EB" />
          <rect x="108" y="87" width="24" height="4" rx="2" fill="#14213D" />
          <rect x="156" y="87" width="24" height="4" rx="2" fill="#2563EB" />
        </svg>
      );

    case "custom-website":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="36" y="24" width="168" height="84" rx="10" fill="#FFFFFF" stroke="#DCE6F5" strokeDasharray="5 4" />
          <rect x="52" y="38" width="60" height="24" rx="6" fill="#DBEAFE" />
          <rect x="122" y="38" width="66" height="56" rx="8" fill="#14213D" />
          <rect x="52" y="70" width="60" height="24" rx="6" fill="#FEF3C7" />
          <circle cx="155" cy="66" r="14" fill="#2563EB" />
          <path d="M155 59V73M148 66H162" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="62" y="47" width="38" height="6" rx="3" fill="#2563EB" />
          <rect x="62" y="79" width="30" height="6" rx="3" fill="#D97706" />
        </svg>
      );

    case "business-app":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="86" y="14" width="68" height="102" rx="14" fill="#14213D" />
          <rect x="92" y="20" width="56" height="90" rx="9" fill="#FFFFFF" />
          <rect x="100" y="32" width="40" height="22" rx="6" fill="#2563EB" />
          <rect x="100" y="60" width="40" height="10" rx="4" fill="#EFF6FF" />
          <rect x="100" y="74" width="40" height="10" rx="4" fill="#EFF6FF" />
          <rect x="100" y="88" width="24" height="12" rx="5" fill="#14213D" />
          <rect x="34" y="48" width="44" height="32" rx="8" fill="#FFFFFF" stroke="#DCE6F5" />
          <rect x="42" y="57" width="28" height="4" rx="2" fill="#2563EB" />
          <rect x="42" y="66" width="20" height="4" rx="2" fill="#CBD5E1" />
          <circle cx="178" cy="54" r="16" fill="#DCFCE7" />
          <path d="M172 54L176 58L185 49" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case "shopping-app":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="84" y="14" width="72" height="102" rx="14" fill="#14213D" />
          <rect x="90" y="20" width="60" height="90" rx="9" fill="#FFFFFF" />
          <rect x="98" y="30" width="20" height="24" rx="5" fill="#DBEAFE" />
          <rect x="122" y="30" width="20" height="24" rx="5" fill="#FEF3C7" />
          <rect x="98" y="58" width="20" height="24" rx="5" fill="#DCFCE7" />
          <rect x="122" y="58" width="20" height="24" rx="5" fill="#EFF6FF" />
          <rect x="98" y="88" width="44" height="14" rx="7" fill="#2563EB" />
          <rect x="166" y="42" width="38" height="44" rx="8" fill="#FFFFFF" stroke="#DCE6F5" />
          <path d="M177 54V50C177 46 193 46 193 50V54" stroke="#2563EB" strokeWidth="2" />
          <rect x="174" y="54" width="22" height="22" rx="4" fill="#2563EB" />
        </svg>
      );

    case "education-app":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="84" y="14" width="72" height="102" rx="14" fill="#14213D" />
          <rect x="90" y="20" width="60" height="90" rx="9" fill="#FFFFFF" />
          <rect x="98" y="32" width="44" height="26" rx="6" fill="#DBEAFE" />
          <path d="M116 40L128 45L116 50V40Z" fill="#2563EB" />
          <rect x="98" y="66" width="44" height="6" rx="3" fill="#14213D" opacity="0.8" />
          <rect x="98" y="77" width="32" height="4" rx="2" fill="#94A3B8" />
          <rect x="98" y="90" width="44" height="7" rx="3.5" fill="#E2E8F0" />
          <rect x="98" y="90" width="30" height="7" rx="3.5" fill="#16A34A" />
          <rect x="34" y="38" width="42" height="32" rx="8" fill="#FEF3C7" />
          <rect x="42" y="47" width="26" height="4" rx="2" fill="#D97706" />
          <rect x="42" y="55" width="18" height="4" rx="2" fill="#F59E0B" />
        </svg>
      );

    case "booking-app":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="84" y="14" width="72" height="102" rx="14" fill="#14213D" />
          <rect x="90" y="20" width="60" height="90" rx="9" fill="#FFFFFF" />
          <rect x="98" y="32" width="44" height="14" rx="4" fill="#2563EB" />
          <rect x="98" y="52" width="12" height="12" rx="3" fill="#EFF6FF" />
          <rect x="114" y="52" width="12" height="12" rx="3" fill="#2563EB" />
          <rect x="130" y="52" width="12" height="12" rx="3" fill="#EFF6FF" />
          <rect x="98" y="68" width="12" height="12" rx="3" fill="#EFF6FF" />
          <rect x="114" y="68" width="12" height="12" rx="3" fill="#DCFCE7" />
          <rect x="130" y="68" width="12" height="12" rx="3" fill="#EFF6FF" />
          <rect x="98" y="88" width="44" height="14" rx="7" fill="#14213D" />
          <circle cx="182" cy="70" r="18" fill="#FFFFFF" stroke="#DCE6F5" />
          <path d="M182 61V70L188 74" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "delivery-app":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="84" y="14" width="72" height="102" rx="14" fill="#14213D" />
          <rect x="90" y="20" width="60" height="90" rx="9" fill="#DBEAFE" />
          <path
            d="M98 76C108 62 126 62 140 42"
            stroke="#2563EB"
            strokeWidth="3"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <circle cx="100" cy="76" r="5" fill="#14213D" />
          <circle cx="140" cy="42" r="6" fill="#2563EB" />
          <rect x="96" y="86" width="48" height="18" rx="6" fill="#FFFFFF" />
          <rect x="102" y="93" width="28" height="4.5" rx="2.25" fill="#16A34A" />
          <rect x="30" y="54" width="46" height="32" rx="8" fill="#FFFFFF" stroke="#DCE6F5" />
          <rect x="38" y="62" width="18" height="16" rx="3" fill="#FEF3C7" />
          <rect x="60" y="66" width="10" height="4" rx="2" fill="#2563EB" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full" aria-hidden="true">
          <rect width="240" height="130" rx="16" fill="#F0F5FF" />
          <rect x="84" y="14" width="72" height="102" rx="14" fill="#14213D" />
          <rect x="90" y="20" width="60" height="90" rx="9" fill="#FFFFFF" />
          <circle cx="120" cy="54" r="18" fill="#DBEAFE" />
          <path d="M120 46V62M112 54H128" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <rect x="100" y="82" width="40" height="6" rx="3" fill="#14213D" opacity="0.8" />
          <rect x="106" y="93" width="28" height="5" rx="2.5" fill="#94A3B8" />
          <circle cx="58" cy="48" r="12" fill="#FEF3C7" />
          <circle cx="182" cy="82" r="12" fill="#DCFCE7" />
        </svg>
      );
  }
}
