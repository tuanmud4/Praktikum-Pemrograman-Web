import { Link } from 'react-router-dom';
import TaskList from '../components/TaskList';

export default function Dashboard({ tasks, onToggle, onDelete }) {
  const today = new Date().toISOString().slice(0, 10);
  const total = tasks.length;
  const selesai = tasks.filter((t) => t.selesai).length;
  const belum = total - selesai;
  const terlambat = tasks.filter(
    (t) => !t.selesai && t.tenggat && String(t.tenggat).slice(0, 10) < today
  ).length;
  const persen = total ? Math.round((selesai / total) * 100) : 0;

  const terdekat = tasks
    .filter((t) => !t.selesai)
    .sort((a, b) => {
      if (!a.tenggat) return 1;
      if (!b.tenggat) return -1;
      return String(a.tenggat).localeCompare(String(b.tenggat));
    })
    .slice(0, 5);

  return (
    <>
      <h1>Dashboard</h1>

      <div className="stats">
        <div className="stat"><span>{total}</span><small>Total Tugas</small></div>
        <div className="stat warn"><span>{belum}</span><small>Belum Selesai</small></div>
        <div className="stat ok"><span>{selesai}</span><small>Selesai</small></div>
        <div className="stat bad"><span>{terlambat}</span><small>Terlambat</small></div>
      </div>

      <div className="progress-wrap">
        <div className="progress-label">Progres: {persen}%</div>
        <div className="progress"><div style={{ width: `${persen}%` }} /></div>
      </div>

      <div className="section-head">
        <h2>Tugas Terdekat</h2>
        <Link to="/tambah" className="btn-primary link-btn">+ Tambah Tugas</Link>
      </div>
      <TaskList
        tasks={terdekat}
        emptyText="Tidak ada tugas yang menunggu. 🎉"
        onToggle={onToggle}
        onDelete={onDelete}
      />
    </>
  );
}