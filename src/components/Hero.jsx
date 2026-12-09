import { Fragment, useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BrainCircuit,
  Code2,
  Crosshair,
  Gem,
  GitBranch,
  Layers,
  Lightbulb,
  MousePointerClick,
  Orbit,
  PenTool,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import heroBg from '../assets/bg.png';
import inkCloudVarA from '../assets/Create_variation_of_image_35865e2c_2K(1).png';
import inkCloudVarB from '../assets/Create_variation_of_image_adc06e63_2K(1).png';
import inkPopSprite from '../assets/Creating_clouds_for_popping_anim…_427525fc_2K(1).png';
import heroPhoto from '../assets/photo.png';
import { HERO_KEYWORDS } from '../utils/portfolioData';
import { scrollToTarget } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

function ReactLogoIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.05" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  );
}

const KEYWORD_ICONS = {
  developer: Code2,
  uiux: PenTool,
  'creative-coder': Sparkles,
  react: ReactLogoIcon,
  motion: Orbit,
  'pixel-perfect': Crosshair,
  innovation: Lightbulb,
  'open-source': GitBranch,
  'ai-ml': BrainCircuit,
  interaction: MousePointerClick,
  'problem-solver': Puzzle,
  'building-ideas': Layers,
  'digital-craft': Gem,
};

const TOP_OUTLINE_ROWS = [0.42, 0.56, 0.7, 0.85];
const BOTTOM_OUTLINE_ROWS = [0.85, 0.7, 0.56, 0.42];
const MAIN_NAME_CHARS = 'SAYANTH P'.split('');
const ROLE_SEGMENTS = ['Developer', '\u00D7', 'Designer'];

const POP_CLOUD_SRC_W = 1080;
const POP_CLOUD_SRC_H = 602;

const POP_CLOUD_CLIPS = {
  small: { x: 6, y: 230, w: 120, h: 138 },
  medium: { x: 127, y: 182, w: 157, h: 212 },
  large: { x: 285, y: 38, w: 780, h: 526 },
};

const POP_CLOUDS = [
  {
    id: 'pop-bg-bloom',
    depth: 'back',
    clip: POP_CLOUD_CLIPS.large,
    positionClass: 'hero-pop-cloud--lg-bloom',
    popAt: 0.42,
    popDuration: 0.72,
    startRotate: -8,
    targetRotate: -1.5,
    targetOpacity: 0.72,
    parallaxFromX: 0,
    parallaxToX: 18,
    parallaxFromY: -22,
    parallaxToY: 42,
    parallaxScale: 1.18,
    driftX: 12,
    driftY: -6,
    driftRot: 2,
  },
  {
    id: 'pop-mid-left',
    depth: 'mid',
    clip: POP_CLOUD_CLIPS.medium,
    positionClass: 'hero-pop-cloud--mid-left',
    popAt: 0.22,
    popDuration: 0.44,
    startRotate: -26,
    targetRotate: -10,
    targetOpacity: 0.84,
    parallaxFromX: 72,
    parallaxToX: -42,
    parallaxFromY: 75,
    parallaxToY: -108,
    parallaxScale: 1.16,
    driftX: -12,
    driftY: -9,
    driftRot: 5,
  },
  {
    id: 'pop-mid-right',
    depth: 'mid',
    clip: POP_CLOUD_CLIPS.medium,
    positionClass: 'hero-pop-cloud--mid-right',
    popAt: 0.34,
    popDuration: 0.46,
    startRotate: 24,
    targetRotate: 12,
    targetOpacity: 0.84,
    parallaxFromX: -76,
    parallaxToX: 46,
    parallaxFromY: 82,
    parallaxToY: -116,
    parallaxScale: 1.16,
    driftX: 14,
    driftY: -9,
    driftRot: -5,
  },
  {
    id: 'pop-front-top-left',
    depth: 'front',
    clip: POP_CLOUD_CLIPS.small,
    positionClass: 'hero-pop-cloud--front-top-left',
    popAt: 0.12,
    popDuration: 0.34,
    startRotate: -36,
    targetRotate: -14,
    targetOpacity: 0.9,
    parallaxFromX: 58,
    parallaxToX: -54,
    parallaxFromY: 110,
    parallaxToY: -185,
    parallaxScale: 1.28,
    driftX: -10,
    driftY: -10,
    driftRot: 6,
  },
  {
    id: 'pop-front-top-right',
    depth: 'front',
    clip: POP_CLOUD_CLIPS.small,
    positionClass: 'hero-pop-cloud--front-top-right',
    popAt: 0.2,
    popDuration: 0.36,
    startRotate: -165,
    targetRotate: -132,
    targetOpacity: 0.86,
    parallaxFromX: -58,
    parallaxToX: 52,
    parallaxFromY: 115,
    parallaxToY: -190,
    parallaxScale: 1.26,
    driftX: 10,
    driftY: -11,
    driftRot: -6,
  },
  {
    id: 'pop-front-bottom-left',
    depth: 'front',
    clip: POP_CLOUD_CLIPS.medium,
    positionClass: 'hero-pop-cloud--front-bottom-left',
    popAt: 0.5,
    popDuration: 0.42,
    startRotate: 42,
    targetRotate: 18,
    targetOpacity: 0.82,
    parallaxFromX: 46,
    parallaxToX: -48,
    parallaxFromY: 135,
    parallaxToY: -215,
    parallaxScale: 1.24,
    driftX: -12,
    driftY: 10,
    driftRot: -5,
  },
  {
    id: 'pop-front-bottom-right',
    depth: 'front',
    clip: POP_CLOUD_CLIPS.small,
    positionClass: 'hero-pop-cloud--front-bottom-right',
    popAt: 0.58,
    popDuration: 0.4,
    startRotate: 118,
    targetRotate: 144,
    targetOpacity: 0.88,
    parallaxFromX: -48,
    parallaxToX: 44,
    parallaxFromY: 140,
    parallaxToY: -220,
    parallaxScale: 1.3,
    driftX: 11,
    driftY: 10,
    driftRot: 6,
  },
];

const POP_CLOUD_BY_ID = Object.fromEntries(POP_CLOUDS.map((cloud) => [cloud.id, cloud]));

function getPopSpriteStyle(clip) {
  return {
    width: `${((POP_CLOUD_SRC_W / clip.w) * 100).toFixed(3)}%`,
    height: `${((POP_CLOUD_SRC_H / clip.h) * 100).toFixed(3)}%`,
    left: `${((-clip.x / clip.w) * 100).toFixed(3)}%`,
    top: `${((-clip.y / clip.h) * 100).toFixed(3)}%`,
  };
}

const SCATTER_ZONES = [
  { top: 12, left: 5 },
  { top: 19, left: 20 },
  { top: 31, left: 7 },
  { top: 43, left: 18 },
  { top: 55, left: 5 },
  { top: 66, left: 17 },
  { top: 76, left: 7 },
  { top: 13, right: 18 },
  { top: 23, right: 5 },
  { top: 36, right: 17 },
  { top: 49, right: 6 },
  { top: 62, right: 16 },
  { top: 74, right: 5 },
];

function createScatteredKeywords() {
  const shuffled = [...HERO_KEYWORDS];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return SCATTER_ZONES.map((zone, idx) => {
    const jitterTop = (Math.random() - 0.5) * 4.5;
    const jitterSide = (Math.random() - 0.5) * 4.5;
    const rotation = (Math.random() - 0.5) * 10;
    const targetScale = 0.92 + Math.random() * 0.18;

    return {
      ...shuffled[idx],
      top: `${(zone.top + jitterTop).toFixed(1)}%`,
      left: zone.left !== undefined ? `${Math.max(3, zone.left + jitterSide).toFixed(1)}%` : 'auto',
      right:
        zone.right !== undefined ? `${Math.max(3, zone.right + jitterSide).toFixed(1)}%` : 'auto',
      rotation: Number(rotation.toFixed(2)),
      targetScale: Number(targetScale.toFixed(2)),
    };
  });
}

export default function Hero({ isLoaded, onLogosReveal }) {
  const sectionRef = useRef(null);
  const bgHoverRef = useRef(null);
  const midCloudsHoverRef = useRef(null);
  const frontCloudsHoverRef = useRef(null);
  const bgRef = useRef(null);
  const inkVarARef = useRef(null);
  const inkVarBRef = useRef(null);
  const auraRef = useRef(null);
  const curtainDimRef = useRef(null);
  const photoAreaRef = useRef(null);
  const photoHoverRef = useRef(null);
  const photoRef = useRef(null);
  const stackRef = useRef(null);
  const mainScrollRef = useRef(null);
  const mainNameRef = useRef(null);
  const sparkleRef = useRef(null);
  const scrollCueRef = useRef(null);
  const bioCardRef = useRef(null);
  const keywordsLayerRef = useRef(null);
  const onLogosRevealRef = useRef(onLogosReveal);
  const navShownRef = useRef(false);
  const scatteredKeywords = useMemo(() => createScatteredKeywords(), []);

  useEffect(() => {
    onLogosRevealRef.current = onLogosReveal;
  }, [onLogosReveal]);

  // Start with ONLY the single center "SAYANTH P" visible;
  // keep inner outline rows collapsed behind it until scrolling begins
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onLogosRevealRef.current?.(true);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const topWraps = Array.from(stackRef.current?.querySelectorAll('.hero-scroll-top') || []);
      const bottomWraps = Array.from(
        stackRef.current?.querySelectorAll('.hero-scroll-bottom') || []
      );
      const mainTop = mainScrollRef.current?.offsetTop ?? 0;

      gsap.set([sparkleRef.current, scrollCueRef.current], {
        opacity: 1,
        y: 0,
      });
      const bioMaskWords = bioCardRef.current?.querySelectorAll('.hero-bio-mask-word');
      gsap.set(bioCardRef.current, {
        opacity: 0,
        scale: 0.96,
      });
      if (bioMaskWords?.length) {
        gsap.set(bioMaskWords, {
          yPercent: 130,
        });
      }
      const keywordNodes = keywordsLayerRef.current?.querySelectorAll('.hero-keyword-anchor');
      if (keywordNodes?.length) {
        gsap.set(keywordNodes, {
          opacity: 0,
          scale: 0.55,
          y: 18,
        });
      }
      const popCloudNodes = sectionRef.current?.querySelectorAll('.hero-pop-cloud');
      popCloudNodes?.forEach((cloudEl) => {
        const cfg = POP_CLOUD_BY_ID[cloudEl.dataset.cloudId];
        const popEl = cloudEl.querySelector('.hero-pop-cloud-pop');
        if (cfg) {
          gsap.set(cloudEl, {
            x: cfg.parallaxFromX,
            y: cfg.parallaxFromY,
            scale: 1,
          });
        }
        if (popEl) {
          gsap.set(popEl, {
            opacity: 0,
            scale: 0.08,
            rotation: cfg?.startRotate ?? 0,
          });
        }
      });
      gsap.set(curtainDimRef.current, {
        opacity: 0,
      });
      gsap.set(photoAreaRef.current, {
        y: 0,
        scale: 1,
        opacity: 1,
      });
      gsap.set(photoRef.current, {
        opacity: 1,
        scale: 1,
      });
      gsap.set(mainNameRef.current, {
        opacity: 1,
        scale: 1,
        letterSpacing: '0.03em',
      });

      [...topWraps, ...bottomWraps].forEach((wrap) => {
        const inner = wrap.querySelector('.hero-name-outline');
        if (inner) {
          gsap.set(inner, {
            opacity: 0,
            y: mainTop - wrap.offsetTop,
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven Hero choreography (no auto-splitting at rest):
  // - At rest (scroll = 0): ONLY single "SAYANTH P" text is visible
  // - Phase 0 (0.0 -> 0.5): Single "SAYANTH P" splits into 9 stacked rows on scroll
  // - Phase 1 (0.45 -> 1.45): Rows spread outward & zoom away while 13 logos + role pill pop in
  // - Phase 2 (1.45 -> 3.45): 2-second solo portrait + logos showcase hold
  // - Scrolling back up: reverses smoothly all the way back to the single "SAYANTH P" text
  useEffect(() => {
    if (!isLoaded) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const topWraps = Array.from(stackRef.current?.querySelectorAll('.hero-scroll-top') || []);
      const bottomWraps = Array.from(
        stackRef.current?.querySelectorAll('.hero-scroll-bottom') || []
      );
      const topInners = topWraps.map((w) => w.querySelector('.hero-name-outline')).filter(Boolean);
      const bottomInners = bottomWraps
        .map((w) => w.querySelector('.hero-name-outline'))
        .filter(Boolean);

      const bioMaskWords = Array.from(
        bioCardRef.current?.querySelectorAll('.hero-bio-mask-word') || []
      );
      const popCloudNodes = Array.from(
        sectionRef.current?.querySelectorAll('.hero-pop-cloud') || []
      );
      const heroScrollDist = 2000;
      const getCurtainDist = () => Math.max(window.innerHeight, 580);
      const curtainDist = getCurtainDist();
      const exitUnits = 3.45 * (curtainDist / heroScrollDist);

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${heroScrollDist + getCurtainDist()}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.8,
          invalidateOnRefresh: true,
          refreshPriority: 10,
          onUpdate: (self) => {
            const heroProgress = self.progress * (1 + getCurtainDist() / heroScrollDist);

            if (keywordsLayerRef.current) {
              keywordsLayerRef.current.style.pointerEvents =
                heroProgress > 0.25 && heroProgress < 1.05 ? 'auto' : 'none';
            }

            if (mainNameRef.current) {
              mainNameRef.current.style.pointerEvents = heroProgress < 0.32 ? 'auto' : 'none';
            }

            // Show navbar only after all 13 keyword logo elements have appeared (heroProgress >= 0.46)
            if (!navShownRef.current && heroProgress >= 0.46) {
              navShownRef.current = true;
              onLogosRevealRef.current?.(true);
            } else if (navShownRef.current && heroProgress < 0.4) {
              navShownRef.current = false;
              onLogosRevealRef.current?.(false);
            }
          },
        },
      });

      // Phase 0 (0.0 -> 0.5): Split from single "SAYANTH P" to multiple stacked elements on scroll
      if (topInners.length) {
        scrollTl.fromTo(
          topInners,
          {
            y: (idx) => (mainScrollRef.current?.offsetTop ?? 0) - topWraps[idx].offsetTop,
            opacity: 0,
            scale: 0.98,
          },
          {
            y: 0,
            opacity: (idx) => TOP_OUTLINE_ROWS[idx] ?? 0.7,
            scale: 1,
            duration: 0.5,
            ease: 'power3.out',
          },
          0
        );
      }

      if (bottomInners.length) {
        scrollTl.fromTo(
          bottomInners,
          {
            y: (idx) => (mainScrollRef.current?.offsetTop ?? 0) - bottomWraps[idx].offsetTop,
            opacity: 0,
            scale: 0.98,
          },
          {
            y: 0,
            opacity: (idx) => BOTTOM_OUTLINE_ROWS[idx] ?? 0.7,
            scale: 1,
            duration: 0.5,
            ease: 'power3.out',
          },
          0
        );
      }

      // Phase 1 (0.45 -> 1.45): Spread outward + zoom away on outer wrappers
      if (topWraps.length) {
        scrollTl.fromTo(
          topWraps,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
          },
          {
            y: (idx) => -68 * (topWraps.length - idx),
            scale: (idx) => 1.35 + (topWraps.length - idx) * 0.12,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 1.0,
            ease: 'power2.inOut',
          },
          0.45
        );

        scrollTl.fromTo(
          topInners,
          { letterSpacing: '0.03em' },
          { letterSpacing: '0.6em', duration: 1.0, ease: 'power2.inOut' },
          0.45
        );
      }

      if (bottomWraps.length) {
        scrollTl.fromTo(
          bottomWraps,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
          },
          {
            y: (idx) => 68 * (idx + 1),
            scale: (idx) => 1.35 + (idx + 1) * 0.12,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 1.0,
            ease: 'power2.inOut',
          },
          0.45
        );

        scrollTl.fromTo(
          bottomInners,
          { letterSpacing: '0.03em' },
          { letterSpacing: '0.6em', duration: 1.0, ease: 'power2.inOut' },
          0.45
        );
      }

      scrollTl
        .fromTo(
          mainScrollRef.current,
          {
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
          },
          {
            scale: 1.85,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 1.0,
            ease: 'power2.inOut',
          },
          0.45
        )
        .fromTo(
          mainNameRef.current,
          { letterSpacing: '0.03em' },
          {
            letterSpacing: '0.78em',
            duration: 1.0,
            ease: 'power2.inOut',
          },
          0.45
        )
        .fromTo(
          sparkleRef.current,
          { x: 0, y: 0, scale: 1, opacity: 1 },
          {
            x: 36,
            y: 24,
            scale: 1.6,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.in',
          },
          0.25
        )
        .fromTo(
          scrollCueRef.current,
          { y: 0, opacity: 1 },
          {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.in',
          },
          0.2
        )
        .to(
          photoAreaRef.current,
          {
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
          },
          0
        )
        .fromTo(
          bgRef.current,
          { scale: 1, yPercent: 0 },
          {
            scale: 1.07,
            yPercent: 4,
            duration: 1.45,
            ease: 'none',
          },
          0
        )
        // Pop up 13 scattered logos + clipped mask reveal for vintage role pill as text clears
        .fromTo(
          bioCardRef.current,
          {
            opacity: 0,
            scale: 0.96,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.28,
            ease: 'power2.out',
          },
          0.58
        )
        .fromTo(
          bioMaskWords,
          {
            yPercent: 130,
          },
          {
            yPercent: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power4.out',
          },
          0.68
        )
        .fromTo(
          keywordsLayerRef.current?.querySelectorAll('.hero-keyword-anchor') || [],
          {
            opacity: 0,
            scale: 0.45,
            y: 18,
            rotation: (idx) => (scatteredKeywords[idx]?.rotation ?? 0) * 1.8,
          },
          {
            opacity: 1,
            scale: (idx) => scatteredKeywords[idx]?.targetScale ?? 1,
            y: 0,
            rotation: (idx) => scatteredKeywords[idx]?.rotation ?? 0,
            duration: 0.45,
            stagger: { each: 0.055, from: 'random' },
            ease: 'back.out(1.75)',
          },
          0.55
        )
        // Phase 2 (1.45 -> 3.45): 2-second solo portrait + logos showcase hold
        .fromTo(
          photoRef.current,
          { scale: 1, yPercent: 0 },
          {
            scale: 1.07,
            yPercent: -2.5,
            duration: 2.0,
            ease: 'none',
          },
          1.45
        )
        .to(
          bgRef.current,
          {
            scale: 1.14,
            yPercent: 10,
            duration: 2.0,
            ease: 'none',
          },
          1.45
        );

      // Phase 3 (3.45 -> 3.45 + exitUnits): Hero remains pinned & sinks subtly underneath rising ink curtain
      scrollTl
        .to(
          photoAreaRef.current,
          {
            y: 74,
            scale: 0.94,
            opacity: 0.2,
            duration: exitUnits,
            ease: 'power1.inOut',
          },
          3.45
        )
        .to(
          bgRef.current,
          {
            yPercent: 16,
            scale: 1.2,
            opacity: 0.28,
            duration: exitUnits,
            ease: 'power1.inOut',
          },
          3.45
        )
        .to(
          keywordsLayerRef.current,
          {
            y: 54,
            opacity: 0.14,
            scale: 0.94,
            duration: exitUnits,
            ease: 'power1.inOut',
          },
          3.45
        )
        .to(
          bioCardRef.current,
          {
            y: 36,
            opacity: 0,
            scale: 0.94,
            duration: exitUnits * 0.72,
            ease: 'power1.in',
          },
          3.45
        )
        .to(
          curtainDimRef.current,
          {
            opacity: 0.68,
            duration: exitUnits,
            ease: 'power1.inOut',
          },
          3.45
        );

      // Popping cloud parallax across depth layers: continuous scroll travel + staggered radial pops
      popCloudNodes.forEach((cloudEl) => {
        const cfg = POP_CLOUD_BY_ID[cloudEl.dataset.cloudId];
        const popEl = cloudEl.querySelector('.hero-pop-cloud-pop');
        if (!cfg) return;

        scrollTl.fromTo(
          cloudEl,
          {
            x: cfg.parallaxFromX,
            y: cfg.parallaxFromY,
            scale: 1,
          },
          {
            x: cfg.parallaxToX,
            y: cfg.parallaxToY,
            scale: cfg.parallaxScale,
            duration: 3.45,
            ease: 'none',
          },
          0
        );

        if (popEl) {
          scrollTl.fromTo(
            popEl,
            {
              opacity: 0,
              scale: 0.08,
              rotation: cfg.startRotate,
            },
            {
              opacity: cfg.targetOpacity,
              scale: 1,
              rotation: cfg.targetRotate,
              duration: cfg.popDuration,
              ease: 'back.out(2.0)',
            },
            cfg.popAt
          );
        }
      });
    }, sectionRef);

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [isLoaded, scatteredKeywords]);

  // Continuous organic floating drift ("move here and there") on each logo medallion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const pills = keywordsLayerRef.current?.querySelectorAll('.hero-keyword-pill');
      pills?.forEach((pill, idx) => {
        const rangeX = (idx % 2 === 0 ? 1 : -1) * (10 + (idx % 4) * 3.5);
        const rangeY = (idx % 3 === 0 ? -1 : 1) * (10 + ((idx + 1) % 3) * 4);
        const rot = (idx % 2 === 0 ? 1 : -1) * (3 + (idx % 3));

        gsap.to(pill, {
          x: rangeX,
          y: rangeY,
          rotation: rot,
          duration: 3.1 + (idx % 5) * 0.55,
          delay: -(idx * 0.42),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      if (sparkleRef.current) {
        gsap.to(sparkleRef.current, {
          y: -8,
          rotation: 18,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Continuous opposing ink-cloud drift & breathing over bg.png
      if (inkVarARef.current) {
        gsap.fromTo(
          inkVarARef.current,
          { opacity: 0.26, scale: 0.99, x: -14, y: 8, rotation: -1.4 },
          {
            opacity: 0.56,
            scale: 1.05,
            x: 16,
            y: -10,
            rotation: 1.6,
            duration: 7.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }

      if (inkVarBRef.current) {
        gsap.fromTo(
          inkVarBRef.current,
          { opacity: 0.5, scale: 1.04, x: 16, y: -8, rotation: 1.6 },
          {
            opacity: 0.22,
            scale: 0.98,
            x: -16,
            y: 10,
            rotation: -1.5,
            duration: 8.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }

      const popCloudNodes = sectionRef.current?.querySelectorAll('.hero-pop-cloud');
      popCloudNodes?.forEach((cloudEl, idx) => {
        const cfg = POP_CLOUD_BY_ID[cloudEl.dataset.cloudId];
        const inner = cloudEl.querySelector('.hero-pop-cloud-inner');
        if (!cfg || !inner) return;
        gsap.to(inner, {
          x: cfg.driftX,
          y: cfg.driftY,
          rotation: cfg.driftRot,
          duration: 4.4 + idx * 0.65,
          delay: -(idx * 0.65),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Multi-plane pointer hover animation for the hero background, aura, and portrait
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return undefined;

    const bgX = gsap.quickTo(bgHoverRef.current, 'x', { duration: 0.9, ease: 'power3.out' });
    const bgY = gsap.quickTo(bgHoverRef.current, 'y', { duration: 0.9, ease: 'power3.out' });
    const bgRot = gsap.quickTo(bgHoverRef.current, 'rotation', {
      duration: 1.0,
      ease: 'power3.out',
    });
    const bgScale = gsap.quickTo(bgHoverRef.current, 'scale', {
      duration: 0.9,
      ease: 'power3.out',
    });

    const midX = gsap.quickTo(midCloudsHoverRef.current, 'x', {
      duration: 0.85,
      ease: 'power3.out',
    });
    const midY = gsap.quickTo(midCloudsHoverRef.current, 'y', {
      duration: 0.85,
      ease: 'power3.out',
    });
    const frontX = gsap.quickTo(frontCloudsHoverRef.current, 'x', {
      duration: 0.78,
      ease: 'power3.out',
    });
    const frontY = gsap.quickTo(frontCloudsHoverRef.current, 'y', {
      duration: 0.78,
      ease: 'power3.out',
    });

    const photoX = gsap.quickTo(photoHoverRef.current, 'x', {
      duration: 0.85,
      ease: 'power3.out',
    });
    const photoY = gsap.quickTo(photoHoverRef.current, 'y', {
      duration: 0.85,
      ease: 'power3.out',
    });

    const stackX = gsap.quickTo(stackRef.current, 'x', { duration: 0.8, ease: 'power3.out' });
    const stackY = gsap.quickTo(stackRef.current, 'y', { duration: 0.8, ease: 'power3.out' });
    const kwX = gsap.quickTo(keywordsLayerRef.current, 'x', {
      duration: 0.85,
      ease: 'power3.out',
    });
    const kwY = gsap.quickTo(keywordsLayerRef.current, 'y', {
      duration: 0.85,
      ease: 'power3.out',
    });

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      bgX(-nx * 24);
      bgY(-ny * 16);
      bgRot(nx * 0.9);
      bgScale(1.03);

      midX(-nx * 34);
      midY(-ny * 22);
      frontX(-nx * 48);
      frontY(-ny * 30);

      photoX(-nx * 10);
      photoY(-ny * 6);

      stackX(nx * 6);
      stackY(ny * 4);
      kwX(nx * 12);
      kwY(ny * 8);

      if (auraRef.current) {
        auraRef.current.style.setProperty('--hero-mx', `${e.clientX - rect.left}px`);
        auraRef.current.style.setProperty('--hero-my', `${e.clientY - rect.top}px`);
      }
    };

    const handleMouseLeave = () => {
      bgX(0);
      bgY(0);
      bgRot(0);
      bgScale(1);
      midX(0);
      midY(0);
      frontX(0);
      frontY(0);
      photoX(0);
      photoY(0);
      stackX(0);
      stackY(0);
      kwX(0);
      kwY(0);
    };

    section.addEventListener('mousemove', handleMouseMove, { passive: true });
    section.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Crisp per-character kinetic hover: letters move here & there around the cursor without distortion
  useEffect(() => {
    const textEl = mainNameRef.current;
    if (!textEl) return undefined;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return undefined;

    const charEls = Array.from(textEl.querySelectorAll('.hero-liquid-char'));
    let driftTween = null;

    const handleEnter = () => {
      driftTween?.kill();
      driftTween = gsap.to(charEls, {
        y: (idx) => (idx % 2 === 0 ? -9 : 9),
        rotation: (idx) => (idx % 2 === 0 ? -3.5 : 3.5),
        duration: 0.75,
        stagger: { each: 0.045, from: 'center' },
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    };

    const handleMove = (e) => {
      charEls.forEach((charEl, idx) => {
        const cr = charEl.getBoundingClientRect();
        const cx = cr.left + cr.width / 2;
        const cy = cr.top + cr.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const radius = 220;

        if (dist < radius) {
          const force = 1 - dist / radius;
          const pushX = (dx / (dist || 1)) * force * -26;
          const pushY = (dy / (dist || 1)) * force * -28;
          gsap.to(charEl, {
            x: pushX,
            y: pushY,
            rotation: (idx % 2 === 0 ? 1 : -1) * force * 8,
            duration: 0.35,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        } else {
          gsap.to(charEl, {
            x: 0,
            rotation: 0,
            duration: 0.45,
            ease: 'elastic.out(1, 0.55)',
            overwrite: 'auto',
          });
        }
      });
    };

    const handleLeave = () => {
      driftTween?.kill();
      driftTween = null;

      gsap.to(charEls, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
      });
    };

    textEl.addEventListener('mouseenter', handleEnter);
    textEl.addEventListener('mousemove', handleMove, { passive: true });
    textEl.addEventListener('mouseleave', handleLeave);

    return () => {
      driftTween?.kill();
      gsap.killTweensOf(charEls);
      textEl.removeEventListener('mouseenter', handleEnter);
      textEl.removeEventListener('mousemove', handleMove);
      textEl.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  // Gooey liquid stretch & droplet merge on hovering logo medallions
  useEffect(() => {
    const layer = keywordsLayerRef.current;
    if (!layer) return undefined;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return undefined;

    const pills = Array.from(layer.querySelectorAll('.hero-keyword-pill'));
    const cleanups = [];

    pills.forEach((pill) => {
      const blob = pill.querySelector('.hero-keyword-blob');
      const droplet = pill.querySelector('.hero-keyword-droplet');
      if (!blob || !droplet) return;

      const onMove = (e) => {
        const rect = pill.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

        gsap.to(blob, {
          x: dx * 0.22,
          y: dy * 0.22,
          scaleX: 1.24,
          scaleY: 0.92,
          rotation: angle,
          duration: 0.3,
          ease: 'power3.out',
          overwrite: 'auto',
        });

        gsap.to(droplet, {
          x: dx * 0.65,
          y: dy * 0.65,
          scale: 0.85,
          opacity: 1,
          duration: 0.28,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      };

      const onLeave = () => {
        gsap.to(blob, {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          duration: 0.65,
          ease: 'elastic.out(1, 0.45)',
          overwrite: 'auto',
        });

        gsap.to(droplet, {
          x: 0,
          y: 0,
          scale: 0.35,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.inOut',
          overwrite: 'auto',
        });
      };

      pill.addEventListener('mousemove', onMove, { passive: true });
      pill.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        pill.removeEventListener('mousemove', onMove);
        pill.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  const renderPopClouds = (depth) =>
    POP_CLOUDS.filter((cloud) => cloud.depth === depth).map((cloud) => (
      <div
        key={cloud.id}
        data-cloud-id={cloud.id}
        className={`hero-pop-cloud ${cloud.positionClass}`}
      >
        <div className="hero-pop-cloud-pop">
          <div
            className="hero-pop-cloud-inner"
            style={{ aspectRatio: `${cloud.clip.w} / ${cloud.clip.h}` }}
          >
            <img
              src={inkPopSprite}
              alt=""
              className="hero-pop-cloud-sprite"
              style={getPopSpriteStyle(cloud.clip)}
              decoding="async"
            />
          </div>
        </div>
      </div>
    ));

  return (
    <section ref={sectionRef} className="hero-fullpage" id="home">
      {/* Inline SVG filter for gooey hover on logo medallions */}
      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="hero-pill-goo" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            />
          </filter>
        </defs>
      </svg>
      {/* Background depth plane (z=1): bg.png + continuous variations + deep bloom cloud */}
      <div ref={bgHoverRef} className="hero-bg-hover" aria-hidden="true">
        <div ref={bgRef} className="hero-bg-stage">
          <div
            className="hero-bg"
            id="heroBg"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <img
            ref={inkVarARef}
            src={inkCloudVarA}
            alt=""
            className="hero-ink-variation hero-ink-variation--a"
            decoding="async"
          />
          <img
            ref={inkVarBRef}
            src={inkCloudVarB}
            alt=""
            className="hero-ink-variation hero-ink-variation--b"
            decoding="async"
          />
        </div>
        <div className="hero-pop-clouds">{renderPopClouds('back')}</div>
      </div>

      {/* Subtle pointer-reactive radial ink aura */}
      <div ref={auraRef} className="hero-bg-aura" aria-hidden="true" />

      {/* Mid-ground depth plane (z=2): flank popping clouds behind portrait */}
      <div
        ref={midCloudsHoverRef}
        className="hero-parallax-plane hero-parallax-plane--mid"
        aria-hidden="true"
      >
        {renderPopClouds('mid')}
      </div>

      {/* Centered portrait photo blended into the ink splash */}
      <div ref={photoAreaRef} className="hero-photo-area">
        <div ref={photoHoverRef} className="hero-photo-hover">
          <img
            ref={photoRef}
            src={heroPhoto}
            alt="Sayanth P"
            className="hero-photo-blend"
            id="heroPhoto"
          />
        </div>
      </div>

      {/* Foreground depth plane (z=4): fast upward-rushing edge clouds in front of portrait */}
      <div
        ref={frontCloudsHoverRef}
        className="hero-parallax-plane hero-parallax-plane--front"
        aria-hidden="true"
      >
        {renderPopClouds('front')}
      </div>

      {/* Stacked repeating SAYANTH P typography (outlines + solid center) */}
      <div ref={stackRef} className="hero-name-stack">
        {TOP_OUTLINE_ROWS.map((op, idx) => (
          <div key={`top-${idx}`} className="hero-row-scroll hero-scroll-top" aria-hidden="true">
            <span
              className="hero-name-row hero-name-outline hero-name-top"
              data-target-opacity={op}
            >
              SAYANTH P
            </span>
          </div>
        ))}

        <div ref={mainScrollRef} className="hero-row-scroll">
          <h1 ref={mainNameRef} className="hero-name-row hero-name-solid" aria-label="SAYANTH P">
            {MAIN_NAME_CHARS.map((char, idx) => (
              <span key={`char-${idx}`} className="hero-liquid-char" aria-hidden="true">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
        </div>

        {BOTTOM_OUTLINE_ROWS.map((op, idx) => (
          <div key={`bot-${idx}`} className="hero-row-scroll hero-scroll-bottom" aria-hidden="true">
            <span
              className="hero-name-row hero-name-outline hero-name-bottom"
              data-target-opacity={op}
            >
              SAYANTH P
            </span>
          </div>
        ))}
      </div>

      {/* Scroll-triggered logo medallions popping up randomly and floating organically */}
      <div ref={keywordsLayerRef} className="hero-keywords-layer">
        {scatteredKeywords.map((kw) => {
          const Icon = KEYWORD_ICONS[kw.id] || Code2;
          return (
            <div
              key={kw.id}
              className="hero-keyword-anchor"
              style={{
                '--kw-top': kw.top,
                '--kw-left': kw.left,
                '--kw-right': kw.right,
              }}
            >
              <div
                className="hero-keyword-pill"
                title={kw.label}
                aria-label={kw.label}
                data-tooltip={kw.label}
              >
                <div className="hero-keyword-goo-shell" aria-hidden="true">
                  <span className="hero-keyword-blob" />
                  <span className="hero-keyword-droplet" />
                </div>
                <Icon className="hero-keyword-icon" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Minimal role title revealed via upward clipping mask during scroll showcase */}
      <div ref={bioCardRef} className="hero-bio-card" aria-live="polite">
        <p className="hero-bio-role">
          {ROLE_SEGMENTS.map((segment, idx) => (
            <Fragment key={segment}>
              {idx > 0 ? ' ' : null}
              <span className="hero-bio-mask">
                <span className="hero-bio-mask-word">{segment}</span>
              </span>
            </Fragment>
          ))}
        </p>
      </div>

      {/* Subtle 4-point sparkle accent bottom-right */}
      <svg
        ref={sparkleRef}
        className="hero-sparkle"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 2C24 14.15 33.85 24 46 24C33.85 24 24 33.85 24 46C24 33.85 14.15 24 2 24C14.15 24 24 14.15 24 2Z"
          stroke="rgba(0,0,0,0.12)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Minimal scroll indicator */}
      <button
        ref={scrollCueRef}
        type="button"
        onClick={() => scrollToTarget('#about')}
        className="hero-scroll-cue"
        aria-label="Scroll to explore"
      >
        <span className="hero-scroll-line" aria-hidden="true" />
        <span>Scroll</span>
      </button>

      {/* Darkening ink veil when sticky Hero sinks beneath the rising About curtain */}
      <div ref={curtainDimRef} className="hero-curtain-dim" aria-hidden="true" />
    </section>
  );
}
