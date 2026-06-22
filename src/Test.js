import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { Task } from "./Task";

export const Test = () => {
  const [user,setUser]=useState("");
  const [pswd,setPswd]=useState("");
 
  const myusr="mybatch";
  const mypswd="happy@143";
  const navigate = useNavigate();


  const handleClick=()=>{
   
    if(user===myusr&&pswd===mypswd){
        alert("Login Successfull !!");
        navigate("Task");
    }
    else{
        alert("Login failed !!");
    }

  }

  return (
    <div style={{textAlign:'center',margin:'40px'}}>
        <h1>LOGIN PAGE</h1>
        <label>Enter Your Username:</label>
        <input type="text" placeholder='Username' value={user} onChange={(e)=>setUser(e.target.value)}></input>
        <br/><br/>
        <label>Enter Your Password:</label>
        <input type="password" placeholder='Password' value={pswd} onChange={(e)=>setPswd(e.target.value)}></input>
        <br/><br/>
        <button onClick={handleClick}>Login</button>
        
        
    </div>
  )
}
