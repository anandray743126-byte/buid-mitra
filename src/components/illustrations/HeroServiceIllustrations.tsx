export function WebsiteHeroIllustration() {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[380px]"
      role="img"
      aria-label="Illustration of a clean, modern business website on desktop and tablet"
    >
      {/* Soft backdrop blob */}
      <rect x="18" y="18" width="384" height="224" rx="28" fill="#EFF6FF" />
      <circle cx="358" cy="58" r="32" fill="#DBEAFE" opacity="0.85" />
      <circle cx="56" cy="208" r="24" fill="#DBEAFE" opacity="0.7" />

      {/* Main Browser Window */}
      <g filter="url(#webShadow)">
        <rect x="44" y="42" width="290" height="184" rx="16" fill="#FFFFFF" />
        <rect
          x="44"
          y="42"
          width="290"
          height="184"
          rx="16"
          stroke="#DCE6F5"
          strokeWidth="1.5"
        />
      </g>

      {/* Browser top bar */}
      <path
        d="M44 58C44 49.1634 51.1634 42 60 42H318C326.837 42 334 49.1634 334 58V72H44V58Z"
        fill="#F8FAFC"
      />
      <line x1="44" y1="72" x2="334" y2="72" stroke="#E2E8F0" strokeWidth="1.2" />
      <circle cx="62" cy="57" r="4" fill="#F87171" />
      <circle cx="76" cy="57" r="4" fill="#FBBF24" />
      <circle cx="90" cy="57" r="4" fill="#34D399" />
      <rect x="108" y="51" width="150" height="12" rx="6" fill="#E6EEF9" />
      <rect x="118" y="55" width="64" height="4" rx="2" fill="#94A3B8" />

      {/* Website Header inside browser */}
      <rect x="64" y="88" width="44" height="8" rx="4" fill="#14213D" />
      <rect x="220" y="90" width="24" height="4" rx="2" fill="#CBD5E1" />
      <rect x="252" y="90" width="24" height="4" rx="2" fill="#CBD5E1" />
      <rect x="284" y="86" width="32" height="12" rx="6" fill="#2563EB" />

      {/* Hero banner inside browser */}
      <rect x="64" y="109" width="146" height="62" rx="10" fill="#F5F8FC" />
      <rect x="76" y="121" width="96" height="8" rx="4" fill="#14213D" />
      <rect x="76" y="134" width="118" height="5" rx="2.5" fill="#94A3B8" />
      <rect x="76" y="143" width="84" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="76" y="154" width="52" height="10" rx="5" fill="#2563EB" />

      {/* Right visual card inside browser */}
      <rect x="222" y="109" width="94" height="62" rx="10" fill="#DBEAFE" />
      <circle cx="253" cy="133" r="11" fill="#2563EB" opacity="0.22" />
      <circle cx="253" cy="133" r="6" fill="#2563EB" />
      <path
        d="M232 162L252 145L268 156L284 139L306 162H232Z"
        fill="#60A5FA"
      />
      <rect x="222" y="158" width="94" height="13" rx="4" fill="#1D4ED8" opacity="0.16" />

      {/* Three feature cards inside browser */}
      <rect x="64" y="182" width="78" height="32" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
      <rect x="72" y="191" width="14" height="14" rx="4" fill="#DBEAFE" />
      <rect x="92" y="193" width="38" height="4" rx="2" fill="#14213D" opacity="0.7" />
      <rect x="92" y="200" width="28" height="3.5" rx="1.75" fill="#94A3B8" />

      <rect x="150" y="182" width="78" height="32" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
      <rect x="158" y="191" width="14" height="14" rx="4" fill="#DCFCE7" />
      <rect x="178" y="193" width="38" height="4" rx="2" fill="#14213D" opacity="0.7" />
      <rect x="178" y="200" width="24" height="3.5" rx="1.75" fill="#94A3B8" />

      <rect x="236" y="182" width="80" height="32" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
      <rect x="244" y="191" width="14" height="14" rx="4" fill="#FEF3C7" />
      <rect x="264" y="193" width="38" height="4" rx="2" fill="#14213D" opacity="0.7" />
      <rect x="264" y="200" width="28" height="3.5" rx="1.75" fill="#94A3B8" />

      {/* Floating mobile preview card */}
      <g filter="url(#webFloat)">
        <rect x="304" y="102" width="84" height="128" rx="16" fill="#14213D" />
        <rect x="310" y="110" width="72" height="112" rx="11" fill="#FFFFFF" />
        <rect x="333" y="114" width="26" height="3.5" rx="1.75" fill="#CBD5E1" />
        <rect x="318" y="125" width="56" height="32" rx="6" fill="#2563EB" />
        <rect x="325" y="133" width="34" height="5" rx="2.5" fill="#FFFFFF" />
        <rect x="325" y="142" width="24" height="4" rx="2" fill="#BFDBFE" />
        <rect x="318" y="164" width="56" height="18" rx="5" fill="#F5F8FC" />
        <rect x="324" y="170" width="32" height="4" rx="2" fill="#14213D" opacity="0.75" />
        <rect x="318" y="188" width="56" height="18" rx="5" fill="#F5F8FC" />
        <rect x="324" y="194" width="26" height="4" rx="2" fill="#94A3B8" />
        <rect x="328" y="213" width="36" height="3.5" rx="1.75" fill="#CBD5E1" />
      </g>

      {/* Live badge */}
      <g filter="url(#webFloat)">
        <rect x="292" y="34" width="92" height="34" rx="17" fill="#FFFFFF" />
        <circle cx="312" cy="51" r="8" fill="#DCFCE7" />
        <path
          d="M308.5 51L311 53.5L315.8 48.7"
          stroke="#16A34A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="326" y="46" width="44" height="5" rx="2.5" fill="#14213D" />
        <rect x="326" y="54" width="28" height="4" rx="2" fill="#94A3B8" />
      </g>

      <defs>
        <filter
          id="webShadow"
          x="32"
          y="36"
          width="314"
          height="208"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="6" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.078 0 0 0 0 0.129 0 0 0 0 0.239 0 0 0 0.08 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
        </filter>
        <filter
          id="webFloat"
          x="280"
          y="26"
          width="120"
          height="218"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="6" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.078 0 0 0 0 0.129 0 0 0 0 0.239 0 0 0 0.12 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
        </filter>
      </defs>
    </svg>
  );
}

export function MobileAppHeroIllustration() {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[380px]"
      role="img"
      aria-label="Illustration of a friendly mobile application with interactive cards and notifications"
    >
      {/* Soft backdrop */}
      <rect x="18" y="18" width="384" height="224" rx="28" fill="#EFF6FF" />
      <circle cx="82" cy="70" r="34" fill="#DBEAFE" opacity="0.85" />
      <circle cx="342" cy="194" r="30" fill="#DBEAFE" opacity="0.75" />

      {/* Center Smartphone */}
      <g filter="url(#appShadow)">
        <rect x="142" y="26" width="136" height="208" rx="26" fill="#14213D" />
        <rect x="150" y="34" width="120" height="192" rx="19" fill="#FFFFFF" />
      </g>

      {/* Notch */}
      <rect x="190" y="40" width="40" height="6" rx="3" fill="#E2E8F0" />

      {/* App greeting bar */}
      <circle cx="170" cy="64" r="10" fill="#DBEAFE" />
      <circle cx="170" cy="62" r="4" fill="#2563EB" />
      <path d="M163 71C165 68 175 68 177 71" fill="#2563EB" />
      <rect x="186" y="59" width="48" height="5" rx="2.5" fill="#14213D" />
      <rect x="186" y="67" width="30" height="4" rx="2" fill="#94A3B8" />
      <circle cx="252" cy="64" r="8" fill="#F5F8FC" />
      <circle cx="255" cy="60" r="2.8" fill="#EF4444" />

      {/* Highlight Banner inside app */}
      <rect x="160" y="84" width="100" height="48" rx="12" fill="#2563EB" />
      <rect x="170" y="95" width="52" height="6" rx="3" fill="#FFFFFF" />
      <rect x="170" y="105" width="38" height="4.5" rx="2.25" fill="#BFDBFE" />
      <rect x="170" y="114" width="28" height="9" rx="4.5" fill="#FFFFFF" />
      <circle cx="242" cy="108" r="11" fill="#FFFFFF" opacity="0.2" />
      <circle cx="242" cy="108" r="5" fill="#FFFFFF" opacity="0.85" />

      {/* 2x2 Quick tiles */}
      <rect x="160" y="142" width="46" height="34" rx="10" fill="#F5F8FC" />
      <rect x="170" y="150" width="12" height="10" rx="3" fill="#DBEAFE" />
      <rect x="170" y="164" width="26" height="4" rx="2" fill="#14213D" opacity="0.7" />

      <rect x="214" y="142" width="46" height="34" rx="10" fill="#F5F8FC" />
      <rect x="224" y="150" width="12" height="10" rx="3" fill="#DCFCE7" />
      <rect x="224" y="164" width="26" height="4" rx="2" fill="#14213D" opacity="0.7" />

      {/* List row */}
      <rect x="160" y="184" width="100" height="22" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
      <circle cx="173" cy="195" r="5" fill="#FEF3C7" />
      <rect x="184" y="192" width="44" height="4" rx="2" fill="#14213D" opacity="0.7" />
      <rect x="236" y="191" width="16" height="8" rx="4" fill="#2563EB" />

      {/* Bottom home indicator */}
      <rect x="190" y="216" width="40" height="3.5" rx="1.75" fill="#CBD5E1" />

      {/* Left Floating Card — Order/Booking confirmed */}
      <g filter="url(#appFloat)">
        <rect x="34" y="88" width="124" height="58" rx="14" fill="#FFFFFF" />
        <circle cx="58" cy="117" r="14" fill="#DCFCE7" />
        <path
          d="M52 117L56.2 121.2L64.5 112.8"
          stroke="#16A34A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="80" y="106" width="62" height="6" rx="3" fill="#14213D" />
        <rect x="80" y="117" width="48" height="4.5" rx="2.25" fill="#94A3B8" />
        <rect x="80" y="126" width="36" height="4" rx="2" fill="#CBD5E1" />
      </g>

      {/* Right Top Floating Card — Platforms */}
      <g filter="url(#appFloat)">
        <rect x="266" y="64" width="120" height="54" rx="14" fill="#FFFFFF" />
        <rect x="280" y="78" width="24" height="24" rx="8" fill="#EFF6FF" />
        <path
          d="M287 90L292 85L297 90M289 93H295"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="312" y="81" width="58" height="6" rx="3" fill="#14213D" />
        <rect x="312" y="92" width="44" height="4.5" rx="2.25" fill="#64748B" />
      </g>

      {/* Right Bottom Floating Card — Easy Tap */}
      <g filter="url(#appFloat)">
        <rect x="264" y="148" width="122" height="56" rx="14" fill="#FFFFFF" />
        <circle cx="288" cy="176" r="14" fill="#FEF3C7" />
        <path
          d="M288 168L290.2 173L295.5 173.4L291.4 176.8L292.7 182L288 179.2L283.3 182L284.6 176.8L280.5 173.4L285.8 173L288 168Z"
          fill="#D97706"
        />
        <rect x="310" y="167" width="60" height="6" rx="3" fill="#14213D" />
        <rect x="310" y="178" width="42" height="4.5" rx="2.25" fill="#94A3B8" />
      </g>

      {/* Small floating dots */}
      <circle cx="76" cy="178" r="8" fill="#2563EB" opacity="0.2" />
      <circle cx="100" cy="196" r="5" fill="#2563EB" opacity="0.45" />
      <circle cx="316" cy="44" r="5" fill="#60A5FA" opacity="0.6" />

      <defs>
        <filter
          id="appShadow"
          x="130"
          y="20"
          width="160"
          height="232"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="8" />
          <feGaussianBlur stdDeviation="6" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.078 0 0 0 0 0.129 0 0 0 0 0.239 0 0 0 0.14 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
        </filter>
        <filter
          id="appFloat"
          x="22"
          y="56"
          width="376"
          height="164"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="5" />
          <feGaussianBlur stdDeviation="6" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.078 0 0 0 0 0.129 0 0 0 0 0.239 0 0 0 0.1 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
        </filter>
      </defs>
    </svg>
  );
}
