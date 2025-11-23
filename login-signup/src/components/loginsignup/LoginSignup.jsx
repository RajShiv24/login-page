import React, { useState } from 'react';
import './LoginSignup.css';
import user_icon from '../assets/text.png';
import email_icon from '../assets/email.png';
import password_icon from '../assets/password.png';
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LoginSignup = () => {
  const navigate = useNavigate();
  const [action, setAction] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    axios.post("http://localhost:5000/signup", { name, email, password })
      .then(res => {
        alert(res.data.message);
        if (res.data.message === "Signup successful") {
          navigate("/quiz");
        }
      });
  };

  const handleLogin = () => {
    axios.post("http://localhost:5000/login", { email, password })
      .then(res => {
        alert(res.data.message);
        if (res.data.message === "Login successful") {
          navigate("/quiz");
        }
      });
  };

  return (
    <div className='container'>
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        {action === "Login" ? null :
          <div className="input">
            <img src={user_icon} alt="" />
            <input type="text" placeholder="Name" onChange={(e) => setName(e.target.value)} />
          </div>
        }

        <div className="input">
          <img src={email_icon} alt="" />
          <input type="email" placeholder="Email ID" onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="input">
          <img src={password_icon} alt="" />
          <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        </div>
      </div>

      {action === "Sign Up" ? null :
        <div className="forgot-password">
          Lost Password? <span>click here!</span>
        </div>
      }

      <div className="submit-container">
        
          <div
  className={action === "Login" ? "submit gray" : "submit"}
  onClick={action === "Sign Up" ? handleSignup : () => setAction("Sign Up")}
>
  Sign Up
</div>

<div
  className={action === "Sign Up" ? "submit gray" : "submit"}
  onClick={action === "Login" ? handleLogin : () => setAction("Login")}
>
  Login
</div>

      </div>
    </div>
  );
};

export default LoginSignup;
