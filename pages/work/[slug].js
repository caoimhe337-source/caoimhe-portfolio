import Head from 'next/head'
import Nav from '../../components/Nav'
import Link from 'next/link'
import styles from '../../styles/Work.module.css'

const projects = {
  'domestic-soundscapes': {
    title: 'Domestic Soundscapes',
    year: '2024',
    tags: ['Interaction Design', 'Hardware', 'Civic Tech'],
    description: 'A solar-powered acoustic biodiversity monitor for communities — sensing the nature on our doorstep.',
    color: '#E8EDE4',
    body: `Domestic Soundscapes is a project exploring how communities can develop a meaningful relationship with the biodiversity around them through sound.

The system uses a solar-powered ESP32-S3 microcontroller with an INMP441 microphone to record 60-second audio samples at dawn and dusk — the peak moments of natural acoustic activity. A Python Flask server processes these recordings using acoustic indices to generate a daily biodiversity score, presented through a mobile web dashboard designed to make ecological data feel personal and relevant.

At the heart of the project is a question about data governance: who should own this kind of environmental data, and how can communities participate in shaping what happens with it? The cooperative data model was designed around a CLG non-profit trust structure with individual consent and transparent data flows.

The project was exhibited at NCAD Works 2025.`,
  },
  'my-first-blackout-kit': {
    title: 'My First Blackout Kit',
    year: '2024',
    tags: ['Speculative Design', 'Service Design'],
    description: 'A look into data centre expansion and the possible futures it creates for Irish communities.',
    color: '#EDE8E4',
    body: `Case study coming soon.`,
  },
  'roll-reminder': {
    title: 'Roll Reminder',
    year: '2023',
    tags: ['UX Design', 'Mobile'],
    description: 'Never get caught in an uncomfortable situation again.',
    color: '#E4E8ED',
    body: `Case study coming soon.`,
  },
  'meal-mates': {
    title: 'Meal Mates',
    year: '2023',
    tags: ['Service Design', 'App Design'],
    description: 'An app and service designed to bring housemates together around food.',
    color: '#EDE4E8',
    body: `Case study coming soon.`,
  },
}

export async function getStaticPaths() {
  const paths = Object.keys(projects).map(slug => ({ params: { slug } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  const project = projects[params.slug]
  return { props: { project, slug: params.slug } }
}

export default function WorkPage({ project }) {
  return (
    <>
      <Head>
        <title>{project.title} — Caoimhe O'Donnell</title>
      </Head>
      <Nav />
      <main className={styles.main}>
        <div className={styles.hero} style={{ background: project.color }}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>{project.tags.join(' · ')}</p>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.description}>{project.description}</p>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.meta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Year</span>
              <span>{project.year}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Disciplines</span>
              {project.tags.map(t => <span key={t}>{t}</span>)}
            </div>
          </div>

          <div className={styles.body}>
            {project.body.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className={styles.back}>
          <Link href="/#work">← Back to work</Link>
        </div>
      </main>
    </>
  )
}
