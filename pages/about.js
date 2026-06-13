import Head from 'next/head'
import Nav from '../components/Nav'
import styles from '../styles/About.module.css'

export default function About() {
  return (
    <>
      <Head>
        <title>About — Caoimhe O'Donnell</title>
      </Head>
      <Nav />
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>About</p>
          <h1 className={styles.headline}>
            I'm Caoimhe O'Donnell,<br />
            <em>an interaction designer<br />based in Dublin.</em>
          </h1>
        </section>

        <div className={styles.content}>
          <div className={styles.bio}>
            <p>
              I'm passionate about emerging technology and human-centred design —
              pushing the boundaries of what's possible and using that to create
              meaningful experiences for communities and cities. I believe the
              best innovation is the kind that brings us closer together.
            </p>
            <p>
              Currently designing at Accenture's Innovation Centre, The Dock,
              in Dublin. Previously a design intern at Dublin City Council's BETA
              team, working on civic innovation. I completed an Erasmus semester
              at ESAD Porto studying visual communication and information design,
              and graduated from NCAD with a degree in Interaction Design.
            </p>
          </div>

          <div className={styles.details}>
            <div className={styles.detailGroup}>
              <span className={styles.detailLabel}>Currently</span>
              <span>Interaction Designer, The Dock — Accenture</span>
            </div>
            <div className={styles.detailGroup}>
              <span className={styles.detailLabel}>Education</span>
              <span>BA Interaction Design, NCAD</span>
              <span>Erasmus — ESAD Porto</span>
            </div>
            <div className={styles.detailGroup}>
              <span className={styles.detailLabel}>Interests</span>
              <span>Civic technology, acoustic ecology,</span>
              <span>community-centred systems</span>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
