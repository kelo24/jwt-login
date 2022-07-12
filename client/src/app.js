import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"

import IndexPage from "./pages/index-page.js"
import ProjectsPage from "./pages/projects.js"
import CoursesPage from "./pages/courses.js"
import AboutPage from "./pages/about-page.js"
import LoginPage from "./pages/login.js"
import RegisterPage from "./pages/register.js"
import TERMSOFSERVICE from "./pages/TERMSOFSERVICE.js"
import PRIVACYPOLICY from "./pages/PRIVACYPOLICY.js"
import NOTFOUND from "./pages/NOTFOUND.js"

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<IndexPage />} />
                <Route path="/galeria" element={<ProjectsPage />} />
                <Route path="/cursos" element={<CoursesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/terms" element={<TERMSOFSERVICE />} />
                <Route path="/privacy" element={<PRIVACYPOLICY />} />
                <Route path="*" element={<NOTFOUND />} />
            </Routes>
        </BrowserRouter>
    )
}