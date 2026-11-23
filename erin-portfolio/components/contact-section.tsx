import Link from "next/link";
import { ContactLink } from "./contact-link";

export function ContactSection() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <p className="section-label">Contact</p>
      <div className="contact-main">
        <h2 id="contact-title">
          Have something<br />in mind?<br />
          <span>Let’s make<br className="mobile-break" /> it happen.</span>
        </h2>
        <ContactLink />
      </div>
      <footer className="site-footer">
        <Link className="wordmark" href="/#home" aria-label="Back to Erin home">Erin<span>.</span></Link>
        <span>Bangkok, Thailand.</span>
        <a className="back-top" href="#main-content">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
      <div className="footer-bottom"><span>© 2026 Erin</span></div>
    </section>
  );
}
