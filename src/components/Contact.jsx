import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, Clock, Github, Linkedin, Mail, MapPin, Send, Twitter } from 'lucide-react';
import { useSplitReveal } from '../hooks/useSplitReveal';
import { CONTACT_INFO, SOCIAL_LINKS } from '../utils/portfolioData';
import Button from './Button';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
};

export default function Contact() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const titleRef = useRef(null);
  const leadRef = useRef(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useSplitReveal(titleRef, {
    types: 'lines,words',
    start: 'top 84%',
    duration: 0.95,
    stagger: 0.05,
  });

  useSplitReveal(leadRef, {
    types: 'lines,words',
    start: 'top 84%',
    duration: 0.75,
    stagger: 0.015,
    delay: 0.08,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const detailNodes = leftRef.current?.querySelectorAll('.contact-stagger');
      if (detailNodes?.length) {
        gsap.fromTo(
          detailNodes,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        rightRef.current,
        { x: 28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage(null);

    const payload = {
      access_key: CONTACT_INFO.web3FormsKey,
      name: formState.name,
      email: formState.email,
      subject: formState.subject,
      message: formState.message,
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatusMessage({
          type: 'success',
          text: "Message sent! I'll get back to you soon.",
        });
        setFormState({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatusMessage(null), 5000);
      } else {
        setStatusMessage({
          type: 'error',
          text: 'Something went wrong! Please try again.',
        });
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'An error occurred while sending the message.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section ref={sectionRef} className="section section-dark" id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div ref={leftRef} className="contact-left">
            <div className="sec-label contact-stagger">// 06 — Contact</div>
            <h2 ref={titleRef} className="sec-title">
              Let&apos;s Build
              <br />
              <em>Something Great</em>
            </h2>
            <p ref={leadRef} className="contact-lead">
              Have a project in mind, a collaboration idea, or just want to say hi? I&apos;m always
              open to a good conversation. Drop me a message and I&apos;ll get back to you within
              24 hours.
            </p>

            <div className="contact-details">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="c-detail contact-stagger"
                data-cursor-label="MAIL"
              >
                <div className="c-icon">
                  <Mail />
                </div>
                <div>
                  <span>Email</span>
                  <strong>{CONTACT_INFO.email}</strong>
                </div>
              </a>

              <div className="c-detail contact-stagger">
                <div className="c-icon">
                  <MapPin />
                </div>
                <div>
                  <span>Location</span>
                  <strong>{CONTACT_INFO.location}</strong>
                </div>
              </div>

              <div className="c-detail contact-stagger">
                <div className="c-icon">
                  <Clock />
                </div>
                <div>
                  <span>Response Time</span>
                  <strong>{CONTACT_INFO.responseTime}</strong>
                </div>
              </div>
            </div>

            <div className="contact-socials contact-stagger">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon];
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    <Icon />
                    {social.name}
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div ref={rightRef} className="contact-right">
            <form id="contactForm" className="c-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="cname">Name</label>
                  <input
                    id="cname"
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="cemail">Email</label>
                  <input
                    id="cemail"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="csubject">Subject</label>
                <input
                  id="csubject"
                  name="subject"
                  type="text"
                  placeholder="Project Inquiry / Collaboration"
                  value={formState.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="cmessage">Message</label>
                <textarea
                  id="cmessage"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, idea, or just say hello..."
                  value={formState.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <Button
                type="submit"
                variant="solid"
                className="btn-full"
                id="sendBtn"
                disabled={isSending}
              >
                {isSending ? (
                  'Sending…'
                ) : (
                  <>
                    Send Message <Send />
                  </>
                )}
              </Button>

              <AnimatePresence>
                {statusMessage && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`form-ok ${
                      statusMessage.type === 'error' ? '!border-red-500/40 !text-red-300' : ''
                    }`}
                    id="formOk"
                  >
                    <CheckCircle /> {statusMessage.text}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
