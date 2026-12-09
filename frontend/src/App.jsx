import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import useTasks from './hooks/useTasks';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import TodoTasks from './pages/TodoTasks';
import DoneTasks from './pages/DoneTasks';
import './App.css';

function App() {
  const { tasks, loading, error, addTask, toggleSelesai, deleteTask } = useTasks();
  const shared = { tasks, onToggle: toggleSelesai, onDelete: deleteTask };

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navbar">
          <span className="brand">Taskly</span>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/tambah">Tambah Tugas</NavLink>
          <NavLink to="/tugas">Harus Dikerjakan</NavLink>
          <NavLink to="/selesai">Selesai</NavLink>
        </nav>

        <main>
          {error && <p className="error">{error}</p>}
          {loading ? (
            <p>Memuat data...</p>
          ) : (
            <Routes>
              <Route path="/" element={<Dashboard {...shared} />} />
              <Route path="/tambah" element={<AddTask onAdd={addTask} />} />
              <Route path="/tugas" element={<TodoTasks {...shared} />} />
              <Route path="/selesai" element={<DoneTasks {...shared} />} />
            </Routes>
          )}
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;