import { useState } from "react";
import "./App.css";
import toast from "react-hot-toast";




function AddTaskModel({ closeModal, addTask }) {
  let [taskName, setTaskName] = useState('')
  let [deadline, setDeadline] = useState('')

  function handleSubmit() {
    if (taskName.trim() === "" || deadline === "") {
      toast.error('please fill all fields')
      return 
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(deadline);

    if (selectedDate < today) {
      toast.error("Please select a valid date");
      return;
    }

    const success = addTask({
      name: taskName,
      deadline
    });

    if (success) {

      closeModal();
      toast.success("Task added successfully");
    }
  }
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Add New Task</h2>

        <input type="text" placeholder="Task Name" onChange={(e) => setTaskName(e.target.value)}/>
        <input type="date" placeholder='Deadline' onChange={(e) => setDeadline(e.target.value)} />

        <div className="modal-buttons">
          <button onClick={handleSubmit}>Save</button>
          <button onClick={closeModal}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTaskModel;