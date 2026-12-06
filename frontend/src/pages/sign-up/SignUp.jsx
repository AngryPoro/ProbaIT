import "./SignUp.css"
import { useNavigate } from "react-router-dom"
import InputObraznic from "./input/input.jsx"
import nameImage from "../../assets/fullNameIcon.png"
import phoneImage from "../../assets/phone.png"
import emailImage from "../../assets/Group.png"
import lockImage from "../../assets/lokc.png"
import backgroundImage1 from "../../assets/background/Background1.png"
import backgroundImage2 from "../../assets/background/Turtle.png"
import backgroundImage3 from "../../assets/background/Camera.png"
import { useState } from "react"
import Navbar from "./Navbar.jsx"
export default function SignUpPage(){

    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()
    const [remembermail, setRememberMail] = useState()
    const [rememberpasswd, setRememberPasswd] = useState()
    const [rememberconfirmpasswd, setRememberConfirmPasswd] = useState()

    const navigate = useNavigate()

    const server = "http://localhost:6969"

    async function handlessignUp() {
    const requestBody = {
        name: remembername,
        phone: rememberPhon,
        email: remembermail,
        password: rememberpasswd,
    };
    console.log("Sending requestBody:", requestBody);
    try {
    const response = await fetch(`${server}/user-post`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });
    const data = await response.json();

    if (!response.ok) {
      console.error("Sign up failed:", data.message);
      return false;
    }

    console.log("Saved to MongoDB:", data);
    return true;
    } catch (error) {
    console.error("Network error:", error);
    return false;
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
        <div className="title-wrapper">
            <p>Pregatit sa devii influencer IT?</p>
        </div>
        <div className="inputs-wrapper">
            <InputObraznic text={'Full Name'} image={nameImage} setThing={setRememberName}/>
            <InputObraznic text={'Phone Number'} image={phoneImage} setThing={setRememberPhon}/>
            <InputObraznic text={'E-mail'} image={emailImage} setThing={setRememberMail}/>
            <InputObraznic text={'Password'} image={lockImage} setThing={setRememberPasswd}/>
            <InputObraznic text={'Confirm Password'} image={lockImage} setThing={setRememberConfirmPasswd}/>
        </div>
        <div className="button-wrapper">
            <button 
            type = "button"
            onClick={async () => {
                const ok = await handlessignUp();
                if (ok){
                console.log(remembername, ">>>>>", rememberPhon)
                navigate("/login")
                }
            }}
            >
            Sign Up
            </button>
        </div>
    </div>
    </>
    )
}