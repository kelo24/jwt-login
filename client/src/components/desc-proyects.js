import React from "react"
import "../components/desc-proyects.css"

export default function DescProyectCards() {
    return(
    <div className="proyect-one-card">
        <div className="proyect-card-text-container">
            <div className="proyect-card-text">Titulo del proyecto</div>
            <button className="proyect-desc-button">Ir al proyecto</button>
        </div>
    </div>
    )
}