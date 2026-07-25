import Link from "next/link";
import { publications } from "@/content/demo/data";
import styles from "../public.module.css";
export const metadata = { title: "Publicaciones" };
export default function Page() {
  return (
    <main className={styles.main}>
      <header className={styles.pageHead}>
        <span className={styles.kicker}>Bibliografía / 03 · DEMO</span>
        <h1>Publicaciones</h1>
        <p>
          Registro provisional. No se atribuyen autorías, medios, DOI ni fechas
          que no hayan sido proporcionados.
        </p>
      </header>
      {publications.length ? (
        <ul className={styles.bibliography}>
          {publications.map((p) => (
            <li key={p.id}>
              <time>{p.year}</time>
              <strong>{p.title}</strong>
              <small>
                {p.type} · {p.status}
                {p.researchSlug && (
                  <>
                    {" "}
                    ·{" "}
                    <Link href={`/investigaciones/${p.researchSlug}`}>
                      investigación relacionada
                    </Link>
                  </>
                )}
              </small>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>
          No hay publicaciones disponibles todavía.
        </p>
      )}
    </main>
  );
}
