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
  { icon:'web',number:'01',title:'Data Capture',blurb:'Bring instrument exports into a consistent format without retyping readings.',link:'#contact' },
  { icon:'link',number:'02',title:'Workflow Integration',blurb:'Connect the handoffs between spreadsheets, instruments and lab software.',link:'#contact' },
  { icon:'shield',number:'03',title:'Data Review',blurb:'Flag missing fields and inconsistent units for your team to check.',link:'#contact' },
  { icon:'spark',number:'04',title:'AI-Assisted Reporting',blurb:'Turn reviewed results into a first draft for your team to edit.',link:'#contact' },
]
const faqs = [
  ['Where should we start?', 'Choose one task your team repeats often. Describe what goes in, what comes out and where someone needs to review the work.'],
  ['Can we keep our existing software?', 'Tell us which tools and file formats you use so we can assess what can connect.'],
  ['Do you need our lab data?', 'A description of the task is enough for the first conversation. Please leave out confidential information.'],
  ['How do I request a quote?', 'Use the contact form to prepare an email with your project details. It opens your email application so you can review and send the message.'],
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
          <a className="nav__cta" href="#contact">Let’s Talk</a>
        </div>
      </nav>
    </header>

    <main id="main">
      <section className="hero section" id="top" data-theme="emerald">
        <div className="hero__inner content-width">
          <div className="hero__copy">
            <h1 className="reveal">AI-Powered<br/><span>Lab Automation</span></h1>
            <p className="hero__lead reveal">Spend less time copying readings, checking spreadsheets and drafting reports.</p>
            <div className="hero__actions reveal"><ButtonLink href="#solutions">Explore Solutions</ButtonLink></div>
          </div>
          <div className="hero__visual" aria-hidden="true"><Wordmark/></div>
        </div>
      </section>

      <section className="intro section" id="about" data-theme="teal">
        <div className="content-width intro__layout">
<div className="intro__main reveal"><h2>Less Repetition.<br/><span>More Research.</span></h2><p>LabEZ focuses on the work between collecting a reading and sharing a result.</p></div>
<div className="principles reveal"><div><span>01</span><h3>Capture</h3><p>Start with the files your instruments already produce.</p></div><div><span>02</span><h3>Check</h3><p>Find gaps before they reach the report.</p></div><div><span>03</span><h3>Share</h3><p>Prepare a consistent summary for review.</p></div></div>
        </div>
      </section>

      <section className="solutions section" id="solutions" data-theme="blue">
        <div className="content-width">
          <div className="section-heading reveal"><div><h2>Automation Solutions</h2><p>Choose a task to discuss with us.</p></div></div>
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
        <div className="content-width"><div className="process__intro reveal"><h2>How We Work</h2><p>Start with one repetitive task in your lab.</p></div><div className="process-track">
          <article className="process-step reveal"><div className="process-step__node"><span>01</span><i/></div><h3>Tell Us What You Need</h3><p>Describe your goals, who it’s for, and the problem you want to solve.</p></article>
          <article className="process-step reveal"><div className="process-step__node"><span>02</span><i/></div><h3>Design and Build</h3><p>We map the steps and build a prototype around your tools.</p></article>
          <article className="process-step reveal"><div className="process-step__node"><span>03</span><i/></div><h3>Put It to Work</h3><p>Compare the output with your current process before adopting it.</p></article>
        </div></div>
      </section>

      <section className="faq section" id="faq" data-theme="blue">
        <div className="content-width faq__layout"><div className="faq__intro reveal"><h2>Common Questions</h2><p>Planning your first automation project.</p></div><div className="faq-list reveal">{faqs.map(([question, answer], i) => <article className="faq-item" key={question}><h3><button type="button" aria-expanded="false" aria-controls={`faq-answer-${i}`}><span>{question}</span><i aria-hidden="true">+</i></button></h3><div className="faq-item__answer" id={`faq-answer-${i}`} hidden><p>{answer}</p></div></article>)}</div></div>
      </section>

      <section className="contact section" id="contact" data-theme="emerald">
        <div className="content-width contact__layout"><div className="contact__copy reveal"><h2>Tell Us About<br/><span>Your Project</span></h2><p>Use the form to prepare an email with your project details. You can review it before sending.</p><div className="contact__direct"><div><a href="mailto:mohammedayanmahmood@gmail.com">mohammedayanmahmood@gmail.com</a></div></div><div className="contact__note"><i/>Your message opens in your email app.</div></div>
          <form className="contact-form glass-panel reveal" action="mailto:mohammedayanmahmood@gmail.com" method="post" encType="text/plain">
            <div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="How should we address you?" required/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label></div>
            <label>What can we help with?<select name="service" defaultValue="" required><option value="" disabled>Choose a service</option>{services.map(item => <option key={item.number}>{item.title}</option>)}<option>Something else</option></select></label>
            <label>A little about your project<textarea name="details" rows={4} placeholder="What are you hoping to create?" required/></label>
            <div className="contact-form__bottom"><button className="button" type="submit">Open email draft</button><small>No information is submitted or stored by this form.</small></div>
            <p className="form-notice" role="status" aria-live="polite"/>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer" data-theme="emerald">
      <div className="content-width footer__top"><a href="#top" className="footer__brand"><Wordmark/><span className="footer__tagline">LAB AUTOMATION</span></a><div className="footer__nav"><div><a href="#solutions">Solutions</a><a href="https://www.linkedin.com/company/labez"><i className="fab fa-linkedin" aria-hidden="true"/> LinkedIn</a><a href="#how-it-works">How It Works</a></div><div><a href="#contact">Contact</a><a href="mailto:mohammedayanmahmood@gmail.com">Email LabEZ</a><a href="#faq">FAQs</a></div><div><a href="/privacy.html">Privacy notice</a></div></div></div>
      <div className="content-width footer__bottom"><span>© {new Date().getFullYear()} LabEZ. All rights reserved.</span></div>
    </footer>
  </div>
}

export default App