import {Link} from "react-router-dom"
import React, { useState } from "react"
import { HiOutlineMenu } from "react-icons/hi"
import ImgLogo from "../../img/LogoClub.png"
import "./navbar.css"

export default function Navbar() {

    const [mobiletoggle, setmobiletoggle] = useState(true)
//Mobiletoggle puede causar un bug en los estilos cuando items-container no es cerrado correctamente
    return (
    <div>
        <nav className="nav-container">
                <div className="logo-nav-img-container">
                <Link to="/" className="logo-container"><img src={ImgLogo} alt="ImageLogo" className="logo-nav-img"></img></Link>
                </div>
            <ul className={mobiletoggle ? "items-nav-container" : "items-nav-container-mobile"}>
                <Link to="/galeria" className="nav-galery"><h5>Galeria</h5></Link>
                <Link to="/cursos" className="nav-classes"><h5>Cursos</h5></Link>
                <Link to="/about" className="nav-about"><h5>Acerca de</h5></Link>
                <Link to="/login" className="nav-signup"><h5>Iniciar Sesion</h5></Link>
                <Link to="/register" className="nav-register"><h5>Registrate</h5></Link>
            </ul>
            <button className="mobile-menu-icon" onClick={() => setmobiletoggle(!mobiletoggle)}>
                <HiOutlineMenu />
            </button>
        </nav>
    </div>
    )
}