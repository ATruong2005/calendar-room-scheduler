import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../api/userAPI.js";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  //const [wrongPassword, setWrongPassword] = useState("");
  const [error, setError] = useState("");
  // const realUser = "test";
  // const realPass = "Huskers5050*";

  const handleRealLogin = async () => {
    try {
      const data = await loginUser({ username, password });
      if (data) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.user.userId);
        navigate("/Calendar");
      } else {
        setError("Error Message");
      }
    } catch (error) {
      console.error("Something happened", error);
    }
  }

  const handleGuestLogin = async () => {
    navigate("/PublicCalendar");
  }


  return (
    <div className="flex justify-center items-center min-h-screen bg-sky-200">
      <div className="w-96 p-6 shadow-lg bg-white rounded-md">
        <h1 className="text-center text-3xl font-semibold"> Login </h1>
        <div className="mt-3">
          <label htmlFor="username" className="block text-base mb-2"> Username: </label>
          <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} className="border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-600" placeholder="Enter Username"/>
        </div>
        <div className="mt-3">
          <label htmlFor="password" className="block text-base mb-2"> Password: </label>
          <input type="text" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-600" placeholder="Enter password"/>
        </div>

        <div className="mt-3 flex justify-between items-center">
          <div>
            <input type="checkbox"/>
            <label> Remember me? </label>
          </div>
          <div>
            <a href="#" onClick={handleGuestLogin} className="text-sky-400">Guest View</a>
          </div>
        </div>

        {error && 
        <div className="text-red-400 text-center justify-center duration-300 ease-in-out">
          {error}
        </div>
        }

        <div className="mt-5">
          <button onClick={handleRealLogin} className="border-2 border-sky-400 bg-sky-400 text-white py-1 px-5 w-full cursor-pointer rounded-md hover:bg-transparent hover:text-sky-400 font-semibold"> Login </button>
        </div>
      </div>
    </div>
  )
}