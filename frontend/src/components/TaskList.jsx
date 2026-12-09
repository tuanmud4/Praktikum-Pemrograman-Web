import TaskCard from './TaskCard';

export default function TaskList({ tasks, emptyText, onToggle, onDelete }) {
  if (tasks.length === 0) return <p className="empty">{emptyText}</p>;
  return (
    <div className="task-list">
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}