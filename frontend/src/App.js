import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Register from './components/Register';
import TaskForm from './components/TaskForm';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(''); // Handles task status filtering

  // Function to pull all saved tasks out of your backend database
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const url = filter 
        ? `http://localhost:5000/api/tasks?status=${filter}` 
        : 'http://localhost:5000/api/tasks';

      const res = await axios.get(url, {
        headers: { 'x-auth-token': token }
      });
      setTasks(res.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  // Re-run the fetch operation whenever the status filter changes
  useEffect(() => {
    fetchTasks();
  }, [filter , fetchTasks]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>My Task & Notes Manager</h1>
      <hr />
      
      <Register />
      
      <hr />
      
      <div style={{ marginTop: '20px' }}>
        <h3>Create a New Task</h3>
        {/* We pass fetchTasks here so the list automatically updates when you click submit! */}
        <TaskForm onTaskCreated={fetchTasks} />
      </div>

      <hr style={{ margin: '30px 0' }} />

      {/* 🔍 Task Filtering System Block */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Filter By Status: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: '5px' }}>
          <option value="">All Tasks</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* 📋 Live Task Grid Display */}
      <h3>Your Saved Tasks</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
        {tasks.length === 0 ? (
          <p style={{ color: '#666' }}>No tasks found. Create one above!</p>
        ) : (
          tasks.map((task) => (
            <div key={task._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', backgroundColor: '#f9f9f9' }}>
              <h4 style={{ margin: '0 0 10px 0' }}>{task.title}</h4>
              <p style={{ margin: '0 0 10px 0' }}>
                Status: <span style={{ fontWeight: 'bold', color: task.status === 'Completed' ? 'green' : 'orange' }}>{task.status}</span>
              </p>
              {task.imageUrl && (
                <img 
                  src={`http://localhost:5000${task.imageUrl}`} 
                  alt="Task Upload" 
                  style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '4px' }} 
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
