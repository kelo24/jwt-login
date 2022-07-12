import React from "react"
import "./hero.css"

export default function Hero(props) {
    return (
        <div className="hero-text-bg">
            <div className="text-hero-container">
                <h1>{props.title}</h1>
                <p>{props.subtitle}</p>
            </div>
        </div>
    )
}