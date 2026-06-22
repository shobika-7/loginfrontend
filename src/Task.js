import React,{useState} from 'react'

export const Task = () => {
    const[task,setTask]=useState("");
    const[name,setName]=useState("");
    const[date,setDate]=useState("");
    const[show,setShow]=useState("");
    

    const handleClick=()=>{
       
       fetch("http://localhost:8080/task")
        .then((res)=>res.json())
        .then((data)=>setShow(data.map((m, index)=>(index+1)+". "+m.task+"-"+m.name+"-"+m.date).join("\n"))
        );
       
    }
    const handleStore=()=>{
      fetch("http://localhost:8080/task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: task,name:name,date:date }),
      
       })
      .then((res) => res.text())
      .then((data) => alert(data));

    }
  return (
    <div style={{textAlign:'center',marginTop:'40px'}}>
        <h1>Task Page</h1>
        <input type='text' placeholder='Task' value={task} onChange={(e)=>setTask(e.target.value)}></input>
        <br/><br/>
        <input type='text' placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)}></input>
        <br/><br/>
        <input type='date' placeholder='Date' value={date} onChange={(e)=>setDate(e.target.value)}></input>
        <br/><br/>
        <button onClick={handleStore}>Store to DB</button>
        <button onClick={handleClick}>Show all Tasks</button>
        <pre>{show}</pre>

    </div>
  )
}
