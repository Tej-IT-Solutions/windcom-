import React, { useEffect, useRef, useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  ArrowRight,
  Send,
  Building2,
  Layers,
  Award,
} from 'lucide-react';

/* ─────────────────────────────────────────────────────────────
   Paper Flow Background – abstract document / stationery stream
   NOTE: the animated paper sheets + network lines are now clipped
   to roughly the left-column width (lg:right-[42%]) so they never
   render behind the right-hand "Our Portfolio" card. The soft
   base gradient + ambient glows stay full-width since they're just
   colour, not distracting motion.
───────────────────────────────────────────────────────────── */
interface PaperFlowBackgroundProps {
  /** Vertical drift (px) applied to the paper layer as the page scrolls, for a parallax depth effect. */
  scrollOffset?: number;
}

const PaperFlowBackground: React.FC<PaperFlowBackgroundProps> = ({ scrollOffset = 0 }) => {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Soft base — full width, purely a colour wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-stone-100/90" />

      {/* Ambient glows — full width, subtle enough not to compete with the card */}
      <div className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-red-600/[0.035] blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-stone-400/[0.05] blur-3xl" />

      {/* Animated paper layers + network lines — CLIPPED to the left column only.
          scrollOffset drifts this whole layer at a slower rate than the page scroll,
          giving it depth (classic parallax) without affecting the clip bounds. */}
      <div
        className="absolute inset-y-0 left-0 right-0 lg:right-[42%] overflow-hidden paper-flow-stage"
        style={{ transform: `translateY(${scrollOffset}px)`, transition: 'transform 0.05s linear' }}
      >
        {/* Sheet 1 */}
        <div className="paper-sheet paper-1">
          <div className="paper-inner">
            <div className="paper-line w-3/4" />
            <div className="paper-line w-full" />
            <div className="paper-line w-5/6" />
            <div className="paper-line w-2/3" />
            <div className="paper-accent" />
          </div>
        </div>

        {/* Sheet 2 */}
        <div className="paper-sheet paper-2">
          <div className="paper-inner">
            <div className="paper-line w-full" />
            <div className="paper-line w-4/5" />
            <div className="paper-line w-3/4" />
            <div className="paper-line w-full" />
            <div className="paper-line w-1/2" />
          </div>
        </div>

        {/* Sheet 3 – journal-like */}
        <div className="paper-sheet paper-3">
          <div className="paper-inner paper-journal">
            <div className="paper-spine" />
            <div className="paper-line w-3/4 ml-3" />
            <div className="paper-line w-full ml-3" />
            <div className="paper-line w-5/6 ml-3" />
            <div className="paper-line w-2/3 ml-3" />
          </div>
        </div>

        {/* Sheet 4 */}
        <div className="paper-sheet paper-4">
          <div className="paper-inner">
            <div className="paper-line w-full" />
            <div className="paper-line w-3/4" />
            <div className="paper-line w-5/6" />
            <div className="paper-accent" />
          </div>
        </div>

        {/* Sheet 5 – smaller floating */}
        <div className="paper-sheet paper-5">
          <div className="paper-inner">
            <div className="paper-line w-full" />
            <div className="paper-line w-2/3" />
            <div className="paper-line w-4/5" />
          </div>
        </div>

        {/* Sheet 6 */}
        <div className="paper-sheet paper-6">
          <div className="paper-inner">
            <div className="paper-line w-3/4" />
            <div className="paper-line w-full" />
            <div className="paper-line w-1/2" />
          </div>
        </div>

        {/* Thin network lines (distribution feel) */}
        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a8a29e" stopOpacity="0" />
              <stop offset="40%" stopColor="#a8a29e" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#a8a29e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="network-path"
            d="M60% 20% Q75% 40% 85% 55%"
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="1"
          />
          <path
            className="network-path delay-1"
            d="M55% 70% Q70% 55% 90% 45%"
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="1"
          />
          <path
            className="network-path delay-2"
            d="M65% 30% Q80% 60% 75% 80%"
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="1"
          />
          {/* Soft nodes */}
          <circle className="network-node" cx="85%" cy="55%" r="2.5" fill="#dc2626" fillOpacity="0.45" />
          <circle className="network-node delay-1" cx="90%" cy="45%" r="2" fill="#78716c" fillOpacity="0.4" />
          <circle className="network-node delay-2" cx="75%" cy="80%" r="2.2" fill="#78716c" fillOpacity="0.35" />
        </svg>
      </div>

      {/* Strong left vignette so text stays crystal clear */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent lg:via-white/40 lg:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-white/20" />

      {/* Keyframes & styles */}
      <style>{`
        .paper-flow-stage {
          perspective: 1200px;
          transform-style: preserve-3d;
        }

        .paper-sheet {
          position: absolute;
          border-radius: 6px;
          background: #fafaf9;
          border: 1px solid #e7e5e4;
          box-shadow:
            0 4px 20px rgba(120, 113, 108, 0.08),
            0 1px 3px rgba(120, 113, 108, 0.06);
          transform-style: preserve-3d;
          will-change: transform;
        }

        .paper-inner {
          padding: 14px 16px;
          height: 100%;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .paper-line {
          height: 3px;
          border-radius: 2px;
          background: #e7e5e4;
        }

        .paper-accent {
          width: 40%;
          height: 3px;
          border-radius: 2px;
          background: #dc2626;
          opacity: 0.35;
          margin-top: 4px;
        }

        .paper-journal {
          position: relative;
          padding-left: 22px;
        }

        .paper-spine {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 8px;
          background: linear-gradient(to right, #d6d3d1, #e7e5e4);
          border-radius: 4px 0 0 4px;
        }

        /* Individual sheet positions & animations – now positioned
           relative to the clipped left-column stage, biased toward
           its right edge (i.e. just behind the hero copy, never
           reaching the portfolio card). */
        .paper-1 {
          width: 140px;
          height: 180px;
          top: 12%;
          right: 6%;
          transform: rotate(-12deg) rotateY(18deg) translateZ(20px);
          animation: paperDrift1 22s ease-in-out infinite;
        }

        .paper-2 {
          width: 120px;
          height: 155px;
          top: 38%;
          right: -4%;
          transform: rotate(8deg) rotateY(-12deg) translateZ(40px);
          animation: paperDrift2 26s ease-in-out infinite;
        }

        .paper-3 {
          width: 130px;
          height: 170px;
          top: 55%;
          right: 10%;
          transform: rotate(-6deg) rotateY(10deg) translateZ(10px);
          animation: paperDrift3 24s ease-in-out infinite;
        }

        .paper-4 {
          width: 110px;
          height: 140px;
          top: 22%;
          right: 22%;
          opacity: 0.85;
          transform: rotate(14deg) rotateY(-8deg) translateZ(60px);
          animation: paperDrift4 20s ease-in-out infinite;
        }

        .paper-5 {
          width: 95px;
          height: 120px;
          top: 68%;
          right: 2%;
          opacity: 0.75;
          transform: rotate(-18deg) rotateY(15deg) translateZ(30px);
          animation: paperDrift5 28s ease-in-out infinite;
        }

        .paper-6 {
          width: 100px;
          height: 130px;
          top: 8%;
          right: 18%;
          opacity: 0.7;
          transform: rotate(5deg) rotateY(-20deg) translateZ(50px);
          animation: paperDrift6 23s ease-in-out infinite;
        }

        @keyframes paperDrift1 {
          0%, 100% { transform: rotate(-12deg) rotateY(18deg) translateZ(20px) translateY(0); }
          50%      { transform: rotate(-9deg) rotateY(14deg) translateZ(35px) translateY(-14px); }
        }
        @keyframes paperDrift2 {
          0%, 100% { transform: rotate(8deg) rotateY(-12deg) translateZ(40px) translateY(0); }
          50%      { transform: rotate(11deg) rotateY(-8deg) translateZ(55px) translateY(12px); }
        }
        @keyframes paperDrift3 {
          0%, 100% { transform: rotate(-6deg) rotateY(10deg) translateZ(10px) translateY(0); }
          50%      { transform: rotate(-3deg) rotateY(6deg) translateZ(25px) translateY(-10px); }
        }
        @keyframes paperDrift4 {
          0%, 100% { transform: rotate(14deg) rotateY(-8deg) translateZ(60px) translateY(0); }
          50%      { transform: rotate(10deg) rotateY(-4deg) translateZ(40px) translateY(8px); }
        }
        @keyframes paperDrift5 {
          0%, 100% { transform: rotate(-18deg) rotateY(15deg) translateZ(30px) translateY(0); }
          50%      { transform: rotate(-14deg) rotateY(10deg) translateZ(45px) translateY(-8px); }
        }
        @keyframes paperDrift6 {
          0%, 100% { transform: rotate(5deg) rotateY(-20deg) translateZ(50px) translateY(0); }
          50%      { transform: rotate(8deg) rotateY(-15deg) translateZ(65px) translateY(10px); }
        }

        .network-path {
          stroke-dasharray: 8 12;
          animation: dashMove 18s linear infinite;
        }
        .network-path.delay-1 { animation-delay: -6s; }
        .network-path.delay-2 { animation-delay: -12s; }

        @keyframes dashMove {
          to { stroke-dashoffset: -120; }
        }

        .network-node {
          animation: nodePulse 4s ease-in-out infinite;
        }
        .network-node.delay-1 { animation-delay: 1.2s; }
        .network-node.delay-2 { animation-delay: 2.4s; }

        @keyframes nodePulse {
          0%, 100% { opacity: 0.35; r: 2; }
          50%      { opacity: 0.7; r: 3; }
        }

        @media (prefers-reduced-motion: reduce) {
          .paper-sheet,
          .network-path,
          .network-node {
            animation: none !important;
          }
        }

        @media (max-width: 1023px) {
          .paper-1, .paper-2, .paper-3, .paper-4, .paper-5, .paper-6 {
            opacity: 0.35;
          }
        }
      `}</style>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   HeroSection
───────────────────────────────────────────────────────────── */
export const HeroSection: React.FC = () => {
  const { setCurrentRoute, openCorporateEnquiry } = useNavigation();

  /* ── Scroll parallax for the paper-flow background ──
     Tracks window scroll and drifts the paper layer at ~12% of scroll
     speed. rAF-throttled so it stays cheap on scroll. */
  const [scrollOffset, setScrollOffset] = useState(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        setScrollOffset(window.scrollY * 0.12);
        tickingRef.current = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Cursor tilt for the "Our Portfolio" card ──
     Small perspective rotation that follows the mouse within the card,
     capped to a subtle max angle so it reads as premium, not gimmicky. */
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const MAX_TILT_DEG = 7;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0 → 1
    const py = (e.clientY - rect.top) / rect.height; // 0 → 1
    const ry = (px - 0.5) * 2 * MAX_TILT_DEG; // rotateY driven by horizontal position
    const rx = (0.5 - py) * 2 * MAX_TILT_DEG; // rotateX driven by vertical position
    setTilt({ rx, ry });
  };

  const handleCardMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const portfolioDomains = [
    {
      title: 'Business Stationery',
      desc: 'Professional filing, organization and document presentation solutions',
    },
    {
      title: 'Journals & Organizers',
      desc: 'Executive writing, planning and professional stationery collections',
    },
    {
      title: 'Art & Creative Materials',
      desc: 'Professional papers and creative media for artists and institutions',
    },
    {
      title: 'Office & Record Solutions',
      desc: 'Commercial records, office essentials and business documentation',
    },
  ];

  return (
    <section
      className="relative overflow-hidden bg-white border-b border-stone-200"
      id="hero-section"
    >
      {/* Animated paper-flow background – sits fully behind content, clipped to the left column */}
      <PaperFlowBackground scrollOffset={scrollOffset} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        {/* Top positioning pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-semibold tracking-wide mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-red-400 font-bold uppercase">
            Your Business Partner
          </span>
          <span className="text-stone-400">|</span>
          <span className="text-stone-200">Windcom Distributions Pvt. Ltd.</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Corporate value proposition */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.12]">
              Building Better Business Supply Through{' '}
              <span className="text-red-600 underline decoration-red-200 decoration-4 underline-offset-8">
                Trusted Product Distribution
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal max-w-2xl">
              Windcom Distributions connects businesses, institutions and
              professional buyers with carefully curated stationery, office,
              journal and creative product portfolios through dependable B2B
              distribution and sourcing.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => setCurrentRoute('products')}
                className="px-7 py-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm transition-all shadow-md flex items-center gap-2.5 group"
                id="hero-explore-portfolio-btn"
              >
                <span>Explore Our Portfolio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-red-400" />
              </button>

              <button
                onClick={() => openCorporateEnquiry()}
                className="px-6 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-all shadow-md shadow-red-600/20 flex items-center gap-2"
                id="hero-partner-btn"
              >
                <Send className="w-4 h-4" />
                <span>Partner With Windcom</span>
              </button>

              <button
                onClick={() => setCurrentRoute('about')}
                className="px-5 py-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-sm transition-colors border border-stone-300"
              >
                <span>About Windcom</span>
              </button>
            </div>

            {/* Credibility indicators */}
            <div className="pt-8 border-t border-stone-200/80 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
                  <Building2 className="w-4 h-4 text-red-600" />
                  <span>B2B Distribution</span>
                </div>
                <p className="text-[11px] text-stone-500">
                  Structured supply for business requirements
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
                  <Layers className="w-4 h-4 text-red-600" />
                  <span>Multi-Category Portfolio</span>
                </div>
                <p className="text-[11px] text-stone-500">
                  Multiple product domains through one partner
                </p>
              </div>
              <div className="space-y-1 col-span-2 sm:col-span-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
                  <Award className="w-4 h-4 text-red-600" />
                  <span>Corporate & Institutional</span>
                </div>
                <p className="text-[11px] text-stone-500">
                  Solutions for professional procurement
                </p>
              </div>
            </div>
          </div>

          {/* Right: Corporate portfolio pillars */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden bg-stone-900 border border-stone-800 shadow-2xl p-6 sm:p-8 text-white space-y-6">
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-red-400 block">
                      Our Portfolio
                    </span>
                    <span className="text-sm font-bold text-stone-200">
                      A Broad Product Ecosystem
                    </span>
                  </div>
                  <span className="text-xs font-semibold bg-stone-800 px-2.5 py-1 rounded-md text-stone-300">
                    Corporate Portfolio
                  </span>
                </div>

                <div className="space-y-3">
                  {portfolioDomains.map((domain, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-stone-800/60 border border-stone-700/60 hover:border-red-500/50 transition-colors group"
                    >
                      <div className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                        {domain.title}
                      </div>
                      <div className="text-[11px] text-stone-400 mt-0.5 leading-snug">
                        {domain.desc}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-stone-400">
                  <span>Four integrated domains. One business partner.</span>
                  <button
                    onClick={() => setCurrentRoute('solutions')}
                    className="text-red-400 hover:text-red-300 font-bold flex items-center gap-1 text-xs"
                  >
                    <span>View Portfolio</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-stone-200 hidden sm:flex items-center gap-3 text-xs max-w-xs">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-stone-900">
                    Business-First Partnership
                  </div>
                  <div className="text-[11px] text-stone-500">
                    Focused on corporate & institutional requirements
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};