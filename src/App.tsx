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

const apps = [
  ['MoldEZ', 'https://researchbyayan.github.io/MoldEZ/'], ['WormEZ', 'https://github.com/researchbyayan/WormEZ'],
  ['BioEZ', 'https://github.com/researchbyayan/BioEZ'], ['ChemEZ', 'https://researchbyayan.github.io/ChemEZ/'],
]

const services: { icon: IconName; number: string; title: string; blurb: string; link: string }[] = [
  { icon:'web',number:'01',title:'Data Capture',blurb:'Which readings do you copy by hand from an instrument into a spreadsheet?',link:'#contact' },
  { icon:'link',number:'02',title:'Workflow Integration',blurb:'Which tools require you to reformat files before you can share them?',link:'#contact' },
  { icon:'shield',number:'03',title:'Data Review',blurb:'How do you identify missing entries or inconsistent units?',link:'#contact' },
  { icon:'spark',number:'04',title:'AI-Assisted Reporting',blurb:'Which parts of each report could AI help draft for your review?',link:'#contact' },
]
const faqs = [
  [ "How should we prepare for a visit?", "Select a recurring task and identify its inputs, expected results and review requirements." ],
  [ "Can we retain our existing software?", "We assess how your current software and file formats support the workflow before recommending changes." ],
  [ "Do you require laboratory data?", "A brief description of the workflow is sufficient for an initial discussion. Please exclude confidential information." ],
  [ "How can I request a visit?", "Email labez@duck.com with the location of your laboratory and a brief description of the workflow you would like to discuss." ],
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
          <div className="nav__apps" aria-label="LabEZ apps">{apps.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener">{label}</a>)}</div>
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
            <p className="hero__lead reveal">We visit research laboratories to observe daily workflows and identify where automation could reduce repetitive work.</p>
            <div className="hero__actions reveal"><ButtonLink href="#contact">Contact Us</ButtonLink></div>
          </div>
        </div>
      </section>

      <section className="intro section" id="about" data-theme="teal">
        <div className="content-width intro__layout">
<div className="intro__main reveal"><h2>Less Repetition.<br/><span>More Research.</span></h2><p>Researchers often transfer the same measurements between instruments, spreadsheets and reports. We examine these steps with your team to identify opportunities to reduce manual data entry.</p></div>
<div className="principles reveal"><div><span>01</span><h3>Repetition</h3><p>Which data must researchers enter more than once?</p></div><div><span>02</span><h3>Delays</h3><p>Which steps cause delays?</p></div><div><span>03</span><h3>Handoffs</h3><p>Which details are difficult to track across teams?</p></div></div>
        </div>
      </section>

      <section className="solutions section" id="solutions" data-theme="blue">
        <div className="content-width">
          <div className="section-heading reveal"><div><h2>Areas of Assessment</h2><p>We tailor each visit to your research priorities. The following questions guide our assessment.</p></div></div>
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
        <div className="content-width"><div className="process__intro reveal"><h2>How We Work</h2><p>Each laboratory visit begins with a discussion of your research objectives.</p></div><div className="process-track">
          <article className="process-step reveal"><div className="process-step__node"><span>01</span><i/></div><h3>Contact Us</h3><p>Please describe your workflow and provide the location of your laboratory.</p></article>
          <article className="process-step reveal"><div className="process-step__node"><span>02</span><i/></div><h3>Review the Workflow</h3><p>During the visit, we observe a routine task and ask your team which steps require the most time.</p></article>
          <article className="process-step reveal"><div className="process-step__node"><span>03</span><i/></div><h3>Evaluate Opportunities</h3><p>Together, we assess whether automation could save time while preserving the checks your research requires.</p></article>
        </div></div>
      </section>

      <section className="faq section" id="faq" data-theme="blue">
        <div className="content-width faq__layout"><div className="faq__intro reveal"><h2>Common Questions</h2><p>Preparing for a laboratory visit.</p></div><div className="faq-list reveal">{faqs.map(([question, answer], i) => <article className="faq-item" key={question}><h3><button type="button" aria-expanded="false" aria-controls={`faq-answer-${i}`}><span>{question}</span><i aria-hidden="true">+</i></button></h3><div className="faq-item__answer" id={`faq-answer-${i}`} hidden><p>{answer}</p></div></article>)}</div></div>
      </section>

      <section className="contact section" id="contact" data-theme="emerald">
        <div className="content-width contact__layout"><div className="contact__copy reveal"><h2>Tell Us About<br/><span>Your Workflow</span></h2><p>Please describe a routine task and any challenges your team encounters. To request a visit, include your laboratory location and preferred meeting times.</p><div className="contact__direct"><div><a href="mailto:labez@duck.com">labez@duck.com</a></div></div><div className="contact__note"><i/>Review and send the draft in your email application.</div></div>
          <form className="contact-form glass-panel reveal" action="mailto:labez@duck.com" method="post" encType="text/plain">
            <div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="Full name" required/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="Your email address" required/></label></div>
            <label>What would you like to discuss?<select name="service" defaultValue="" required><option value="" disabled>Choose a topic</option><option>Invite LabEZ to visit</option>{services.map(item => <option key={item.number}>{item.title}</option>)}<option>Something else</option></select></label>
            <label>Your workflow<textarea name="details" rows={4} placeholder="Describe the steps involved and any recurring delays." required/></label>
            <div className="contact-form__bottom"><button className="button" type="submit">Open email draft</button><small>No information is submitted or stored by this form.</small></div>
            <p className="form-notice" role="status" aria-live="polite"/>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer" data-theme="emerald">
      <div className="content-width footer__top"><a href="#top" className="footer__brand"><Wordmark/><span className="footer__tagline">AI-Powered Lab Automation Solutions.</span></a><div className="footer__nav"><div><a href="#solutions">Solutions</a><a href="https://www.linkedin.com/company/labez"><i className="fab fa-linkedin" aria-hidden="true"/> LinkedIn</a><a href="#how-it-works">How It Works</a></div><div><a href="#contact">Contact Us</a><a href="mailto:labez@duck.com"><i className="fas fa-envelope" aria-hidden="true"/> Email</a><a href="#faq">FAQs</a></div><div><a href="/privacy.html"><i className="fas fa-shield-alt" aria-hidden="true"/> Privacy notice</a></div></div></div>
      <div className="content-width footer__bottom"><span>© {new Date().getFullYear()} LabEZ. All rights reserved.</span></div>
    </footer>
  </div>
}

export default App