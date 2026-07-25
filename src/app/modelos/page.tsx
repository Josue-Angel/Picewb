import Link from "next/link";
import { models } from "@/content/demo/data";
import styles from "../public.module.css";
export const metadata = { title: "Modelos" };
export default function Page() {
  return (
    <main className={styles.main}>
      <header className={styles.pageHead}>
        <span className={styles.kicker}>Índice / 02 · DEMO</span>
        <h1>Modelos</h1>
        <p>
          Fichas de precisión para declarar propósito, entradas, salidas y
          limitaciones. Ningún elemento es un modelo operativo.
        </p>
      </header>
      {models.map((m, i) => (
        <section className={styles.section} key={m.slug}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.label}>
                Modelo 0{i + 1} · {m.version}
              </span>
              <h2>{m.title}</h2>
            </div>
            <p>{m.purpose}</p>
          </div>
          <dl className={styles.termList}>
            <div>
              <dt>Entrada</dt>
              <dd>{m.input}</dd>
            </div>
            <div>
              <dt>Salida</dt>
              <dd>{m.output}</dd>
            </div>
            <div>
              <dt>Limitaciones</dt>
              <dd>{m.limitations}</dd>
            </div>
            {m.researchSlug && (
              <div>
                <dt>Investigación relacionada</dt>
                <dd>
                  <Link href={`/investigaciones/${m.researchSlug}`}>
                    Consultar ficha demostrativa
                  </Link>
                </dd>
              </div>
            )}
          </dl>
        </section>
      ))}
    </main>
  );
}
