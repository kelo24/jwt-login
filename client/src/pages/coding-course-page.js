import React from "react"
import Navbar from "../components/global/navbar.js"
import Footer from "../components/global/footer.js"
import DescProyectCards from "../components/desc-proyects.js"
import AboutCourseCard from "../components/about-course-desc.js"
import "../pages-styles/coding-page.css"

export default function CodingPage() {
    return(
        <div>
            <Navbar />
            <section>
                <div className="coding-maincontent">
                    <div className="main-text-position">
                        <h1>Programacion</h1>
                        <p>This is some text</p>
                    </div>
            </div>

            </section>
                <AboutCourseCard />
            <section className="desct-proyects">
                <h1 className="desct-proyects-text">Proyectos descatados</h1>
                <DescProyectCards />
                <DescProyectCards />
            </section>

            <section className="proyects-desc">
                <div>

                </div>
            </section>
            <Footer />
        </div>
    )
}