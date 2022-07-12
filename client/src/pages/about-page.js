import React from "react"
import Navbar from "../components/navbar.js"
import Footer from "../components/footer.js"
import Hero from "../components/hero.js"
import "../styles/about-page.css"

export default function AboutPage() {
    return (
        <div>
            <Navbar />
            <div className="imagehero-aboutpage">
                <Hero
                    title="Nosotros"
                    subtitle="Las personas detras de este proyecto" />
            </div>
            <Footer />
        </div>
    )
}