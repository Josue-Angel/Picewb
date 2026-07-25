import Link from "next/link";
import { researches, demoNotice } from "@/content/demo/data";
import styles from "../public.module.css";
export const metadata = { title: "Investigaciones" };
export default function Page() {
  return (
    <main className={styles.main}>
      <header className={styles.pageHead}>
        <span className={styles.kicker}>Índice / 01 · DEMO</span>
        <h1>Investigaciones</h1>
        <p>
          Preguntas y procesos organizados para una lectura gradual.{" "}
          {demoNotice}.
        </p>
      </header>
      <div className={styles.researchGrid}>
        {researches.map((r, i) => (
          <Link
            className={styles.researchItem}
            href={`/investigaciones/${r.slug}`}
            key={r.slug}
          >
            <small>
              0{i + 1}
              <br />
              {r.area}
            </small>
            <h3>{r.title}</h3>
            <p>
              {r.summary}
              <br />
              <br />
              {r.status} · {r.period}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
