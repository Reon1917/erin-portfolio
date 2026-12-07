import Link from "next/link";
import { portfolio } from "@/lib/portfolio";
import { ContactLink } from "./contact-link";
import { Arrow } from "./icons";
export function ContactSection() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-main"><h2 id="contact-title">Good things start<br /><em>with a conversation.</em></h2><div className="contact-details"><ContactLink /><a className="phone-link" href={`tel:+66${portfolio.phone.slice(1)}`}>{portfolio.phone}<Arrow diagonal /></a></div></div>
      <footer className="site-footer"><Link className="wordmark" href="/#home" aria-label="Erin home">erin.</Link><span>© 2026 Palae Thwe</span><a className="back-top" href="#main-content">Back to top <Arrow diagonal /></a></footer>
    </section>
  );
}
