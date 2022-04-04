import React from "react"
import Navbar from "../components/global/navbar.js"
import Footer from "../components/global/footer.js"
import Card from "../components/card.js"
import "../pages-styles/galery-page.css"

function Submaincontent() {
    return(
        <section>
            <div className="maincontent-container-galery">
                <div className="text-desc-galery">
                    <h1>Title here</h1>
                    <p>This is some example text</p>
                </div>
            </div>
        </section>
    )
}

export default function GalleryPage() {
    return(
        <div>
            <Navbar />
            <Submaincontent/>
            <div className="galery-text-container">
                <h1>Nuestros Proyectos</h1>
            </div>
            <section className="media-placeholder">
                <h2>Videos:</h2>
                <div className="cards-galery-holder">
                    <Card />
                    <Card />
                    <Card />
                </div>
                <hr></hr>
                <h2>Imagenes:</h2>
                <div className="cards-galery-holder">
                    <Card />
                    <Card />
                    <Card />
                </div>
                <hr></hr>
                <h2>Proyectos:</h2>
                <div className="cards-galery-holder">
                    <Card />
                    <Card />
                    <Card />
                </div>
                <hr></hr>
                <h2>Proyectos archivados: </h2>
                <div className="cards-galery-holder">
                <Card />
                <Card />
                <Card />
                </div>
            </section>
            <Footer />
        </div>
    )
}