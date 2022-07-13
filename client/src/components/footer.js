import React from "react"
import { Link } from "react-router-dom"
import "./footer.css"
export default function Footer() {
    return (
        <div>
            <div className="Footer-holder"></div>
            <footer className="footer-container">
                <div>
                    <p><strong>Club de informatica</strong></p>
                    <p className="version-string">Esta ejecutando la version <strong> 0.2.1 alpha </strong></p>
                </div>
                <div className="footer-items">
                    <Link to="/terms">Terminos del servicio</Link>
                    <Link to="/privacy">Politica de privacidad</Link>
                </div>
            </footer>
        </div>
    )
} 