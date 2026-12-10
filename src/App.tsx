import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];
const labels = [
  { text: 'Computer science student', className: 'label-student' },
  { text: 'AI / machine learning', className: 'label-ai' },
  { text: 'Reliance Foundation scholar', className: 'label-scholar' },
  { text: 'Singularity Research Lab', className: 'label-singularity' },
  { text: 'Prajna Kritrima Lab', className: 'label-prajna' },
  { text: 'Project builder', className: 'label-builder' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sceneRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const navLinks = navRef.current?.querySelectorAll('a') ?? [];
      const footerItems = footerRef.current?.querySelectorAll('.footer-reveal') ?? [];
      const labelItems = labelsRef.current?.querySelectorAll('.edge-label') ?? [];

      if (reduceMotion) {
        gsap.set([sceneRef.current, logoRef.current, navLinks, introRef.current, nameRef.current, taglineRef.current, roleRef.current, actionsRef.current, socialRef.current, footerItems, labelItems], { opacity: 1, y: 0, filter: 'blur(0px)' });
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .fromTo(sceneRef.current, { opacity: 0 }, { opacity: 1, duration: 1.2 })
        .fromTo(logoRef.current, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.65 }, 1.05)
        .fromTo(navLinks, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 }, 1.18)
        .fromTo(introRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, 2.05)
        .fromTo(nameRef.current, { opacity: 0, y: 30, filter: 'blur(16px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.45, ease: 'power4.out' }, 2.7)
        .fromTo([taglineRef.current, roleRef.current], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.75, stagger: 0.12 }, 4.6)
        .fromTo(actionsRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.75 }, 5.3)
        .fromTo(socialRef.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.65 }, 5.7)
        .fromTo(footerItems, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, 5.95)
        .fromTo(labelItems, { opacity: 0 }, { opacity: 1, duration: 0.7, stagger: 0.1 }, 4.8);
    }, sceneRef);

    return () => context.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={sceneRef} className="cinematic-home">
      <div className="scene" aria-hidden="true">
        <div className="base-scene" />
        <div className="sky-window">
          <div className="sky-rotation">
            <img className="sky-image" src="/layers/sky-clouds-oversized.png" alt="" aria-hidden="true" />
          </div>
        </div>
        <div className="moon-layer" />
        <div className="vignette" />
      </div>

      <header className="site-header">
        <a ref={logoRef} className="brand-mark" href="#home" aria-label="Harish Kumar home">HK<span>.</span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
        <nav ref={navRef} className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={item === 'Home' ? '#home' : '#' + item.toLowerCase()} onClick={closeMenu}>{item}</a>
          ))}
        </nav>
      </header>

      <div ref={labelsRef} className="edge-labels" aria-hidden="true">
        {labels.map((label) => <span key={label.text} className={'edge-label ' + label.className}>{label.text}</span>)}
      </div>

      <section id="home" className="hero-content" aria-labelledby="hero-name">
        <p ref={introRef} className="hero-intro">Hello, I&apos;m</p>
        <h1 ref={nameRef} id="hero-name">Harish Kumar</h1>
        <div className="hero-copy">
          <p ref={taglineRef} className="tagline">Building intelligent solutions.<br />Creating impact.</p>
          <p ref={roleRef} className="role">AI/ML Enthusiast <span>|</span> Software Developer</p>
        </div>
        <div ref={actionsRef} className="hero-actions">
          <a className="button button-light" href="#projects">Explore my work <ArrowUpRight size={15} strokeWidth={1.5} /></a>
          <a className="button button-quiet" href="#resume" onClick={(event) => event.preventDefault()}>Download resume <span className="button-note">soon</span></a>
        </div>
      </section>

      <div ref={socialRef} className="social-links">
        <a href="https://github.com/harish18chappati" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} strokeWidth={1.4} /></a>
        <span className="social-divider" />
        <span className="social-placeholder" aria-label="LinkedIn not provided"><Linkedin size={16} strokeWidth={1.4} /></span>
        <span className="social-divider" />
        <span className="social-placeholder" aria-label="Email not provided"><Mail size={16} strokeWidth={1.4} /></span>
      </div>

      <footer ref={footerRef} className="site-footer">
        <p className="footer-reveal footer-note">Based in India <span className="footer-dot" /> Open to meaningful work</p>
        <a className="footer-reveal scroll-cue" href="#projects">Scroll to explore <ArrowDown size={14} strokeWidth={1.4} /></a>
        <a className="footer-reveal connect-link" href="#contact">Let&apos;s connect <ArrowRight size={15} strokeWidth={1.4} /></a>
      </footer>
    </main>
  );
}

export default App;
