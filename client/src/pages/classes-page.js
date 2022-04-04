import React from "react"
import Navbar from "../components/global/navbar.js"
import Footer from "../components/global/footer.js"
import {Link} from "react-router-dom"
import "../pages-styles/classes-page.css"

function Submaincontent() {
    return(
        <section>
            <div className="maincontent-container-classes">
                <div className="text-hero-classes">
                    <h1>Title here</h1>
                    <p>This is some example text</p>
                </div>
            </div>
        </section>
    )
}

function CardClass(props) {
    return(
        <div className="card-courses-container">
            <h1>{props.cardTitle}</h1>
            <p>{props.cardDesc}</p>
            <Link to={props.linkpage} className="courses-button">Saber más</Link>
        </div>
    )
}

export default function ClassesPage() {
    return(
        <div>
            <Navbar />
            <Submaincontent />
            <div className="courses-desc-container">
                <h1>Nuestros Cursos</h1>
            </div>
            <div className="courses-cards-container">
                <CardClass
                cardTitle = "Programación"
                cardDesc = "Este curso te enseñara JS, Phyton y otros lenguajes"
                linkpage = "/cursos/coding" />
                <CardClass 
                cardTitle = "Diseño grafico"
                cardDesc = "Este curso te enseñara las bases para comenzar a crear tus propios diseños graficos"
                linkpage = "/cursos/graphic-design" />
                <CardClass
                cardTitle = "Marketing"
                cardDesc = "Este curso te enseñara publicitar tu producto y darlo a conocer al mundo"
                linkpage = "/cursos/marketing" />
            </div>
            <Footer />
        </div>
    )
}