import React from "react"
import Navbar from "../components/navbar.js"
import Footer from "../components/footer.js"
import Hero from "../components/hero.js"
import "../styles/courses.css"

export default function ClassesPage() {
    return (
        <div>
            <Navbar />
            <section>
                <div className="imagehero-coursespage">
                    <Hero
                        title="Cursos"
                        subtitle="Los cursos que ofrecemos" />
                </div>
            </section>
            <Footer />
        </div>
    )
}