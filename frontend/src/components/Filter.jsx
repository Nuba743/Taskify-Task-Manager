import { useState } from "react";

function Filter({ getTasks }) {
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  const applyFilter = () => {
    getTasks("", status, priority);
  };

  const resetFilter = () => {
    setStatus("");
    setPriority("");
    getTasks();
  };

  return (
    <div className="filter-container">

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="">All Priority</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button onClick={applyFilter}>
        Apply Filter
      </button>

      <button onClick={resetFilter}>
        Reset
      </button>

    </div>
  );
}

export default Filter;