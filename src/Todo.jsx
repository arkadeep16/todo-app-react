import { useState, useEffect } from 'react'
import { SmileIcon, EditIcon, TrashIcon } from './Icons'

const Todo = () => {

     function getLocalData() {
          const lists = localStorage.getItem("myTodoList");
          if (lists) {
               return JSON.parse(lists)
          } else {
               return []
          }
     }

     const [inputValue, setInputValue] = useState("")
     const [tasks, setTasks] = useState(getLocalData())
     const [editTask, setEditTask] = useState([])
     const [toggleEdit, setToggleEdit] = useState(false)



     function editItem(taskID) {
          console.log(taskID);
          const editableItem = tasks.find((item) => {
               return item.id === taskID
          })
          setInputValue(editableItem.name)
          setEditTask(taskID)
          setToggleEdit(true)
     }

     function getInputValue() {
          if (!inputValue) {
               alert("Add a task!")
          }
          else if (inputValue && toggleEdit) {
               setTasks(
                    tasks.map((item) => {
                         if (item.id === editTask) {
                              return { ...item, name: inputValue }
                         }
                         else {
                              return item
                         }
                    })
               )
               setInputValue("")
               setToggleEdit(false)
          }
          else {
               const newInput = {
                    id: crypto.randomUUID(),
                    name: inputValue
               };

               const updatedTasks = [...tasks, newInput];

               setTasks(updatedTasks);
               console.log(updatedTasks);

               setInputValue("");
          }
     }

     function deleteAll() {
          if (tasks.length === 0) {
               alert("No tasks to be deleted")
          } else {
               setTasks([])
          }

     }

     function deleteTask(taskId) {

          const updatedItem = tasks.filter((item) => {
               return item.id !== taskId
          })
          setTasks(updatedItem)
     }

     useEffect(() => {

          localStorage.setItem("myTodoList", JSON.stringify(tasks))


     }, [tasks])

     return (
          <>
               <div className="todo-root">
                    <div className="todo-container">
                         <div className="todo-header">
                              <span className="rocket">🚀</span>
                              <span><span className="to">to</span><span className="do">do</span></span>
                         </div>

                         <div className="input-row">

                              <input key={editTask || "new"} autoFocus onChange={(e) => setInputValue(e.target.value)} value={inputValue} type="text" placeholder="Enter Your To-do List Task" />
                              {
                                   toggleEdit ? (
                                        <button onClick={() => getInputValue()} className="add-btn">
                                             Edit <EditIcon />
                                        </button>
                                   ) : (
                                        <button onClick={() => getInputValue()} className="add-btn">
                                             Add <SmileIcon />
                                        </button>
                                   )
                              }
                         </div>

                         <div className="section-header">
                              <span className="tag blue">
                                   To-do list <span className="count-badge"> {tasks.length}
                                   </span>
                              </span>

                         </div>

                         <div className="task-list">
                              {
                                   tasks.map((task, i) => {
                                        return (
                                             <div key={i} className="task-card">
                                                  {task.name}
                                                  <div className="task-actions">
                                                       <button className="task-action-btn" aria-label="Edit task" onClick={() => editItem(task.id)}>
                                                            <EditIcon />
                                                       </button>
                                                       <button className="task-action-btn" aria-label="Delete task" onClick={() => deleteTask(task.id)}>
                                                            <TrashIcon />
                                                       </button>
                                                  </div>
                                             </div>

                                        )
                                   })
                              }



                         </div>

                         <div className="delete-all">
                              <button onClick={() => deleteAll()} href="">Delete all</button>
                         </div>
                    </div>
               </div>
          </>
     )
}

export default Todo