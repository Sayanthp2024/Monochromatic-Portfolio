import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../utils/portfolioData';
import { getLenisInstance, scrollToTarget } from '../utils/scroll';

const NAV_LINKS = [
  { num: '01', href: '#about', label: 'About' },
  { num: '02', href: '#education', label: 'Education' },
  { num: '03', href: '#skills', label: 'Skills' },
  { num: '04', href: '#projects', label: 'Projects' },
  { num: '05', href: '#experience', label: 'Experience' },
  { num: '06', href: '#contact', label: 'Contact' },
];

function StudioNavLink({ link, isActive, isDarkSurface, onSelect }) {
  const itemRef = useRef(null);
  const primaryRef = useRef(null);
  const cloneRef = useRef(null);
  const lineRef = useRef(null);
  const quickXRef = useRef(null);
  const quickYRef = useRef(null);

  useEffect(() => {
    const el = itemRef.current;
    if (!el) return undefined;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return undefined;

    quickXRef.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    quickYRef.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    return () => {
      gsap.killTweensOf([el, primaryRef.current, cloneRef.current, lineRef.current]);
    };
  }, []);

  const handleMouseEnter = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.to(primaryRef.current, {
      yPercent: -110,
      duration: 0.32,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    gsap.to(cloneRef.current, {
      yPercent: -100,
      duration: 0.32,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (!isActive) {
      gsap.to(lineRef.current, {
        scaleX: 1,
        duration: 0.32,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  const handleMouseMove = (e) => {
    if (!quickXRef.current || !quickYRef.current || !itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    quickXRef.current(relX * 4.5);
    quickYRef.current(relY * 2.5);
  };

  const handleMouseLeave = () => {
    quickXRef.current?.(0);
    quickYRef.current?.(0);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.to(primaryRef.current, {
      yPercent: 0,
      duration: 0.32,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    gsap.to(cloneRef.current, {
      yPercent: 0,
      duration: 0.32,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (!isActive) {
      gsap.to(lineRef.current, {
        scaleX: 0,
        duration: 0.28,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  useEffect(() => {
    if (!lineRef.current) return;
    gsap.to(lineRef.current, {
      scaleX: isActive ? 1 : 0,
      duration: 0.3,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, [isActive]);

  const textColor = isDarkSurface
    ? isActive
      ? 'text-white'
      : 'text-white/60 hover:text-white'
    : isActive
      ? 'text-[#0a0a0a]'
      : 'text-[#111]/65 hover:text-[#0a0a0a]';

  const underlineBg = isDarkSurface ? 'bg-white' : 'bg-[#111]';

  return (
    <a
      ref={itemRef}
      href={link.href}
      onClick={(e) => onSelect(e, link.href)}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative px-3 py-1.5 text-[0.74rem] font-mono uppercase tracking-[0.14em] rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
        isDarkSurface ? 'focus-visible:outline-white' : 'focus-visible:outline-[#111]'
      } ${textColor}`}
    >
      <span className="relative block overflow-hidden leading-[1.2]">
        <span ref={primaryRef} className="block will-change-transform">
          {link.label}
        </span>
        <span
          ref={cloneRef}
          aria-hidden="true"
          className="block absolute left-0 top-full w-full will-change-transform"
        >
          {link.label}
        </span>
      </span>
      <span
        ref={lineRef}
        aria-hidden="true"
        className={`absolute left-3 right-3 bottom-0.5 h-[1px] origin-left scale-x-0 ${underlineBg}`}
      />
    </a>
  );
}

export default function Navbar({ isVisible, isScrolled, isDarkSurface, isLoaded, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dockPosition, setDockPosition] = useState('bottom');

  const headerRef = useRef(null);
  const pillRef = useRef(null);
  const brandRef = useRef(null);
  const ctaRef = useRef(null);
  const menuBtnRef = useRef(null);
  const barTopRef = useRef(null);
  const barBotRef = useRef(null);

  const drawerRef = useRef(null);
  const drawerItemsRef = useRef([]);
  const drawerFooterRef = useRef(null);
  const drawerTlRef = useRef(null);
  const hasMountedRef = useRef(false);
  const dockRef = useRef('bottom');
  const prevDockRef = useRef('bottom');

  // Keep navbar hidden until all hero keyword logos are displayed (or scrolled past hero)
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldShow = (isLoaded && isVisible) || mobileOpen;

    if (prefersReducedMotion) {
      gsap.set(header, { opacity: shouldShow ? 1 : 0, y: 0 });
      return undefined;
    }

    const offsetY = dockRef.current === 'top' ? -24 : 24;
    const tween = gsap.to(header, {
      y: shouldShow ? 0 : offsetY,
      opacity: shouldShow ? 1 : 0,
      duration: shouldShow ? 0.45 : 0.26,
      ease: shouldShow ? 'power3.out' : 'power2.in',
      overwrite: 'auto',
    });

    return () => tween.kill();
  }, [isVisible, isLoaded, mobileOpen]);

  // Step 1: Animate navbar out before switching between bottom-of-hero and top dock
  useEffect(() => {
    const targetDock = isDarkSurface ? 'top' : 'bottom';
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      dockRef.current = targetDock;
      setDockPosition(targetDock);
      return undefined;
    }

    if (targetDock === dockRef.current) return undefined;

    const header = headerRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!header || prefersReducedMotion) {
      dockRef.current = targetDock;
      setDockPosition(targetDock);
      return undefined;
    }

    const exitY = dockRef.current === 'bottom' ? 22 : -22;
    const tween = gsap.to(header, {
      y: exitY,
      opacity: 0,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        dockRef.current = targetDock;
        setDockPosition(targetDock);
      },
    });

    return () => tween.kill();
  }, [isDarkSurface]);

  // Step 2: Animate navbar smoothly into the newly docked edge only when dockPosition itself changes
  useEffect(() => {
    if (prevDockRef.current === dockPosition) return undefined;
    prevDockRef.current = dockPosition;

    if (!isLoaded || !isVisible || !headerRef.current) return undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const enterY = dockPosition === 'top' ? -22 : 22;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: enterY, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, ease: 'power3.out' }
      );
    }, headerRef);

    return () => ctx.revert();
  }, [dockPosition, isLoaded, isVisible]);

  // Magnetic hover for brand mark, CTA, and Menu button
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return undefined;

    const attachMagnetic = (el, strengthX = 6, strengthY = 4) => {
      if (!el) return () => {};
      const qx = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
      const qy = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const rx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const ry = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        qx(rx * strengthX);
        qy(ry * strengthY);
      };
      const onLeave = () => {
        qx(0);
        qy(0);
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      return () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    };

    const detachBrand = attachMagnetic(brandRef.current, 5, 3);
    const detachCta = attachMagnetic(ctaRef.current, 6, 4);
    const detachMenu = attachMagnetic(menuBtnRef.current, 5, 3);

    return () => {
      detachBrand();
      detachCta();
      detachMenu();
    };
  }, []);

  // Build reusable GSAP timeline for the mobile/tablet studio drawer
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const closedClip =
      dockPosition === 'bottom' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)';
    const itemOffset = dockPosition === 'bottom' ? 40 : -32;

    const ctx = gsap.context(() => {
      gsap.set(drawer, {
        clipPath: closedClip,
        visibility: 'hidden',
        pointerEvents: 'none',
      });
      gsap.set(drawerItemsRef.current, { y: itemOffset, opacity: 0 });
      gsap.set(drawerFooterRef.current, { y: 18, opacity: 0 });

      const tl = gsap.timeline({
        paused: true,
        onStart: () => {
          gsap.set(drawer, { visibility: 'visible', pointerEvents: 'auto' });
        },
        onReverseComplete: () => {
          gsap.set(drawer, { visibility: 'hidden', pointerEvents: 'none' });
        },
      });

      if (prefersReducedMotion) {
        tl.to(drawer, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.01 })
          .to(drawerItemsRef.current, { y: 0, opacity: 1, duration: 0.01 }, 0)
          .to(drawerFooterRef.current, { y: 0, opacity: 1, duration: 0.01 }, 0);
      } else {
        tl.to(drawer, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.55,
          ease: 'power4.inOut',
        })
          .to(
            drawerItemsRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.055,
              ease: 'power3.out',
            },
            '-=0.25'
          )
          .to(
            drawerFooterRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: 'power3.out',
            },
            '-=0.3'
          );
      }

      drawerTlRef.current = tl;
    }, drawerRef);

    return () => ctx.revert();
  }, [dockPosition]);

  // Synchronize menu open/close state with GSAP drawer, hamburger morph, Lenis, and Escape key
  useEffect(() => {
    const lenis = getLenisInstance();
    const tl = drawerTlRef.current;

    if (mobileOpen) {
      lenis?.stop();
      tl?.timeScale(1).play();
      gsap.to(barTopRef.current, { y: 3.5, rotation: 45, duration: 0.28, ease: 'power2.out' });
      gsap.to(barBotRef.current, { y: -3.5, rotation: -45, duration: 0.28, ease: 'power2.out' });
    } else {
      lenis?.start();
      tl?.timeScale(1.35).reverse();
      gsap.to(barTopRef.current, { y: 0, rotation: 0, duration: 0.28, ease: 'power2.out' });
      gsap.to(barBotRef.current, { y: 0, rotation: 0, duration: 0.28, ease: 'power2.out' });
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (e) => {
      if (e.matches && mobileOpen) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleViewportChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleViewportChange);
      lenis?.start();
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    getLenisInstance()?.start();
    setMobileOpen(false);
    scrollToTarget(href);
  };

  const isTopDock = dockPosition === 'top';
  const positionClasses = isTopDock
    ? 'top-0 pt-3 px-4 md:px-8'
    : 'bottom-0 pb-4 md:pb-5 px-4 md:px-8';

  const containerClasses = isDarkSurface || mobileOpen
    ? 'bg-[#0b0b0b]/88 border-white/[0.12] text-white shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
    : isScrolled
      ? 'bg-white/85 border-black/[0.08] text-[#111] shadow-[0_10px_32px_rgba(0,0,0,0.12)]'
      : 'bg-white/75 border-black/[0.08] text-[#111] shadow-[0_8px_28px_rgba(0,0,0,0.08)]';

  const ctaClasses = isDarkSurface || mobileOpen
    ? 'bg-white text-[#080808] hover:bg-white/90 focus-visible:outline-white'
    : 'bg-[#111] text-white hover:bg-[#222] focus-visible:outline-[#111]';

  const menuBtnClasses = isDarkSurface || mobileOpen
    ? 'bg-white/[0.07] border-white/15 text-white hover:bg-white/[0.14] focus-visible:outline-white'
    : 'bg-black/[0.05] border-black/15 text-[#111] hover:bg-black/[0.1] focus-visible:outline-[#111]';

  return (
    <>
      <header
        ref={headerRef}
        aria-hidden={!((isLoaded && isVisible) || mobileOpen)}
        className={`fixed left-0 right-0 z-[60] pointer-events-none opacity-0 ${positionClasses}`}
      >
        <div
          ref={pillRef}
          className={`${
            (isLoaded && isVisible) || mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
          } max-w-[1200px] mx-auto rounded-full border backdrop-blur-xl px-4 md:px-6 h-13 md:h-14 flex items-center justify-between gap-4 transition-colors duration-500 ${containerClasses}`}
        >
          {/* Left: Studio Brand */}
          <a
            ref={brandRef}
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className={`text-[1.05rem] md:text-[1.12rem] font-black tracking-[-0.03em] rounded-full px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isDarkSurface || mobileOpen
                ? 'text-white focus-visible:outline-white'
                : 'text-[#111] focus-visible:outline-[#111]'
            }`}
          >
            Sayanth P<span className="opacity-40">.</span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <StudioNavLink
                key={link.href}
                link={link}
                isActive={activeSection === link.href.slice(1)}
                isDarkSurface={isDarkSurface && !mobileOpen}
                onSelect={handleLinkClick}
              />
            ))}
          </nav>

          {/* Right: CTA & Distinctive Menu Button */}
          <div className="flex items-center gap-2.5">
            <a
              ref={ctaRef}
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[0.74rem] font-mono uppercase tracking-[0.1em] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${ctaClasses}`}
            >
              Hire Me <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="studio-mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-[0.72rem] font-mono uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${menuBtnClasses}`}
            >
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
              <span className="flex flex-col justify-center gap-[5px] w-4 h-4" aria-hidden="true">
                <span
                  ref={barTopRef}
                  className="block w-full h-[1.5px] bg-current origin-center will-change-transform"
                />
                <span
                  ref={barBotRef}
                  className="block w-full h-[1.5px] bg-current origin-center will-change-transform"
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Studio Mobile / Tablet Fullscreen Menu Drawer */}
      <div
        ref={drawerRef}
        id="studio-mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
        aria-hidden={!mobileOpen}
        className={`lg:hidden fixed inset-0 z-[55] bg-[#080808]/95 backdrop-blur-2xl flex flex-col justify-between px-6 sm:px-10 ${
          isTopDock ? 'pt-24 pb-10' : 'pt-14 pb-24'
        }`}
      >
        <nav className="flex flex-col gap-2 my-auto" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <div key={link.href} className="overflow-hidden border-b border-white/[0.08]">
                <a
                  ref={(el) => {
                    drawerItemsRef.current[idx] = el;
                  }}
                  href={link.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`group flex items-baseline justify-between py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive ? 'text-white' : 'text-white/55 hover:text-white'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-white/35 tracking-widest">
                      {link.num}
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            );
          })}
        </nav>

        <div
          ref={drawerFooterRef}
          className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.08]"
        >
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            tabIndex={mobileOpen ? 0 : -1}
            className="font-mono text-xs text-white/60 hover:text-white transition-colors"
          >
            {CONTACT_INFO.email}
          </a>
          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileOpen ? 0 : -1}
                className="font-mono text-xs uppercase tracking-[0.14em] text-white/50 hover:text-white transition-colors"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
