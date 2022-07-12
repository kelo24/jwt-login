import React from "react"
import Navbar from "../components/navbar.js"
import Footer from "../components/footer.js"
import Hero from "../components/hero.js"
import "../styles/projects.css"


export default function GalleryPage() {
    return (
        <div>
            <Navbar />
            <div className="imagehero-projectspage">
                <Hero
                    title="Nuestros proyectos"
                    subtitle="Estos son nuestros proyectos, tanto finalizados como en progreso" />
            </div>
            <section>

            </section>
            <Footer />
        </div>
    )
}