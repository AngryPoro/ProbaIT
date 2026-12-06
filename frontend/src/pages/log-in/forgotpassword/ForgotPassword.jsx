import "./ForgotPassword.css"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputObraznic from "./input/input.jsx"
import Navbar from "../Navbar.jsx";
import backgroundImage1 from "../../../assets/background/Background1.png"
import backgroundImage2 from "../../../assets/background/Turtle.png"
import backgroundImage3 from "../../../assets/background/Camera.png"
import emailImage from "../../../assets/Group.png"

export default function ForgotPasswordPage() {

    const navigate = useNavigate()

    const [remembermail, setRememberMail] = useState()
    const server = "https://localhost:6969"

    async function handleLogin() {
    try {
        const response = await fetch(server + "/user-post", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: rememberMail, parola: rememberPasswd }),
        })
        if (response.ok) navigate("/")
        } catch (err) {
        console.error(err)
        }
    }

   return(
      <>
      <Navbar className="Navbar"/>
      <div className="signup-container">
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
          <div className="signup-container">
        <div className="title-wrapper">
          <p>Forgot Password</p>
        </div>
  
        <div className="inputs-wrapper">
          <InputObraznic text={"E-mail"} image={emailImage} setThing={setRememberMail} />
        </div>
  
        <button className="primary-btn" onClick={handleLogin}>
          Send
        </button>
      </div>
      </div>
      </>
      )
  }