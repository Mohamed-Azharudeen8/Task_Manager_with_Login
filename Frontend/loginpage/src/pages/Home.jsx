import Task from "../components/Task";
import "../styles/form.css";

import { useNavigate } from "react-router-dom";

export default function Home(){
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  function handleLogout(){
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div style={{ padding: 20 }}>
      <h2 className="welcome-text" >Welcome {user?.name}</h2>
      <Task />
      <div style={{ marginTop: 12 }}>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
