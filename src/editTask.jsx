import { useState } from "react";
import "./App.css";
import toast from "react-hot-toast";


function EditTaskModel({closeModal, editTask, selectedTaskId, task}) {

  let [editName, setEditName] = useState(task.name)
  let [editDeadline, setEditDeadline] = useState(task.deadline)

  function handleSubmit() {

    if (editName.trim() === "" || editDeadline === "") {
      toast.error('please fill all fields')
      return 
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(editDeadline  );

    if (selectedDate < today) {
      toast.error("Please select a valid date");
      return;
    }

    editTask(selectedTaskId, {
      editName,
      deadline: editDeadline

    })
    toast.success("Task edited successfully");
    closeModal()
  }

  
    return (
        <div className="modal">
        <div className="modal-content">
          <h2>Edit Task</h2>

          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />

          <input
            type="date"
            value={editDeadline}
            onChange={(e) => setEditDeadline(e.target.value)}
          />

          <div className="modal-buttons">
            <button onClick={handleSubmit}>Update</button>
            <button onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>
    )
    
}

export default EditTaskModel;