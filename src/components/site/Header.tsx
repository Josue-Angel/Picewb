import Link from "next/link";
import styles from "./site.module.css";
const links = [
  ["/investigaciones", "Investigaciones"],
  ["/modelos", "Modelos"],
  ["/publicaciones", "Publicaciones"],
  ["/contacto", "Contacto"],
] as const;
export function Header() {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        Picewb <small>archivo científico</small>
      </Link>
      <nav aria-label="Principal">
        <ul className={styles.nav}>
          {links.map(([href, label], i) => (
            <li key={href}>
              <Link href={href}>
                <span>0{i + 1}</span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
