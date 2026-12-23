import "./habilidades.css";

const categorias = [
  {
    titulo: "Frontend & UI",
    items: [
      { nombre: "HTML5", tono: "secondary", cursiva: true },
      { nombre: "CSS3", tono: "fourth", cursiva: true },
      { nombre: "React", tono: "primary", cursiva: true },
      { nombre: "Vite", tono: "third", cursiva: true },
      { nombre: "Figma", tono: "portfolio", cursiva: true },
    ],
  },
  {
    titulo: "Lenguajes & Backend",
    items: [
      { nombre: "Java", tono: "secondary", cursiva: true },
      { nombre: "Python", tono: "fourth", cursiva: true },
      { nombre: "C++", tono: "primary", cursiva: true },
      { nombre: "SQL / PL/pgSQL", tono: "fitht", cursiva: true },
    ],
  },
  {
    titulo: "Datos & Entornos",
    items: [
      { nombre: "Pandas", tono: "secondary", cursiva: true },
      { nombre: "NumPy", tono: "fourth", cursiva: true },
      { nombre: "SQLite3", tono: "primary", cursiva: true },
      { nombre: "Linux / Ubuntu Server", tono: "fitht", cursiva: true },
      { nombre: "Git & GitHub", tono: "portfolio", cursiva: true },
    ],
  },
  {
    titulo: "Metodologías y gestión",
    items: [
      { nombre: "Scrum", tono: "secondary", cursiva: true },
      { nombre: "documentación técnica", tono: "fourth", cursiva: true },
      { nombre: "coordinación de tareas", tono: "primary", cursiva: true },
    ],
  },
];

const Habilidades = () => {
  return (
    <section className="habilidades__container" id="habilidades" id="habilidades">
      <h2 className="habilidades__title">Habilidades</h2>

      {categorias.map((cat) => (
        <div className="habilidades__grupo" key={cat.titulo}>
          <h3 className="habilidades__subtitulo">{cat.titulo}</h3>
          <ul className="habilidades__lista">
            {cat.items.map((item) => (
              <li
                key={item.nombre}
                className={`habilidades__pill habilidades__pill--${item.tono} ${
                  item.cursiva ? "habilidades__pill--italic" : ""
                }`}
              >
                {item.nombre}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default Habilidades;
