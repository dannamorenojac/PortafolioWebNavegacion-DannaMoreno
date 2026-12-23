import "./Main.css"
import logo_main_DM from "../../assets/logo_main_DM.png"


const Main = () => {
  return (
    <main className="principal__container">
        <section className="principal__section">
            <h1 className="principal__title">HOLA, <br/>SOY <br/>DANNA</h1>
            <p className="principal__descripcion">y te doy la bienvenida a mi <u>portafolio</u></p>
            <p className="principal__ubicacion">Quito, Ecuador</p>
            <p className="principal__estudio">Estudiante de Desarrollo de Software · EPN</p>
            <button className="principal__btn">Ver proyectos</button>
            <button className="principal__btn">Contactar</button>
        </section>
        <section className="principal__emblema">
            <img src={logo_main_DM} alt="fotoPerfil" className="principal__fotoPerfil" />
        </section>  
    </main>
  )
}

export default Main
