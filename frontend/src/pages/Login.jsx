import React, { useState, useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {
  const [currentState, setCurrentState] = useState("Sign Up");
  const { setToken, navigate, backendUrl } = useContext(ShopContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function onsubmitHandler(event) {
  event.preventDefault();

  try {
    let url = "";
    let payload = {};

    if (currentState === "Sign Up") {
      url = `${backendUrl}/api/user/register`;
      payload = { name, email, password };
    } else {
      url = `${backendUrl}/api/user/login`;
      payload = { email, password };
    }
    


    const response = await axios.post(url, payload);
    



    if (currentState === "Login") {
      if (response.data.token) {
        toast.success(response.data.message || "Login Successful");
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        navigate("/");
      } else {
        toast.error(response.data.message || "Login Failed");
      }
    } else {
      // Sign Up
      toast.success(response.data.message || "Sign Up Successful");
      // Optionally, switch to login form
      setCurrentState("Login");
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
}


  return (
    <form
      onSubmit={onsubmitHandler}
      className="sm:max-w-96 w-[90%] flex flex-col items-center justify-center m-auto"
    >
      <div className="inline-flex items-center justify-center gap-2 mb-2">
        <p className="gabriela-regular text-3xl">{currentState}</p>
        <p className="w-12 h-1 bg-gray-400"></p>
      </div>

      {currentState === "Sign Up" && (
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 text-gray-600 border border-gray-600 mt-1.5 text-base"
          required
        />
      )}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 text-gray-600 border border-gray-600 mt-1.5 text-base"
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-2 text-gray-600 border border-gray-600 mt-1.5 text-base"
        required
      />

      <div className="flex justify-between w-full mt-2">
        <p className="text-sm text-gray-400 cursor-pointer">Forgot Password?</p>
        {currentState === "Login" && (
          <p
            className="text-sm text-gray-400 cursor-pointer"
            onClick={() => setCurrentState("Sign Up")}
          >
            Create Account
          </p>
        )}
        {currentState === "Sign Up" && (
          <p
            className="text-sm text-gray-400 cursor-pointer"
            onClick={() => setCurrentState("Login")}
          >
            Login Here
          </p>
        )}
      </div>

      <button className="bg-black text-white py-2 px-3 text-sm mt-4 w-full">
        {currentState === "Login" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
}

export default Login;
