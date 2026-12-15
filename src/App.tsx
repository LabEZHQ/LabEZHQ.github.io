const linkedin = 'https://www.linkedin.com/company/labez'
const email = 'mailto:mohammedayanmahmood@gmail.com?subject=LabEZ%20automation%20inquiry'

export default function App() {
  return <>
    <header>
      <a href="/" className="brand"><img src="/logo.jpg" alt=""/>Lab<span>EZ</span></a>
      <a href={linkedin}><i className="fab fa-linkedin" aria-hidden="true"/> LinkedIn</a>
    </header>
    <main>
      <section>
        <h1>AI-powered<br/><span>lab automation</span></h1>
        <p>Which step in your lab takes hours every week? Tell us where the work repeats, from copying instrument readings to compiling reports.</p>
        <a className="button" href={email}>Discuss your workflow <i className="fas fa-arrow-right" aria-hidden="true"/></a>
      </section>
    </main>
    <footer>© {new Date().getFullYear()} LabEZ<a href="/privacy.html">Privacy</a>
      <a href={email} aria-label="Email LabEZ"><i className="fas fa-envelope"/></a>
      <a href={linkedin} aria-label="LabEZ on LinkedIn"><i className="fab fa-linkedin"/></a>
    </footer>
  </>
}
