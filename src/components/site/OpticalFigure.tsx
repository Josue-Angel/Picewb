import styles from "./site.module.css";
export function OpticalFigure({
  number = "01",
  caption = "Recurso óptico abstracto creado con CSS. No representa datos reales.",
}: {
  number?: string;
  caption?: string;
}) {
  return (
    <figure className={styles.figure}>
      <div
        className={styles.optic}
        role="img"
        aria-label="Composición abstracta demostrativa de trayectorias ópticas"
      >
        <i />
        <i />
        <i />
        <b />
      </div>
      <figcaption>
        <span>Fig. {number}</span>
        {caption}
      </figcaption>
    </figure>
  );
}
