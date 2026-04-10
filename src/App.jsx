import React, { useState } from 'react';

function App() {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);

  // Function to add a task
  const addTask = () => {
    if (task.trim() !== "") {
      setTodoList([...todoList, { id: Date.now(), text: task }]);
      setTask(""); // Clear input field
    }
  };

  // Function to delete a task
  const deleteTask = (id) => {
    const updatedList = todoList.filter((item) => item.id !== id);
    setTodoList(updatedList);
  };

  return (
    <div className="bg-light min-vh-100">
      {/* Bootstrap Navigation Bar (Showcase) */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
        <div className="container">
          <a className="navbar-brand" href="#">TaskMaster Pro</a>
          <div className="navbar-nav">
            <a className="nav-link active" href="#">Home</a>
            <a className="nav-link" href="#">About</a>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 card shadow p-4">
            <h2 className="text-center mb-4">My To-Do List</h2>
            
            {/* Input Field and Add Button */}
            <div className="input-group mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter a new task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <button className="btn btn-primary" onClick={addTask}>
                Add Task
              </button>
            </div>

            {/* Task List */}
            <ul className="list-group">
              {todoList.length === 0 ? (
                <p className="text-center text-muted">No tasks added yet.</p>
              ) : (
                todoList.map((item) => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                    {item.text}
                    <button 
                      className="btn btn-danger btn-sm" 
                      onClick={() => deleteTask(item.id)}
                    >
                      Delete
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;