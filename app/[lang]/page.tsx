import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { projects } from "@/content/projects";
import { dictionary, email, github, isLang, skills } from "@/content/site";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionary[lang];
  const other = lang === "fr" ? "en" : "fr";

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#top">Jorge</a>
          <nav>
            {Object.entries(t.nav).map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
          <Link className="lang" href={`/${other}`} hrefLang={other}>{other.toUpperCase()}</Link>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <p className="kicker">{t.hero.kicker}</p>
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.text}</p>
          <div className="actions">
            <a className="button" href="#contact">{t.hero.cta}</a>
            <a className="button ghost" href="#work">{t.hero.secondary}</a>
          </div>
        </section>

        <section id="services" className="band">
          <div className="container">
            <h2>{t.services.title}</h2>
            <ul className="grid">
              {t.services.items.map((service) => (
                <li key={service.title} className="card body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className="container">
          <h2>{t.work.title}</h2>
          <p className="lead">{t.work.note}</p>
          <ul className="grid">
            {projects.map((project) => (
              <li key={project.name} className="card">
                <Image src={project.image} alt={project.name} width={1200} height={600} sizes="(max-width: 700px) 100vw, 360px" />
                <div className="body">
                  <h3>{project.name}</h3>
                  <p>{project.summary[lang]}</p>
                  <p className="stack">{project.stack.join(" · ")}</p>
                  <p className="links">
                    <a href={project.demo} target="_blank" rel="noreferrer">{t.work.demo}</a>
                    {project.code && <a href={project.code} target="_blank" rel="noreferrer">{t.work.code}</a>}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="band">
          <div className="container about">
            <Image src="/jorge.jpg" alt="Jorge" width={160} height={160} className="photo" />
            <div>
              <h2>{t.about.title}</h2>
              <p className="lead">{t.about.text}</p>
              <h3>{t.about.skills}</h3>
              <ul className="tags">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="container contact">
          <h2>{t.contact.title}</h2>
          <p className="lead">{t.contact.text}</p>
          <p><a href={`mailto:${email}`}>{email}</a></p>
          <ContactForm t={t.contact} />
        </section>
      </main>

      <footer className="container footer">
        <span>© {new Date().getFullYear()} Jorge. {t.footer}.</span>
        <a href={github} target="_blank" rel="noreferrer">GitHub</a>
      </footer>
    </>
  );
}
