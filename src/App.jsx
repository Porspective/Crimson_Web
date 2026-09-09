import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowLeft, Pause, Play, Plus, Check, Copy } from '@phosphor-icons/react';
import cafeImage from './assets/project-cafe-alley.webp';
import basecampImage from './assets/project-basecamping.webp';
import heroArtwork from './assets/crimson-glass.webp';

const email = 'porter.j.robertson@gmail.com';
const github = 'https://github.com/Porspective';
const projects = [
  { name: 'Café Alley', type: 'Restaurant website', image: cafeImage, url: 'https://porspective.github.io/Cafe_Alley/', className: 'cafe' },
  { name: 'Base Camping', type: 'Editorial website', image: basecampImage, url: 'https://basecamping.net/', className: 'basecamp' },
  { name: 'Mowday', type: 'Lawn-care product · in development', url: 'https://porspective.github.io/mowday/', className: 'mowday' },
];
function Outside({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={19} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>;
}
function NoteForm() {
  const [opened, setOpened] = useState(false);
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Hi Porter,\n\n${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
    window.location.href = `mailto:${email}?subject=Let%E2%80%99s%20work%20together&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return <details className="note-form"><summary>Prefer to write a note here?<Plus size={19} /></summary><form onSubmit={submit}>
    <div className="field-row"><label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label><label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label></div>
    <label>What do you have in mind?<textarea name="message" rows={3} required maxLength={1800} /></label>
    <button className="pill" type="submit">Open email draft <ArrowUpRight size={18} /></button>
    <p className="form-note">Opens your email app. You review and send it there.</p>
    {opened && <p className="form-note" role="status">If your email app didn’t open, use the email address above. No message has been sent.</p>}
  </form></details>;
}
export default function App() {
  const [audience, setAudience] = useState('business');
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [project, setProject] = useState(0);
  const rail = useRef(null);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setPaused(preference.matches);
    preference.addEventListener('change', change);
    return () => preference.removeEventListener('change', change);
  }, []);
  const goTo = index => {
    const next = Math.max(0, Math.min(projects.length - 1, index));
    const card = rail.current?.children[next];
    if (card) rail.current.scrollTo({ left: card.offsetLeft - rail.current.firstElementChild.offsetLeft, behavior: paused ? 'instant' : 'smooth' });
  };
  const scroll = () => {
    if (!rail.current) return;
    const children = [...rail.current.children];
    const x = rail.current.scrollLeft;
    const first = children[0].offsetLeft;
    let nearest = 0;
    children.forEach((child, index) => { if (Math.abs(child.offsetLeft - first - x) < Math.abs(children[nearest].offsetLeft - first - x)) nearest = index; });
    setProject(nearest);
  };
  const chooseAudience = value => {
    setAudience(value);
    if (value === 'employer') document.getElementById('together')?.scrollIntoView({ behavior: paused ? 'instant' : 'smooth' });
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); }
  };
  return <div className={`site ${paused ? 'paused' : ''}`}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <a className="wordmark" href="#top" aria-label="Crimson Web home">crimson<span>web</span></a>
      <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#together">About</a><a className="nav-contact" href="#contact">Say hello <ArrowUpRight size={17} /></a></nav>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-copy"><p className="eyebrow"><span className="red-dot" /> INDEPENDENT BY DESIGN. OKLAHOMA BY HEART.</p>
          <h1>Looks good.<br /><em>Works harder.</em></h1>
          <p className="hero-description">Websites with character.<br />Tools that make work easier.</p>
          <a className="pill primary" href="#work">See what I’m building <ArrowUpRight size={20} /></a>
        </div>
        <div className="hero-visual"><img src={heroArtwork} width="1086" height="1448" alt="" className="hero-sculpture" fetchPriority="high" /><span className="art-caption">A SMALL STUDIO WITH A HANDS-ON APPROACH.</span></div>
        <div className="hero-foot"><span>DESIGN. BUILD. MAKE IT USEFUL.</span><button className="motion-switch" type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? 'Enable animation' : 'Pause animation'}>{paused ? <Play size={14} /> : <Pause size={14} />}<span>{paused ? 'Motion off' : 'Motion on'}</span></button></div>
      </section>
      <section className="work-section" id="work">
        <div className="section-top"><p className="eyebrow">A FEW THINGS I’VE BUILT</p><span className="count"><span className="count-mobile">0{project + 1} / 03</span><span className="count-desktop">03 PROJECTS</span></span></div>
        <div className="work-heading"><h2>Less talk.<br /><em>More show.</em></h2><div className="rail-controls"><button onClick={() => goTo(project - 1)} disabled={project === 0} aria-label="Previous project"><ArrowLeft size={22} /></button><button onClick={() => goTo(project + 1)} disabled={project === projects.length - 1} aria-label="Next project"><ArrowRight size={22} /></button></div></div>
        <div ref={rail} className="project-rail" onScroll={scroll} aria-label="Selected projects">
          {projects.map((p, i) => <article className={`project ${p.className}`} key={p.name}>
            <a className="project-picture" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Explore ${p.name} project in a new tab`}>
              {p.image ? <div className="project-browser"><span className="browser-top"><i /><i /><i /></span><img src={p.image} alt={`${p.name} website project`} width="1125" height="633" loading="lazy" /></div> : <div className="mowday-logo">mowday<span>Less desk.<br />More daylight.</span><small>PRODUCT IN DEVELOPMENT</small></div>}
              <span className="project-circle"><ArrowUpRight size={24} /></span>
            </a>
            <div className="project-label"><div><h3>{p.name}</h3><p>{p.type}</p></div><span>0{i + 1}</span></div>
          </article>)}
        </div>
        <div className="work-bottom"><p>Direction, AI-assisted development, and launch.</p><Outside href={github} className="simple-link">More on GitHub</Outside></div>
      </section>
      <section className="together" id="together">
        <p className="eyebrow">THE PERSON BEHIND CRIMSON WEB</p>
        <div className="together-grid"><div className="intro"><h2>Small studio.<br /><em>That’s me.</em></h2><p>I’m Porter Robertson, a builder in Norman, Oklahoma. I’ve run a small business and worked on a production floor. I bring that hands-on thinking to the things I build.</p><Outside href="https://www.linkedin.com/in/porter-robertson-57b9b4326" className="simple-link">Meet me on LinkedIn</Outside></div>
        <div className="audience-card"><div className="audience-picker" role="group" aria-label="Choose what you’re here for"><button aria-pressed={audience === 'business'} onClick={() => setAudience('business')}>For your business</button><button aria-pressed={audience === 'employer'} onClick={() => setAudience('employer')}>For your team</button></div>
          {audience === 'business' ? <div className="audience-content" key="business"><h3>Make the next step easier.</h3><div className="service-lines"><details><summary>Websites with character <Plus size={18} /></summary><p>Custom sites, landing pages, and quote forms. Designed for your business and the people using them.</p></details><details><summary>Useful tools & practical AI <Plus size={18} /></summary><p>Organize incoming requests, connect your tools, or simplify a repeat task. Start with one clear use case and keep your team in control.</p></details><details><summary>Help after launch <Plus size={18} /></summary><p>Optional care, fixes, and small improvements, with scope and costs agreed together.</p></details></div><div className="free-offer"><span className="offer-symbol">↗</span><p><strong>The first useful thing is on me.</strong>Let’s agree on one small project I can build free.</p></div><details className="offer-details"><summary>A little more about the free project</summary><p>We agree on scope and any outside costs first. Ongoing support is optional and priced separately. There’s no automatic subscription.</p></details><a className="simple-link" href={'mailto:' + email + '?subject=A%20free%20first%20project'}>Tell me what you need <ArrowUpRight size={19} /></a></div> : <div className="audience-content" key="employer"><h3>A builder on your side.</h3><p>I’m open to full-time work in implementation, operations, support, and applied AI.</p><p>I design, direct AI-assisted development, and test the result. My public operations project shows how I put that into practice.</p><Outside href={github + '/ai-ops-fleet'} className="proof-link">Explore my operations project <ArrowRight size={18} /></Outside><p className="education">Accounting & Finance at the University of Oklahoma. Expected May 2027. Online classes; available full-time.</p><a className="simple-link" href={'mailto:' + email + '?subject=Let%E2%80%99s%20talk%20about%20a%20role'}>Talk about a role <ArrowUpRight size={19} /></a></div>}
        </div></div>
      </section>
      <section className="contact" id="contact"><div className="contact-top"><p className="eyebrow">GOOD THINGS START WITH A HELLO.</p><span>OKLAHOMA ↗ EVERYWHERE</span></div><a className="contact-title" href={'mailto:' + email}>Have something<br /><em>in mind?</em><span className="contact-arrow"><ArrowUpRight weight="light" /></span></a><div className="email-row"><a href={'mailto:' + email}>{email}</a><button onClick={copy} aria-label="Copy email address">{copied ? <Check size={21} /> : <Copy size={21} />}</button></div><p className="sr-only" role="status">{copied ? 'Email address copied.' : copyError ? 'Please select the email address to copy it.' : ''}</p><NoteForm />
        <footer><a className="wordmark" href="#top">crimson<span>web</span></a><span>Porter Robertson · {new Date().getFullYear()}</span><button onClick={() => chooseAudience('employer')}>Hiring? <ArrowUpRight size={16} /></button></footer>
      </section>
    </main>
  </div>;
}
