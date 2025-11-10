import { useState } from "react"
import { useNavigate } from "react-router-dom";
import "../styles/form.css";


export default function ForgotPassword(){
    const [email, setEmail] = useState("");
    const [msg,setMsg] = useState("");
    const navigate = useNavigate();


    async function handleForgot(){
        if(!email){
            setMsg("Mail Enter Panra !");
            return;
        }

        try{
            const res = await fetch("http://localhost:3000/forgotpassword", {
                method : "POST",
                headers:{ "Content-Type":"application/json" },
                body: JSON.stringify({ email })
            })
             const data = await res.json();

             setMsg(data.message || "Success");

             if(data.message.toLowerCase().includes("otp")){
                localStorage.setItem("resetmail", email);
                navigate("/verifyforgototp");
             }

        }catch(err){
            setMsg("Network Error");

        }

    }
    return <>
    <div className="form-container">
    <h1>Forgot Password</h1>

    <div className="input-box"> <label>Email :  </label><input placeholder="Enter Mail " value={email} onChange={(e)=> setEmail(e.target.value)} /></div>
    <button onClick={handleForgot}>Submit</button>
    <p className="msg">{msg}</p>
    </div>
    </>
}