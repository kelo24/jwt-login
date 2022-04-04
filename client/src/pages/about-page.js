import React from "react"
import Navbar from "../components/global/navbar.js"
import Footer from "../components/global/footer.js"
import Card from "../components/galery and about page/card.js"
import "../pages-styles/about-styles.css"

function Submaincontent() {
    return(
        <section>
            <div className="maincontent-container-about">
                <div className="text-position-universal">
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
            <div className="about-content-container">
                    <div className="about-content">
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