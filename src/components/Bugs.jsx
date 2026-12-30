// Насекомые нарисованы в SVG: сначала описываются один раз, потом используются по имени
export function BugDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
        <radialGradient id="gCream" r="60%"><stop offset="0" stopColor="#BFD6C4" /><stop offset=".6" stopColor="#EDECC4" /><stop offset="1" stopColor="#F6EFB0" /></radialGradient>
        <radialGradient id="gRose" cx="40%" cy="40%" r="70%"><stop offset="0" stopColor="#F1D3D3" /><stop offset=".55" stopColor="#E06A7D" /><stop offset="1" stopColor="#9E4356" /></radialGradient>
        <radialGradient id="gMint" r="60%"><stop offset="0" stopColor="#E4F0B8" /><stop offset="1" stopColor="#84BE74" /></radialGradient>
        <radialGradient id="gSky" r="60%"><stop offset="0" stopColor="#F3E6EC" /><stop offset="1" stopColor="#A3BCE4" /></radialGradient>
      </defs>
      <symbol id="cicada" viewBox="0 0 120 120">
        <path d="M56 46C30 8 6 22 10 46c3 20 26 22 46 14zM64 46c26-38 50-24 46 0-3 20-26 22-46 14zM56 62C36 62 20 78 28 96c9 16 27 0 28-20zM64 62c20 0 36 16 28 34-9 16-27 0-28-20z" fill="url(#gCream)" />
        <g filter="url(#soft)" fill="#2E2F25"><circle cx="24" cy="36" r="8" /><circle cx="96" cy="36" r="8" /><circle cx="36" cy="92" r="7" /><circle cx="84" cy="92" r="7" /></g>
        <rect x="54" y="34" width="12" height="60" rx="6" fill="url(#gRose)" />
        <path d="M57 36C54 22 46 16 38 16M63 36c3-14 11-20 19-20" fill="none" stroke="#EDECC4" strokeWidth="3" strokeLinecap="round" />
      </symbol>
      <symbol id="noctua" viewBox="0 0 120 120">
        <path d="M58 44C42 12 10 16 8 34c-2 22 26 40 50 58zM62 44c16-32 48-28 50-10 2 22-26 40-50 58z" fill="url(#gRose)" />
        <g filter="url(#soft)" fill="#F6D9DA"><ellipse cx="30" cy="38" rx="10" ry="15" transform="rotate(-35 30 38)" /><ellipse cx="90" cy="38" rx="10" ry="15" transform="rotate(35 90 38)" /></g>
        <rect x="56" y="34" width="8" height="66" rx="4" fill="#A8D58A" />
        <path d="M58 36C52 16 36 10 28 18M62 36c6-20 22-26 30-18" fill="none" stroke="#A8D58A" strokeWidth="3" strokeLinecap="round" />
      </symbol>
      <symbol id="stridulus" viewBox="0 0 120 120">
        <path d="M46 50L20 40 14 24M46 66L16 66 8 76M48 82L26 94 24 110M74 50l26-10 6-16M74 66h30l8 10M72 82l22 12 2 16" fill="none" stroke="#B9CCEB" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="60" cy="70" rx="24" ry="36" fill="url(#gMint)" />
        <circle cx="60" cy="31" r="13" fill="url(#gMint)" />
        <g filter="url(#soft)" fill="#2F4A2C"><circle cx="50" cy="60" r="6" /><circle cx="71" cy="66" r="7" /><circle cx="54" cy="84" r="8" /><circle cx="68" cy="94" r="4" /></g>
        <path d="M54 21C48 6 34 4 28 10M66 21c6-15 20-17 26-11" fill="none" stroke="#E06A7D" strokeWidth="3" strokeLinecap="round" />
      </symbol>
      <symbol id="vesper" viewBox="0 0 120 120">
        <path d="M56 56C50 20 8 12 8 38c0 18 22 22 48 24zM64 56c6-36 48-44 48-18 0 18-22 22-48 24zM56 64C34 62 18 76 26 92c10 16 28 2 30-20zM64 64c22-2 38 12 30 28-10 16-28 2-30-20z" fill="url(#gSky)" />
        <g filter="url(#soft)" fill="#E06A7D"><circle cx="28" cy="36" r="7" /><circle cx="92" cy="36" r="7" /><rect x="12" y="58" width="96" height="6" /></g>
        <rect x="55" y="36" width="10" height="62" rx="5" fill="#EDECC4" />
        <path d="M57 38C52 20 40 14 32 20M63 38c5-18 17-24 25-18" fill="none" stroke="#E06A7D" strokeWidth="3" strokeLinecap="round" />
      </symbol>
    </svg>
  );
}

export function Bug({ name, size }) {
  return (
    <svg width={size} height={size} aria-hidden="true"><use href={'#' + name} /></svg>
  );
}
