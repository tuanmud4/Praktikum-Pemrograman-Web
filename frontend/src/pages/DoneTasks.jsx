import TaskList from '../components/TaskList';

export default function DoneTasks({ tasks, onToggle, onDelete }) {
  const done = tasks.filter((t) => t.selesai);
  return (
    <>
      <h1>Tugas Selesai ({done.length})</h1>
      <TaskList tasks={done} emptyText="Belum ada tugas yang selesai." onToggle={onToggle} onDelete={onDelete} />
    </>
  );
}