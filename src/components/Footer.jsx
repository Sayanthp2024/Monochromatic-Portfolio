import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { FOOTER_NAV_LINKS, SOCIAL_LINKS } from '../utils/portfolioData';
import { scrollToTarget } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
};

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const blocks = footerRef.current?.querySelectorAll('.footer-reveal');
      if (blocks?.length) {
        gsap.fromTo(
          blocks,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <footer ref={footerRef} className="footer">
      <div className="wrap">
        <div className="footer-inner">
          <div className="footer-brand footer-reveal">
            <span className="brand">
              Sayanth P<span>.</span>
            </span>
            <p>
              <em className="font-serif italic text-[#e8e1d5]/80 text-[0.95rem]">
                Developer &times; Designer
              </em>{' '}
              based in Kannur, Kerala.
              <br />
              Building things that matter.
            </p>
          </div>

          <nav className="footer-nav footer-reveal" aria-label="Footer Navigation">
            {FOOTER_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials footer-reveal">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon];
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  whileHover={{ y: -2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                >
                  <Icon />
                </motion.a>
              );
            })}
          </div>
        </div>

        <div className="footer-bottom footer-reveal">
          <p>&copy; 2026 Sayanth. All rights reserved.</p>
          <p>
            Designed &amp; Built with <span>&#9829;</span> by Sayanth
          </p>
        </div>
      </div>
    </footer>
  );
}
