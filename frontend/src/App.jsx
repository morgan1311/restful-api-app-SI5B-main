import{ useEffect, useState } from 'react';

// const prodi = [
//   { _id: '1', kode: 'SI', nama: 'Sistem Informasi' },
//   { _id: '2', kode: 'TI', nama: 'Teknik Informatika' },
//   { _id: '3', kode: 'DKV', nama: 'Desain Komunikasi Visual' },
//   { _id: '4', kode: 'MN', nama: 'Manajemen' },
//   { _id: '5', kode: 'AK', nama: 'Akuntansi' },
// ];

function TabelProdi({ data }) {
  return (
    <div className="kartu tabel-wrap">
      <table>
        <thead>
          <tr><th>Kode</th><th>Nama</th><th>Fakultas</th></tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p._id}>
              <td><b>{p.kode}</b></td>
              <td>{p.nama}</td>
              <td>{p.fakultasId?.nama ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [prodi, setProdi] = useState([]); //state prodi untuk menyimpan data respons backend
  const [loading, setLoading] = useState(true); //state loading untuk menampilkan status memuat data sebelum tampil data prodi
  const [error, setError] = useState(null); // state error untuk menyimpan error dari backend

  useEffect(() => {
    fetch('/api/prodi')
      .then((res) => {
        if (!res.ok) throw new Error(`Gagal memuat (HTTP ${res.status})`);
        return res.json();
      })
      .then((data) => setProdi(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="konten">
      <h1>Program Studi</h1>
      <p className="redup">Ada {prodi.length} prodi.</p>
      <ul>
        {prodi.map((p) => (
          <li key={p._id}>{p.kode} — {p.nama}</li>
        ))}
      </ul>

      <TabelProdi data={prodi}/>
    </main>
  );
}