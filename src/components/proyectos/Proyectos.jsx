import "./Proyectos.css";

const Proyectos = () => {
  return (
    <section className="proyectos__container" id="proyectos">
      <h2 className="proyectos__title">Proyectos</h2>

      <div className="proyectos__cards">
        {/* Tarjeta 1 */}
        <article className="proyecto__card">
          <div className="proyecto__imgBox">
            <img
              src="A"
              alt="Sistema Bancario POO"
              className="proyecto__img"
            />
          </div>
          <div className="proyecto__info">
            <h3 className="proyecto__name">Sistema Bancario POO</h3>
            <p className="proyecto__desc">
              simulacion de un sistema bancario hecho con Java y SpringBoot
            </p>
            <p className="proyecto__tech">[Java · SpringBoot]</p>
          </div>
        </article>

        {/* Tarjeta 2 */}
        <article className="proyecto__card">
          <div className="proyecto__imgBox">
            <img
              src="A"
              alt="EsfotVerso"
              className="proyecto__img"
            />
          </div>
          <div className="proyecto__info">
            <h3 className="proyecto__name">EsfotVerso</h3>
            <p className="proyecto__desc">
              Gestor de tareas para la escuela de formación de tecnólogos
            </p>
            <p className="proyecto__tech">[React · PostgreSQL]</p>
          </div>
        </article>

        {/* Tarjeta 3 */}
        <article className="proyecto__card">
          <div className="proyecto__imgBox">
            <img
              src="A"
              alt="SparkYourPath"
              className="proyecto__img"
            />
          </div>
          <div className="proyecto__info">
            <h3 className="proyecto__name">SparkYourPath</h3>
            <p className="proyecto__desc">
              proyecto enfocado en ayudar a las personas que desean encontrar su
              vocacion mediante la realizacion de un test vocacional.
            </p>
            <p className="proyecto__tech">[HTML · CSS ]</p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Proyectos;
