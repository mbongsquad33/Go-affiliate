
import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  LayoutDashboard, WandSparkles, Search, Link2, Calculator,
  CalendarDays, BookOpen, TrendingUp, Wallet, MousePointerClick,
  Plus, Copy
} from 'lucide-react'
import './style.css'

function App() {
  const [tab, setTab] = useState('Dashboard')
  const [links, setLinks] = useState([])
  const [url, setUrl] = useState('')
  const [product, setProduct] = useState('')
  const [commission, setCommission] = useState(10)
  const [price, setPrice] = useState(100000)
  const [topic, setTopic] = useState('')
  const [generated, setGenerated] = useState('')

  const nav = [
    ['Dashboard', LayoutDashboard],
    ['AI Content Studio', WandSparkles],
    ['Riset Produk', Search],
    ['Link Affiliate', Link2],
    ['Kalkulator Komisi', Calculator],
    ['Kalender Konten', CalendarDays],
    ['Panduan', BookOpen]
  ]

  const makeContent = () => setGenerated(
    `🎬 Ide konten: ${topic || 'Produk pilihan'}\n\nHOOK: “Lagi cari produk yang praktis dan worth it?”\n\nISI: Tunjukkan detail, manfaat, dan cara penggunaan produk. Berikan pendapat jujur berdasarkan pengalaman atau informasi produk.\n\nCTA: “Cek keranjang kuning atau link produk untuk lihat detail dan harga terbaru.”\n\nCatatan: Sesuaikan klaim dengan fakta produk dan tambahkan disclosure affiliate.`
  )

  const addLink = () => {
    if (url.trim()) {
      setLinks([...links, {
        product: product || 'Produk affiliate',
        url
      }])
      setProduct('')
      setUrl('')
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brandmark">GO</span>
          <div>
            <b>GO AFFILIATE</b>
            <small>Sahabat Affiliate</small>
          </div>
        </div>
        <nav>
          {nav.map(([name, Icon]) => (
            <button key={name}
              className={tab === name ? 'active' : ''}
              onClick={() => setTab(name)}>
              <Icon size={18}/>{name}
            </button>
          ))}
        </nav>
        <div className="sidefoot">
          Teman Bertumbuh,<br/>Partner Meraih Cuan.
        </div>
      </aside>

      <main>
        <header>
          <div>
            <span className="eyebrow">SAHABAT AFFILIATE</span>
            <h1>{tab}</h1>
          </div>
          <span className="avatar">GO</span>
        </header>

        {tab === 'Dashboard' && <>
          <section className="welcome">
            <div>
              <span className="eyebrow light">SELAMAT DATANG</span>
              <h2>Mulai perjalanan affiliate-mu!</h2>
              <p>Temukan produk, buat konten, dan kelola link dalam satu tempat.</p>
            </div>
            <div className="welcomeIcon">🚀</div>
          </section>
          <div className="stats">
            <article><TrendingUp/><small>Performa klik</small><b>0</b><em>Data akan tampil setelah diisi</em></article>
            <article><Wallet/><small>Estimasi komisi</small><b>Rp0</b><em>Belum ada data transaksi</em></article>
            <article><MousePointerClick/><small>Link tersimpan</small><b>{links.length}</b><em>Link yang kamu tambahkan</em></article>
          </div>
          <section className="panel">
            <h3>Mulai dari sini</h3>
            <div className="quick">
              {[
                ['✍️','Buat ide konten','AI Content Studio'],
                ['🔎','Cari inspirasi produk','Riset Produk'],
                ['🔗','Simpan link affiliate','Link Affiliate']
              ].map(([e,t,n]) => (
                <button key={n} onClick={() => setTab(n)}>
                  <span>{e}</span><b>{t}</b><small>Buka fitur →</small>
                </button>
              ))}
            </div>
          </section>
        </>}

        {tab === 'AI Content Studio' && (
          <section className="panel">
            <h3>Studio ide konten</h3>
            <p className="muted">Buat draft ide promosi sederhana tanpa API berbayar.</p>
            <label>Nama atau jenis produk</label>
            <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="Contoh: holder HP motor"/>
            <button className="primary" onClick={makeContent}><WandSparkles size={17}/> Buat ide konten</button>
            {generated && <pre className="result">{generated}</pre>}
          </section>
        )}

        {tab === 'Link Affiliate' && (
          <section className="panel">
            <h3>Simpan link affiliate</h3>
            <label>Nama produk</label>
            <input value={product} onChange={e => setProduct(e.target.value)} placeholder="Nama produk"/>
            <label>URL affiliate</label>
            <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Tempel link affiliate di sini"/>
            <button className="primary" onClick={addLink}><Plus size={17}/> Simpan link</button>
            {links.map((l,i) => (
              <div className="linkrow" key={i}>
                <div><b>{l.product}</b><small>{l.url}</small></div>
                <button onClick={() => navigator.clipboard?.writeText(l.url)}><Copy size={16}/></button>
              </div>
            ))}
          </section>
        )}

        {tab === 'Kalkulator Komisi' && (
          <section className="panel">
            <h3>Hitung estimasi komisi</h3>
            <label>Harga produk (Rp)</label>
            <input type="number" value={price} onChange={e => setPrice(+e.target.value)}/>
            <label>Persentase komisi (%)</label>
            <input type="number" value={commission} onChange={e => setCommission(+e.target.value)}/>
            <div className="calc">
              Estimasi komisi
              <strong>Rp {(price*commission/100).toLocaleString('id-ID')}</strong>
            </div>
            <small className="muted">Perhitungan perkiraan. Komisi sebenarnya mengikuti ketentuan platform dan transaksi valid.</small>
          </section>
        )}

        {tab === 'Riset Produk' && (
          <section className="panel">
            <h3>Riset produk</h3>
            <p className="muted">Gunakan daftar ini sebagai panduan riset manual. Periksa tren, ulasan, harga, dan komisi langsung di platform.</p>
            <ul className="tips">
              <li>Aksesori motor dan perlengkapan berkendara</li>
              <li>Peralatan rumah tangga praktis</li>
              <li>Perlengkapan olahraga dan outdoor</li>
              <li>Aksesori HP dan gadget</li>
            </ul>
          </section>
        )}

        {tab === 'Kalender Konten' && (
          <section className="panel">
            <h3>Kalender konten mingguan</h3>
            {[
              'Senin — Edukasi masalah pembeli',
              'Selasa — Demo atau cara pakai',
              'Rabu — Kelebihan dan kekurangan',
              'Kamis — Perbandingan produk',
              'Jumat — FAQ dan jawaban komentar',
              'Sabtu — Rekomendasi pilihan',
              'Minggu — Rekap dan evaluasi'
            ].map(x => <p className="schedule" key={x}>{x}</p>)}
          </section>
        )}

        {tab === 'Panduan' && (
          <section className="panel">
            <h3>Mulai affiliate dengan benar</h3>
            <ol className="tips">
              <li>Daftar pada program affiliate resmi platform.</li>
              <li>Pilih produk yang relevan dan periksa reputasi penjual.</li>
              <li>Buat konten jujur, jelas, dan tidak membuat klaim palsu.</li>
              <li>Gunakan link affiliate sesuai aturan platform.</li>
              <li>Catat klik, pesanan, dan komisi dari dashboard resmi.</li>
            </ol>
          </section>
        )}

        <footer>GO AFFILIATE · MVP DEMO · Data tersimpan sementara di sesi browser.</footer>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
