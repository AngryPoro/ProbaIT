import "./LogIn.css"
import InputObraznic from "./input/input.jsx"
import emailImage from "../../assets/Group.png"
import lockImage from "../../assets/lokc.png"
import backgroundImage1 from "../../assets/background/Background1.png"
import backgroundImage2 from "../../assets/background/Turtle.png"
import backgroundImage3 from "../../assets/background/Camera.png"
import { useState } from "react"
import Navbar from "./Navbar.jsx"
import { useNavigate } from "react-router-dom"
export default function SignInPage(){

    const navigate = useNavigate()

    const [remembermail, setRememberMail] = useState()
    const [rememberpasswd, setRememberPasswd] = useState()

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
        <p>Bine ai revenit influencer IT!</p>
      </div>

      <div className="inputs-wrapper">
        <InputObraznic text={"E-mail"} image={emailImage} setThing={setRememberMail} />
        <InputObraznic text={"Password"} image={lockImage} setThing={setRememberPasswd} />
        
      </div>

      <button className="primary-btn" onClick={handleLogin}>
        Log in
      </button>

      <div className="button-wrapper">
          
        <p className="auth-helper2">
          <button type="link-btn" className="link-btn-forgotpasswd" onClick={() => navigate("/forgotpassword")}>
            Forgot password
          </button>
        </p>

        <p className="auth-helper1">
          No account? Press here to{" "}
          <button type="link-btn" className="link-btn-signup" onClick={() => navigate("/signup")}>
            sign up
            </button>
        </p>
      </div>
    </div>
    </div>
    </>
    )
}
