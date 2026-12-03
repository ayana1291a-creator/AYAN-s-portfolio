import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ArrowRight, Play, MoveUpRight } from 'lucide-react';

const email = 'ayana1291a@gmail.com';
const youtube = 'https://youtube.com/@orivoxs1';
const instagram = 'https://www.instagram.com/edinozze/';

// Add AYAN's own short reel at this path when the footage is ready.
// The cinematic scroll sequence has a designed fallback until then.
const reelSrc: string | null = null;

const projects = [
  { no: '01', name: 'C2C EDUCATION', type: 'INSTITUTE WEBSITE', state: 'Website concept / client presentation', description: 'A refreshed digital experience for an education institute, focused on clarity, trust and enquiries.', tags: ['React', 'Responsive UI', 'Web design'], visual: 'c2c' },
  { no: '02', name: 'ORIVOX STUDIO', type: 'CREATIVE IDENTITY', state: 'Active creative project', description: 'A home for music, visual storytelling and independent creative experiments.', tags: ['Art direction', 'Video', 'Identity'], visual: 'orivox' },
  { no: '03', name: 'FLUENTX', type: 'EDUCATION PRODUCT', state: 'Product in development', description: 'An English-learning experience shaped around clear lessons, useful practice and progression.', tags: ['Product design', 'Learning', 'UI'], visual: 'fluentx' },
  { no: '04', name: 'CLASSLINK AI', type: 'SCHOOL INNOVATION', state: 'Prototype concept', description: 'A school communication concept bringing announcements, homework and important updates into one place.', tags: ['Product thinking', 'UX', 'Prototype'], visual: 'classlink' },
  { no: '05', name: 'PROMESS', type: 'DIGITAL PRODUCT', state: 'Exploration', description: 'An experimental private communication concept exploring personal spaces and message design.', tags: ['Concept', 'Interface', 'Privacy'], visual: 'promess' },
];

const capabilities = [
  ['01', 'Digital experiences', 'Responsive websites with a clear purpose, structure and personality.'],
  ['02', 'Visual design', 'Composition, typography and visual systems for digital communication.'],
  ['03', 'Video & motion', 'Editing, rhythm and movement shaped around the story.'],
  ['04', 'Creative technology', 'Exploring practical ways to connect design, code and emerging tools.'],
];

function ScrollFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.35 });
  const scale = useTransform(smoothProgress, [0, 1], [0.72, 1.16]);
  const radius = useTransform(smoothProgress, [0, 0.72, 1], ['28px', '8px', '0px']);
  const titleY = useTransform(smoothProgress, [0, 0.35, 0.8, 1], ['0%', '-25%', '-75%', '-115%']);
  const titleOpacity = useTransform(smoothProgress, [0, 0.2, 0.55, 0.82], [1, 1, 0.4, 0]);
  const detailY = useTransform(smoothProgress, [0.15, 0.65, 1], ['45px', '0px', '-35px']);
  const detailOpacity = useTransform(smoothProgress, [0.12, 0.32, 0.72, 0.92], [0, 1, 1, 0]);

  useEffect(() => {
    if (!reelSrc) return;
    const unsubscribe = scrollYProgress.on('change', (progress) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const nextTime = Math.min(video.duration - 0.04, Math.max(0, progress * video.duration));
      if (Math.abs(video.currentTime - nextTime) > 0.045) video.currentTime = nextTime;
    });
    return unsubscribe;
  }, [scrollYProgress]);

  return (
    <section className="film-scroll" id="approach" ref={sectionRef}>
      <div className="film-sticky">
        <div className="film-topline"><span>02 / A STUDY IN MOTION</span><span>SCROLL TO MOVE THROUGH THE FRAME</span></div>
        <motion.div className="film-frame" style={{ scale, borderRadius: radius }}>
          {reelSrc ? (
            <video ref={videoRef} className="film-video" src={reelSrc} muted playsInline preload="auto" />
          ) : (
            <div className="film-fallback">
              <div className="film-grain" />
              <div className="film-orbit film-orbit-one" />
              <div className="film-orbit film-orbit-two" />
              <div className="film-vertical-type">IDEA / FORM / MOTION</div>
              <div className="film-center-mark">A<span>.</span></div>
              <div className="film-frame-caption">A CREATIVE PRACTICE IN PROGRESS</div>
            </div>
          )}
          <div className="film-shade" />
          <motion.div className="film-title" style={{ y: titleY, opacity: titleOpacity }}>
            <span>NOT JUST A SCREEN.</span>
            <strong>A POINT<br />OF VIEW.</strong>
          </motion.div>
          <motion.div className="film-detail" style={{ y: detailY, opacity: detailOpacity }}>
            <span>DESIGN IS THE DECISION.</span>
            <p>Every frame, interaction and transition should have a reason to exist.</p>
          </motion.div>
          <div className="film-counter"><span>00</span><i /><span>01</span></div>
        </motion.div>
        <div className="film-bottomline"><span>ART DIRECTION / DIGITAL CRAFT</span><span>NEW DELHI, INDIA</span></div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  return (
    <motion.article className="work-card" initial={{ opacity: 0, y: 42 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.7, delay: (index % 2) * 0.09, ease: [0.22, 1, 0.36, 1] }}>
      <div className={`work-visual visual-${project.visual}`}>
        <span className="work-visual-index">{project.no} / SELECTED WORK</span>
        <div className="work-visual-composition">
          <span className="composition-line line-a" /><span className="composition-line line-b" />
          <span className="composition-shape" />
          <strong>{project.name}</strong>
          <small>{project.type}</small>
        </div>
        <span className="work-visual-foot">AYAN / CREATIVE ARCHIVE</span>
      </div>
      <div className="work-meta"><span>{project.type}</span><span>{project.state}</span></div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="work-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </motion.article>
  );
}

export default function CinematicPortfolio() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.25 });
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroScale = useTransform(heroProgress, [0, 1], [1, 1.12]);
  const heroY = useTransform(heroProgress, [0, 1], ['0%', '18%']);
  const heroTextY = useTransform(heroProgress, [0, 1], ['0%', '-28%']);
  const heroOpacity = useTransform(heroProgress, [0, 0.8, 1], [1, 1, 0]);

  return (
    <div className="ayan-site" ref={pageRef}>
      <motion.div className="reading-progress" style={{ scaleX: progress }} />
      <header className="ayan-nav">
        <a className="ayan-wordmark" href="#top" aria-label="AYAN home">AYAN<span>®</span></a>
        <nav aria-label="Main navigation"><a href="#work">WORK</a><a href="#approach">APPROACH</a><a href="#about">ABOUT</a></nav>
        <a className="nav-availability" href={`mailto:${email}?subject=Project%20enquiry`}>HAVE A PROJECT? <ArrowUpRight size={14} /></a>
      </header>

      <main>
        <section className="ayan-hero" id="top" ref={heroRef}>
          <motion.div className="hero-backdrop" style={{ scale: heroScale, y: heroY }} />
          <div className="hero-grid" />
          <motion.div className="hero-content" style={{ y: heroTextY, opacity: heroOpacity }}>
            <div className="eyebrow"><span className="eyebrow-dot" /> INDEPENDENT CREATIVE / NEW DELHI, INDIA</div>
            <h1>Ideas made<br /><em>visible.</em></h1>
            <div className="hero-bottom">
              <p>I’m AYAN — exploring the space between digital design, filmmaking and technology.</p>
              <a className="circle-link" href="#work" aria-label="Explore selected work"><ArrowDownRight size={22} /></a>
            </div>
          </motion.div>
          <div className="hero-side-note"><span>CREATIVE DEVELOPMENT</span><span>2026 — ONGOING</span></div>
          <div className="hero-index">01 <i /> 05</div>
        </section>

        <section className="intro-strip" id="about">
          <div className="section-label">01 / A LITTLE CONTEXT</div>
          <div className="intro-copy"><p>Curiosity is the starting point. <strong>Making something useful, clear and memorable</strong> is the work.</p><span>Not one medium. A practice that keeps evolving.</span></div>
          <div className="intro-aside">DESIGN<br />STORY<br />TECHNOLOGY</div>
        </section>

        <ScrollFilm />

        <section className="work-section" id="work">
          <div className="section-heading"><div><span className="section-label">03 / SELECTED WORK</span><h2>Made with<br /><em>intention.</em></h2></div><p>A growing collection of real projects, prototypes and ideas in development. Each one is labelled honestly.</p></div>
          <div className="work-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div>
        </section>

        <section className="capabilities-section">
          <div className="section-heading capabilities-heading"><div><span className="section-label">04 / WHAT I EXPLORE</span><h2>Different tools.<br /><em>One mindset.</em></h2></div><p>Creative disciplines I’m actively learning and applying across personal projects.</p></div>
          <div className="capability-list">{capabilities.map(([no, title, description]) => <div className="capability-row" key={no}><span>{no}</span><h3>{title}</h3><p>{description}</p><MoveUpRight size={18} /></div>)}</div>
        </section>

        <section className="about-section">
          <div className="about-mark">AYAN<span>®</span></div>
          <div className="about-copy"><span className="section-label">05 / THE PERSON BEHIND THE WORK</span><h2>Still learning.<br /><em>Always making.</em></h2><p>I’m building my skills through hands-on experiments — from editing and visual design to websites and digital product concepts. This portfolio is a record of that process, not a claim to have finished learning.</p><div className="about-links"><a href={youtube} target="_blank" rel="noreferrer">ORIVOX STUDIO <ArrowUpRight size={14} /></a><a href={instagram} target="_blank" rel="noreferrer">EDINOZZE <ArrowUpRight size={14} /></a></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-label">06 / START A CONVERSATION</div>
          <div className="contact-main"><h2>Have an idea?<br /><em>Let’s make it real.</em></h2><a className="contact-link" href={`mailto:${email}?subject=Project%20enquiry`}>{email} <ArrowUpRight size={20} /></a></div>
          <div className="contact-bottom"><span>INDEPENDENT CREATIVE / INDIA</span><a href="#top">BACK TO TOP ↑</a><span>© 2026 AYAN</span></div>
        </section>
      </main>
    </div>
  );
}
