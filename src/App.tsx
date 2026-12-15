import type { ReactNode } from 'react'

type IconName = 'web' | 'person' | 'signal' | 'spark' | 'pin' | 'shield' | 'screen' | 'link' | 'rocket'

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const }
  const paths: Record<IconName, ReactNode> = {
    web: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01M7 13h4M7 16h7"/></>,
    person: <><circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c.4-3.6 2.6-5.4 6.5-5.4s6.1 1.8 6.5 5.4"/><path d="M18.4 5.2l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5z"/></>,
    signal: <><path d="M12 18v3M8 14a5.7 5.7 0 0 1 8 0M5 11a9.8 9.8 0 0 1 14 0M2.5 7.7a13.4 13.4 0 0 1 19 0"/><circle cx="12" cy="20" r="1"/></>,
    spark: <><path d="m12 2 1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-2.8L12 2Z"/><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z"/></>,
    pin: <><path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.2"/></>,
    shield: <><path d="M12 3 20 6v5.3c0 4.6-3.2 7.8-8 9.7-4.8-1.9-8-5.1-8-9.7V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
    screen: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 8h4"/></>,
    link: <><path d="M10 13.5a4.2 4.2 0 0 0 6.1 0l2.1-2.1a4.3 4.3 0 0 0-6.1-6.1l-1.2 1.2"/><path d="M14 10.5a4.2 4.2 0 0 0-6.1 0l-2.1 2.1a4.3 4.3 0 0 0 6.1 6.1l1.2-1.2"/></>,
    rocket: <><path d="M14 5c2.3-1.7 4.5-1.9 6-2-.1 1.5-.3 3.7-2 6l-6.7 6.7-4-4L14 5Z"/><path d="m8 11-3 .3L3 13.4l4.4.3M13 16l.3 4.4 2.1-2.1.3-3M9 16l-2 2M6 15l-2 2"/><circle cx="15.5" cy="7.5" r="1"/></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

const nav = [
  ['Solutions', '#solutions'], ['FAQs', '#faq'], ['How It Works', '#how-it-works'], ['About', '#about'],
]

const services: { icon: IconName; number: string; title: string; blurb: string; link: string }[] = [
  { icon:'web',number:'01',title:'Data Capture',blurb:'Which readings do you copy by hand from an instrument into a spreadsheet?',link:'#contact' },
  { icon:'link',number:'02',title:'Workflow Integration',blurb:'Which tools require you to reformat files before you can share them?',link:'#contact' },
  { icon:'shield',number:'03',title:'Data Review',blurb:'How do you catch missing entries or inconsistent units?',link:'#contact' },
  { icon:'spark',number:'04',title:'AI-Assisted Reporting',blurb:'Which parts of each report could AI help draft for your review?',link:'#contact' },
]
const faqs = [
  ['Where should we start?', 'Choose one task your team repeats often. Describe what goes in, what comes out and where someone needs to review the work.'],
  ['Can we keep our existing software?', 'Tell us which tools and file formats you use so we can assess what can connect.'],
  ['Do you need our lab data?', 'A description of the task is enough for the first conversation. Please leave out confidential information.'],
  ['How do I invite LabEZ to visit?', 'Email labez@duck.com with your lab’s location and a brief description of the workflow you’d like to show us.'],
]
function Wordmark() {
  return <img className="wordmark" src="/labez.png" width="1990" height="552" alt="LabEZ"/>
}
function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="button" href={href}>{children}</a>
}
function App() {
  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="ribbons" aria-hidden="true"/>
    <header className="site-header">
      <nav className="nav glass-panel" aria-label="Main navigation">
        <a className="nav__brand" href="#top" aria-label="LabEZ home"><Wordmark/></a>
        <button className="nav__toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="nav-links"><span/><span/></button>
        <div className="nav__links" id="nav-links">
          {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a className="nav__cta" href="#contact">Contact Us</a>
        </div>
      </nav>
    </header>

    <main id="main">
      <section className="hero section" id="top" data-theme="emerald">
        <div className="hero__inner content-width">
          <div className="hero__copy">
            <h1 className="reveal">AI-Powered Lab <br/><span>Automation Solutions.</span></h1>
            <p className="hero__lead reveal">We’re planning visits to labs to see how teams work, hear what slows them down, and find out where automation could help.</p>
            <div className="hero__actions reveal"><ButtonLink href="#contact">Contact Us</ButtonLink></div>
          </div>
        </div>
      </section>

      <section className="intro section" id="about" data-theme="teal">
        <div className="content-width intro__layout">
<div className="intro__main reveal"><h2>Less Repetition.<br/><span>More Research.</span></h2><p>Sometimes the most time-consuming part of an experiment is moving the same information between three different tools. We want to learn where that happens in your lab.</p></div>
<div className="principles reveal"><div><span>01</span><h3>Repetition</h3><p>What do you enter more than once?</p></div><div><span>02</span><h3>Delays</h3><p>Where does work pile up?</p></div><div><span>03</span><h3>Handoffs</h3><p>What gets lost between teams?</p></div></div>
        </div>
      </section>

      <section className="solutions section" id="solutions" data-theme="blue">
        <div className="content-width">
          <div className="section-heading reveal"><div><h2>Where We’re Looking</h2><p>These are a few questions we’ll bring on our visits. Your team may have others.</p></div></div>
          <div className="solution-grid">
            {services.map((service) => <a className="solution-card glass-panel reveal" href={service.link} key={service.number}>
              <div className="solution-card__icon"><Icon name={service.icon} size={27}/><div className="icon-halo"/></div>
              <div className="solution-card__body"><h3>{service.title}</h3><p>{service.blurb}</p></div>
              <span className="solution-card__watermark">{service.number}</span>
            </a>)}
          </div>
        </div>
      </section>


      <section className="process section" id="how-it-works" data-theme="green">
        <div className="content-width"><div className="process__intro reveal"><h2>How We Work</h2><p>A lab visit starts with a conversation.</p></div><div className="process-track">
          <article className="process-step reveal"><div className="process-step__node"><span>01</span><i/></div><h3>Contact Us</h3><p>Tell us about your workflow and where your lab is based.</p></article>
          <article className="process-step reveal"><div className="process-step__node"><span>02</span><i/></div><h3>Walk Us Through It</h3><p>During a visit, show us a typical task from start to finish. We’ll ask about the steps that take the most time.</p></article>
          <article className="process-step reveal"><div className="process-step__node"><span>03</span><i/></div><h3>Decide Together</h3><p>We’ll compare notes with your team and decide whether there’s a step worth automating.</p></article>
        </div></div>
      </section>

      <section className="faq section" id="faq" data-theme="blue">
        <div className="content-width faq__layout"><div className="faq__intro reveal"><h2>Common Questions</h2><p>What to expect from a lab visit.</p></div><div className="faq-list reveal">{faqs.map(([question, answer], i) => <article className="faq-item" key={question}><h3><button type="button" aria-expanded="false" aria-controls={`faq-answer-${i}`}><span>{question}</span><i aria-hidden="true">+</i></button></h3><div className="faq-item__answer" id={`faq-answer-${i}`} hidden><p>{answer}</p></div></article>)}</div></div>
      </section>

      <section className="contact section" id="contact" data-theme="emerald">
        <div className="content-width contact__layout"><div className="contact__copy reveal"><h2>Tell Us About<br/><span>Your Workflow</span></h2><p>What does a typical day in your lab look like? If you’d like us to visit, include your lab’s location and a good time to connect.</p><div className="contact__direct"><div><a href="mailto:labez@duck.com">labez@duck.com</a></div></div><div className="contact__note"><i/>Your message opens in your email app.</div></div>
          <form className="contact-form glass-panel reveal" action="mailto:labez@duck.com" method="post" encType="text/plain">
            <div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="How should we address you?" required/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="Your email address" required/></label></div>
            <label>What would you like to discuss?<select name="service" defaultValue="" required><option value="" disabled>Choose a topic</option><option>Invite LabEZ to visit</option>{services.map(item => <option key={item.number}>{item.title}</option>)}<option>Something else</option></select></label>
            <label>Your workflow<textarea name="details" rows={4} placeholder="Walk us through one task. Where do you lose time?" required/></label>
            <div className="contact-form__bottom"><button className="button" type="submit">Open email draft</button><small>No information is submitted or stored by this form.</small></div>
            <p className="form-notice" role="status" aria-live="polite"/>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer" data-theme="emerald">
      <div className="content-width footer__top"><a href="#top" className="footer__brand"><Wordmark/><span className="footer__tagline">AI-Powered Lab Automation Solutions.</span></a><div className="footer__nav"><div><a href="#solutions">Solutions</a><a href="https://www.linkedin.com/company/labez"><i className="fab fa-linkedin" aria-hidden="true"/> LinkedIn</a><a href="#how-it-works">How It Works</a></div><div><a href="#contact">Contact Us</a><a href="mailto:labez@duck.com"><i className="fas fa-envelope" aria-hidden="true"/> labez@duck.com</a><a href="#faq">FAQs</a></div><div><a href="/privacy.html"><i className="fas fa-shield-alt" aria-hidden="true"/> Privacy notice</a></div></div></div>
      <div className="content-width footer__bottom"><span>© {new Date().getFullYear()} LabEZ. All rights reserved.</span></div>
    </footer>
  </div>
}

export default App