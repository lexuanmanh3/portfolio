/* ============================================================
   server.js — Entry point của Portfolio Mạnh
   ============================================================ */
const express = require('express');
const path    = require('path');
const cors    = require('cors');

// Khởi tạo DB và seed dữ liệu mẫu (chỉ lần đầu)
require('./server/db/database');
const seed = require('./server/db/seed');
seed();

const app  = express();
const PORT = process.env.PORT || 3000;

// ---- Middleware ----
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---- Static files ----
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ---- API Routes ----
app.use('/api', require('./server/routes/api'));
app.use('/api/admin', require('./server/routes/admin'));

// ---- Admin panel ----
app.use('/admin', express.static(path.join(__dirname, 'admin')));
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'admin', 'index.html')));
app.get('/admin/*', (req, res) => res.sendFile(path.join(__dirname, 'admin', 'dashboard.html')));

// ---- SPA fallback cho portfolio ----
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

// ---- Start ----
app.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════════╗');
  console.log('║     🚀  Portfolio Mạnh đang chạy!        ║');
  console.log('╠══════════════════════════════════════════╣');
  console.log(`║  Portfolio : http://localhost:${PORT}         ║`);
  console.log(`║  Admin     : http://localhost:${PORT}/admin   ║`);
  console.log('╠══════════════════════════════════════════╣');
  console.log('║  Tài khoản: admin / Portfolio@2024       ║');
  console.log('╚══════════════════════════════════════════╝\n');
});
