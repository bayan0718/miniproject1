import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Mengambil path folder saat ini
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Membuat express app
const app = express();

// Port server
const PORT = 3000;

// Menggunakan folder public untuk file static
app.use(express.static(path.join(__dirname, 'public')));

// Route utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});