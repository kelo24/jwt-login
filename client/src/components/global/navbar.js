import {Link} from "react-router-dom"
import React, { useState } from "react"
import ImgLogo from "../../img/LogoClub.png"
import "./navbar.css"

export default function Navbar() {

    const [mobiletoggle, setmobiletoggle] = useState(true)
//Mobiletoggle puede causar un bug en los estilos cuando items-container no es cerrado correctamente
    return (
    <div>
        <nav className="nav-container">
                <div className="logo-nav-img-container">
                <Link to="/" className="main-text"><img src={ImgLogo} alt="ImageLogo" className="logo-nav-img"></img></Link>
                </div>
            <ul className={mobiletoggle ? "items-container" : "items-container-mobile"}>
                <Link to="/galeria" className="galery"><h5>Galeria</h5></Link>
                <Link to="/cursos" className="classes"><h5>Cursos</h5></Link>
                <Link to="/about" className="about"><h5>Acerca de</h5></Link>
                <Link to="/login" className="signup"><h5>Iniciar Sesion</h5></Link>
                <Link to="/register" className="register"><h5>Registrate</h5></Link>
            </ul>
            <button className="mobile-menu-icon" onClick={() => setmobiletoggle(!mobiletoggle)}>
                Menu
            </button>
        </nav>
    </div>
    )
}