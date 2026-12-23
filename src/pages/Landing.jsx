import SobreMi from "../components/sobreMi/sobreMi"
import Main from "../components/main/Main"
import Header from "../components/header/Header"
import Project from "../components/proyectos/Proyectos"
import Contacto from "../components/contacto/Contacto"
import Habilidades from "../components/habilidades/habilidades"
import Footer from "../components/footer/Footer"

const Landing = () => {
    return (
        <>
            <Header />
            <Main />
            <SobreMi />
            <Habilidades />
            <Project />
            <Contacto />
            <Footer />
        </>
    )
}

export default Landing