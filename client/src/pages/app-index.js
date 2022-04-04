import React from "react"
import Navbar from "../components/global/navbar.js"
import Footer from "../components/global/footer.js"
import landingpageimageplaceholder from "../img/Landing_page_placeholder.png"
import "../pages-styles/styles-index.css"

function Hero() {
    return(
        <section>
            <div className="image-mainpage-background">
                <div className="gradient-mainpage-background">
                    <div className="text-mainpage-container">
                        <h1>Title here</h1>
                        <p>This is some example text</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

function MainPageContent() {
    return(
        <div>
            <div className="content-mainpage">
                <div className="mainpage-text-container">
                    <h1>Nuestro objetivo</h1>
                    <p>Esto es un texto de prueba</p>
                </div>
                <img className="image-mainpage" alt="index" src={landingpageimageplaceholder}></img>
            </div>

            <div className="content-mainpage">
                <div className="mainpage-text-container">
                    <h1>Nuestro objetivo</h1>
                    <p>Esto es un texto de prueba</p>
                </div>
                <img className="image-mainpage" alt="index" src={landingpageimageplaceholder}></img>
            </div>

            <div className="content-mainpage">
                <div className="mainpage-text-container">
                    <h1>Nuestro objetivo</h1>
                    <p>Esto es un texto de prueba</p>
                </div>
                <img className="image-mainpage" alt="index" src={landingpageimageplaceholder}></img>
            </div>

            <div className="content-mainpage">
                <div className="mainpage-text-container">
                    <h1>Nuestro objetivo</h1>
                    <p>Esto es un texto de prueba</p>
                </div>
                <img className="image-mainpage" alt="index" src={landingpageimageplaceholder}></img>
            </div>
        </div>
    )
}

export default function IndexPage() {
    return(
        <div>
            <Navbar />
            <Hero />
            <div className="mainpage-desc-background">
                <div className="mainpage-desc-container">
                    <h1>Nuestro objetivo</h1>
                    <p>Esto es un texto de prueba</p>
                </div>
            </div>
            <section className="features-mainpage-container">
                <MainPageContent/>
            </section>
            <Footer />
        </div>
    )
}