import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

    let useNavigation=useNavigate()
    const[login,setLogin]=useState({
        email:"",
        password:""

    })

    function handleChange(e){
       let{name,value} =e.target

       setLogin({...login,[name]:value})
       
    }


    function handleSubmit(e){
        e.preventDefault()
       
        if(login.email=="murugan@gmail.com" && login.password=="murugan"){
            alert("Login successfull")
            localStorage.setItem("isLoggedin","true")
            useNavigation("/home")

        }
        else{
            alert("Invalid Credential")
        }
        
    }
  return (
    <>
      <h1>Login Page</h1>

      <form action="" onSubmit={handleSubmit} >
        <label htmlFor="">Email : </label>
        <input type="email" value={login.email} name="email" onChange={(e)=>{handleChange(e)}}/>
        <br />
        <br />
        <label htmlFor="">Password : </label>
        <input type="password" value={login.password} name="password" onChange={(e)=>{handleChange(e)}}/>
        <br />
        <br />

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Login;
