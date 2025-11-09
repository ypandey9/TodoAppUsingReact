import { useEffect, useState } from "react";

type Task={text:string; completed:boolean};
export default function App() {

  const [tasks,setTasks] =useState<Task[]>([]); //list of tasks
  const [newTask,setNewTask]=useState(""); //Controlled input
// Load tasks from backend
  useEffect(()=>{
    fetch("http://localhost:5000/tasks")
    .then((res)=>res.json())
    .then((data)=>setTasks(data));
  },[]);

  // Save tasks to backend whenever they change
useEffect(()=>{
  fetch("http://localhost:5000/tasks",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(tasks),
  });
},[tasks]);
  //Add new task
  function handleAddTask() {
    if(newTask.trim()==="") return; //avoid empty task
    setTasks([...tasks,{text:newTask,completed:false}]); // add to array
    setNewTask(""); // clear input
  }

  //Delete task by id

  function handleDeleteTask(index:number) {
    setTasks(tasks.filter((_,i)=>i!==index));
  }

  function handleToggel(index:number) {
    const updated=[...tasks];
    updated[index].completed=!updated[index].completed;
    setTasks(updated);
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
      <button onClick={handleAddTask} disabled={!newTask.trim()}>Add</button>

      {/* Task list*/}
        <ul>
          {tasks.map((task,index)=>(
            <li key={index}>
              <span onClick={()=>handleToggel(index)}
                style={{
                  cursor:"pointer",
                  textDecoration:task.completed ? "line-through" : "none",
                }}>
                  {task.text} {" "}
                </span>
              
            <button onClick={()=>handleDeleteTask(index)}>❌</button>
            </li>
          ))}
        </ul>
    </div>
  );

}