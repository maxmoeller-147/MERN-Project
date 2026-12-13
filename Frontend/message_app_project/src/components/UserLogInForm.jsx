import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
// import "../styles/LogInPage.css"


export default function UserLogInForm({ setError }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onChangeEmail = (e) => {
    setEmail(e.target.value);
  };

  const onChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const navigate = useNavigate();
  const onSubmit = async (e) => {
    e.preventDefault();

    try{
      
      // send to api for authentication verify, then give response, if status 200, display sucessfull message
      const response = await api.post("http://localhost:3000/users/login",{}, {
        headers: {
          Authorization: "Basic " + btoa(email + ":" + password),
        },
      });
      if (response.data.error){
        console.log(response.data.error)
        setError("Incorrect email or password, please try again!")
      } else{
        setError("");
        navigate("/home");
      }
    } catch (error){
      setError("An unknown error occured, please try again!")
      console.log(error);
    }
  }


  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="email">Email</label>

        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          autoComplete="email"
          value={email}
          onChange={onChangeEmail}
          required
        />
      </div>

      <div>
        <label htmlFor="password">Password</label>

        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={onChangePassword}
          required
        />
      </div>

      <button type="submit">Sign In</button>
    </form>
  );

}