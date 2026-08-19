const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Inisialisasi Database SQLite
const db = new sqlite3.Database('./labkom.db', (err) => {
    if (err) console.error('Gagal koneksi database:', err.message);
    else console.log('Terhubung ke database SQLite (labkom.db)');
});

// Buat Tabel Presensi jika belum ada
db.run(`CREATE TABLE IF NOT EXISTS presensi (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nisn TEXT NOT NULL,
    nama TEXT NOT NULL,
    jam TEXT NOT NULL,
    status TEXT NOT NULL,
    tanggal DATE DEFAULT CURRENT_DATE
)`);

// Endpoint API: Tambah Presensi Baru
app.post('/api/presensi', (req, res) => {
    const { nisn, nama, jam, status } = req.body;
    if (!nisn) return res.status(400).json({ error: 'NISN wajib diisi' });

    const sql = `INSERT INTO presensi (nisn, nama, jam, status) VALUES (?, ?, ?, ?)`;
    db.run(sql, [nisn, nama || `Siswa (${nisn})`, jam, status || 'Hadir / Tepat Waktu'], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Presensi berhasil dicatat', id: this.lastID });
    });
});

// Endpoint API: Ambil Seluruh Data Presensi
app.get('/api/presensi', (req, res) => {
    const sql = `SELECT * FROM presensi ORDER BY id DESC`;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});