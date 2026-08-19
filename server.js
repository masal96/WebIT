const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Simulasi database sementara (bisa diganti dengan MySQL / MongoDB nantinya)
let databasePresensi = [];

// Endpoint untuk mengambil data presensi
app.get('/api/presensi', (req, res) => {
    res.json(databasePresensi);
});

// Endpoint untuk menyimpan data presensi baru
app.post('/api/presensi', (req, res) => {
    const dataBaru = req.body;
    if (!dataBaru.nisn || !dataBaru.nama) {
        return res.status(400).json({ error: 'Data NISN atau Nama tidak boleh kosong.' });
    }
    
    // Masukkan ke urutan paling atas
    databasePresensi.unshift(dataBaru);
    res.status(200).json({ message: 'Presensi berhasil disimpan', data: dataBaru });
});

app.listen(PORT, () => {
    console.log(`Backend server aktif di http://localhost:${PORT}`);
});
