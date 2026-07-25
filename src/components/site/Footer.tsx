import Link from "next/link";
import { demoNotice } from "@/content/demo/data";
import styles from "./site.module.css";
export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Picewb <span>/</span> cuaderno óptico de evidencia
      </p>
      <p>{demoNotice}</p>
      <Link href="/contacto">Contacto profesional</Link>
    </footer>
  );
}
