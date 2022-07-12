import React from "react"
import Navbar from "../components/navbar.js"
import Footer from "../components/footer.js"
import "../styles/NOTFOUND.css"

export default function NOTFOUND() {
    return (
        <section>
            <Navbar />
            <h1 className="NOTFOUNDtext">404 Not found</h1>
            <Footer />
        </section>
    )
}