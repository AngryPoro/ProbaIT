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

    const server = "https://localhost:6969"
    async function handlessignUp(nume,parola) {
        const requestBody ={
            nume: nume,
            parola: parola
        }
        const croiImiDaTigari = await fetch(server + '/user-post', {
            method: "POST",
            
        })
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
                await handlessignUp(remembername,rememberPhon)
                console.log(remembername, ">>>>>", rememberPhon)
                navigate("/login")
            }}
            >
            Sign Up
            </button>
        </div>
    </div>
    </>
    )
}