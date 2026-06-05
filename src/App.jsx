import { useEffect, useState } from "react";
import "./App.css";
import AddTaskModel from "./addTask";
import EditTaskModel from "./editTask"
import DeleteTaskModal from "./deleteTask";
import toast, { Toaster } from "react-hot-toast";


function App() {
  let [addTaskBtn, addTaskState] = useState(false)
  let [editTaskBtn, editTaskState] = useState(false)
  let [deleteTaskBtn, deleteTaskState] = useState(false)
  
  let [tasks, setTasks] = useState([])
  let [selectedTaskId, setSelectedTaskId] = useState(null)

  const selectedTask = tasks.find(
    task => task.id === selectedTaskId
  );

  function addTask(newTask) {
    const exists = tasks.some(
      task =>
        task.name === newTask.name &&
        task.deadline === newTask.deadline
    );

    if (exists) {
      toast.error("Same task already in list");
      return false;
    }

    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        ...newTask,
        complete: false,
      },
    ]);

    return true;
  }

  function completeTask(id) {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? {
          ...task,
          complete: !task.complete
        } : task
      )
    )
  }


  function deleteTask(id) {
    setTasks(prev => 
      prev.filter(task => 
        task.id !== id
      )
    )
  }

  function editTask(id, newTask) {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? {
          ...task,
          name: newTask.editName,
          deadline: newTask.deadline
        } : task
      )
    )
  }

  useEffect(() => {
    tasks.forEach((task) => {
      if (
        !task.complete &&
        new Date(task.deadline) < new Date()
      ) {
        toast.error(`${task.name} is overdue!`);
      }
    });
}, [tasks]);


  return (
    <>
    <Toaster />
    <div className="container">
      <div className="todo-app">
        <div className="header">
          <h1>To-Do List</h1>
          <button className="add-btn" onClick={() => addTaskState(true)}>+ Add Task</button>
          {addTaskBtn && (
            <AddTaskModel
                  closeModal={() => addTaskState(false)}
                  addTask={addTask}
            />
          )}
        </div>

        {/* Task List */}
        <div className="task-list">
          {tasks.map(task => (
            <div key={task.id} className={`task-card ${task.complete ? "completed" : ""}`}>
            <h3>{task.name}</h3>
            <p>Deadline: {task.deadline}</p>

            <div className="actions">
              <button className={task.complete ? 'undo-btn' : 'complete-btn'}
              onClick={() => completeTask(task.id)}>
                {task.complete ? "Undo" : "Complete"}
              </button>

              <button className="edit-btn" onClick={() => {
                editTaskState(true)
                setSelectedTaskId(task.id)
              }} disabled={task.complete}>
                Edit
              </button>
              

              <button className="delete-btn" onClick={() => {
                deleteTaskState(true)
                 setSelectedTaskId(task.id)
                 }} disabled={task.complete}>
                Delete
              </button>
            </div>
          </div>
          ))}
          {editTaskBtn && selectedTask && (
            <EditTaskModel
              closeModal={() => editTaskState(false)}
              editTask={editTask}
              selectedTaskId={selectedTaskId}
              task={selectedTask}
            />
          )}

          {deleteTaskBtn && (
            <DeleteTaskModal
              closeModal={() => deleteTaskState(false)}
              deleteTask={() => {
                deleteTask(selectedTaskId);
                deleteTaskState(false);
                setSelectedTaskId(null);
                toast.success("Task deleted successfully");
              }}
            />
          )}

        </div>
      </div>      
    </div>
    </>
  );
}

export default App;