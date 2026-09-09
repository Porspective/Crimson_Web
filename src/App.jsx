import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowLeft, Pause, Play, Plus, Check, Copy, ChatCircleDots, Tray, CheckCircle, Sparkle, Globe, ArrowDown, EnvelopeSimple, Code, PaperPlaneTilt } from '@phosphor-icons/react';
import cafeImage from './assets/project-cafe-alley.webp';
import basecampImage from './assets/project-basecamping.webp';

const EMAIL = 'porter.j.robertson@gmail.com';
const GITHUB = 'https://github.com/Porspective';
const STEPS = [
  { title: 'A customer gets in touch.', caption: 'Your website collects the details your team needs.', label: 'Collect', icon: ChatCircleDots },
  { title: 'The details find their place.', caption: 'One organized request, ready for someone to pick up.', label: 'Organize', icon: Tray },
  { title: 'You decide what happens next.', caption: 'A useful draft. Your team checks it before anything is sent.', label: 'Review', icon: CheckCircle },
];

function Outside({ href, children, className = '' }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>;
}
function SystemStory() {
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [manual, setManual] = useState(false);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => setVisible(entries[0].isIntersecting), { threshold: .12 });
    if (ref.current) observer.observe(ref.current);
    const visibility = () => setPageVisible(!document.hidden);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setPaused(preference.matches);
    document.addEventListener('visibilitychange', visibility);
    preference.addEventListener('change', change);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', visibility); preference.removeEventListener('change', change); };
  }, []);
  useEffect(() => {
    if (paused || !visible || !pageVisible) return;
    const timer = setTimeout(() => { setStep(value => (value + 1) % 3); setCycle(value => value + 1); }, 4800);
    return () => clearTimeout(timer);
  }, [step, paused, visible, pageVisible, cycle]);
  const select = value => { setStep(value); setCycle(c => c + 1); setPaused(true); setManual(true); };
  const Icon = STEPS[step].icon;
  return <div className={`story ${paused || !visible || !pageVisible ? 'is-paused' : ''} ${manual ? 'is-manual' : ''}`} ref={ref}>
    <div className="story-top"><span><i /> A LITTLE LESS ADMIN</span><span className="example-tag">Example</span></div>
    <div className="story-stage" key={`${step}-${cycle}`}>
      <div className="stage-context"><span className="stage-icon"><Icon size={21} weight="duotone" /></span><span>LOCAL SERVICE BUSINESS</span><span className="stage-counter">0{step + 1}</span></div>
      {step === 0 && <div className="scene scene-incoming">
        <div className="incoming-message"><span className="avatar">A</span><div><span className="message-meta">Alex · New inquiry</span><p>Hi! Could I get a quote for a yard cleanup?</p></div><ChatCircleDots className="message-icon" size={21} /></div>
        <div className="signal-line"><span /></div>
        <div className="capture-card"><div className="mini-card-title"><Globe size={17} /><strong>Your website</strong><span className="small-dot" /></div><div className="capture-row"><span>Service</span><span className="typed-field">Yard cleanup <Check size={14} /></span></div><div className="capture-row"><span>Location</span><span className="typed-field delay">Norman, OK <Check size={14} /></span></div><div className="captured-label"><CheckCircle size={16} weight="fill" /> The right details, from the start.</div></div>
      </div>}
      {step === 1 && <div className="scene scene-organize">
        <div className="source-chips"><span><ChatCircleDots size={15} /> Inquiry</span><span><Globe size={15} /> Details</span><span><EnvelopeSimple size={15} /> Inbox</span></div><div className="merge-lines"><i /><i /><i /><span /></div>
        <div className="job-card"><div className="mini-card-title"><Tray size={18} /><strong>New job request</strong><span className="job-status">Organized</span></div><h4>Alex’s yard cleanup</h4><div className="job-information"><span>Norman, OK</span><span>Quote requested</span></div><div className="job-check"><CheckCircle size={17} /> Contact details collected</div><div className="job-check delayed-check"><CheckCircle size={17} /> Added to your review list</div></div>
        <div className="floating-receipt"><Check size={15} weight="bold" /> Everything in one place.</div>
      </div>}
      {step === 2 && <div className="scene scene-review">
        <div className="draft-card"><div className="mini-card-title"><Sparkle size={18} /><strong>A reply, ready to review</strong><span className="draft-label">Draft</span></div><p>Hi Alex, thanks for getting in touch. Could you send a photo of the yard so we can take a look?</p><div className="draft-footer"><span><span className="avatar small">P</span> Your team has the final say.</span><CheckCircle size={19} /></div></div><div className="owner-card"><span className="owner-icon"><CheckCircle size={24} weight="duotone" /></span><div><strong>Your next step is clear.</strong><p>Check the details. Then send.</p></div></div>
      </div>}
    </div>
    <div className="story-caption"><h3>{STEPS[step].title}</h3><p>{STEPS[step].caption}</p></div>
    <div className="story-controls"><div className="step-controls" aria-label="Explore the example">{STEPS.map((item, i) => <button key={item.label} className={step === i ? 'active' : ''} onClick={() => select(i)} aria-pressed={step === i}><span className="step-progress"><i key={`${step}-${cycle}`} style={{ animationPlayState: !paused && visible && pageVisible && step === i ? 'running' : 'paused' }} /></span><span>{item.label}</span></button>)}</div><button className="play-control" onClick={() => { if (paused) { setCycle(c => c + 1); setManual(false); } setPaused(value => !value); }} aria-label={paused ? 'Play example animation' : 'Pause example animation'}>{paused ? <Play size={17} weight="fill" /> : <Pause size={17} weight="fill" />}</button></div>
  </div>;
}
function ContactNote() {
  const [draft, setDraft] = useState(false);
  const submit = event => {
    event.preventDefault(); const data = new FormData(event.currentTarget);
    const body = `Hi Porter,\n\n${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
    window.location.href = `mailto:${EMAIL}?subject=Let%E2%80%99s%20make%20something%20useful&body=${encodeURIComponent(body)}`; setDraft(true);
  };
  return <details className="contact-note"><summary>Or write a note here <Plus size={18} /></summary><form onSubmit={submit}><div className="fields"><label>Name<input name="name" autoComplete="name" required maxLength={120} /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label></div><label>What do you have in mind?<textarea name="message" required rows={3} maxLength={1800} /></label><button type="submit" className="button coral">Open email draft <ArrowUpRight size={18} /></button><p className="form-note">Opens your email app for you to review and send.</p>{draft && <p role="status" className="form-note">If your email app didn’t open, use the address above. This form has not sent a message.</p>}</form></details>;
}
export default function App() {
  const [audience, setAudience] = useState('business');
  const [project, setProject] = useState(0);
  const [copyStatus, setCopyStatus] = useState('');
  const projects = [
    { name: 'Café Alley', category: 'A little local character.', image: cafeImage, url: 'https://porspective.github.io/Cafe_Alley/', desc: 'A restaurant website project, from visual direction to an AI-assisted build.', color: 'cafe' },
    { name: 'Base Camping', category: 'Room for a new chapter.', image: basecampImage, url: 'https://basecamping.net/', desc: 'An editorial website project with space for the stories that matter.', color: 'basecamp' },
  ];
  const p = projects[project];
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopyStatus('Email address copied.'); } catch { setCopyStatus('You can select the email address to copy it.'); } };
  return <div className="site">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header"><a className="brand" href="#top" aria-label="Crimson Web home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>crimson<span className="brand-web">web</span></a><nav aria-label="Main navigation"><a href="#work">The work</a><a href="#porter">Meet Porter</a><a className="header-hello" href="#contact">Let’s talk <ArrowUpRight size={17} /></a></nav></header>
    <main id="main">
      <section className="hero" id="top"><div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> SMALL BUSINESS. MEET YOUR BUILDER.</p><h1>Good websites.<br /><span>Less busywork.</span></h1><p className="hero-description">I build websites and practical tools that make running your business a little easier.</p><div className="hero-actions"><a className="button coral" href="#contact">Let’s build something <ArrowUpRight size={19} /></a><a className="quiet-link" href="#work">Take a look around <ArrowDown size={17} /></a></div><div className="founder-note"><span className="initials">pr.</span><span>Made with care by Porter Robertson.<br /><strong>Based in Oklahoma. Working with you.</strong></span></div></div><SystemStory /></section>
      <section className="services" id="services"><div className="section-heading"><p className="eyebrow">WHAT I CAN HELP WITH</p><h2>A better way to<br className="mobile-break" /> get things done.</h2></div><div className="service-grid"><article className="service-card"><span className="service-icon peach"><Globe size={25} weight="duotone" /></span><h3>Make a good first impression.</h3><p>A website that feels like your business and makes it easy to get in touch.</p><span className="service-note">Websites · landing pages · quote forms</span></article><article className="service-card"><span className="service-icon blue"><Sparkle size={25} weight="duotone" /></span><h3>Give the repeat work a rest.</h3><p>Practical AI and connected tools for inquiries, reports, and everyday admin.</p><span className="service-note">Set up around the way you work</span></article><article className="service-card"><span className="service-icon yellow"><ChatCircleDots size={25} weight="duotone" /></span><h3>Have someone in your corner.</h3><p>Clear instructions, a hand getting started, and optional help after launch.</p><span className="service-note">Setup · training · ongoing care</span></article></div></section>
      <section className="work" id="work"><div className="section-heading work-heading"><div><p className="eyebrow">A FEW THINGS FROM MY WORKBENCH</p><h2>Built to be used.<br /><span>Made to feel right.</span></h2></div><div className="project-navigation"><button onClick={() => setProject((project + 1) % 2)} aria-label="Previous website project"><ArrowLeft size={20} /></button><span>0{project + 1} / 02</span><button onClick={() => setProject((project + 1) % 2)} aria-label="Next website project"><ArrowRight size={20} /></button></div></div><article className={`work-feature ${p.color}`} key={p.name}><a className="work-preview" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name} project in a new tab`}><div className="browser-frame"><div className="browser-bar"><i /><i /><i /><span>{p.name.toLowerCase()}</span></div><img src={p.image} alt={`${p.name} website project`} width="1125" height="633" loading="lazy" /></div><span className="preview-link"><ArrowUpRight size={23} /></span></a><div className="work-copy"><p className="eyebrow">WEBSITE PROJECT</p><h3>{p.name}</h3><p className="project-tagline">{p.category}</p><p>{p.desc}</p><Outside href={p.url} className="quiet-link">Explore the website</Outside></div></article><div className="more-projects"><Outside href={GITHUB + '/ai-ops-fleet'}><Code size={21} /><span><strong>My own back-office tools</strong><small>Scheduled research, briefings, and checks. See the code.</small></span></Outside><Outside href="https://porspective.github.io/mowday/"><span className="mowday-initial">m.</span><span><strong>Mowday</strong><small>A lawn-care product in development.</small></span></Outside></div></section>
      <section className="porter" id="porter"><div className="porter-intro"><p className="eyebrow">A REAL PERSON, FROM START TO FINISH</p><h2>Hi, I’m Porter.<br /><span>I like making<br className="desktop-break" /> things work.</span></h2><p>I’ve run an e-commerce business, worked on a production floor, and trained people on the job. That hands-on experience shapes what I build at Crimson Web.</p><Outside href="https://www.linkedin.com/in/porter-robertson-57b9b4326" className="quiet-link">A little more about me</Outside></div><div className="collaboration-card"><div className="audience-switch" role="group" aria-label="Ways to work together"><button onClick={() => setAudience('business')} aria-pressed={audience === 'business'}>For your business</button><button onClick={() => setAudience('team')} aria-pressed={audience === 'team'}>For your team</button></div>{audience === 'business' ? <div className="collaboration-content" key="business"><span className="offer-label"><Sparkle size={17} /> LET’S START WITH SOMETHING SMALL</span><h3>Your first useful project.<br /><span>On me.</span></h3><p>I’m getting Crimson Web off the ground. Let’s agree on one small page, website, or repeat task I can improve for free.</p><a className="button ink" href={'mailto:' + EMAIL + '?subject=A%20free%20first%20project'}>Tell me what you need <ArrowUpRight size={18} /></a><details className="offer-terms"><summary>How the free project works <Plus size={16} /></summary><p>We agree on the scope and any outside costs before starting. Ongoing help is optional and priced separately. No automatic subscription.</p></details></div> : <div className="collaboration-content" key="team"><span className="offer-label"><Code size={18} /> OPEN TO FULL-TIME WORK</span><h3>A business mind.<br /><span>A hands-on builder.</span></h3><p>I’m interested in implementation, support, operations, and applied AI. I direct AI-assisted builds, test the results, and own the details.</p><a className="button ink" href={'mailto:' + EMAIL + '?subject=Let%E2%80%99s%20talk%20about%20a%20role'}>Talk about a role <ArrowUpRight size={18} /></a><p className="education">Accounting & Finance at OU. Expected May 2027. Online classes; available full-time.</p></div>}</div></section>
      <section className="contact" id="contact"><div><p className="eyebrow">YOUR NEXT GOOD IDEA STARTS HERE</p><h2>What could we<br /><span>make easier?</span></h2><p>Tell me about your business, your idea, or your team.</p></div><div className="contact-actions"><a className="button coral" href={'mailto:' + EMAIL}>Say hello to Porter <ArrowUpRight size={19} /></a><div className="email-address"><a href={'mailto:' + EMAIL}>{EMAIL}</a><button onClick={copy} aria-label="Copy email address">{copyStatus.startsWith('Email') ? <Check size={17} /> : <Copy size={17} />}</button></div><span className="sr-only" role="status">{copyStatus}</span><ContactNote /></div></section>
    </main><footer><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>crimson<span className="brand-web">web</span></a><p>Independent. Oklahoma-based. Personally built.</p><span>© {new Date().getFullYear()} Porter Robertson</span></footer>
  </div>;
}
