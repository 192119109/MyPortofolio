"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Keyboard,
  Parallax,
  EffectCreative,
  EffectCoverflow,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-creative";
import "swiper/css/effect-coverflow";
import {
  Mail,
  Linkedin,
  Instagram,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Sparkles,
  CheckCircle2,
  Globe,
  Activity,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  X,
  User,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import type { AccentColor, PortfolioData } from "@/types/portfolio";

const ACCENT_STYLES: Record<
  AccentColor,
  {
    tabActive: string;
    tabBadge: string;
    rolePill: string;
    checkIcon: string;
    dot: string;
  }
> = {
  blue: {
    tabActive: "bg-blue-600/15 border-blue-500/40 text-white shadow-lg",
    tabBadge: "text-blue-400",
    rolePill: "bg-blue-500/20 text-blue-300 border-blue-500/20",
    checkIcon: "text-blue-400",
    dot: "bg-blue-400",
  },
  indigo: {
    tabActive: "bg-indigo-600/15 border-indigo-500/40 text-white shadow-lg",
    tabBadge: "text-indigo-400",
    rolePill: "bg-indigo-500/20 text-indigo-300 border-indigo-500/20",
    checkIcon: "text-indigo-400",
    dot: "bg-indigo-400",
  },
  rose: {
    tabActive: "bg-rose-600/15 border-rose-500/40 text-white shadow-lg",
    tabBadge: "text-rose-400",
    rolePill: "bg-rose-500/20 text-rose-300 border-rose-500/20",
    checkIcon: "text-rose-400",
    dot: "bg-rose-400",
  },
  emerald: {
    tabActive: "bg-emerald-600/15 border-emerald-500/40 text-white shadow-lg",
    tabBadge: "text-emerald-400",
    rolePill: "bg-emerald-500/20 text-emerald-300 border-emerald-500/20",
    checkIcon: "text-emerald-400",
    dot: "bg-emerald-400",
  },
  purple: {
    tabActive: "bg-purple-600/15 border-purple-500/40 text-white shadow-lg",
    tabBadge: "text-purple-400",
    rolePill: "bg-purple-500/20 text-purple-300 border-purple-500/20",
    checkIcon: "text-purple-400",
    dot: "bg-purple-400",
  },
  amber: {
    tabActive: "bg-amber-600/15 border-amber-500/40 text-white shadow-lg",
    tabBadge: "text-amber-400",
    rolePill: "bg-amber-500/20 text-amber-300 border-amber-500/20",
    checkIcon: "text-amber-400",
    dot: "bg-amber-400",
  },
};

const LANGUAGE_BADGE_STYLES: Record<string, string> = {
  emerald: "bg-emerald-600/20 text-emerald-300 border-emerald-500/20",
  indigo: "bg-indigo-600/20 text-indigo-300 border-indigo-500/20",
  pink: "bg-pink-600/20 text-pink-300 border-pink-500/20",
  blue: "bg-blue-600/20 text-blue-300 border-blue-500/20",
  amber: "bg-amber-600/20 text-amber-300 border-amber-500/20",
};

const UI_LABELS = {
  en: {
    devEnv: "Development Environment",
    keyResp: "Key Responsibilities",
    projectsHeader: "Projects & System Modules Portfolio",
    majorStudy: "Major Study",
    highlights: "Key Highlights & Honors",
    credentials: "Credentials",
    techExp: "Technical Expertise",
    languages: "Languages",
    skillType: {
      Advanced: "Advanced",
      Intermediate: "Intermediate",
      Basic: "Basic",
    },
    dock: ["About", "Experience", "Education", "Skills", "Awards"],
  },
  jp: {
    devEnv: "開発環境",
    keyResp: "主な担当業務",
    projectsHeader: "プロジェクト・システムモジュールポートフォリオ",
    majorStudy: "専攻",
    highlights: "受賞歴・奨学金",
    credentials: "資格・証明書",
    techExp: "技術的専門知識",
    languages: "対応言語",
    skillType: {
      Advanced: "上級",
      Intermediate: "中級",
      Basic: "基礎",
    },
    dock: ["自己紹介", "経歴", "学歴", "スキル", "受賞歴"],
  },
} as const;

function ZoomableGalleryFrame({
  src,
  alt,
  isPortrait,
  isCurrent,
  onSelectSlide,
  onZoomStateChange,
}: {
  src: string;
  alt: string;
  isPortrait: boolean;
  isCurrent: boolean;
  onSelectSlide: () => void;
  onZoomStateChange: (zoomed: boolean) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });
  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startScale: number;
  }>({ active: false, startDist: 0, startScale: 1 });

  // Reset zoom when switching away from this slide
  useEffect(() => {
    if (!isCurrent && scale !== 1) {
      setScale(1);
      setOffset({ x: 0, y: 0 });
    }
  }, [isCurrent, scale]);

  useEffect(() => {
    if (isCurrent) {
      onZoomStateChange(scale > 1.02);
    }
  }, [isCurrent, scale, onZoomStateChange]);

  // Native non-passive wheel listener for laptop trackpad pinch-to-zoom (ctrlKey)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      e.stopPropagation();
      setScale((prev) => {
        const next = Math.min(3.5, Math.max(1, prev - e.deltaY * 0.01));
        if (next <= 1.02) {
          setOffset({ x: 0, y: 0 });
          return 1;
        }
        return Number(next.toFixed(2));
      });
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const applyScale = (next: number) => {
    const clamped = Math.min(3.5, Math.max(1, next));
    setScale(clamped);
    if (clamped <= 1.02) {
      setScale(1);
      setOffset({ x: 0, y: 0 });
    }
  };

  const getTouchDist = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  return (
    <div
      ref={containerRef}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (!isCurrent) {
          onSelectSlide();
          return;
        }
        applyScale(scale > 1.1 ? 1 : 2.2);
      }}
      onTouchStart={(e) => {
        if (e.touches.length === 2) {
          e.stopPropagation();
          pinchRef.current = {
            active: true,
            startDist: getTouchDist(e.touches),
            startScale: scale,
          };
        } else if (e.touches.length === 1 && scale > 1.02) {
          e.stopPropagation();
          dragRef.current = {
            active: true,
            startX: e.touches[0].clientX,
            startY: e.touches[0].clientY,
            originX: offset.x,
            originY: offset.y,
          };
        }
      }}
      onTouchMove={(e) => {
        if (pinchRef.current.active && e.touches.length === 2) {
          e.stopPropagation();
          const dist = getTouchDist(e.touches);
          const ratio = dist / (pinchRef.current.startDist || 1);
          applyScale(pinchRef.current.startScale * ratio);
        } else if (dragRef.current.active && e.touches.length === 1 && scale > 1.02) {
          e.stopPropagation();
          const dx = e.touches[0].clientX - dragRef.current.startX;
          const dy = e.touches[0].clientY - dragRef.current.startY;
          setOffset({
            x: dragRef.current.originX + dx,
            y: dragRef.current.originY + dy,
          });
        }
      }}
      onTouchEnd={() => {
        pinchRef.current.active = false;
        dragRef.current.active = false;
      }}
      onMouseDown={(e) => {
        if (scale <= 1.02) return;
        e.stopPropagation();
        dragRef.current = {
          active: true,
          startX: e.clientX,
          startY: e.clientY,
          originX: offset.x,
          originY: offset.y,
        };
      }}
      onMouseMove={(e) => {
        if (!dragRef.current.active || scale <= 1.02) return;
        e.stopPropagation();
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        setOffset({
          x: dragRef.current.originX + dx,
          y: dragRef.current.originY + dy,
        });
      }}
      onMouseUp={() => {
        dragRef.current.active = false;
      }}
      onMouseLeave={() => {
        dragRef.current.active = false;
      }}
      style={{ touchAction: scale > 1.02 ? "none" : "pan-x" }}
      className={`relative w-full rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.85)] bg-neutral-900/75 p-2.5 sm:p-3.5 flex items-center justify-center glass-panel ${
        isPortrait ? "h-[60vh] sm:h-[66vh]" : "h-[46vh] sm:h-[58vh]"
      } ${scale > 1.02 ? "cursor-grab active:cursor-grabbing" : ""}`}
    >
      {/* Per-frame Zoom Controls (+ / -) */}
      <div
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-neutral-950/80 backdrop-blur-md border border-white/15 rounded-full p-1 shadow-lg"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!isCurrent) {
              onSelectSlide();
              return;
            }
            applyScale(scale - 0.5);
          }}
          disabled={scale <= 1.02}
          className="p-1.5 rounded-full text-neutral-200 hover:bg-white/15 disabled:opacity-35 disabled:hover:bg-transparent transition cursor-pointer"
          aria-label="Zoom Out"
          title="Zoom Out"
        >
          <ZoomOut size={15} />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            applyScale(1);
          }}
          className="text-[10px] font-mono text-neutral-300 px-1 min-w-[34px] text-center hover:text-white cursor-pointer"
          title="Reset Zoom"
        >
          {scale.toFixed(1)}x
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!isCurrent) {
              onSelectSlide();
              return;
            }
            applyScale(scale + 0.5);
          }}
          disabled={scale >= 3.5}
          className="p-1.5 rounded-full text-neutral-200 hover:bg-white/15 disabled:opacity-35 transition cursor-pointer"
          aria-label="Zoom In"
          title="Zoom In"
        >
          <ZoomIn size={15} />
        </button>
      </div>

      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
          transition: dragRef.current.active || pinchRef.current.active
            ? "none"
            : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="max-w-full max-h-full object-contain rounded-xl lg:rounded-2xl shadow-lg border border-white/5 select-none will-change-transform"
      />
    </div>
  );
}

export default function HeroSlider({ data }: { data: PortfolioData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const dialWheelRef = useRef<HTMLDivElement>(null);
  const dialTicksRef = useRef<HTMLDivElement>(null);
  const wheelCooldownRef = useRef(0);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  // Smooth GPU-accelerated cursor parallax via CSS variables (no React re-renders)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.setProperty("--mx", currentX.toFixed(4));
      el.style.setProperty("--my", currentY.toFixed(4));

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    el.addEventListener("mousemove", handleMove, { passive: true });
    el.addEventListener("mouseleave", handleLeave, { passive: true });

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const [swiper, setSwiper] = useState<any>(null);
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const [gallerySwiper, setGallerySwiper] = useState<any>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeCompanyId, setActiveCompanyId] = useState<string>(
    data.workHistory.companies[0]?.id ?? ""
  );
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(
    null
  );
  const [shutterKey, setShutterKey] = useState(0);
  const [showShutterEffect, setShowShutterEffect] = useState(false);
  const [lang, setLang] = useState<"en" | "jp">("en");

  // Close lightbox on Escape key
  useEffect(() => {
    if (selectedGalleryIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedGalleryIndex(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedGalleryIndex]);

  const openGalleryWithShutter = (index: number) => {
    setShutterKey((k) => k + 1);
    setShowShutterEffect(true);

    // Reveal the photo right as the eyelids meet in the middle
    window.setTimeout(() => {
      setSelectedGalleryIndex(index);
    }, 240);

    window.setTimeout(() => {
      setShowShutterEffect(false);
    }, 680);
  };

  const selectedGalleryItem =
    selectedGalleryIndex !== null
      ? data.gallery.items[selectedGalleryIndex] ?? null
      : null;

  const activeCompany =
    data.workHistory.companies.find((c) => c.id === activeCompanyId) ??
    data.workHistory.companies[0];

  const ui = UI_LABELS[lang];
  const { profile, workHistory, education, certificates, skills, languages, creed, gallery } =
    data;

  return (
    <section
      ref={sectionRef}
      className="h-full w-full rounded-[inherit] isolate bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 overflow-hidden relative"
    >
      <style>{`
        .parallax-orb-slow {
          transform: translate3d(calc(var(--mx, 0) * 28px), calc(var(--my, 0) * 22px), 0);
          will-change: transform;
        }
        .parallax-orb-fast {
          transform: translate3d(calc(var(--mx, 0) * -22px), calc(var(--my, 0) * -18px), 0);
          will-change: transform;
        }
        .parallax-tilt {
          transform: perspective(1000px)
            rotateY(calc(var(--mx, 0) * 3.5deg))
            rotateX(calc(var(--my, 0) * -3.5deg))
            translate3d(calc(var(--mx, 0) * -8px), calc(var(--my, 0) * -6px), 0);
          will-change: transform;
        }
        .camera-dial-viewport {
          perspective: 680px;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 18%,
            black 82%,
            transparent 100%
          );
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 18%,
            black 82%,
            transparent 100%
          );
        }
        .camera-dial-wheel {
          --dial-radius: 170px;
          transform-style: preserve-3d;
          will-change: transform;
        }
        @media (min-width: 640px) {
          .camera-dial-wheel {
            --dial-radius: 235px;
          }
        }
        .camera-dial-housing {
          background:
            radial-gradient(ellipse 60% 100% at 50% 0%, rgba(255, 255, 255, 0.09), transparent 65%),
            linear-gradient(180deg, rgba(24, 24, 27, 0.92) 0%, rgba(9, 9, 11, 0.96) 100%);
          box-shadow:
            0 24px 60px rgba(0, 0, 0, 0.85),
            0 6px 18px rgba(0, 0, 0, 0.65),
            inset 0 1.5px 0 rgba(255, 255, 255, 0.2),
            inset 0 -8px 18px rgba(0, 0, 0, 0.75);
        }
        .camera-dial-ticks {
          background-image:
            repeating-linear-gradient(
              to right,
              rgba(255, 255, 255, 0.45) 0px,
              rgba(255, 255, 255, 0.45) 1.5px,
              transparent 1.5px,
              transparent 48px
            ),
            repeating-linear-gradient(
              to right,
              rgba(255, 255, 255, 0.18) 0px,
              rgba(255, 255, 255, 0.18) 1px,
              transparent 1px,
              transparent 12px
            );
          transition: background-position 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: none), (prefers-reduced-motion: reduce) {
          .parallax-orb-slow,
          .parallax-orb-fast,
          .parallax-tilt {
            transform: none !important;
          }
        }
        @keyframes blinkTop {
          0% { transform: translateY(-105%); }
          36% { transform: translateY(0%); }
          48% { transform: translateY(0%); }
          100% { transform: translateY(-105%); }
        }
        @keyframes blinkBottom {
          0% { transform: translateY(105%); }
          36% { transform: translateY(0%); }
          48% { transform: translateY(0%); }
          100% { transform: translateY(105%); }
        }
        @keyframes viewfinderSnap {
          0% { opacity: 0; transform: scale(0.97); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-blink-top {
          animation: blinkTop 660ms cubic-bezier(0.45, 0, 0.25, 1) forwards;
        }
        .animate-blink-bottom {
          animation: blinkBottom 660ms cubic-bezier(0.45, 0, 0.25, 1) forwards;
        }
        .animate-viewfinder-snap {
          animation: viewfinderSnap 320ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .swiper-wrapper {
          transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .animate-fade-in-up {
          opacity: 0;
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-scale-up {
          opacity: 0;
          animation: scaleUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in-left {
          opacity: 0;
          animation: fadeInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in-right {
          opacity: 0;
          animation: fadeInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.94); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.3) !important;
          width: 12px !important;
          height: 12px !important;
          transition: all 0.4s ease;
        }
        .swiper-pagination-bullet-active {
          background: #3b82f6 !important;
          width: 32px !important;
          border-radius: 6px !important;
        }
      `}</style>

      <div className="w-full h-full relative overflow-hidden lg:rounded-[2.5rem] lg:[clip-path:inset(0_round_2.5rem)]">
        {/* Custom Navigation Buttons — hidden until edge hover */}
        <div
          className={`hidden sm:flex items-center justify-start pl-4 absolute z-20 top-1/2 -translate-y-1/2 left-0 w-24 h-48 group/nav-left transition-opacity duration-300 ${
            activeSlideIndex === 0 ? "pointer-events-none opacity-0" : ""
          }`}
        >
          <button
            ref={prevRef}
            className="opacity-0 -translate-x-2 group-hover/nav-left:opacity-100 group-hover/nav-left:translate-x-0 focus-visible:opacity-100 focus-visible:translate-x-0 bg-neutral-900/70 hover:bg-white/15 text-white rounded-full p-4 shadow-xl transition-all duration-300 border border-white/10 backdrop-blur-md hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={32} className="transition-transform" />
          </button>
        </div>

        <div
          className={`hidden sm:flex items-center justify-end pr-4 absolute z-20 top-1/2 -translate-y-1/2 right-0 w-24 h-48 group/nav-right transition-opacity duration-300 ${
            activeSlideIndex === 4 ? "pointer-events-none opacity-0" : ""
          }`}
        >
          <button
            ref={nextRef}
            className="opacity-0 translate-x-2 group-hover/nav-right:opacity-100 group-hover/nav-right:translate-x-0 focus-visible:opacity-100 focus-visible:translate-x-0 bg-neutral-900/70 hover:bg-white/15 text-white rounded-full p-4 shadow-xl transition-all duration-300 border border-white/10 backdrop-blur-md hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight size={32} className="transition-transform" />
          </button>
        </div>

        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          centeredSlides
          loop={false}
          speed={900}
          parallax={true}
          effect="creative"
          creativeEffect={{
            limitProgress: 2,
            perspective: true,
            prev: {
              translate: ["-40%", 0, -280],
              rotate: [0, 18, 0],
              scale: 0.86,
              opacity: 0,
              shadow: false,
            },
            next: {
              translate: ["100%", 0, -180],
              rotate: [0, -18, 0],
              scale: 0.9,
              opacity: 0,
              shadow: false,
            },
          }}
          pagination={false}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          keyboard={{ enabled: true }}
          modules={[Navigation, Keyboard, Parallax, EffectCreative]}
          className="h-full w-full"
          onSwiper={(s) => setSwiper(s)}
          onInit={(swiperInstance) => {
            setSwiper(swiperInstance);
            // @ts-expect-error swiper navigation elements are readonly or optional in typings
            swiperInstance.params.navigation.prevEl = prevRef.current;
            // @ts-expect-error swiper navigation elements are readonly or optional in typings
            swiperInstance.params.navigation.nextEl = nextRef.current;
            swiperInstance.navigation.init();
            swiperInstance.navigation.update();
          }}
          onTouchStart={() => {
            if (dialWheelRef.current) {
              dialWheelRef.current.style.transitionDuration = "0ms";
            }
            if (dialTicksRef.current) {
              dialTicksRef.current.style.transitionDuration = "0ms";
            }
          }}
          onTouchEnd={() => {
            if (dialWheelRef.current) {
              dialWheelRef.current.style.transitionDuration = "";
            }
            if (dialTicksRef.current) {
              dialTicksRef.current.style.transitionDuration = "";
            }
          }}
          onProgress={(_swiperInstance, progress) => {
            const clamped = Math.max(0, Math.min(1, progress));
            if (dialWheelRef.current) {
              const angle = -(clamped * 4 * 34);
              dialWheelRef.current.style.transform = `translateZ(calc(var(--dial-radius) * -1)) rotateY(${angle}deg)`;
            }
            if (dialTicksRef.current) {
              dialTicksRef.current.style.backgroundPositionX = `${-(clamped * 4 * 96)}px`;
            }
          }}
          onSlideChange={(swiperInstance) => {
            setActiveSlideIndex(swiperInstance.activeIndex);
            if (dialWheelRef.current) {
              const angle = -(swiperInstance.activeIndex * 34);
              dialWheelRef.current.style.transform = `translateZ(calc(var(--dial-radius) * -1)) rotateY(${angle}deg)`;
            }
            if (dialTicksRef.current) {
              dialTicksRef.current.style.backgroundPositionX = `${-(swiperInstance.activeIndex * 96)}px`;
            }
          }}
        >
          {/* SLIDE PARALLAX MONOCHROME SKETCH CITYSCAPE BACKGROUND LAYER */}
          <div
            slot="container-start"
            data-swiper-parallax="-20%"
            className="pointer-events-none absolute inset-0 w-[132%] h-full overflow-hidden -z-0"
          >
            <div
              className="absolute inset-0 translate-y-[11%] bg-cover bg-bottom bg-no-repeat opacity-15"
              style={{
                backgroundImage: "url('/city-bg.jpg?v=3')",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 45%, black 78%, rgba(0,0,0,0.45) 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 45%, black 78%, rgba(0,0,0,0.45) 100%)",
              }}
            />
            {/* Very light top/bottom gradient so UI stays legible without hiding the skyline sketch */}
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/20 via-transparent to-neutral-950/25" />
          </div>

          {/* SLIDE 1: HOME & ABOUT */}
          <SwiperSlide>
            <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 xl:p-16 flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-14 xl:gap-20 items-center justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
              {/* Left: Avatar Card */}
              <div
                data-swiper-parallax="-200"
                data-swiper-parallax-scale="0.92"
                className="flex-shrink-0"
              >
                <div
                  className="parallax-tilt avatar-card w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] lg:w-[380px] lg:h-[380px] xl:w-[440px] xl:h-[440px] bg-white/5 rounded-[1.8rem] lg:rounded-[2.5rem] p-3 lg:p-4 border border-white/10 shadow-2xl relative group animate-scale-up"
                  style={{ animationDelay: "150ms" }}
                >
                  <div className="absolute top-4 left-4 lg:top-8 lg:left-8 z-10 bg-green-500/90 backdrop-blur-md text-white text-[10px] lg:text-sm font-semibold px-2.5 py-1 lg:px-4 lg:py-1.5 rounded-full animate-pulse border border-green-400/30 shadow-md">
                    {profile.available[lang]}
                  </div>
                  <div className="w-full h-full rounded-[1.2rem] lg:rounded-[1.8rem] overflow-hidden relative">
                    <img
                      src={profile.avatar}
                      alt={profile.name.en}
                      className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                  </div>
                </div>
              </div>

              {/* Right: Intro Details */}
              <div className="slide-in-right flex-1 max-w-3xl text-left flex flex-col justify-center h-auto lg:h-full py-2">
                <span
                  data-swiper-parallax="-120"
                  className="text-blue-400 font-mono text-xs sm:text-base tracking-widest font-semibold uppercase block mb-1 animate-fade-in-up"
                  style={{ animationDelay: "100ms" }}
                >
                  {profile.welcome[lang]}
                </span>
                <h1
                  data-swiper-parallax="-160"
                  className="slide-title text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-1 lg:mb-2 font-sans bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 text-transparent bg-clip-text animate-fade-in-up animate-pulse-once"
                  style={{ animationDelay: "200ms" }}
                >
                  {profile.name[lang]}
                </h1>
                <p
                  data-swiper-parallax="-200"
                  className="slide-subtitle text-base sm:text-xl lg:text-2xl text-neutral-400 mb-4 lg:mb-5 font-mono font-medium flex items-center gap-2 lg:gap-3 animate-fade-in-up"
                  style={{ animationDelay: "300ms" }}
                >
                  <span className="w-2.5 h-2.5 lg:w-3.5 lg:h-3.5 bg-blue-500 rounded-full animate-ping" />
                  {profile.role[lang]}
                </p>

                <div
                  data-swiper-parallax="-260"
                  className="bio-card glass-panel rounded-[1.5rem] lg:rounded-[2rem] p-5 sm:p-6 lg:p-8 mb-5 lg:mb-6 border border-white/10 shadow-xl relative overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:border-white/20 flex flex-col justify-center animate-fade-in-up"
                  style={{ animationDelay: "450ms" }}
                >
                  <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-neutral-200 leading-relaxed font-sans mb-4 lg:mb-6">
                    {profile.bio[lang]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-base xl:text-lg text-neutral-300 border-t border-white/5 pt-4 lg:pt-6">
                    <a
                      href={profile.phoneHref}
                      className="flex items-center gap-2.5 hover:text-blue-400 transition-colors w-fit"
                    >
                      <Phone size={18} className="text-blue-400 flex-shrink-0" />
                      <span>{profile.phone}</span>
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex items-center gap-2.5 hover:text-indigo-400 transition-colors w-fit"
                    >
                      <Mail size={18} className="text-indigo-400 flex-shrink-0" />
                      <span>{profile.email}</span>
                    </a>
                    <div className="flex items-center gap-2.5">
                      <MapPin size={18} className="text-rose-400 flex-shrink-0" />
                      <span>{profile.location[lang]}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Calendar size={18} className="text-purple-400 flex-shrink-0" />
                      <span>{profile.birthInfo[lang]}</span>
                    </div>
                  </div>
                </div>

                {/* Social / Link Icons & PDF Downloads */}
                <div
                  className="bio-actions flex flex-col sm:flex-row gap-4 items-center justify-between mt-1 animate-fade-in-up"
                  style={{ animationDelay: "600ms" }}
                >
                  <div className="flex gap-4 items-center justify-center w-full sm:w-auto">
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-neutral-400 hover:text-white transition-all bg-white/5 hover:bg-blue-500/20 p-3 lg:p-4 rounded-full border border-white/10 hover:border-blue-500/30 hover:-translate-y-1 shadow-md"
                      aria-label="Email"
                    >
                      <Mail size={22} />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 hover:text-white transition-all bg-white/5 hover:bg-indigo-500/20 p-3 lg:p-4 rounded-full border border-white/10 hover:border-indigo-500/30 hover:-translate-y-1 shadow-md"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={22} />
                    </a>
                    <a
                      href={profile.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 hover:text-white transition-all bg-white/5 hover:bg-pink-500/20 p-3 lg:p-4 rounded-full border border-white/10 hover:border-pink-500/30 hover:-translate-y-1 shadow-md"
                      aria-label="Instagram"
                    >
                      <Instagram size={22} />
                    </a>
                  </div>

                  {/* Download PDF Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2 items-center w-full sm:w-auto">
                    {profile.downloads.map((dl, idx) => (
                      <a
                        key={idx}
                        href={dl.href}
                        download={dl.filename}
                        className={`flex items-center gap-1.5 bg-gradient-to-r ${dl.gradient} text-white font-bold text-[10px] lg:text-xs xl:text-sm px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 border group w-full sm:w-auto justify-center`}
                      >
                        <Download
                          size={15}
                          className="group-hover:translate-y-0.5 transition-transform"
                        />
                        <span className="whitespace-nowrap">{dl.label[lang]}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 2: WORK EXPERIENCE */}
          <SwiperSlide>
            <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-14 xl:gap-16 items-stretch justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
              {/* Left Side: Company Navigation Tabs */}
              <div
                data-swiper-parallax="-160"
                className="company-sidebar w-full lg:w-[380px] flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center lg:h-full py-2 flex-shrink-0"
              >
                <div
                  className={`flex flex-col gap-2 ${
                    activeSlideIndex === 1 ? "animate-fade-in-left" : "opacity-0"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="text-blue-400 flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                      {workHistory.sectionTitle[lang]}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm lg:text-base text-neutral-400 leading-relaxed hidden sm:block">
                    {workHistory.sectionSubtitle[lang]}
                  </p>
                </div>

                {/* Company Tabs */}
                <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible custom-scrollbar pb-2 lg:pb-0 flex-shrink-0 w-full">
                  {workHistory.companies.map((company, idx) => {
                    const accent =
                      ACCENT_STYLES[company.accentColor] ?? ACCENT_STYLES.blue;
                    const isSelected = activeCompany?.id === company.id;
                    return (
                      <button
                        key={company.id}
                        onClick={() => setActiveCompanyId(company.id)}
                        className={`flex-shrink-0 min-w-[150px] lg:min-w-0 text-left p-4 lg:p-5 rounded-2xl lg:rounded-2.5xl border transition-all duration-300 flex items-center gap-3.5 group relative overflow-hidden active:scale-95 ${
                          activeSlideIndex === 1 ? "animate-fade-in-left" : "opacity-0"
                        } ${
                          isSelected
                            ? accent.tabActive
                            : "bg-white/3 border-white/5 text-neutral-400 hover:bg-white/5 hover:border-white/10 hover:text-neutral-200"
                        }`}
                        style={{ animationDelay: `${150 + idx * 100}ms` }}
                      >
                        <div className="w-9 h-9 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl overflow-hidden bg-white p-1 flex-shrink-0 flex items-center justify-center shadow-inner">
                          <img
                            src={company.logo}
                            alt={company.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <div
                            className={`text-[10px] font-mono ${accent.tabBadge} font-semibold uppercase tracking-wider`}
                          >
                            {company.badge[lang]}
                          </div>
                          <div className="font-semibold text-sm lg:text-base xl:text-lg">
                            {company.name}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Side: Active Company Detail Panel */}
              <div
                data-swiper-parallax="-280"
                className={`experience-card flex-none lg:flex-1 glass-panel rounded-[1.8rem] lg:rounded-[2.5rem] p-5 sm:p-8 lg:p-10 border border-white/10 flex flex-col justify-between relative overflow-hidden h-auto lg:h-full ${
                  activeSlideIndex === 1 ? "animate-scale-up" : "opacity-0"
                }`}
                style={{ animationDelay: "200ms" }}
              >
                <div className="absolute -right-20 -top-20 w-52 h-52 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                {activeCompany && (() => {
                  const accent =
                    ACCENT_STYLES[activeCompany.accentColor] ?? ACCENT_STYLES.blue;
                  const hasProjects =
                    activeCompany.projects && activeCompany.projects.length > 0;
                  const hasResponsibilities =
                    activeCompany.responsibilities &&
                    activeCompany.responsibilities.length > 0;

                  return (
                    <div
                      key={activeCompany.id}
                      className="flex flex-col justify-between gap-4 lg:gap-6 animate-scale-up h-full"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                        <div>
                          <span
                            className={`${accent.rolePill} text-xs font-mono font-semibold px-3 py-1 rounded-full uppercase border`}
                          >
                            {activeCompany.role[lang]}
                          </span>
                          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-2.5">
                            {activeCompany.fullName}
                          </h3>
                        </div>
                        <div className="text-left sm:text-right font-mono text-xs sm:text-base text-neutral-400">
                          <span>{activeCompany.period[lang]}</span>
                          <span
                            className={`block text-[10px] sm:text-xs font-semibold mt-0.5 ${
                              activeCompany.accentColor === "blue"
                                ? "text-green-400"
                                : "text-neutral-500"
                            }`}
                          >
                            {activeCompany.durationBadge[lang]}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col gap-4 min-h-0 overflow-y-auto custom-scrollbar pr-1">
                        {activeCompany.devEnv &&
                          (activeCompany.devEnv.en || activeCompany.devEnv.jp) && (
                            <div>
                              <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-1 tracking-wider">
                                {ui.devEnv}
                              </span>
                              <p className="text-xs sm:text-sm lg:text-base text-neutral-300 bg-white/3 border border-white/5 rounded-xl p-3 leading-relaxed shadow-sm">
                                {activeCompany.devEnv[lang]}
                              </p>
                            </div>
                          )}

                        {hasResponsibilities && (
                          <div>
                            <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-1.5 tracking-wider">
                              {ui.keyResp}
                            </span>
                            <ul className="space-y-2 lg:space-y-3.5 text-xs sm:text-sm lg:text-base text-neutral-200">
                              {activeCompany.responsibilities!.map((resp, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  {resp.highlight ? (
                                    <Sparkles
                                      size={16}
                                      className="text-amber-400 mt-0.5 flex-shrink-0 animate-pulse"
                                    />
                                  ) : (
                                    <CheckCircle2
                                      size={16}
                                      className={`${accent.checkIcon} mt-0.5 flex-shrink-0`}
                                    />
                                  )}
                                  <span>{resp.text[lang]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {hasProjects && (
                          <div className="flex flex-col min-h-0">
                            <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-1.5 tracking-wider flex-shrink-0">
                              {ui.projectsHeader} ({activeCompany.projects!.length})
                            </span>
                            <div className="scroll-container custom-scrollbar pr-2 space-y-3 min-h-0 max-h-[350px] sm:max-h-[450px] lg:max-h-[500px] xl:max-h-[550px]">
                              {activeCompany.projects!.map((item, index) => (
                                <div
                                  key={index}
                                  className="bg-white/3 border border-white/5 hover:border-white/10 rounded-2xl p-3.5 transition-all duration-200 hover:bg-white/5"
                                >
                                  <div className="flex items-center gap-2 mb-1">
                                    <div
                                      className={`w-1.5 h-1.5 ${accent.dot} rounded-full`}
                                    />
                                    <h4 className="text-xs sm:text-sm lg:text-base font-bold text-neutral-100">
                                      {item.title}
                                    </h4>
                                  </div>
                                  <p className="text-[11px] sm:text-xs lg:text-sm text-neutral-400 leading-relaxed pl-3.5">
                                    {item.desc[lang]}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 3: EDUCATION & CERTIFICATES */}
          <SwiperSlide>
            <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 xl:p-16 flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-14 xl:gap-16 items-stretch justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
              {/* Left Column: Education Info */}
              <div
                data-swiper-parallax="-160"
                className="education-sidebar w-full lg:w-[400px] flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center lg:h-full py-2 flex-shrink-0"
              >
                <div
                  className={`flex items-center gap-2.5 ${
                    activeSlideIndex === 2 ? "animate-fade-in-left" : "opacity-0"
                  }`}
                >
                  <GraduationCap className="text-blue-400 flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                    {education.sectionTitle[lang]}
                  </h2>
                </div>

                <div
                  className={`university-card glass-panel rounded-[1.5rem] lg:rounded-[2rem] p-6 lg:p-8 border border-white/10 shadow-lg relative overflow-hidden flex flex-col justify-between lg:flex-1 gap-4 sm:gap-6 ${
                    activeSlideIndex === 2 ? "animate-scale-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: "150ms" }}
                >
                  <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h3 className="text-lg sm:text-2xl xl:text-3xl font-bold text-neutral-100">
                        {education.university[lang]}
                      </h3>
                      <p className="text-xs text-neutral-400 font-mono mt-1">
                        {education.degree[lang]}
                      </p>
                    </div>
                    <span className="bg-blue-600/20 text-blue-300 text-[10px] lg:text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border border-blue-500/20 flex-shrink-0">
                      {education.majorBadge[lang]}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-0.5 tracking-wider">
                      {ui.majorStudy}
                    </span>
                    <p className="text-sm sm:text-lg xl:text-xl font-bold text-neutral-200">
                      {education.majorName[lang]}
                    </p>
                    <p className="text-[10px] lg:text-xs text-neutral-400 font-mono mt-0.5">
                      {education.period}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-2 tracking-wider">
                      {ui.highlights}
                    </span>
                    <div className="university-highlights space-y-2.5 lg:space-y-4">
                      {education.highlights.map((hl, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <Award
                            size={18}
                            className="text-amber-400 mt-0.5 flex-shrink-0"
                          />
                          <p className="text-xs sm:text-sm lg:text-base text-neutral-200 leading-relaxed">
                            <strong>{hl.label[lang]}</strong> {hl.detail[lang]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Credentials */}
              <div
                data-swiper-parallax="-280"
                className="credentials-main flex-1 flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center h-auto lg:h-full py-2 slide-in-right lg:overflow-hidden"
              >
                <div
                  className={`flex items-center gap-2.5 ${
                    activeSlideIndex === 2 ? "animate-fade-in-right" : "opacity-0"
                  }`}
                >
                  <Award className="text-indigo-400 flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                    {ui.credentials}
                  </h2>
                </div>

                <div className="credentials-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-rows-3 gap-3.5 lg:gap-5 mt-4 overflow-visible lg:overflow-y-auto custom-scrollbar lg:pr-2 lg:flex-1">
                  {certificates.map((cert, index) => (
                    <div
                      key={index}
                      className={`cert-card glass-panel glass-panel-hover rounded-xl lg:rounded-[1.5rem] p-4 lg:p-6 lg:h-full border border-white/5 transition-all duration-300 relative group overflow-hidden flex flex-col justify-center ${
                        activeSlideIndex === 2 ? "animate-fade-in-up" : "opacity-0"
                      }`}
                      style={{ animationDelay: `${250 + index * 100}ms` }}
                    >
                      <div
                        className={`absolute -right-12 -top-12 w-24 h-24 bg-gradient-to-br ${cert.color} rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500`}
                      />
                      <span className="text-[10px] lg:text-xs font-mono font-semibold text-neutral-500 uppercase tracking-wider block mb-1">
                        {cert.date}
                      </span>
                      <h4 className="text-xs sm:text-sm lg:text-base lg:text-lg font-bold text-neutral-100 group-hover:text-blue-400 transition-colors mb-1 pr-8 animate-pulse-once">
                        {cert.title[lang]}
                      </h4>
                      <p className="text-[10px] lg:text-xs lg:text-sm text-neutral-400 font-mono">
                        {cert.issuer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 4: SKILLS & LANGUAGES */}
          <SwiperSlide>
            <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 xl:p-16 flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-14 xl:gap-16 items-stretch justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
              {/* Left: Technical Skills Bars */}
              <div
                data-swiper-parallax="-180"
                className="skills-main flex-1 flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center h-auto lg:h-full py-2 slide-in-left"
              >
                <div
                  className={`flex items-center gap-2.5 ${
                    activeSlideIndex === 3 ? "animate-fade-in-left" : "opacity-0"
                  }`}
                >
                  <Code2 className="text-blue-400 flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                    {ui.techExp}
                  </h2>
                </div>

                <div
                  className={`skills-panel glass-panel rounded-[1.5rem] lg:rounded-[2.5rem] p-5 sm:p-8 lg:p-10 border border-white/10 flex flex-col gap-3.5 lg:gap-5.5 mt-4 overflow-visible lg:overflow-y-auto custom-scrollbar max-h-none lg:max-h-[480px] xl:max-h-[580px] ${
                    activeSlideIndex === 3 ? "animate-scale-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: "150ms" }}
                >
                  {skills.map((skill, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between items-center text-xs sm:text-sm lg:text-base">
                        <span className="font-bold text-neutral-200">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[9px] lg:text-xs font-mono px-2 py-0.5 rounded-full font-medium ${
                              skill.type === "Advanced"
                                ? "bg-blue-900/40 text-blue-300 border border-blue-500/20"
                                : skill.type === "Intermediate"
                                  ? "bg-indigo-900/40 text-indigo-300 border border-indigo-500/20"
                                  : "bg-neutral-800 text-neutral-400"
                            }`}
                          >
                            {ui.skillType[skill.type]}
                          </span>
                          <span className="font-mono text-neutral-400 font-bold">
                            {skill.level}%
                          </span>
                        </div>
                      </div>

                      <div className="skill-progress-bg w-full h-2.5 lg:h-3.5 bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)"
                          style={{
                            width: activeSlideIndex === 3 ? `${skill.level}%` : "0%",
                            transitionDelay: `${250 + index * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Languages & Philosophy */}
              <div
                data-swiper-parallax="-300"
                className="languages-sidebar w-full lg:w-[420px] flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center h-auto lg:h-full py-2 slide-in-right flex-shrink-0"
              >
                <div
                  className={`flex items-center gap-2.5 ${
                    activeSlideIndex === 3 ? "animate-fade-in-right" : "opacity-0"
                  }`}
                >
                  <Globe className="text-indigo-400 flex-shrink-0" size={26} />
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans">
                    {ui.languages}
                  </h2>
                </div>

                <div className="flex flex-col gap-4 lg:gap-6 mt-4 lg:flex-1 lg:justify-between">
                  <div
                    className={`languages-card glass-panel rounded-[1.5rem] lg:rounded-[2rem] p-5 lg:p-7 border border-white/10 flex flex-col lg:flex-1 justify-center gap-2.5 sm:gap-3.5 ${
                      activeSlideIndex === 3 ? "animate-fade-in-up" : "opacity-0"
                    }`}
                    style={{ animationDelay: "250ms" }}
                  >
                    {languages.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center bg-white/3 border border-white/5 p-3 sm:p-4 rounded-xl"
                      >
                        <span className="text-sm sm:text-base lg:text-lg font-bold">
                          {item.name[lang]}
                        </span>
                        <span
                          className={`lang-badge ${
                            LANGUAGE_BADGE_STYLES[item.color] ??
                            LANGUAGE_BADGE_STYLES.indigo
                          } text-[10px] lg:text-xs font-mono font-semibold px-3 py-1 rounded-full uppercase border shadow`}
                        >
                          {item.level[lang]}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Personal philosophy */}
                  <div
                    className={`creed-card glass-panel rounded-[1.5rem] lg:rounded-[2rem] p-5 lg:p-6.5 border border-white/10 relative overflow-hidden shadow-lg flex flex-col justify-center lg:flex-1 ${
                      activeSlideIndex === 3 ? "animate-fade-in-up" : "opacity-0"
                    }`}
                    style={{ animationDelay: "450ms" }}
                  >
                    <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-purple-500/10 rounded-full blur-xl pointer-events-none" />
                    <div className="flex items-center gap-2 mb-2 text-[10px] lg:text-xs lg:text-sm font-mono text-purple-400 font-semibold uppercase tracking-wider">
                      <Activity size={16} />
                      <span>{creed.title[lang]}</span>
                    </div>
                    <p className="text-xs sm:text-sm lg:text-base text-neutral-300 leading-relaxed italic font-serif">
                      {creed.body[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 5: AWARDS GALLERY */}
          <SwiperSlide>
            <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 xl:p-16 flex flex-col items-stretch justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
              <div
                data-swiper-parallax="-140"
                className={`flex items-center gap-2.5 mb-1.5 flex-shrink-0 ${
                  activeSlideIndex === 4 ? "animate-fade-in-left" : "opacity-0"
                }`}
              >
                <Award className="text-amber-400 animate-pulse flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                  {gallery.sectionTitle[lang]}
                </h2>
              </div>

              <p
                data-swiper-parallax="-200"
                className={`text-xs sm:text-sm lg:text-base text-neutral-400 mb-5 leading-relaxed max-w-3xl flex-shrink-0 ${
                  activeSlideIndex === 4 ? "animate-fade-in-left" : "opacity-0"
                }`}
                style={{ animationDelay: "100ms" }}
              >
                {gallery.sectionSubtitle[lang]}
              </p>

              <div
                data-swiper-parallax="-280"
                className="gallery-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5 mt-4 overflow-visible lg:overflow-y-auto custom-scrollbar lg:pr-2 py-2"
              >
                {gallery.items.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => openGalleryWithShutter(index)}
                    className={`gallery-item glass-panel glass-panel-hover rounded-2xl lg:rounded-3xl p-2.5 lg:p-3 border border-white/5 transition-all duration-300 relative group overflow-hidden cursor-pointer flex flex-col justify-between h-[190px] sm:h-[230px] xl:h-[280px] ${
                      activeSlideIndex === 4 ? "animate-fade-in-up" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${200 + index * 100}ms` }}
                  >
                    <div
                      className={`absolute -right-12 -top-12 w-24 h-24 bg-gradient-to-br ${item.color} rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500`}
                    />

                    <div className="w-full h-[100px] sm:h-[130px] xl:h-[180px] rounded-xl lg:rounded-2xl overflow-hidden relative border border-white/5 bg-neutral-950 flex items-center justify-center shadow-inner">
                      <img
                        src={item.src}
                        alt={item.title[lang]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 backdrop-blur-[2px]">
                        <div className="bg-white/10 rounded-full p-2.5 border border-white/20 transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                          <Eye size={18} className="text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 lg:mt-3.5 px-0.5 pb-0.5">
                      <h4 className="text-[10px] sm:text-xs lg:text-sm font-bold text-neutral-100 group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                        {item.title[lang]}
                      </h4>
                      <p className="text-[8px] sm:text-[10px] lg:text-xs text-neutral-500 font-mono mt-0.5 lg:mt-1">
                        {item.issuer[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* 3D SCULPTED CAMERA MODE DIAL NAVIGATION */}
      {(() => {
        const DIAL_STEP_DEG = 34;
        const dockItems = [
          {
            icon: User,
            label: ui.dock[0],
            index: 0,
            color: "text-blue-400",
            dot: "bg-blue-400 shadow-[0_0_14px_rgba(96,165,250,0.95)]",
            centerGlow: "from-blue-500/25 via-blue-400/10 to-transparent",
            activeBox:
              "bg-blue-500/15 border-blue-400/45 shadow-[0_0_24px_rgba(59,130,246,0.35)]",
          },
          {
            icon: Briefcase,
            label: ui.dock[1],
            index: 1,
            color: "text-indigo-400",
            dot: "bg-indigo-400 shadow-[0_0_14px_rgba(129,140,248,0.95)]",
            centerGlow: "from-indigo-500/25 via-indigo-400/10 to-transparent",
            activeBox:
              "bg-indigo-500/15 border-indigo-400/45 shadow-[0_0_24px_rgba(99,102,241,0.35)]",
          },
          {
            icon: GraduationCap,
            label: ui.dock[2],
            index: 2,
            color: "text-purple-400",
            dot: "bg-purple-400 shadow-[0_0_14px_rgba(192,132,252,0.95)]",
            centerGlow: "from-purple-500/25 via-purple-400/10 to-transparent",
            activeBox:
              "bg-purple-500/15 border-purple-400/45 shadow-[0_0_24px_rgba(168,85,247,0.35)]",
          },
          {
            icon: Code2,
            label: ui.dock[3],
            index: 3,
            color: "text-teal-400",
            dot: "bg-teal-400 shadow-[0_0_14px_rgba(45,212,191,0.95)]",
            centerGlow: "from-teal-500/25 via-teal-400/10 to-transparent",
            activeBox:
              "bg-teal-500/15 border-teal-400/45 shadow-[0_0_24px_rgba(20,184,166,0.35)]",
          },
          {
            icon: Award,
            label: ui.dock[4],
            index: 4,
            color: "text-amber-400",
            dot: "bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.95)]",
            centerGlow: "from-amber-500/25 via-amber-400/10 to-transparent",
            activeBox:
              "bg-amber-500/15 border-amber-400/45 shadow-[0_0_24px_rgba(245,158,11,0.35)]",
          },
        ];
        const currentDock = dockItems[activeSlideIndex] ?? dockItems[0];

        return (
          <nav
            aria-label="Slide Navigation"
            onWheel={(e) => {
              if (!swiper) return;
              const now = Date.now();
              if (now - wheelCooldownRef.current < 260) return;
              const delta =
                Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
              if (delta > 15 && activeSlideIndex < dockItems.length - 1) {
                wheelCooldownRef.current = now;
                swiper.slideNext();
              } else if (delta < -15 && activeSlideIndex > 0) {
                wheelCooldownRef.current = now;
                swiper.slidePrev();
              }
            }}
            className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 animate-fade-in-up select-none"
            style={{ animationDelay: "300ms" }}
          >
            <div className="camera-dial-housing relative flex items-center gap-2 sm:gap-2.5 rounded-[2rem] border border-white/15 pl-3 pr-2.5 pt-2 pb-3 backdrop-blur-2xl overflow-hidden">
              {/* Top metallic bevel reflection */}
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

              {/* Left/Main: 3D Cylindrical Wheel Area */}
              <div className="relative">
                {/* Top center ambient spotlight aligned with the 3D dial */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-36 h-14 bg-gradient-to-b ${currentDock.centerGlow} blur-md transition-colors duration-500`}
                />

                {/* Center camera dial pointer notch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${currentDock.dot}`}
                  />
                </div>

                {/* 3D Cylindrical Wheel Viewport */}
                <div className="camera-dial-viewport relative w-[250px] sm:w-[410px] h-[54px] sm:h-[60px] overflow-hidden">
                  <div
                    ref={dialWheelRef}
                    className="camera-dial-wheel absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transform: `translateZ(calc(var(--dial-radius) * -1)) rotateY(${
                        -activeSlideIndex * DIAL_STEP_DEG
                      }deg)`,
                    }}
                  >
                    {dockItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeSlideIndex === item.index;
                      const distance = Math.abs(activeSlideIndex - item.index);
                      const depthClass =
                        distance === 0
                          ? "opacity-100 scale-105"
                          : distance === 1
                            ? "opacity-60 hover:opacity-95 scale-95"
                            : "opacity-25 hover:opacity-60 scale-85";

                      return (
                        <button
                          key={item.index}
                          type="button"
                          onClick={() => swiper?.slideTo(item.index)}
                          className={`absolute top-1/2 left-1/2 -ml-[44px] sm:-ml-[54px] -mt-[22px] sm:-mt-[24px] w-[88px] sm:w-[108px] h-[44px] sm:h-[48px] rounded-2xl flex flex-col items-center justify-center gap-0.5 border transition-all duration-300 cursor-pointer ${depthClass} ${
                            isActive
                              ? `${item.activeBox} text-white`
                              : "bg-white/[0.02] border-white/5 text-neutral-400 hover:text-neutral-100"
                          }`}
                          style={{
                            transform: `rotateY(${
                              item.index * DIAL_STEP_DEG
                            }deg) translateZ(var(--dial-radius))`,
                            backfaceVisibility: "hidden",
                          }}
                        >
                          <Icon
                            className={`w-4 h-4 sm:w-[19px] sm:h-[19px] transition-colors duration-300 ${
                              isActive
                                ? `${item.color} drop-shadow-[0_0_8px_currentColor]`
                                : ""
                            }`}
                          />
                          <span
                            className={`text-[9px] sm:text-[10px] tracking-wider uppercase font-mono leading-none ${
                              isActive ? "font-bold text-white" : "font-medium"
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Subtle vertical divider */}
              <div
                aria-hidden="true"
                className="relative z-30 h-9 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent flex-shrink-0"
              />

              {/* Vertical Language Switch (EN / JP) integrated in navbar */}
              <div
                role="group"
                aria-label="Language Switcher"
                className="relative z-30 flex flex-col w-9 sm:w-10 h-[48px] sm:h-[52px] rounded-xl bg-white/[0.04] border border-white/10 p-0.5 flex-shrink-0"
              >
                {/* Sliding vertical active pill */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0.5 right-0.5 top-0.5 h-[calc(50%-2px)] rounded-[10px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    lang === "en"
                      ? "translate-y-0 bg-blue-600/85 shadow-[0_0_12px_rgba(59,130,246,0.45)]"
                      : "translate-y-full bg-indigo-600/85 shadow-[0_0_12px_rgba(99,102,241,0.45)]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`relative z-10 flex-1 text-[9px] sm:text-[10px] font-mono font-bold tracking-wider transition-colors cursor-pointer ${
                    lang === "en" ? "text-white" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("jp")}
                  className={`relative z-10 flex-1 text-[9px] sm:text-[10px] font-mono font-bold tracking-wider transition-colors cursor-pointer ${
                    lang === "jp" ? "text-white" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  JP
                </button>
              </div>

              {/* Rotating dial tick ruler along bottom */}
              <div
                ref={dialTicksRef}
                aria-hidden="true"
                className="camera-dial-ticks pointer-events-none absolute bottom-1 left-6 right-16 h-2 opacity-65 z-10"
                style={{
                  backgroundPositionX: `${-(activeSlideIndex * 96)}px`,
                }}
              />
            </div>
          </nav>
        );
      })()}

      {/* SLOW EYELID BLINK TRANSITION OVERLAY */}
      {showShutterEffect && (
        <div
          key={shutterKey}
          aria-hidden="true"
          className="fixed inset-0 z-[70] pointer-events-none overflow-hidden"
        >
          <div className="animate-blink-top absolute top-0 inset-x-0 h-[52%] bg-black shadow-[0_24px_40px_rgba(0,0,0,0.9)]" />
          <div className="animate-blink-bottom absolute bottom-0 inset-x-0 h-[52%] bg-black shadow-[0_-24px_40px_rgba(0,0,0,0.9)]" />
        </div>
      )}

      {/* FULLSCREEN 3D ROTATING GALLERY LIGHTBOX MODAL */}
      {selectedGalleryItem && selectedGalleryIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 backdrop-blur-xl transition-all duration-300"
          onClick={() => setSelectedGalleryIndex(null)}
        >
          <button
            className="absolute top-4 lg:top-6 right-4 lg:right-6 z-30 text-neutral-300 hover:text-white bg-white/5 hover:bg-white/15 p-3 lg:p-3.5 rounded-full border border-white/10 transition-colors shadow-2xl active:scale-95 group cursor-pointer"
            onClick={() => setSelectedGalleryIndex(null)}
            aria-label="Close Preview"
          >
            <X size={20} className="group-hover:scale-105 transition-transform" />
          </button>

          {/* Prev / Next Carousel Buttons (no blink, smooth 3D rotation) */}
          {gallery.items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  gallerySwiper?.slidePrev();
                }}
                className="hidden sm:flex items-center justify-center absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 bg-white/5 hover:bg-white/15 text-white p-3.5 rounded-full border border-white/10 backdrop-blur-md transition active:scale-95 cursor-pointer"
                aria-label="Previous Award"
              >
                <ChevronLeft size={26} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  gallerySwiper?.slideNext();
                }}
                className="hidden sm:flex items-center justify-center absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 bg-white/5 hover:bg-white/15 text-white p-3.5 rounded-full border border-white/10 backdrop-blur-md transition active:scale-95 cursor-pointer"
                aria-label="Next Award"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}

          {/* 3D Rotating Coverflow + Parallax + Pinch/Button Zoom Photo Carousel */}
          <div
            className="w-full max-w-6xl px-4 sm:px-14 py-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Swiper
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView="auto"
              simulateTouch
              allowTouchMove
              shortSwipes
              threshold={5}
              initialSlide={selectedGalleryIndex}
              speed={650}
              parallax
              keyboard={{ enabled: true }}
              coverflowEffect={{
                rotate: 36,
                stretch: -20,
                depth: 250,
                modifier: 1.15,
                slideShadows: true,
              }}
              modules={[EffectCoverflow, Parallax, Keyboard]}
              onSwiper={(s) => setGallerySwiper(s)}
              onSlideChange={(s) => {
                setSelectedGalleryIndex(s.activeIndex);
                s.allowTouchMove = true;
              }}
              className="w-full !overflow-visible py-4"
            >
              {gallery.items.map((item, idx) => {
                const isCurrent = selectedGalleryIndex === idx;
                const isPortrait = item.orientation === "portrait";

                return (
                  <SwiperSlide
                    key={idx}
                    className={
                      isPortrait
                        ? "!w-[72vw] sm:!w-[42vw] lg:!w-[28vw] max-w-[400px]"
                        : "!w-[84vw] sm:!w-[62vw] lg:!w-[48vw] max-w-[720px]"
                    }
                  >
                    <div className="flex flex-col items-center gap-4">
                      <ZoomableGalleryFrame
                        src={item.src}
                        alt={item.title[lang]}
                        isPortrait={isPortrait}
                        isCurrent={isCurrent}
                        onSelectSlide={() => gallerySwiper?.slideTo(idx)}
                        onZoomStateChange={(zoomed) => {
                          if (gallerySwiper) {
                            gallerySwiper.allowTouchMove = !zoomed;
                          }
                        }}
                      />

                      <div
                        data-swiper-parallax="-120"
                        className="text-center space-y-1 px-2"
                      >
                        <h3 className="text-sm lg:text-xl font-extrabold text-white tracking-wide font-sans bg-black/55 px-5 py-2 rounded-full border border-white/10 backdrop-blur shadow-md">
                          {item.title[lang]}
                        </h3>
                        <p className="text-[11px] font-mono text-neutral-400">
                          {item.issuer[lang]}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          {/* Minimal dot indicator for current award */}
          <div
            className="flex items-center gap-2 mt-2"
            onClick={(e) => e.stopPropagation()}
          >
            {gallery.items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => gallerySwiper?.slideTo(idx)}
                aria-label={`Award ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  selectedGalleryIndex === idx
                    ? "w-7 bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]"
                    : "w-1.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
