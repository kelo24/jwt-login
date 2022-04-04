import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"

import IndexPage from "./pages/app-index.js"
import GalleryPage from "./pages/galery-page.js"
import ClassesPage from "./pages/classes-page.js"
import AboutPage from "./pages/about-page.js"
import CodingPage from "./pages/coding-course-page.js"
import GDPage from "./pages/gd-course-page.js"
import MarketingPage from "./pages/marketing-course-page.js"
import LoginPage from "./pages/login.js"
import RegisterPage from "./pages/register.js"
import TERMSOFSERVICE from "./pages/TERMSOFSERVICE.js"
import PRIVACYPOLICY from "./pages/PRIVACYPOLICY.js"
import NOTFOUND from "./pages/NOTFOUND.js"

export default function App() {
    return(

            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<IndexPage/>}/>
                    <Route path="/galeria" element={<GalleryPage/>}/>
                    <Route path="/cursos" element={<ClassesPage/>}/>
                    <Route path="/about" element={<AboutPage/>}/>
                    <Route path="/cursos/coding" element={<CodingPage/>}/>
                    <Route path="/cursos/graphic-design" element={<GDPage/>}/>
                    <Route path="/cursos/marketing" element={<MarketingPage/>}/>
                    <Route path="/login" element={<LoginPage/>}/>
                    <Route path="/register" element={<RegisterPage/>}/>
                    <Route path="/terms" element ={<TERMSOFSERVICE />}/>
                    <Route path="/privacy" element ={<PRIVACYPOLICY />}/>
                    <Route path="*" element={<NOTFOUND/>}/>
                </Routes>
            </BrowserRouter>

    )
}