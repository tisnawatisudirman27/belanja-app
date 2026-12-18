const form = document.getElementById('form-item');
const daftar = document.getElementById('daftar');
const totalEl = document.getElementById('total');

const formatRp = angka => 'Rp ' + angka.toLocaleString('id-ID');

async function render() {
  const res = await fetch('/api/items');
  const data = await res.json();

  daftar.innerHTML = '';
  let total = 0;

  for (const item of data) {
    const subtotal = item.harga * item.jumlah;
    total += subtotal;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.nama}</td>
      <td>${formatRp(item.harga)}</td>
      <td>${item.jumlah}</td>
      <td>${formatRp(subtotal)}</td>
      <td><button onclick="hapus(${item.id})">Hapus</button></td>
    `;
    daftar.appendChild(tr);
  }

  totalEl.textContent = formatRp(total);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const harga = document.getElementById('harga').value;
  const jumlah = document.getElementById('jumlah').value;

  await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nama, harga, jumlah })
  });

  form.reset();
  document.getElementById('jumlah').value = 1;
  render();
});

async function hapus(id) {
  await fetch(`/api/items/${id}`, { method: 'DELETE' });
  render();
}

render();