import React from "react"
import Navbar from "../components/global/navbar.js"
import Footer from "../components/global/footer.js"
import Axios from "axios"
import "../pages-styles/login-page.css"
//Por el momento la pagina de login es basica, quiero asegurarme que todo funcione bien antes de añadir más estilos
export default function LoginPage() {
    return(
        <div>
            <Navbar />
            <div className="form-container">
                <form>
                    <input type="email" placeholder="E-mail" id="USER_EMAIL" className="form-email"></input><br></br>
                    <input type="password" placeholder="Contraseña" id="USER_PASS" className="form-pass"></input><br></br>
                    <input type="submit" value="Send"></input>
                </form>
            </div>
            <Footer />
        </div>
    )
}