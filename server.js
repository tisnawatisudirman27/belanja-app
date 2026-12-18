const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

let items = [
  { id: 1, nama: 'Beras', harga: 70000, jumlah: 1 },
  { id: 2, nama: 'Gula', harga: 16000, jumlah: 2 }
];

const server = http.createServer((req, res) => {
  if (req.url === '/api/items' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(items));
  }

  if (req.url === '/api/items' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      const data = JSON.parse(body);
      const baru = {
        id: Date.now(),
        nama: data.nama,
        harga: Number(data.harga),
        jumlah: Number(data.jumlah)
      };
      items.push(baru);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(baru));
    });
    return;
  }

  if (req.url.startsWith('/api/items/') && req.method === 'DELETE') {
    const id = Number(req.url.split('/')[3]);
    items = items.filter(item => item.id !== id);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true }));
  }

  const filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath);
  const tipe = { '.html': 'text/html', '.js': 'text/javascript' }[ext] || 'text/plain';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end('Tidak ditemukan');
    }
    res.writeHead(200, { 'Content-Type': tipe });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});