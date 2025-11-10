import { useState } from "react"
import { useNavigate } from "react-router-dom";
import "../styles/form.css";



export default function VerifyOtp(){
    const [otp, setOtp] = useState("");
    const [msg,setMsg] = useState("");
    const navigate = useNavigate();

    const email = localStorage.getItem("verifymail");

    async function handleVerify(){
        if(!otp){
            setMsg("Enter OTP");
            return;
        }

        try{
            const res =  await fetch("http://localhost:3000/verifyotp",{
                method : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, otp }),

            })

            const data =  await res.json();
            setMsg(data.message);

            //if success go to home page
            if (data.message && data.message.toLowerCase().includes("verified")) {  
                               // backend returns data.user { _id, name, email }
                if (data.user) {
                     localStorage.setItem("user", JSON.stringify(data.user));
                      }
                   localStorage.removeItem("verifymail");
            navigate("/");
            }
        }catch (err){
            setMsg("Network Error");
        }
    }

    return <>
    <div className="form-container">
    <h1>Verify OTP</h1>
    <p className="mail-text"> Email : <b>{email}</b></p>
    <div className="input-box"> <label>OTP :   </label> <input placeholder="Enter OTP" value={otp} onChange={(e)=> setOtp(e.target.value)}/></div>

    <div><button onClick={handleVerify}>Verify</button></div>

    <p className="msg">{msg}</p>
    </div>
    </>

}