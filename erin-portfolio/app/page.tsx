import { SiteHeader } from "@/components/site-header";
import { Asterisk, Arrow } from "@/components/icons";
import { ProjectGallery } from "@/components/project-gallery";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <SiteHeader />
          <div className="hero-main">
            <h1 id="hero-title">Graphic<br />designer.<br /><span>Visual thinker.</span></h1>
            <div className="hero-symbol" aria-hidden="true"><Asterisk /></div>
          </div>
          <div className="hero-bottom">
            <div className="hero-intro"><p>Hi, I’m Erin. A graphic designer and visual artist based in Bangkok.</p><p>Creating thoughtful identities and unexpected visual worlds.</p></div>
            <a className="hero-cta" href="#work">View selected work <Arrow /></a>
          </div>
        </section>

        <section id="about" className="about section" aria-labelledby="about-title">
          <div className="about-side"><p className="section-label">About me</p></div>
          <div className="about-content"><h2 id="about-title">A curious mind.<br />A different<br className="desktop-break" /> perspective.</h2><div className="about-copy"><p>I work with visual communication to shape ideas, build identities, and create meaningful visual experiences.</p><p>With a strong interest in typography and a playful approach to artistic experimentation, I explore how form, composition, and visual language can create new ways of seeing the familiar.</p><p>Based in Bangkok, I move between the clarity of graphic design and the freedom of visual art. Different ways of making. The same curiosity at heart.</p></div><ul className="about-disciplines" aria-label="Design disciplines"><li>Graphic design</li><li>Art direction</li><li>Visual exploration</li></ul></div>
        </section>

        <section id="work" className="work section" aria-labelledby="work-title">
          <div className="section-heading"><h2 id="work-title">Selected work</h2></div>
          <ProjectGallery />
          <p className="work-footnote">A selection of independent concepts.</p>
        </section>

        <ContactSection />
      </main>
    </>
  );
}
