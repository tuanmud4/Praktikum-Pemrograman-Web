export default function TaskCard({ task, onToggle, onDelete }) {
  const done = Boolean(task.selesai);
  const tenggat = task.tenggat ? String(task.tenggat).slice(0, 10) : null;
  const today = new Date().toISOString().slice(0, 10);
  const overdue = !done && tenggat && tenggat < today;

  return (
    <div className={`task-card ${done ? 'done' : ''}`}>
      <div className="task-info">
        <h3>{task.judul}</h3>
        {task.deskripsi && <p>{task.deskripsi}</p>}
        <div className="task-meta">
          <span>📁 {task.kategori}</span>
          <span className={`badge ${task.prioritas}`}>⚡ {task.prioritas}</span>
          {tenggat && <span className={overdue ? 'overdue' : ''}>📅 {tenggat}{overdue && ' (terlambat)'}</span>}
        </div>
      </div>
      <div className="task-actions">
        <button className="btn-outline" onClick={() => onToggle(task)}>
          {done ? 'Batal' : 'Selesai'}
        </button>
        <button className="btn-danger" onClick={() => onDelete(task.id)}>Hapus</button>
      </div>
    </div>
  );
}