import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const[darkMode, setDarkMode]=useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    } else {
      getTasks();
    }
  }, []);
  
      const getTasks = async (
  search = "",
  status = "",
  priority = ""
) => {
  try {
    const token = localStorage.getItem("token");

    let url = "http://localhost:5000/api/tasks?";

    if (search) {
      url += `search=${search}&`;
    }

    if (status) {
      url += `status=${status}&`;
    }

    if (priority) {
      url += `priority=${priority}`;
    }

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (data.success) {
      setTasks(data.tasks);
    }
  } catch (error) {
    console.log(error);
  }
};
const toggleTheme=()=>{
  setDarkMode(!darkMode);
};

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  console.log(tasks);
  console.log(tasks.length);

  return (
    <div className={`dashboard ${darkMode ? "dark":"light"}`}>

      <Navbar darkMode={darkMode}
      toggleTheme={toggleTheme}/>
      <SearchBar getTasks={getTasks}/>
      <Filter getTasks={getTasks}/>
    

      <h1>Task Manager Dashboard</h1>

      <div className="stats">

        <div className="box">
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="box">
          <h2>{completedTasks}</h2>
          <p>Completed</p>
        </div>

        <div className="box">
          <h2>{pendingTasks}</h2>
          <p>Pending</p>
        </div>

      </div>
       =<div className="task-list">

        {tasks.length === 0 ? (
          <div className="no-task">
          <h2>No Tasks Available</h2>
          <p>Add Your First Task To Get Started.</p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              getTasks={getTasks}
            />
          ))
        )}

      </div>
      <TaskForm getTasks={getTasks} />

    </div>
  );
}

export default Dashboard;