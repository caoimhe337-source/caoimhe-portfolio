import styles from './Nav.module.css'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>Caoimhe O'Donnell</Link>
      <div className={styles.links}>
        <Link href="/#work">Work</Link>
        <Link href="/about">About</Link>
        <a href="mailto:caoimhe337@gmail.com">Contact</a>
      </div>
    </nav>
  )
}
