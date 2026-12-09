import TaskList from '../components/TaskList';

export default function TodoTasks({ tasks, onToggle, onDelete }) {
  const todo = tasks.filter((t) => !t.selesai);
  return (
    <>
      <h1>Tugas yang Harus Dikerjakan ({todo.length})</h1>
      <TaskList tasks={todo} emptyText="Semua tugas sudah selesai. 🎉" onToggle={onToggle} onDelete={onDelete} />
    </>
  );
}