import { useState } from "react";

export default function App() {

  const [tasks,setTasks] =useState<string[]>([]); //list of tasks
  const [newTask,setNewTask]=useState(""); //Controlled input

  //Add new task
  function handleAddTask() {
    if(newTask.trim()==="") return; //avoid empty task
    setTasks([...tasks,newTask]); // add to array
    setNewTask(""); // clear input
  }

  //Delete task by id

  function handleDeleteTask(index:number) {
    setTasks(tasks.filter((_,i)=>i!==index));
  }

  return (
    <div style={{padding:"20px"}}>
      <h1>My Todo App</h1>
      <input type="text" value={newTask} 
      onChange={(e)=>setNewTask(e.target.value)}
      placeholder="Enter a task..." 
      onKeyDown={(e)=>{
        if(e.key==="Enter"){
          handleAddTask();
        }
      }}
      />
      <button onClick={handleAddTask}>Add</button>

      {/* Task list*/}
        <ul>
          {tasks.map((task,index)=>(
            <li key={index}>{task} {" "}
            <button onClick={()=>handleDeleteTask(index)}>❌</button>
            </li>
          ))}
        </ul>
    </div>
  );

}