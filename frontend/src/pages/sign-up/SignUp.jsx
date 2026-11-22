import "./SignUp.css"
import InputObraznic from "./input/input.jsx"
import nameImage from "../../assets/fullNameIcon.png"
import phoneImage from "../../assets/phone.png"
import emailImage from "../../assets/Group.png"
import lockImage from "../../assets/lokc.png"
import backgroundImage1 from "../../assets/background/Background1.png"
import { useState } from "react"

export default function SignUpPage(){

    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()
    const [remembermail, setRememberMail] = useState()
    const [rememberpasswd, setRememberPasswd] = useState()
    const [rememberconfirmpasswd, setRememberConfirmPasswd] = useState()

    return(
    <div className="signup-container">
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
            onClick={()=>{
                console.log(remembername, ">>>>", rememberPhon)
            }}
            >
                Sign Up
            </button>
        </div>
    </div>
    )
    return(
        <div className="background">   
        </div>
    )
}