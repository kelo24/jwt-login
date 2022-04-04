import React from "react"
import Navbar from "../components/global/navbar.js"
import Hero from "../components/index-page/hero.js"
import Footer from "../components/global/footer.js"
import landingpageimageplaceholder from "../img/Landing_page_placeholder.png"
import "../pages-styles/styles-index.css"
//Falta hacer esto responsive
function MainPageContent() {
    return(
        <div>
            <div className="landing-page-desktop">
            <div className="content-mainpage">
            <div className="landing-page-text-container">
                <h1>Nuestro objetivo</h1>
                <p>Esto es un texto de prueba</p>
                </div>
                <img className="image-landingpage-container" alt="index" src={landingpageimageplaceholder}></img>
            </div>
            <div className="content-mainpage">
            <div className="landing-page-text-container">
                <h1>Nuestro objetivo</h1>
                <p>Esto es un texto de prueba</p>
                </div>
                <img className="image-landingpage-container" alt="index" src={landingpageimageplaceholder}></img>
            </div>
            <div className="content-mainpage">
                <div className="landing-page-text-container">
                <h1>Nuestro objetivo</h1>
                <p>Esto es un texto de prueba</p>
                </div>
                <img className="image-landingpage-container" alt="index" src={landingpageimageplaceholder}></img>
            </div>
            <div className="content-mainpage">
            <div className="landing-page-text-container">
                <h1>Nuestro objetivo</h1>
                <p>Esto es un texto de prueba</p>
                </div>
                <img className="image-landingpage-container" alt="index" src={landingpageimageplaceholder}></img>
            </div>
            </div>
        </div>
    )
}

export default function IndexPage() {
    return(
        <div>
            <Navbar />
            <Hero />
            <div className="About-card-mainpage-background">
            <div className="About-card-mainpage-container">
                <h1>Nuestro objetivo</h1>
                <p>Esto es un texto de prueba</p>
            </div>
            </div>
            <section className="main-page-container">
                <MainPageContent/>
            </section>
            <Footer />
        </div>
    )
}