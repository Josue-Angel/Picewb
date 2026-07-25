import Link from "next/link";
import { OpticalFigure } from "@/components/site/OpticalFigure";
import {
  demoNotice,
  institutions,
  models,
  publications,
  researchAreas,
  researches,
} from "@/content/demo/data";
import styles from "./public.module.css";
export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div>
          <p className={styles.kicker}>Archivo científico personal · DEMO</p>
          <h1>
            Hacer visible la <em>evidencia.</em>
          </h1>
          <p className={styles.lede}>
            Un espacio para relacionar investigación, instrumentos, imágenes y
            modelos con precisión editorial.
          </p>
          <p className={styles.notice}>
            {demoNotice}. Esta superficie valida la composición; no describe
            todavía la trayectoria de una persona real.
          </p>
        </div>
        <OpticalFigure />
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Un campo, tres modos de observar</h2>
          <p>
            Las áreas se muestran como una continuidad de preguntas,
            instrumentos e interpretación, no como disciplinas aisladas.
          </p>
        </div>
        <div className={styles.areas}>
          {researchAreas.map((a) => (
            <article className={styles.area} key={a.code}>
              <span>{a.code}</span>
              <div>
                <h3>{a.name}</h3>
                <p>{a.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Investigaciones destacadas</h2>
          <p>
            Entradas demostrativas con distinta escala editorial. Cada detalle
            explicita faltantes y limitaciones.
          </p>
        </div>
        <div className={styles.researchGrid}>
          {researches.map((r, i) => (
            <Link
              className={styles.researchItem}
              href={`/investigaciones/${r.slug}`}
              key={r.slug}
            >
              <small>
                Fig. 0{i + 2}
                <br />
                {r.status}
              </small>
              <h3>{r.title}</h3>
              <p>{r.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>De la pregunta al registro</h2>
          <p>
            Una relación editorial de ejemplo. Las conexiones no implican
            evidencia ni desempeño científico.
          </p>
        </div>
        <div className={styles.chain}>
          <Link href={`/investigaciones/${researches[0]!.slug}`}>
            <span className={styles.label}>Investigación / 01</span>
            <b>{researches[0]!.title}</b>
          </Link>
          <Link href="/modelos">
            <span className={styles.label}>Modelo / 02</span>
            <b>{models[0]!.title}</b>
          </Link>
          <Link href="/publicaciones">
            <span className={styles.label}>Publicación / 03</span>
            <b>{publications[0]!.title}</b>
          </Link>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Registro bibliográfico</h2>
          <Link href="/publicaciones">Ver publicaciones</Link>
        </div>
        <ul className={styles.bibliography}>
          {publications.map((p) => (
            <li key={p.id}>
              <time>{p.year}</time>
              <strong>{p.title}</strong>
              <small>
                {p.type} · {p.status}
              </small>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Instituciones en contexto</h2>
          <p>
            No se muestran logos ficticios. Cada relación futura deberá indicar
            naturaleza, periodo y autorización.
          </p>
        </div>
        <div className={styles.institutions}>
          {institutions.map((i) => (
            <article className={styles.institution} key={i.name}>
              <span className={styles.label}>
                {i.relationship} · {i.period}
              </span>
              <h3>{i.name}</h3>
              <p>{i.note}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={`${styles.section} ${styles.contact}`}>
        <h2>La conversación empieza con contexto.</h2>
        <div>
          <p>{demoNotice}</p>
          <Link href="/contacto">Abrir contacto profesional</Link>
        </div>
      </section>
    </main>
  );
}
