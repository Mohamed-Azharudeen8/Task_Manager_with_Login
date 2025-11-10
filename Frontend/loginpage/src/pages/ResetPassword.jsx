import { useState } from "react"
import { useNavigate } from "react-router-dom";
import "../styles/form.css";


export default function ResetPassword(){
    const [newpassword, setNewPassword] = useState("");
    const [confirmpassword, setConfirmPassword] = useState("");
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const email = localStorage.getItem("resetmail");

    async function handleReset(){
        if(!newpassword || !confirmpassword){
            setMsg("Password ENter Panra");
            return;
        }
        if(newpassword != confirmpassword ){
            setMsg("Password Mismatch da");
            return;
        }

        try{
            const res = await fetch("http://localhost:3000/resetpassword", {
                 method : "POST",
                 headers: { "Content-Type": "application/json" },
                 body: JSON.stringify({ email, newpassword })

            })
            const data = await res.json();
            setMsg(data.message || "password updated !")

            if(data.message.toLowerCase().includes("done")){
                localStorage.removeItem("resetmail");
                navigate("/login");
            }

        }catch(err){
            setMsg("Network Error");

        }
    }
    return <>
    <div className="form-container">
    <h1>Reset Password</h1>
    <div>{email}</div>
    <div className="input-box"><label>New Password :  </label><input type="password" placeholder="ENter New Password" value={newpassword} onChange={(e)=>setNewPassword(e.target.value)}/></div>
    <div className="input-box"><label>Confirm Password :  </label> <input type="password" placeholder="Enter Password" value={confirmpassword} onChange={(e)=>setConfirmPassword(e.target.value)} /></div>

    <div><button onClick={handleReset}>Submit</button></div>

    <p className="msg">{msg}</p>
    </div>
    </>
}