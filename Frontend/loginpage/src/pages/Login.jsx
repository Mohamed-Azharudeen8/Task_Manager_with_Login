import { useState } from "react"
import { useNavigate } from "react-router-dom";
import "../styles/form.css";




export default function Login(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    async function handleLogin(){

        if(!email || !password){
            setMsg("Enter pannu da first");
            return ;
        }

        try{
            const res = await fetch("http://localhost:3000/login", {
                method : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),

            })
            const data = await res.json();

            setMsg(data.message || "Logged In !")

            if (data.user) {
                     // store entire user (must include _id)
                    localStorage.setItem("user", JSON.stringify(data.user));
                     }

            
            if(data.message && data.message.toLowerCase().includes("verified")){
                
                navigate("/");
            }



        } catch(err){
            setMsg("Network Error");

        }

    }

    return <>
    <div className="form-container">
         <h1>Login</h1>
         <div className="input-box"><label>Email :  </label> <input placeholder="Enter mail " value={email} onChange={(e)=> setEmail(e.target.value)} /></div>
         <div className="input-box"><label>Password :  </label> <input type="password" placeholder="enter password" value={password} onChange={(e)=> setPassword(e.target.value)} /></div>

         <div><button onClick={handleLogin}>Submit</button></div>

         <p className="msg">{msg}</p>

         <p className="link-text" onClick={()=>navigate("/forgotpassword")} style={{cursor:"pointer", color:"blue"}}>Forget Password</p>
         <p className="link-text"onClick={()=>navigate("/register")} style={{cursor:"pointer", color:"blue"}}>Register</p>
         </div>

    
    </>
}