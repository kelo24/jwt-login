import React from "react"
import Navbar from "../components/navbar.js"
import Footer from "../components/footer.js"
import Axios from "axios"
import "../styles/login-page.css"
import "../components/button-secondary.css"
//Por el momento la pagina de login es basica, quiero asegurarme que todo funcione bien antes de añadir más estilos

export default function LoginPage() {
    return (
        <div>
            <Navbar />
            <div className="serverconnectioncheck-container">
                <p>Conectando con el servidor: </p>
            </div>
            <div className="form-container">
                <form>
                    <input type="email" placeholder="E-mail" id="USER_EMAIL" className="form-email"></input><br></br>
                    <input type="password" placeholder="Contraseña" id="USER_PASS" className="form-pass"></input><br></br>
                    <input type="submit" className="button-secondary" value="Iniciar sesion"></input>
                </form>
            </div>
            <Footer />
        </div>
    )
}