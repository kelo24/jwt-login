import React from "react"
import "./button-secondary.css"

export default function Buttonsecondary(props) {
    return (
        <>
            <button className="button-secondary">{props.text}</button>
        </>
    )
}
