import "./HomePage.css"
import backgroundImage1 from "../../assets/background/Background1.png"
import backgroundImage2 from "../../assets/background/Turtle.png"
import backgroundImage3 from "../../assets/background/Camera.png"
import backgroundImage4 from "../../assets/background/Frame.png"
import icons from "../../assets/icons.png"
import { useState } from "react"
import Navbar from "./Navbar.jsx"
import { useNavigate } from "react-router-dom"
export default function HomePage(){

    return(
    <>
    <Navbar className="Navbar"/>
    <img
        src={backgroundImage1}
        className="signup-bg-image1"
    />
    <img
        src={backgroundImage2}
        className="signup-bg-image2"
    />
    <img
        src={backgroundImage3}
        className="signup-bg-image3"
    />
    <img
        src={backgroundImage4}
        className="signup-bg-image4"
    />
    <img
        src={icons}
        className="signup-bg-image5"
    />
        <div className="container">
      <div className="title-wrapper">
        <p>Bine ai venit la platforma de vloguri a departamentului de IT!</p>
      </div>
    </div>
    </>
    )
}
