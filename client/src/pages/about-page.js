import React from "react"
import Navbar from "../components/global/navbar.js"
import Footer from "../components/global/footer.js"
import Card from "../components/card.js"
import "../pages-styles/about-styles.css"

function Submaincontent() {
    return(
        <section>
            <div className="heroimage-container-about">
                <div className="text-hero-about">
                    <h1>Title here</h1>
                    <p>This is some example text</p>
                </div>
            </div>
        </section>
    )
}

export default function AboutPage() {
    return(
        <div>
            <Navbar />
            <Submaincontent />
            <div className="about-desc-container">
                <div className="about-desc">
                    <h1>Acerca de nosotros</h1>
                    <p>This is some exmaple test to try and see what could be wrong about this page in developement stage</p>
                </div>
            </div>
            <div className="about-container">
                <h1>Test</h1>
                <div className="about-cards-container">
                <Card />
                <Card />
                <Card />
                </div>
            </div>
            <Footer />
        </div>
    )
}