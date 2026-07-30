import { useNavigate } from "react-router-dom";

function TaskCard({ task, getTasks }) {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Delete Task
  const deleteTask = async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {

      const response = await fetch(
        `http://localhost:5000/api/tasks/delete/${task._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      alert(data.message);

      getTasks();

    } catch (error) {
      console.log(error);
    }
  };

  // Toggle Status
  const updateStatus = async () => {

    try {

      const response = await fetch(
        `http://localhost:5000/api/tasks/status/${task._id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      alert(data.message);

      getTasks();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="task-card">

      <h2>{task.title}</h2>

      <p>{task.description}</p>

      <p>
        <strong>Priority : </strong>
        {task.priority}
      </p>

      <p>
        <strong>Status : </strong>
        {task.status}
      </p>

      <p>
        <strong>Due Date : </strong>

        {task.dueDate
          ? new Date(task.dueDate).toLocaleDateString()
          : "N/A"}
      </p>

      <div className="task-buttons">

        <button
          className="complete-btn"
          onClick={updateStatus}
        >
          {task.status === "Pending"
            ? "Mark Completed"
            : "Mark Pending"}
        </button>

        <button
          className="edit-btn"
          onClick={() =>
            navigate(`/edit/${task._id}`)
          }
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={deleteTask}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;