import React from "react"
import placeholderImage from "../img/placeholder.png"
import "./card-styles.css"

export default function Card() {
    return(
        <div className="card-container">
            <div className="image-card-container"><img alt="galery/about" className="image-card" src={placeholderImage}></img></div>
            <h1>Test</h1>
            <p>Hello, this is a exmaple card</p>
            <button className="button-card">Button</button>
        </div>
    )
}