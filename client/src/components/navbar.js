import { BsList } from "react-icons/bs"
import WebpageLogo from "../img/LogoClub.png"
import { Link } from "react-router-dom"
import React, { useState } from "react"
import "./navbar.css"

export default function Navbar() {
    const [Visible, SetVisible] = useState(false)
    return (
        <>
            <div className="nav-holder"></div>
            <nav>
                <div className="nav-container">
                    <Link to="/"><img src={WebpageLogo} alt="Logo" width="40px" height="45px"></img></Link>
                    <ul>
                        <li><Link to="/cursos">Cursos</Link></li>
                        <li><Link to="/galeria">Proyectos</Link></li>
                        <li><Link to="/about">Nosotros</Link></li>
                    </ul>
                    {/* Mobile Logic */}
                    <button aria-label="navigation-button" onClick={() => { SetVisible(!Visible) }} className="mobile-nav-button">
                        <BsList />
                    </button>
                </div>
                <div className="nav-items-mobile" is-visible={Visible.toString()}>
                    <ul>
                        <li><Link to="/cursos">Cursos</Link></li>
                        <li><Link to="/galeria">Proyectos</Link></li>
                        <li><Link to="/about">Nosotros</Link></li>
                    </ul>
                </div>
            </nav>

        </>
    )
}