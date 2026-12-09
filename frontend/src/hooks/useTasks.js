import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/tasks';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      const dataTugas = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
      setTasks(dataTugas);
      setError('');
    } catch (err) {
      setError('Gagal mengambil data dari API. Pastikan php artisan serve berjalan.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (newTask) => {
    await axios.post(API_URL, {
      ...newTask,
      selesai: 0,
    });
    await fetchTasks();
  };

  const toggleSelesai = async (task) => {
    try {
      await axios.put(`${API_URL}/${task.id}`, {
        selesai: task.selesai ? 0 : 1,
      });
      await fetchTasks();
    } catch (err) {
      alert('Gagal memperbarui status tugas.');
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    if (!confirm('Hapus tugas ini?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchTasks();
    } catch (err) {
      alert('Gagal menghapus tugas.');
      console.error(err);
    }
  };

  return {
    tasks,
    loading,
    error,
    addTask,
    toggleSelesai,
    deleteTask,
  };
}