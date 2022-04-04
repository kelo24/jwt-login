import React from "react" 
import {Link} from "react-router-dom"
import "./footer.css"
//Posiblemente nesecite reescribir esto de nuevo
export default function Footer() {
    return (
        <footer className="footer-container">
            <div>
                <h3>Club de informatica</h3>
            </div>
                <div className="footer-container-items">
                    <Link to="/terms" className="terms-footer">Terminos del servicio</Link><br></br>
                    <Link to="/privacy" className="privacy-footer">Politica de privacidad</Link>
                </div>
        </footer>
    )
} 