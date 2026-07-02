import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, ArrowDown, ShieldCheck, Battery, Zap, Recycle, VolumeX, Camera, Smartphone, Compass } from 'lucide-react';

export interface PhoneColor {
  id: string;
  name: string;
  bgGradient: string;
  bodyColor: string;
  accentColor: string;
  screenGradient: string;
  highlight: string;
  rimColor: string;
}

const bephoneHeroImg = 'https://github.com/Hellomyfriend19/Bephone/blob/main/src/assets/images/bephone_models_1783009578180.png?raw=true';
const frameImg = 'https://github.com/Hellomyfriend19/Bephone/blob/main/src/assets/images/frame.png?raw=true';
const bephoneLogoImg = 'https://github.com/Hellomyfriend19/Bephone/blob/main/src/assets/images/bephonelogo.png?raw=true';

// Declare global GSAP objects to prevent TS compiler errors
const { gsap, ScrollTrigger, ScrollToPlugin, ScrollSmoother } = window as any;

// Premium Color Palettes for Bephone
const FINISHES: PhoneColor[] = [
  {
    id: 'charcoal',
    name: 'Satin Slate',
    bgGradient: 'linear-gradient(180deg, #1e1e21 0%, #0d0d0f 100%)',
    bodyColor: '#1c1c1f',
    accentColor: '#f4f4f5',
    screenGradient: 'linear-gradient(135deg, #09090b 0%, #2e2e33 100%)',
    highlight: '#ffffff',
    rimColor: '#3f3f46',
  },
  {
    id: 'sand',
    name: 'Desert Gold',
    bgGradient: 'linear-gradient(180deg, #322b24 0%, #14110e 100%)',
    bodyColor: '#2a221b',
    accentColor: '#f7ede2',
    screenGradient: 'linear-gradient(135deg, #1c1510 0%, #46392c 100%)',
    highlight: '#fce3b4',
    rimColor: '#8a7a6c',
  },
  {
    id: 'silver',
    name: 'Glacier Silver',
    bgGradient: 'linear-gradient(180deg, #dfdfe3 0%, #b8b8be 100%)',
    bodyColor: '#d6d6db',
    accentColor: '#111115',
    screenGradient: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
    highlight: '#ffffff',
    rimColor: '#a1a1aa',
  },
  {
    id: 'sage',
    name: 'Forest Sage',
    bgGradient: 'linear-gradient(180deg, #2b332b 0%, #111511 100%)',
    bodyColor: '#222922',
    accentColor: '#f2fcf2',
    screenGradient: 'linear-gradient(135deg, #0e170e 0%, #243524 100%)',
    highlight: '#c1ecc1',
    rimColor: '#526352',
  },
];

export default function App() {
  const [selectedColor, setSelectedColor] = useState<PhoneColor>(FINISHES[0]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Animation Refs
  const heroRef = useRef<HTMLDivElement>(null);
  const designRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const colorRef = useRef<HTMLDivElement>(null);
  const performanceRef = useRef<HTMLDivElement>(null);

  // Phone Position/Rotation values driven by Scroll Trigger or scroll-linked state
  const [heroScrollProg, setHeroScrollProg] = useState(0);
  const [designScrollProg, setDesignScrollProg] = useState(0);

  // Counter states for Performance chapter
  const [batteryHours, setBatteryHours] = useState(0);
  const [chipSpeed, setChipSpeed] = useState(0);
  const [recycledPercent, setRecycledPercent] = useState(0);
  const hasCountedUpRef = useRef(false);

  // Handle header background appearance on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Multi-section scroll tracker for fallback & dynamic rotations
  useEffect(() => {
    const handleScrollTracking = () => {
      // 1. Hero scroll progress (for slight rotation)
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const totalHeight = window.innerHeight || 1;
        const scrolled = Math.max(0, Math.min(1, -rect.top / totalHeight));
        setHeroScrollProg(isNaN(scrolled) ? 0 : scrolled);
      }

      // 2. Design section scroll progress (scroll-scrubbed 3D rotation)
      if (designRef.current) {
        const rect = designRef.current.getBoundingClientRect();
        const divisor = rect.height - window.innerHeight;
        const progress = divisor > 0 ? Math.max(0, Math.min(1, -rect.top / divisor)) : 0;
        setDesignScrollProg(isNaN(progress) ? 0 : progress);
      }
    };

    window.addEventListener('scroll', handleScrollTracking);
    // Initial check
    handleScrollTracking();
    return () => window.removeEventListener('scroll', handleScrollTracking);
  }, []);

  // GSAP integration with ScrollTrigger and ScrollSmoother
  useEffect(() => {
    // Register plugins including ScrollSmoother
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, ScrollSmoother);

    const ctx = gsap.context(() => {
      // Create ScrollSmoother if available
      let smootherInstance: any = null;
      if (ScrollSmoother) {
        smootherInstance = ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1.2,
          effects: true,
          smoothTouch: 0.1,
        });
      }

      // Fade-in animations for hero text
      gsap.fromTo(
        '#hero-title-group > *',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power4.out' }
      );

      if (window.innerWidth > 768) {
        // Pine/Sticky design section rotation
        gsap.to('#design-phone-container', {
          scrollTrigger: {
            trigger: '#design-chapter',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
          ease: 'none',
        });
      }

      // Pinned Camera Chapter Timeline with side-sliding lens features
      const cameraTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '#camera-chapter',
          start: 'top top',
          end: '+=250%',
          pin: '#camera-pin-container',
          pinSpacing: true,
          scrub: 1,
        }
      });

      gsap.set('.camera-box-1', { x: '-100vw', opacity: 0, pointerEvents: 'none' });
      gsap.set('.camera-box-2', { x: '100vw', opacity: 0, pointerEvents: 'none' });
      gsap.set('.camera-box-3', { x: '-100vw', opacity: 0, pointerEvents: 'none' });

      cameraTimeline
        // Slide Box 1 in from Left
        .to('.camera-box-1', {
          x: '0vw',
          opacity: 1,
          pointerEvents: 'auto',
          duration: 1.2,
          ease: 'power2.out'
        })
        .to({}, { duration: 0.8 })
        // Box 1 exits Left, Box 2 enters Right
        .to('.camera-box-1', {
          x: '-100vw',
          opacity: 0,
          pointerEvents: 'none',
          duration: 1.2,
          ease: 'power2.in'
        })
        .to('.camera-box-2', {
          x: '0vw',
          opacity: 1,
          pointerEvents: 'auto',
          duration: 1.2,
          ease: 'power2.out'
        }, '<')
        .to({}, { duration: 0.8 })
        // Box 2 exits Right, Box 3 enters Left
        .to('.camera-box-2', {
          x: '100vw',
          opacity: 0,
          pointerEvents: 'none',
          duration: 1.2,
          ease: 'power2.in'
        })
        .to('.camera-box-3', {
          x: '0vw',
          opacity: 1,
          pointerEvents: 'auto',
          duration: 1.2,
          ease: 'power2.out'
        }, '<')
        .to({}, { duration: 1 });

      // Logo & Mark Chapter Timeline (comes in from left, rotates 90 degrees, moves left per character reveal of "bubuvar")
      const logoTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '#color-selector',
          start: 'top top',
          end: '+=300%',
          pin: '#logo-pin-container',
          pinSpacing: true,
          scrub: 1,
        }
      });

      const isMobile = window.innerWidth < 768;
      const stdWidth = isMobile ? 26 : 56;
      const firstExtra = isMobile ? 16 : 32;

      // Initial styles - keep letters hidden and widths at 0
      gsap.set('.logo-wrapper', { x: '-100vw', rotation: 0 });
      gsap.set('.logo-letter-wrapper', { width: 0 });
      gsap.set('.logo-letter', { opacity: 0, scale: 0, y: 30 });

      logoTimeline
        // 1. Logo comes in from Left and centers itself (x is 0)
        .to('.logo-wrapper', {
          x: 0,
          duration: 1.5,
          ease: 'power2.out',
        })
        // 2. Small pause
        .to({}, { duration: 0.4 })
        // 3. Logo rotates 90 degrees
        .to('.logo-wrapper', {
          rotation: 90,
          duration: 1.2,
          ease: 'power2.inOut',
        })
        // 4. Small pause
        .to({}, { duration: 0.4 });

      // 5. Staggered letter reveal with smooth width expansion
      const wrappers = gsap.utils.toArray('.logo-letter-wrapper');
      wrappers.forEach((wrapper: any, index: number) => {
        const letter = wrapper.querySelector('.logo-letter');
        const targetWidth = index === 0 ? (stdWidth + firstExtra) : stdWidth;
        const label = `letter-${index}`;

        // Wrapper expands in width, naturally pushing subsequent items right
        // and causing the centered logo container to shift left to maintain center alignment.
        logoTimeline.to(wrapper, {
          width: targetWidth,
          duration: 0.8,
          ease: 'power2.out',
        }, label);

        // Letter rises and reveals with back-easing bounce inside the expanding viewport
        if (letter) {
          logoTimeline.to(letter, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: 'back.out(1.5)',
          }, label);
        }

        // Small pause after each letter is forged
        logoTimeline.to({}, { duration: 0.3 });
      });

      // Track active section for side indicators and navbar
      const sectionsList = [
        { id: 'hero', name: 'hero' },
        { id: 'design-chapter', name: 'design' },
        { id: 'camera-chapter', name: 'camera' },
        { id: 'color-selector', name: 'color' },
        { id: 'performance-chapter', name: 'performance' },
        { id: 'closing-cta', name: 'buy' }
      ];

      sectionsList.forEach((section) => {
        ScrollTrigger.create({
          trigger: `#${section.id}`,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => {
            if (self.isActive) {
              setActiveSection(section.name);
            }
          }
        });
      });

      // Trigger performance count ups natively on viewport entry
      ScrollTrigger.create({
        trigger: '#performance-chapter',
        start: 'top 75%',
        onEnter: () => {
          if (!hasCountedUpRef.current) {
            triggerCountUps();
          }
        },
        once: true
      });

      // Stagger fade lines on text blocks
      gsap.utils.toArray('.scroll-fade-text').forEach((element: any) => {
        gsap.fromTo(element, 
          { opacity: 0, y: 40 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1.2, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  // Performance Stat Counters Animation (Vanilla custom RAF implementation)
  const triggerCountUps = () => {
    hasCountedUpRef.current = true;
    
    const duration = 1800; // ms
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const easeProgress = progress * (2 - progress);

      setBatteryHours(Math.round(easeProgress * 48));
      setChipSpeed(parseFloat((easeProgress * 3.8).toFixed(1)));
      setRecycledPercent(Math.round(easeProgress * 98));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  };

  // Scroll to a specific ref section helper using GSAP ScrollTo / ScrollSmoother
  const scrollToSection = (elementId: string) => {
    const smoother = ScrollSmoother?.get();
    if (smoother) {
      smoother.scrollTo(`#${elementId}`, true, "top top");
    } else {
      const el = document.getElementById(elementId);
      if (el) {
        gsap.to(window, {
          duration: 1.2,
          scrollTo: { y: el, autoKill: true },
          ease: 'power3.inOut',
        });
      }
    }
  };

  const sectionsList = [
    { id: 'hero', name: 'Intro', key: 'hero' },
    { id: 'design-chapter', name: 'Design', key: 'design' },
    { id: 'camera-chapter', name: 'Features', key: 'camera' },
    { id: 'color-selector', name: 'Mark', key: 'color' },
    { id: 'performance-chapter', name: 'Silicon', key: 'performance' },
    { id: 'closing-cta', name: 'Reserve', key: 'buy' }
  ];

  return (
    <div className="bg-black text-white relative min-h-screen">
      
      {/* --- SIDEBAR DOT NAVIGATION --- */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-5 items-center bg-black/40 backdrop-blur-md px-3 py-6 rounded-full border border-white/5 shadow-2xl">
        {sectionsList.map((sec) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className="group relative flex items-center justify-center cursor-pointer w-3 h-3"
            aria-label={`Scroll to ${sec.name}`}
          >
            {/* Tooltip name */}
            <span className="absolute right-8 text-[11px] font-mono tracking-widest text-[#86868b] uppercase opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none bg-black/90 px-3 py-1 rounded-md border border-white/10 whitespace-nowrap">
              {sec.name}
            </span>
            {/* Dot */}
            <span 
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeSection === sec.key
                  ? 'bg-white scale-125 shadow-[0_0_10px_rgba(255,255,255,0.8)]' 
                  : 'bg-white/25 group-hover:bg-white/60'
              }`}
            />
          </button>
        ))}
      </div>
      
      {/* --- STICKY BLURRED NAV BAR --- */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
          isScrolled 
            ? 'apple-glass-dark py-3 border-white/5' 
            : 'bg-transparent py-5'
        }`}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-1 cursor-pointer select-none group"
            id="nav-logo"
          >
            <span className="text-xl font-light tracking-widest text-white">be</span>
            <span className="text-[#86868b] group-hover:text-white transition-colors duration-300">.</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 md:gap-10 text-xs md:text-[13px] tracking-tight font-light text-[#86868b]" id="nav-links">
            <button 
              onClick={() => scrollToSection('design-chapter')} 
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Design
            </button>
            <button 
              onClick={() => scrollToSection('camera-chapter')} 
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('color-selector')} 
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Finishes
            </button>
            <button 
              onClick={() => scrollToSection('performance-chapter')} 
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Specs
            </button>
          </div>

          {/* Call to Action Button */}
          <div>
            <button 
              onClick={() => scrollToSection('closing-cta')}
              className="apple-glass text-xs md:text-[13px] text-black font-normal py-1.5 px-4 rounded-full hover:bg-white/90 transition-all duration-300 cursor-pointer"
              id="nav-cta-button"
            >
              Buy
            </button>
          </div>
        </div>
      </nav>

      {/* --- GSAP ScrollSmoother Wrappers --- */}
      <div id="smooth-wrapper">
        <div id="smooth-content">

          {/* --- 1. HERO SECTION --- */}
      <section 
        ref={heroRef}
        className="relative w-full min-h-screen flex flex-col items-center justify-between pt-32 pb-16 overflow-hidden bg-gradient-to-b from-[#0d0d0f] via-black to-[#050505]"
        id="hero"
      >
        {/* Soft background gradient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[70vw] h-[40vh] bg-gradient-to-tr from-white/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

        {/* Text Area */}
        <div 
          className="text-center z-10 max-w-4xl px-6 flex flex-col items-center" 
          id="hero-title-group"
        >
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#86868b] mb-4">The Next Existence</span>
          <h1 className="title-clamp text-white font-medium mb-3 select-none">
            Bephone<span className="text-[#86868b]">.</span>
          </h1>
          <p className="text-lg md:text-xl font-normal text-[#86868b] tracking-tight max-w-xl mx-auto mb-6">
            Be. More than a phone.
          </p>
          <div className="flex gap-8 text-[15px] font-normal">
            <button 
              onClick={() => scrollToSection('design-chapter')}
              className="text-white hover:underline flex items-center gap-1 group cursor-pointer"
            >
              Learn more <span className="group-hover:translate-x-0.5 transition-transform duration-200">›</span>
            </button>
            <button 
              onClick={() => scrollToSection('closing-cta')}
              className="text-[#86868b] hover:text-white transition-colors duration-200 flex items-center gap-1 group cursor-pointer"
            >
              Buy <span className="group-hover:translate-x-0.5 transition-transform duration-200">›</span>
            </button>
          </div>
        </div>

        {/* Center Phone Showcase - high quality image with responsive scaling and subtle parallax on scroll */}
        <div 
          className="w-full max-w-4xl flex justify-center items-center py-6 px-4 z-10 scale-95 md:scale-100 transition-all duration-500"
          data-speed="0.8"
        >
          <div className="relative w-full aspect-video md:aspect-[4/3] max-h-[55vh] flex justify-center items-center overflow-hidden">
            <img 
              src={bephoneHeroImg} 
              alt="Bephone line-up models in various finishes and angles" 
              className="w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(255,255,255,0.06)] pointer-events-none"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div 
          onClick={() => scrollToSection('design-chapter')}
          className="flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 cursor-pointer transition-opacity duration-300 z-10"
        >
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#86868b]">Scroll to begin</span>
          <ArrowDown className="w-4 h-4 text-zinc-500 animate-bounce" />
        </div>
      </section>

      {/* --- 2. DESIGN CHAPTER (Scroll-Scrubbed Volumetric Spin) --- */}
      <section 
        ref={designRef}
        className="relative w-full bg-black flex flex-col items-center justify-start py-32 md:py-48 overflow-hidden border-t border-zinc-900"
        id="design-chapter"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Sticky Left: Copywriting */}
          <div className="lg:col-span-5 flex flex-col justify-center items-start text-left lg:sticky lg:top-1/4 h-fit">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#86868b] mb-4">Sculpted Material</span>
            <h2 className="title-clamp-sub text-white font-medium mb-6 scroll-fade-text">
              Aerospace grade.<br/>
              Pure slate titanium.
            </h2>
            <p className="text-base md:text-lg font-light text-[#86868b] leading-relaxed max-w-md scroll-fade-text">
              We did not just use titanium for its strength. We meticulously brushed its surface to capture natural shadows. The result is an object that adapts to light, feeling like an organic extension of your palm.
            </p>
            <div className="mt-8 flex flex-col gap-4 border-l border-zinc-800 pl-4 py-1 scroll-fade-text">
              <div className="flex gap-2 items-center text-xs text-white/90 font-mono">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                <span>Micro-etched bevel chassis</span>
              </div>
              <p className="text-xs text-zinc-500 font-light max-w-xs">
                Perfect 48-degree edge polishing provides an incredibly secure, premium tactile grip without compromising on thinness.
              </p>
            </div>
          </div>

          {/* Right: Immersive 3D Scroll Rotation Container */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[500px] md:min-h-[600px] w-full" id="design-phone-container">
            {/* Visual backdrop grid to establish 3D coordinates */}
            <div className="absolute inset-0 border border-white/5 bg-gradient-to-br from-white/[0.01] to-transparent rounded-3xl opacity-80 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[510px] border border-white/10 rounded-[48px] blur-sm opacity-40 pointer-events-none" />

            {/* Elegant 2D Chassis Frame image with responsive scaling and scroll dynamics */}
            <div 
              className="relative w-full max-w-sm aspect-[3/4] flex justify-center items-center overflow-hidden transition-all duration-300"
              style={{
                transform: `translateY(${Math.max(-80, Math.min(80, (designScrollProg || 0) * -35))}px) rotate(${Math.max(-20, Math.min(20, (designScrollProg || 0) * 15))}deg) scale(${Math.max(0.8, Math.min(1.3, 0.95 + (designScrollProg || 0) * 0.15))})`,
                opacity: Math.max(0.2, Math.min(1, 1.0 - Math.max(0, (designScrollProg || 0) - 0.8) * 4))
              }}
            >
              <img 
                src={frameImg} 
                alt="Bephone frame detail" 
                className="w-full h-full object-contain drop-shadow-[0_25px_50px_rgba(255,255,255,0.08)] pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="absolute bottom-4 flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/60 rounded-full px-4 py-1.5 text-[11px] text-zinc-400 font-mono tracking-wider">
              <Compass className="w-3.5 h-3.5 text-zinc-500 animate-spin" style={{ animationDuration: '6s' }} />
              <span>SCROLL TO VIEW PROFILE MOTION</span>
            </div>
          </div>

        </div>
      </section>

      {/* --- 3. CAMERA / FEATURE CHAPTER (Pin/Sticky Scroll) --- */}
      <section 
        ref={cameraRef}
        className="w-full bg-[#f5f5f7] text-black relative select-none"
        id="camera-chapter"
      >
        <div 
          id="camera-pin-container" 
          className="w-full min-h-screen flex flex-col justify-center items-center py-20 px-6 md:px-12 relative overflow-hidden"
        >
          {/* Section Header */}
          <div className="text-center max-w-3xl mb-12 z-10">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#6e6e73] mb-4 block">Optics & Controls</span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-black">
              The Camera & Craft
            </h2>
          </div>

          {/* Pinned Lens Features Stack */}
          <div className="relative w-full max-w-4xl min-h-[480px] md:min-h-[400px] flex justify-center items-center">
            
            {/* Feature 1 */}
            <div className="camera-box-1 absolute w-full max-w-2xl px-4 md:px-0 flex flex-col items-center text-center opacity-0 pointer-events-none">
              <div className="bg-white/95 border border-black/5 p-8 md:p-10 rounded-3xl shadow-lg w-full">
                <Camera className="w-10 h-10 text-[#1c1c1f] mb-6 mx-auto" />
                <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#6e6e73] mb-3 block">Primary Lens</span>
                <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-black mb-4">
                  The Be Lens. Optical truth.
                </h3>
                <p className="text-[16px] md:text-[17px] leading-relaxed text-[#6e6e73] font-light max-w-lg mx-auto">
                  A single 50-megapixel ultra-custom sensor designed to capture silence. No aggressive sharpening algorithms, no AI over-saturation. It outputs raw, gorgeous photographs that reflect actual physical realism.
                </p>
                <div className="mt-8 flex justify-center gap-6 md:gap-10 text-[13px] font-normal border-t border-black/5 pt-6">
                  <span className="text-black font-mono font-medium">50MP RAW</span>
                  <span className="text-black font-mono font-medium">f/1.6 Aperture</span>
                  <span className="text-black font-mono font-medium">100% Focus Pixels</span>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="camera-box-2 absolute w-full max-w-2xl px-4 md:px-0 flex flex-col items-center text-center opacity-0 pointer-events-none">
              <div className="bg-white/95 border border-black/5 p-8 md:p-10 rounded-3xl shadow-lg w-full">
                <VolumeX className="w-10 h-10 text-[#1c1c1f] mb-6 mx-auto" />
                <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#6e6e73] mb-3 block">Physical Control</span>
                <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-black mb-4">
                  The Analog Quiet Switch.
                </h3>
                <p className="text-[16px] md:text-[17px] leading-relaxed text-[#6e6e73] font-light max-w-lg mx-auto">
                  An physical anodized steel slider on the left edge that doesn't just mute sound. It halts server requests, turns off vibration motors, and transitions the display into a clock-only ambient mode. You decide when to be reached.
                </p>
                <div className="mt-8 flex justify-center items-center gap-2 text-xs text-amber-800 font-mono border-t border-black/5 pt-6 w-full">
                  <span className="w-2 h-2 bg-amber-600 rounded-full animate-pulse" />
                  <span>Physical disconnect for complete focus</span>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="camera-box-3 absolute w-full max-w-2xl px-4 md:px-0 flex flex-col items-center text-center opacity-0 pointer-events-none">
              <div className="bg-white/95 border border-black/5 p-8 md:p-10 rounded-3xl shadow-lg w-full">
                <Smartphone className="w-10 h-10 text-[#1c1c1f] mb-6 mx-auto" />
                <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#6e6e73] mb-3 block">OLED Technology</span>
                <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-black mb-4">
                  Fluid 120Hz LTPO display.
                </h3>
                <p className="text-[16px] md:text-[17px] leading-relaxed text-[#6e6e73] font-light max-w-lg mx-auto">
                  A gorgeous fluid OLED panel that refreshes at an ultra-responsive 120Hz when moving, then scales down instantly to a precise 1Hz when static. Experience pure, crisp fluid motion that consumes less energy than ever before.
                </p>
                <div className="mt-8 border-t border-black/5 pt-6 max-w-lg mx-auto">
                  <p className="text-[13px] text-zinc-500 font-light">
                    Protected by Sapphire Shield glass, providing up to 4x better drop performance and supreme scratch resistance.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- 4. LOGO & MARK CHAPTER (Pin/Sticky Scroll with Bubuvar Reveal) --- */}
      <section 
        ref={colorRef}
        className="w-full bg-[#030303] relative select-none border-y border-zinc-900/40"
        id="color-selector"
      >
        <div 
          id="logo-pin-container" 
          className="w-full h-screen flex flex-col justify-center items-center relative overflow-hidden"
        >
          {/* Ambient light glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zinc-800/[0.04] rounded-full blur-[140px] pointer-events-none" />

          {/* Centered logo and text container */}
          <div className="relative flex items-center justify-center gap-0 min-h-[300px]">
            {/* The Pinned/Animated Logo Image Wrapper */}
            <div className="logo-wrapper flex items-center justify-center">
              <img 
                src={bephoneLogoImg} 
                alt="Bephone Logo" 
                className="w-16 h-16 md:w-28 md:h-28 object-contain animate-pulse-slow"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Custom Character Splitted text of "bubuvar" */}
            <div className="flex items-center text-4xl md:text-7xl font-bold tracking-tight text-white uppercase select-none leading-none font-sans">
              {['u', 'b', 'u', 'v', 'a', 'r'].map((char, i) => (
                <span key={i} className="logo-letter-wrapper inline-block overflow-hidden w-0 text-center">
                  <span className="logo-letter inline-block opacity-0 text-white select-none">
                    {char}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Scroll instruction indicator */}
          <div className="absolute bottom-12 flex flex-col items-center gap-2.5 text-zinc-600 font-mono text-[10px] uppercase tracking-[0.25em] pointer-events-none">
            <span>Scroll to forge the mark</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-zinc-700" />
          </div>
        </div>
      </section>

      {/* --- 5. PERFORMANCE CHAPTER (Interactive stat counter) --- */}
      <section 
        ref={performanceRef}
        className="w-full bg-black py-32 md:py-48 overflow-hidden relative"
        id="performance-chapter"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#86868b] mb-4">Carbon & Silicon</span>
            <h2 className="title-clamp-sub text-white font-medium mb-6">
              B1 Silence Processor.<br/>
              Quietly powerful.
            </h2>
            <p className="text-base md:text-lg text-zinc-400 font-light leading-relaxed">
              We developed a proprietary processor designed not to win raw benchmark races, but to operate with peak energy-to-heat efficiency. The Bephone remains perfectly cold to the touch, conserving resources and battery lifetime.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-12">
            
            {/* Stat 1 */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-8 flex flex-col justify-between items-start hover:border-zinc-800 transition-colors duration-300">
              <Battery className="w-6 h-6 text-zinc-500 mb-8" />
              <div>
                <h3 className="text-5xl md:text-6xl font-light tracking-tighter text-white mb-2">
                  {batteryHours}<span className="text-zinc-500 text-3xl font-light ml-1">hrs</span>
                </h3>
                <p className="text-sm font-medium text-zinc-400 tracking-tight">Continuous battery life</p>
                <p className="text-xs text-zinc-500 font-light leading-relaxed mt-2">
                  Enabled by our advanced B1 processor that slows down idle power grids to zero microwatts.
                </p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-8 flex flex-col justify-between items-start hover:border-zinc-800 transition-colors duration-300">
              <Zap className="w-6 h-6 text-zinc-500 mb-8" />
              <div>
                <h3 className="text-5xl md:text-6xl font-light tracking-tighter text-white mb-2">
                  {chipSpeed}<span className="text-zinc-500 text-3xl font-light ml-1">GHz</span>
                </h3>
                <p className="text-sm font-medium text-zinc-400 tracking-tight">BeOS Carbon performance</p>
                <p className="text-xs text-zinc-500 font-light leading-relaxed mt-2">
                  Hyper-efficient architecture with custom machine learning hardware targeting fluid system rendering.
                </p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-8 flex flex-col justify-between items-start hover:border-zinc-800 transition-colors duration-300">
              <Recycle className="w-6 h-6 text-zinc-500 mb-8" />
              <div>
                <h3 className="text-5xl md:text-6xl font-light tracking-tighter text-white mb-2">
                  {recycledPercent}<span className="text-zinc-500 text-3xl font-light ml-1">%</span>
                </h3>
                <p className="text-sm font-medium text-zinc-400 tracking-tight">Recycled aerospace titanium</p>
                <p className="text-xs text-zinc-500 font-light leading-relaxed mt-2">
                  The primary internal framework and structural chassis are completely composed of recycled materials.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* --- 6. CLOSING CTA (Full Viewport, Beautiful Price & Buy button) --- */}
      <section 
        className="w-full min-h-screen bg-gradient-to-b from-black via-[#08080a] to-black flex flex-col justify-between py-24 relative overflow-hidden"
        id="closing-cta"
      >
        <div className="absolute inset-0 bg-[#3a322a]/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 w-full text-center flex flex-col items-center mt-12 z-10">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#86868b] mb-4">Ready to exist?</span>
          <h2 className="title-clamp font-medium mb-3 text-white">Bephone.</h2>
          <p className="text-zinc-400 text-base md:text-lg font-light tracking-tight max-w-sm mb-6">
            From $799 or $33.29/mo. for 24 mo. with trade-in.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <button className="bg-white hover:bg-[#f5f5f7] text-black text-sm font-medium py-3 px-8 rounded-full shadow-md transition-all duration-300 cursor-pointer">
              Buy Bephone
            </button>
            <button 
              onClick={() => scrollToSection('hero')}
              className="text-white hover:underline text-sm font-normal py-2 px-4 flex items-center gap-1 group cursor-pointer"
            >
              Back to top <span className="group-hover:-translate-y-0.5 transition-transform duration-200">↑</span>
            </button>
          </div>
        </div>


      </section>

      {/* --- 7. DENSE SMALL-TYPE FOOTER (Apple-like) --- */}
      <footer className="bg-[#000000] text-[#86868b] text-[11px] font-light leading-relaxed border-t border-zinc-900 py-16 px-6 md:px-12" id="footer">
        <div className="max-w-7xl mx-auto">
          {/* Notes & Legal */}
          <div className="space-y-3 pb-8 border-b border-zinc-900 mb-8">
            <p>1. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit. You must be at least 18 years old to be eligible to trade in for credit or for an Gift Card. Trade-in value may be applied toward qualifying new device purchase, or added to an Apple Store Gift Card. Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made.</p>
            <p>2. Subscription may be required to access certain BeOS Carbon cloud processing servers. The B1 silicon handles most processing natively to ensure maximum data privacy.</p>
            <p>3. Battery statistics based on testing conducted under standard ambient conditions. Actual device usage, background configurations, network parameters, and signal strength will alter continuous life performance.</p>
            <p>4. 98% recycled titanium claim applies specifically to the metallic content of the primary structural sub-frame. Electronic assemblies and display elements may feature differing structural compositions.</p>
          </div>

          {/* Directory Links columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="space-y-2.5">
              <h4 className="font-semibold text-white text-[12px]">Explore</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Bephone</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Be Tablet</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Be Book</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">BeOS Carbon</a></li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <h4 className="font-semibold text-white text-[12px]">Be Store</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Find a Store</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Trade In Your Device</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Financing Plans</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Order Status</a></li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <h4 className="font-semibold text-white text-[12px]">For Business</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Be and Business</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Shop for Business</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Developer Kits</a></li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <h4 className="font-semibold text-white text-[12px]">Values</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Environment First</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Strict Privacy Protocol</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Recycled Materials</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Digital Well-being</a></li>
              </ul>
            </div>
            <div className="space-y-2.5 col-span-2 md:col-span-1">
              <h4 className="font-semibold text-white text-[12px]">About Be</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Newsroom</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Leadership</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Careers at Be</a></li>
                <li><a href="#" className="hover:underline hover:text-white transition-colors duration-150">Investors</a></li>
              </ul>
            </div>
          </div>

          {/* Copyright & Country */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[#6e6e73]">
            <p>Copyright © 2026 Be Inc. All rights reserved.</p>
            <div className="flex gap-4 flex-wrap justify-center">
              <a href="#" className="hover:underline hover:text-white transition-colors duration-150">Privacy Policy</a>
              <span>|</span>
              <a href="#" className="hover:underline hover:text-white transition-colors duration-150">Sales and Refunds</a>
              <span>|</span>
              <a href="#" className="hover:underline hover:text-white transition-colors duration-150">Legal and Specs</a>
            </div>
          </div>
        </div>
      </footer>

        </div>
      </div>

    </div>
  );
}
