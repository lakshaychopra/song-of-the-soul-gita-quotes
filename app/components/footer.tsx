import Link from "next/link";
import { JYOTIRLINGAS, jyotirlingaLabel } from "@/utils/jyotirlingas";
import styles from "./footer.module.scss";

const MENU_ID = "jyotirlinga-menu";

interface FooterProps {
  closingLine: string;
  /** Keep the footer at the bottom of the screen while the page scrolls. */
  fixed?: boolean;
}

export default function Footer({ closingLine, fixed = true }: FooterProps) {
  return (
    <footer className={`${styles.footer} ${fixed ? styles.fixed : ""}`}>
      <p className={styles.closingLine} lang="sa">{closingLine}</p>
      <nav className={styles.nav} aria-label="Footer">
        <Link href="/gita">Gita verse</Link>
        <Link href="/shivapurana/general">Shiva story</Link>
        <button type="button" popoverTarget={MENU_ID}>Jyotirlingas</button>
        <div id={MENU_ID} popover="auto" className={styles.menu}>
          <ul>
            {JYOTIRLINGAS.map((name) => (
              <li key={name}>
                <Link href={`/shivapurana/jyotirlinga/${name}`}>
                  {jyotirlingaLabel(name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </footer>
  );
}
