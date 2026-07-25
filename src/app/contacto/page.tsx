import styles from "../public.module.css";
export const metadata = { title: "Contacto" };
export default function Page() {
  return (
    <main className={styles.main}>
      <header className={styles.pageHead}>
        <span className={styles.kicker}>Contacto / 04 · DEMO</span>
        <h1>Contacto profesional</h1>
        <p>
          Los canales reales aún no han sido proporcionados ni autorizados. Esta
          página no almacena mensajes y no contiene un formulario.
        </p>
      </header>
      <section className={`${styles.section} ${styles.contact}`}>
        <h2>Una consulta clara merece contexto.</h2>
        <div>
          <span className={styles.label}>Canal pendiente</span>
          <p>Correo profesional por confirmar</p>
          <p className={styles.notice}>
            Cuando exista información autorizada, aquí se publicarán únicamente
            correo o enlaces profesionales.
          </p>
        </div>
      </section>
    </main>
  );
}
