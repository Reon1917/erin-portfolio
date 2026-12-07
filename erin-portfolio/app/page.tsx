import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { Arrow } from "@/components/icons";
import { ProjectGallery } from "@/components/project-gallery";
import { ContactSection } from "@/components/contact-section";
import { portfolio, projects, experiences, leadership, pageImage } from "@/lib/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-meta small-label"><span>Graphic design & visual communication</span><span>Portfolio / 2026</span></div>
          <div className="hero-main"><h1 id="hero-title">Hi, I’m <em>Erin.</em><br />A curious mind.<br /><em className="pink-type">A visual storyteller.</em></h1><p>I observe the world around me and<br className="desktop-break" /> turn what I notice into visual ideas.</p><div className="hero-actions"><a className="button button-black" href="#work">Explore my work <Arrow diagonal /></a><a className="button button-outline" href="#about">About me</a></div></div>
          <a className="scroll-link small-label" href="#work">(Scroll to explore)<svg width="15" height="20" viewBox="0 0 20 24" fill="none" aria-hidden="true"><path d="M10 3v17m-6-6 6 6 6-6" /></svg></a>
        </section>
        <div className="discipline-strip" aria-label="Design disciplines">{["Brand identity", "Packaging design", "Digital illustration", "Visual communication"].map(item => <span key={item}>{item}</span>)}</div>
        <section id="work" className="work" aria-labelledby="work-title">
          <aside className="work-sidebar"><div className="work-sidebar-inner"><p className="small-label accent">01—{projects.length} / Selected projects</p><h2 id="work-title">Selected<br /><em>work.</em></h2><p className="work-intro">A selection of branding, packaging, and visual explorations.</p><a className="text-link" href="#about">A little about me <Arrow diagonal /></a></div></aside>
          <ProjectGallery />
        </section>
        <section id="about" className="about section" aria-labelledby="about-title">
          <div className="about-heading"><h2 id="about-title">Curiosity is<br /><em>where it starts.</em></h2><div className="about-intro"><p className="small-label accent">Palae Thwe / Erin</p><p>{portfolio.bio}</p><a href="/erin-resume.pdf" className="text-link" download="Palae-Thwe-Resume.pdf">Download my résumé <Arrow diagonal /></a></div></div>
          <div className="about-details"><div className="portrait"><Image src="/images/portfolio/erin-portrait.jpg" alt="Palae Thwe, also known as Erin" width={544} height={800} sizes="(max-width: 760px) 70vw, 24vw" /></div><div className="profile-details"><div className="profile-row"><h3 className="small-label">Education</h3><div><h4>Bachelor of Fine Arts</h4><p>Creative Communication Design<br />Assumption University · 2022–2026<br />Graduated · 2026</p></div></div><div className="profile-row"><h3 className="small-label">Design disciplines</h3><p>{portfolio.coursework.join(" · ")}</p></div><div className="profile-row"><h3 className="small-label">My toolkit</h3><p>{portfolio.software.join(" · ")}</p></div><div className="profile-row"><h3 className="small-label">Strengths</h3><p>{portfolio.skills.join(" · ")}</p></div><div className="profile-row"><h3 className="small-label">Languages</h3><p>{portfolio.languages.join(" & ")}</p></div></div></div>
        </section>
        <section id="experience" className="experience section" aria-labelledby="experience-title">
          <div className="section-topline"><h2 id="experience-title">Learning by <em>doing.</em></h2><span className="small-label">Experience & recognition</span></div>
          <div className="resume-table">{experiences.map(item => <article className="resume-row" key={item.title}><p className="small-label">{item.period}</p><div><h3>{item.title}</h3><p className="resume-role">{item.role}</p></div><p>{item.description}</p></article>)}<article className="resume-row"><p className="small-label">Awards</p><div><h3>BabyLovett</h3><p className="resume-role">Packaging & pop-up design</p></div><p>Second Prize Overall for packaging design and a Consolation Prize for pop-up booth design.</p></article><article className="resume-row"><p className="small-label">Scholarship</p><div><h3>University Scholarship</h3><p className="resume-role">BFA · Creative Communication Design</p></div><p>Awarded a university scholarship in recognition of academic excellence and creative achievement.</p></article></div>
          <div className="leadership"><h3>Beyond the <em>classroom.</em></h3><div className="leadership-grid">{leadership.map(item => <article key={item.title}><h4>{item.title}</h4><p className="resume-role">{item.role}</p><p>{item.description}</p></article>)}</div><details className="leadership-art"><summary>Explore community & leadership work <Arrow diagonal /></summary><div>{[60, 61, 62].map(page => <Image key={page} src={pageImage(page)} alt={`Community and leadership portfolio, page ${page}`} width={1600} height={1131} sizes="(max-width: 760px) 100vw, 60vw" />)}</div></details></div>
        </section>
        <ContactSection />
      </main>
    </>
  );
}
