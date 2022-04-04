import React from "react"
import {Link} from "react-router-dom"
import "./courses-card.css"

export default function CardClass(props) {
    return(
        <div className="card-courses-container">
            <h1>{props.cardTitle}</h1>
            <p>{props.cardDesc}</p>
            <Link to={props.linkpage} className="courses-button">Saber más</Link>
        </div>
    )
}