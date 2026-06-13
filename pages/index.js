import Head from 'next/head'
import Link from 'next/link'
import Nav from '../components/Nav'
import styles from '../styles/Home.module.css'

const projects = [
  {
    slug: 'domestic-soundscapes',
    title: 'Domestic Soundscapes',
    year: '2024',
    tags: ['Interaction Design', 'Hardware', 'Civic Tech'],
    description: 'A solar-powered acoustic biodiversity monitor for communities — sensing the nature on our doorstep.',
    color: '#E8EDE4',
  },
  {
    slug: 'my-first-blackout-kit',
    title: 'My First Blackout Kit',
    year: '2024',
    tags: ['Speculative Design', 'Service Design'],
    description: 'A look into data centre expansion and the possible futures it creates for Irish communities.',
    color: '#EDE8E4',
  },
  {
    slug: 'roll-reminder',
    title: 'Roll Reminder',
    year: '2023',
    tags: ['UX Design', 'Mobile'],
    description: 'Never get caught in an uncomfortable situation again.',
    color: '#E4E8ED',
  },
  {
    slug: 'meal-mates',
    title: 'Meal Mates',
    year: '2023',
    tags: ['Service Design', 'App Design'],
    description: 'An app and service designed to bring housemates together around food.',
    color: '#EDE4E8',
  },
]

export default function Home() {
  return (
    <>
      <Head>
        <title>Caoimhe O'Donnell — Interaction Designer</title>
      </Head>

      <Nav />

      <main className={styles.main}>

        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>Interaction Designer — Dublin</p>
            <h1 className={styles.headline}>
              I'm Caoimhe O'Donnell,<br />
              <em>designing where technology<br />meets people.</em>
            </h1>
            <p className={styles.bio}>
              Passionate about emerging technology and human-centred design.
              I love pushing the boundaries of what's possible — exploring what
              technology can do that we can't, and using that to create meaningful
              experiences for communities and cities.
            </p>
            <p className={styles.currently}>
              Currently at <span>Accenture's Innovation Centre, The Dock</span>
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Work */}
        <section className={styles.work} id="work">
          <div className={styles.workHeader}>
            <span className={styles.label}>Selected Work</span>
          </div>
          <div className={styles.grid}>
            {projects.map((p, i) => (
              <Link href={`/work/${p.slug}`} key={p.slug} className={styles.card}>
                <div className={styles.cardImage} style={{ background: p.color }}>
                  <span className={styles.cardNum}>0{i + 1}</span>
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardYear}>{p.year}</span>
                    <div className={styles.cardTags}>
                      {p.tags.map(t => (
                        <span key={t} className={styles.tag}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <h2 className={styles.cardTitle}>{p.title}</h2>
                  <p className={styles.cardDesc}>{p.description}</p>
                  <span className={styles.cardLink}>View project →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className={styles.contact}>
          <div className={styles.contactInner}>
            <p className={styles.contactLabel}>Let's talk</p>
            <a href="mailto:caoimhe337@gmail.com" className={styles.contactEmail}>
              caoimhe337@gmail.com
            </a>
            <div className={styles.contactLinks}>
              <a href="https://www.linkedin.com/in/caoimhe-o-donnell-1a07b12a3/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </section>

      </main>

      <footer className={styles.footer}>
        <p>© 2026 Caoimhe O'Donnell</p>
      </footer>
    </>
  )
}
