import React from "react"
import { createRoot } from "react-dom/client"
import App from "./app.js"
import "./global-styles.css"

const container = document.getElementById("root");
const root = createRoot(container)

root.render(<App />)