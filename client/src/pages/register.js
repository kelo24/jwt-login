import React from "react"
import Navbar from "../components/global/navbar.js"
import Footer from "../components/global/footer.js"
import {Link} from "react-router-dom"
import Axios from "axios"
import "../pages-styles/register-page.css"
//Por el momento la pagina de register es basica por que quiero asegurarme que todo funcione
export default function RegisterPage() {
    return(
        <div>
            <Navbar />
            <form className="form-register-container">
                <input type="text" placeholder="Nombre" required={true} className="name-register"></input><br></br>
                <input type="email" placeholder="E-mail" required={true} className="email-register"></input><br></br>
                <input type="password" placeholder="Contraseña" required={true} className="password-register"></input><br></br>
                <label to="terms-checkbox">Aceptas nuestros <Link to="/terms">Terminos del servicio</Link> y <Link to="/privacy">Politica de privacidad</Link> </label>
                <input type="checkbox" required={true} className="terms-checkbox"></input><br></br>
                <input type="submit" value="Send"></input>
            </form>
            <Footer />
        </div>
    )
}