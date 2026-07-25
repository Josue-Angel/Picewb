import { notFound } from "next/navigation";
import Link from "next/link";
import { OpticalFigure } from "@/components/site/OpticalFigure";
import {
  getResearch,
  models,
  publications,
  researches,
} from "@/content/demo/data";
import styles from "../../public.module.css";
export function generateStaticParams() {
  return researches.map(({ slug }) => ({ slug }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = getResearch(slug);
  if (!r) notFound();
  const relatedModels = models.filter((m) => r.modelSlugs?.includes(m.slug));
  const relatedPublications = publications.filter((p) =>
    r.publicationIds?.includes(p.id),
  );
  return (
    <main className={styles.main}>
      <header className={styles.pageHead}>
        <span className={styles.kicker}>Investigación / DEMO</span>
        <h1 className={styles.title}>{r.title}</h1>
        <p>{r.summary}</p>
      </header>
      <div className={styles.meta}>
        <span>{r.area}</span>
        <span>{r.status}</span>
        <span>{r.period}</span>
      </div>
      <div className={styles.detailGrid}>
        <div className={styles.prose}>
          {r.problem && (
            <section>
              <h2>Problema</h2>
              <p>{r.problem}</p>
            </section>
          )}
          {r.objective && (
            <section>
              <h2>Objetivo</h2>
              <p>{r.objective}</p>
            </section>
          )}
          {r.methodology?.length && (
            <section>
              <h2>Metodología</h2>
              <ol>
                {r.methodology.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </section>
          )}
          {r.results?.length && (
            <section>
              <h2>Resultados</h2>
              <ul>
                {r.results.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          )}
          {r.limitations && (
            <section>
              <h2>Limitaciones</h2>
              <p>{r.limitations}</p>
            </section>
          )}
          {r.figures?.map((f) => (
            <OpticalFigure
              key={f.number}
              number={f.number}
              caption={f.caption}
            />
          ))}
        </div>
        <aside
          className={styles.aside}
          aria-label="Relaciones de la investigación"
        >
          <dl className={styles.termList}>
            {r.technologies?.length && (
              <div>
                <dt>Tecnologías</dt>
                <dd>{r.technologies.join(" · ")}</dd>
              </div>
            )}
            {relatedModels.length > 0 && (
              <div>
                <dt>Modelos relacionados</dt>
                <dd>
                  {relatedModels.map((m) => (
                    <Link key={m.slug} href="/modelos">
                      {m.title}
                    </Link>
                  ))}
                </dd>
              </div>
            )}
            {relatedPublications.length > 0 && (
              <div>
                <dt>Publicaciones</dt>
                <dd>
                  {relatedPublications.map((p) => (
                    <Link key={p.id} href="/publicaciones">
                      {p.title}
                    </Link>
                  ))}
                </dd>
              </div>
            )}
            {r.institutions?.length && (
              <div>
                <dt>Instituciones</dt>
                <dd>{r.institutions.join(" · ")}</dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </main>
  );
}
