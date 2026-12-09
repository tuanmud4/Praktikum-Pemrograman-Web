import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddTask({ onAdd }) {
  const navigate = useNavigate();
  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [kategori, setKategori] = useState('Kuliah');
  const [prioritas, setPrioritas] = useState('sedang');
  const [tenggat, setTenggat] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!judul.trim()) return;
    setSaving(true);
    const ok = await onAdd({
      judul: judul.trim(),
      deskripsi: deskripsi || null,
      kategori,
      prioritas,
      tenggat: tenggat || null,
    });
    setSaving(false);
    if (ok) navigate('/tugas');
  };

  return (
    <>
      <h1>Tambah Tugas</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>Judul *
          <input type="text" value={judul} onChange={(e) => setJudul(e.target.value)} required />
        </label>
        <label>Deskripsi
          <textarea rows="3" value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} />
        </label>
        <div className="row">
          <label>Kategori
            <input type="text" value={kategori} onChange={(e) => setKategori(e.target.value)} />
          </label>
          <label>Prioritas
            <select value={prioritas} onChange={(e) => setPrioritas(e.target.value)}>
              <option value="rendah">Rendah</option>
              <option value="sedang">Sedang</option>
              <option value="tinggi">Tinggi</option>
            </select>
          </label>
          <label>Tenggat
            <input type="date" value={tenggat} onChange={(e) => setTenggat(e.target.value)} />
          </label>
        </div>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Menyimpan...' : '+ Simpan Tugas'}
        </button>
      </form>
    </>
  );
}