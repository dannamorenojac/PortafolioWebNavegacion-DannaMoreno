import "./Contacto.css";

const Contacto = () => {
  return (
    <section className="contacto__container" id="contacto">
      <h2 className="contacto__title">¿Hablamos?</h2>
      <p className="contacto__desc">
        Escríbeme si tienes un proyecto, una práctica o simplemente quieres
        saludar.
      </p>

      <div className="contacto__links">
        <a
          href="mailto:danna.moreno@epn.edu.ec"
          className="contacto__pill contacto__pill--correo"
        >
          danna.moreno@epn.edu.ec
        </a>

        <a
          href="AQUI_TU_LINK_DE_GITHUB"
          target="_blank"
          rel="noreferrer"
          className="contacto__pill contacto__pill--icono"
        >
          <img
            src="AQUI_TU_LINK_ICONO_GITHUB"
            alt="GitHub"
            className="contacto__icon"
          />
        </a>
      </div>
    </section>
  );
};

export default Contacto;
