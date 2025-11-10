import { useState } from "react"
import { useNavigate } from "react-router-dom";
import "../styles/form.css";

export default function Register(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [msg , setMsg] = useState("");
    const navigate = useNavigate();



    async function handleRegister(){
        //basic verification
        if(!name || !email || !password){
            setMsg("enter pannu da firstu !");
            return;
        }

        if(password !== confirmPassword){
            setMsg("Password didnt Match");
            return
        }

        try{
            const res = await fetch("http://localhost:3000/register",{
                method : "POST",
                headers : { "Content-Type": "application/json" },
                body : JSON.stringify({ name, email, password }),
             })
             const data = await res.json();

             //showing message
             setMsg(data.message || "Registered !");

             //storing mail for otp verification 
             localStorage.setItem("verifymail", email);

             //directing otp verify page
             if(data.message && data.message.toLowerCase().includes("otp")){
                navigate("/verifyotp");
             }

        } catch(err){
        setMsg("network error");

    }

    } 


    return <>
    <div className="form-container">
    <h1>Register</h1>
     <div className="input-box"> <label>Name :  </label><input placeholder="Enter name" value={name} onChange={(e)=> setName(e.target.value)} /></div>
     <div className="input-box"> <label>Email :  </label> <input placeholder="Enter email" value={email} onChange={(e)=> setEmail(e.target.value)} /></div>
     <div className="input-box"> <label>Password :  </label><input type="password" placeholder="Enter password" value={password} onChange={(e)=> setPassword(e.target.value)} /></div>
     <div className="input-box"> <label>Confirm Password :  </label> <input type="password" placeholder="Enter Confirm password" value={confirmPassword} onChange={(e)=> setConfirmPassword(e.target.value)} /></div>

     <div><button onClick={handleRegister}>Register</button></div>
     <div><button className="login-button" onClick={()=> navigate("/login")} >Login</button></div>

     <p className="msg">{msg}</p>
     </div>


   
   
    </>
}