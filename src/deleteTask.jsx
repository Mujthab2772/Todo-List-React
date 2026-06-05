import "./App.css";
import toast from "react-hot-toast";


function DeleteTaskModal({closeModal, deleteTask}) {
    return(<div className="modal">
        <div className="modal-content delete-box">
          <h2>Delete Task?</h2>

          <p>
            Are you sure you want to delete
            this task?
          </p>

          <div className="modal-buttons">
            <button className="delete-btn"
            onClick={deleteTask}
            >
              Yes Delete
            </button>

            <button onClick={closeModal}>
              Cancel
            </button>
          </div>
        </div>
      </div>)
}

export default DeleteTaskModal