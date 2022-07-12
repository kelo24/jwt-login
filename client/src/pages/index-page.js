import React from "react"
import Navbar from "../components/navbar.js"
import Footer from "../components/footer.js"
import Button from "../components/button.js"
import Buttonsecondary from "../components/button-secondary.js"
import placeholderimg from "../img/Landingpageimg.webp"
import { Link } from "react-router-dom"
import "../styles/index-page.css"


export default function IndexPage() {
    return (
        <>
            <Navbar />

            <section className="image-mainpage-background">
                <div className="gradient-mainpage-background">
                    <div className="text-mainpage-container">
                        <h1>¡Bienvenido al club de informatica!</h1>
                        <div>
                            <Link to="/register">
                                <Button
                                    text="Registrate" />
                            </Link>
                            <Link to="/login">
                                <Buttonsecondary
                                    text="Iniciar Sesion" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="index-features-container">
                <div className="index-features-title-container">
                    <h1>Nuestras caracteristicas</h1>
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
                <div className="index-features">
                    <div><h1>Texto</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit quae temporibus dolorum, provident molestias necessitatibus consequatur exercitationem obcaecati eveniet laborum.</p></div>

                    <div><h1>Texto</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit quae temporibus dolorum, provident molestias necessitatibus consequatur exercitationem obcaecati eveniet laborum.</p></div>

                    <div><h1>Texto</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit quae temporibus dolorum, provident molestias necessitatibus consequatur exercitationem obcaecati eveniet laborum.</p></div>
                </div>
            </section>

            <section className="index-content">
                <div className="index-text-container">
                    <h1>Nuestros proyectos</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, sapiente quis corporis dignissimos minus fugit quod optio aspernatur pariatur sed harum animi similique labore, consectetur dolore sint quae ullam atque. Totam tenetur omnis incidunt distinctio dolore nisi laborum similique cupiditate assumenda impedit dolores, sed rem excepturi atque repellendus nam? Molestiae!</p>
                    <Buttonsecondary
                        text="Mira nuestros proyectos" />
                </div>
                <img alt="placeholder" src={placeholderimg}></img>
            </section>

            <section className="index-content">
                <div className="index-text-container">
                    <h1>Nosotros</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, sapiente quis corporis dignissimos minus fugit quod optio aspernatur pariatur sed harum animi similique labore, consectetur dolore sint quae ullam atque. Totam tenetur omnis incidunt distinctio dolore nisi laborum similique cupiditate assumenda impedit dolores, sed rem excepturi atque repellendus nam? Molestiae!</p>
                    <Buttonsecondary
                        text="Descubre más" />
                </div>
                <img alt="placeholder" src={placeholderimg}></img>
            </section>

            <Footer />
        </>
    )
}