import "./Header.css"
import logo_DM from "../../assets/logo_DM.png"
import { Link } from "react-router";

const Header = () => {
  return (
    <header>
        <nav className="navbar__container">
            <img src={logo_DM} alt="logoDM" className="navbar__logo" />
            <ul className="navbar__menu">
                <li><a href="#">Inicio</a></li>
                <li><a href="#sobreMi">Sobre mí</a></li>
                <li><a href="#habilidades">Habilidades</a></li>
                <li><a href="#proyectos">Proyectos</a></li>
                <li><Link to="/login">Iniciar sesión</Link></li>
                <li><Link to="/register">Registrarse</Link></li>
                <li className="navbar_link_contacto">
                    <a href="#contacto">Contacto</a>
                </li>
            </ul>
        </nav>
        
    </header>
  )
}

export default Header
