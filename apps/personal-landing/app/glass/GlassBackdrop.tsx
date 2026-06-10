// Decorative forest/floral backdrop for the /glass page.
// Provides the rich, varied scene the liquid-glass panels refract,
// plus the SVG displacement filter that warps the backdrop like real glass.

export default function GlassBackdrop() {
  return (
    <>
      {/* Liquid override applied in-document so the fragment url() resolves against the
          page (not the bundled stylesheet) and survives Turbopack. Browsers without
          url() backdrop support drop this declaration and keep the glass.css blur. */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
.glass-page .panel {
  backdrop-filter: blur(2px) saturate(1.7) url(#liquid-glass);
  -webkit-backdrop-filter: blur(2px) saturate(1.7) url(#liquid-glass);
}`,
        }}
      />

      {/* hidden: liquid-glass displacement filter referenced by backdrop-filter */}
      <svg className="glass-filter-defs" aria-hidden="true" focusable="false">
        <filter id="liquid-glass" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.014"
            numOctaves={2}
            seed={7}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={32}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {/* fixed full-viewport botanical scene */}
      <svg
        className="glass-backdrop"
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* deep forest base + vignette darkest behind center text */}
          <radialGradient id="bg-vignette" cx="50%" cy="42%" r="75%">
            <stop offset="0%" stopColor="#0a2417" />
            <stop offset="55%" stopColor="#071a10" />
            <stop offset="100%" stopColor="#04120a" />
          </radialGradient>

          <linearGradient id="leaf-emerald" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1f7a4d" />
            <stop offset="100%" stopColor="#0d3f27" />
          </linearGradient>
          <linearGradient id="leaf-sage" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5fae7e" />
            <stop offset="100%" stopColor="#2c7a52" />
          </linearGradient>
          <linearGradient id="leaf-olive" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7d9a52" />
            <stop offset="100%" stopColor="#3a5226" />
          </linearGradient>

          {/* blossom highlight pools — the bright colour that reads through glass */}
          <radialGradient id="bloom-rose" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f7b8c8" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#e07a98" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#e07a98" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bloom-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe7a8" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#f0c46a" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f0c46a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bloom-cream" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6e6" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#f3e4c4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f3e4c4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glow-mint" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8fe3b8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8fe3b8" stopOpacity="0" />
          </radialGradient>

          {/* depth-of-field softening for far layers */}
          <filter id="soft-far" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="soft-mid" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* base */}
        <rect width="1440" height="900" fill="url(#bg-vignette)" />

        {/* luminance pools spread across the frame (corners/margins) */}
        <g className="bg-sway">
          <ellipse cx="140" cy="100" rx="280" ry="240" fill="url(#glow-mint)" opacity="0.5" />
          <ellipse cx="1300" cy="120" rx="320" ry="280" fill="url(#bloom-gold)" />
          <ellipse cx="1320" cy="800" rx="340" ry="300" fill="url(#bloom-rose)" />
          <ellipse cx="120" cy="820" rx="300" ry="260" fill="url(#bloom-cream)" />
        </g>

        {/* far leaves — heavily blurred, low opacity */}
        <g filter="url(#soft-far)" opacity="0.55" className="bg-sway-slow">
          <path d="M-40 120 C 160 40 320 120 360 300 C 220 280 60 240 -40 120 Z" fill="url(#leaf-emerald)" />
          <path d="M1480 80 C 1280 20 1120 120 1080 300 C 1240 280 1400 220 1480 80 Z" fill="url(#leaf-emerald)" />
          <path d="M1500 900 C 1280 860 1140 720 1180 560 C 1340 640 1460 760 1500 900 Z" fill="url(#leaf-olive)" />
          <path d="M-60 880 C 180 840 320 700 280 540 C 120 620 10 740 -60 880 Z" fill="url(#leaf-olive)" />
        </g>

        {/* mid leaves */}
        <g filter="url(#soft-mid)" opacity="0.7" className="bg-sway">
          <path d="M120 -20 C 260 120 240 320 120 420 C 40 300 40 120 120 -20 Z" fill="url(#leaf-sage)" />
          <path d="M1320 -20 C 1180 120 1200 320 1320 420 C 1400 300 1400 120 1320 -20 Z" fill="url(#leaf-sage)" />
          <path d="M1380 920 C 1240 800 1240 600 1360 520 C 1440 640 1460 820 1380 920 Z" fill="url(#leaf-emerald)" />
          <path d="M80 940 C 220 820 220 620 100 540 C 20 660 0 840 80 940 Z" fill="url(#leaf-emerald)" />
        </g>

        {/* near blossom accents — small, bright, in the margins */}
        <g opacity="0.9" className="bg-sway">
          <circle cx="250" cy="200" r="46" fill="url(#bloom-rose)" />
          <circle cx="1230" cy="240" r="40" fill="url(#bloom-gold)" />
          <circle cx="1250" cy="690" r="52" fill="url(#bloom-cream)" />
          <circle cx="210" cy="700" r="38" fill="url(#bloom-rose)" />
        </g>
      </svg>
    </>
  );
}
