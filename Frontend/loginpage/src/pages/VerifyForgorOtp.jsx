import { useState } from "react"
import { useNavigate } from "react-router-dom";
import "../styles/form.css";


export default function VerifyForgotOtp(){
    const [otp, setOtp] = useState("");
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const email = localStorage.getItem("resetmail");

    async function handleVerify(){

    if(!otp){
        setMsg("Otp Enter Panra  !");
        return;
    }

    try{
        const res = await fetch("http://localhost:3000/verifyforgototp",{
            method : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp })
        })

        const data = await res.json();
        setMsg(data.message || "Done !");

        if(data.message.toLowerCase().includes("success")){
            navigate("/resetpassword");
        }

    } catch(err){
        setMsg("Network Error");

    }
 }
     
    return <>
    <div className="form-container">
    <h1>Verify Otp</h1>
    <p className="mail-text">{email}</p>
    <div className="input-box" ><label>OTP :   </label> <input placeholder="enter otp" value={otp} onChange={(e)=>setOtp(e.target.value)} /></div>

    <div><button onClick={handleVerify}>Submit</button></div>
    <p className="msg">{msg}</p>
    </div>
    </>
}