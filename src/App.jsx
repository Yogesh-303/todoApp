import React, { useState,useEffect } from "react";
import './App.css'

function App() {
   // Input value
  const [task, setTask] = useState("");

  // Load saved data from localStorage
  const [list, setList] = useState(function () {
    const savedList = localStorage.getItem("todoList");
    if (savedList) {
      return JSON.parse(savedList);
    } else {
      return [];
    }
  });

  // Save to localStorage whenever list changes
  useEffect(function () {
    localStorage.setItem("todoList", JSON.stringify(list));
  }, [list]);

  // Add new task
  function fnAddTask() {
    if (task !== undefined && task !== "") {
      const newTask = {
        id: Date.now(),
        task: task,
        done: false
      };

      const updatedList = [...list, newTask];
      setList(updatedList);
    }

    setTask("");
  }

  // Mark task done / not done
  function fnTaskDone(id) {
    const updatedList = list.map(function (item) {
      if (item.id === id) {
        return {
          ...item,
          done: !item.done
        };
      } else {
        return item;
      }
    });

    setList(updatedList);
  }

  // Delete task
  function fnDeleteTask(id) {
    const updatedList = list.filter(function (item) {
      return item.id !== id;
    });

    setList(updatedList);
  }
  return (
    <>
      <div className="container todoApp">
          <h1>TODO App</h1>

          <div className="inputBox">
            <input type="text" placeholder="Enter task..." onChange={(e)=>setTask(e.target.value)} value={task}  />
            <button onClick={fnAddTask}>Add</button>
          </div>

          <ul className="todoList">
            { list.map((item) => (
              <li key={item.id} className={item.done?'done':''}>
                {item.task} <div className="actionBtnWrapper">
                  {!item.done?<button className="doneBtn" onClick={()=>{fnTaskDone(item.id)}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-circle-check"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /><path d="M9 12l2 2l4 -4" /></svg></button>:''}
                  <button className="deleteBtn" onClick={()=>fnDeleteTask(item.id)}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-trash"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 7l16 0" /><path d="M10 11l0 6" /><path d="M14 11l0 6" /><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" /></svg></button></div>
              </li>
            ))
           }
          </ul>

      </div>
    </>
  )
}

export default App
