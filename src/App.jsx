import React, { useEffect, useState } from 'react'
import { business, faqs, gallery, goals, products, whatsappNumber } from './content.js'
import Icon from './Icons.jsx'
import Modal from './Modal.jsx'
import Quote from './Quote.jsx'

const photos = import.meta.glob('./photos/*.webp', { eager: true, query: '?url', import: 'default' })
const chatUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Halo Sakhia Gorden Bali, saya ingin konsultasi gorden untuk ruangan saya.')}`

function Photo({ photo, alt, eager = false, className = '' }) {
  return <img className={className} src={photos['./photos/' + photo + '.webp']} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
}

function Brand() {
  return <a className="brand" href="#beranda" aria-label="Sakhia Gorden Bali, beranda"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><span className="brand-words"><span>sakhia<span className="brand-dot">.</span></span><small>Gorden & interior · Bali</small></span></a>
}

function Header({ onQuote }) {
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    function close(event) { if (event.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return <header className="header">
    <div className="shell header-row">
      <Brand />
      <nav className={`nav ${menu ? 'nav-open' : ''}`} id="main-nav" aria-label="Navigasi utama">
        {[['#produk', 'Pilihan gorden'], ['#pemasangan', 'Hasil pemasangan'], ['#tentang', 'Tentang kami'], ['#kontak', 'Kontak']].map(([href, label]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
        <button className="button primary mobile-nav-cta" type="button" onClick={() => { setMenu(false); onQuote() }}>Konsultasi gratis</button>
      </nav>
      <button className="button primary header-cta" type="button" onClick={() => onQuote()}><Icon name="chat" />Konsultasi gratis</button>
      <button type="button" className="menu-toggle" aria-expanded={menu} aria-controls="main-nav" aria-label={menu ? 'Tutup menu' : 'Buka menu'} onClick={() => setMenu(open => !open)}><Icon name={menu ? 'close' : 'menu'} /></button>
    </div>
  </header>
}

function Hero({ onQuote }) {
  return <>
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Dibuat di Bali. Untuk ruang Anda.</p>
        <h1 id="hero-title">Ruang lebih indah.<br />Setiap hari<br /><em>lebih nyaman.</em></h1>
        <p className="hero-description">Gorden yang pas mengubah suasana. Temukan kain, warna, dan model yang tepat untuk rumah Anda, langsung dari produsen di Denpasar.</p>
        <div className="hero-actions">
          <button type="button" className="button primary" onClick={() => onQuote()}><Icon name="chat" />Konsultasikan ruangan saya</button>
          <a className="text-link" href="#pemasangan">Temukan inspirasi</a>
        </div>
        <p className="hero-reassurance"><Icon name="check" /> Konsultasi gratis <span>·</span> Dibantu dari pilih kain hingga pasang</p>
      </div>
      <div className="hero-visual">
        <figure className="hero-photo"><Photo photo="suite" alt="Hasil pemasangan Sakhia: gorden abu-abu di kamar tidur dengan furnitur kayu dan linen putih" eager /><figcaption><span>Ruang nyata. Hasil karya Sakhia.</span><span>Denpasar, Bali</span></figcaption></figure>
        <figure className="hero-detail"><Photo photo="krem" alt="Detail lipatan gorden krem hasil pemasangan Sakhia" eager /><figcaption>Detail kecil.<br /><em>Perbedaan besar.</em></figcaption></figure>
        <span className="hero-vertical" aria-hidden="true">Thoughtfully made for your space</span>
      </div>
    </section>
    <div className="service-strip"><div className="shell service-line">
      {[['layers', 'Langsung dari produsen', 'Pilihan kain & jahitan custom'], ['ruler', 'Pas dengan jendela Anda', 'Dibuat sesuai ukuran'], ['sun', 'Nyaman, siang dan malam', 'Atur cahaya & privasi'], ['check', 'Dari ukur sampai pasang', 'Satu tempat, lebih praktis']].map(([icon, title, sub]) => <div key={title}><Icon name={icon} /><span><strong>{title}</strong><small>{sub}</small></span></div>)}
    </div></div>
  </>
}

function Guide({ onQuote, onCompare }) {
  const [goalId, setGoalId] = useState(goals[0].id)
  const goal = goals.find(item => item.id === goalId)
  const product = products.find(item => item.id === goal.productId)
  return <section className="section shell guide" id="produk" aria-labelledby="guide-title">
    <div className="section-heading"><div><p className="eyebrow">Temukan gorden Anda</p><h2 id="guide-title">Setiap ruang,<br /><em>kebutuhannya sendiri.</em></h2></div><p>Ingin kamar lebih teduh atau ruang tamu tetap terang? Mulai dari kenyamanan yang Anda cari.</p></div>
    <div className="guide-layout">
      <div className="guide-options"><div className="goal-group" aria-label="Kebutuhan ruangan" role="group">{goals.map(item => <button key={item.id} type="button" className="goal" aria-pressed={item.id === goalId} aria-controls="hasil-panduan" onClick={() => setGoalId(item.id)}><Icon name={item.icon} /><span><strong>{item.label}</strong><small>{item.description}</small></span><span className="goal-marker" aria-hidden="true" /></button>)}</div><button className="compare-link" type="button" onClick={onCompare}><Icon name="compare" /> Bandingkan pilihan gorden</button></div>
      <div className="recommendation" id="hasil-panduan">
        <div className="recommendation-photo"><Photo key={product.photo} photo={product.photo} alt={product.alt} /><span className="photo-label">Referensi pemasangan Sakhia</span></div>
        <div className="recommendation-copy" aria-live="polite"><p className="eyebrow">{product.label}</p><h3>{product.name}</h3><p>{product.blurb}</p><ul className="product-tags">{product.tags.map(tag => <li key={tag}><Icon name="check" />{tag}</li>)}</ul><p className="fit"><strong>Cocok untuk</strong>{product.fit}</p><button type="button" className="button primary" onClick={() => onQuote({ productId: product.id, room: goal.room })}>Tanya model ini</button></div>
      </div>
    </div>
    <p className="photo-note">Tampilan pada foto sebagai inspirasi. Jenis kain, tingkat peneduhan, dan spesifikasi disesuaikan saat konsultasi.</p>
  </section>
}

function Compare({ onClose, onQuote }) {
  const [left, setLeft] = useState('blackout')
  const [right, setRight] = useState('vitrase')
  const selected = [products.find(p => p.id === left), products.find(p => p.id === right)]
  return <Modal titleId="compare-title" onClose={onClose} className="compare-dialog"><div className="compare-inner"><p className="eyebrow">Pilih dengan lebih yakin</p><h2 id="compare-title">Mana yang pas<br />untuk ruang Anda?</h2><p className="muted">Bandingkan fungsi dua model sebelum memilih bahan.</p><div className="compare-selects">{[left, right].map((value, i) => <label key={i}>Pilihan {i + 1}<select value={value} onChange={e => (i === 0 ? setLeft : setRight)(e.target.value)}>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>)}</div><div className="comparison-scroll"><table className="comparison"><caption className="sr-only">Perbandingan dua model gorden</caption><thead><tr><th scope="col">Kebutuhan</th>{selected.map((p, i) => <th scope="col" key={i}>{p.name}</th>)}</tr></thead><tbody>{[['Cahaya', 'light'], ['Privasi', 'privacy'], ['Cocok untuk', 'fit'], ['Kelebihan', 'benefit']].map(([label, key]) => <tr key={key}><th scope="row">{label}</th>{selected.map((p, i) => <td key={i}>{p[key]}</td>)}</tr>)}</tbody></table></div><p className="photo-note">Hasil mengikuti spesifikasi kain, lapisan, dan cara pemasangan.</p><button className="button primary" onClick={() => onQuote({})}>Bantu saya memilih</button></div></Modal>
}

function SaveButton({ image, saved, onSave, className = '' }) {
  const isSaved = saved.includes(image.photo)
  return <button type="button" className={`save-button ${className} ${isSaved ? 'is-saved' : ''}`} aria-label={`${isSaved ? 'Hapus dari' : 'Simpan ke'} inspirasi: ${image.title}`} aria-pressed={isSaved} onClick={() => onSave(image.photo)}><Icon name="heart" /><span className="sr-only">{isSaved ? 'Tersimpan' : 'Simpan'}</span></button>
}

function Gallery({ onPhoto, saved, onSave }) {
  const [filter, setFilter] = useState('Semua')
  const [expanded, setExpanded] = useState(false)
  const categories = ['Semua', 'Video', ...new Set(gallery.map(image => image.category)), 'Tersimpan']
  const videoCount = gallery.filter(image => image.video).length
  const filtered = gallery.filter(image => {
    if (filter === 'Semua') return true
    if (filter === 'Video') return Boolean(image.video)
    if (filter === 'Tersimpan') return saved.includes(image.photo)
    return image.category === filter
  })
  const visible = expanded || filter !== 'Semua' ? filtered : filtered.slice(0, 6)
  function setCategory(category) { setFilter(category); setExpanded(false) }
  return <section className="section gallery-section" id="pemasangan" aria-labelledby="gallery-title"><div className="shell">
    <div className="section-heading"><div><p className="eyebrow">Dari jendela menjadi cerita</p><h2 id="gallery-title">Lihat hasilnya.<br /><em>Bayangkan di rumah Anda.</em></h2></div><div className="gallery-intro"><p>Foto dan video asli dari Sakhia. Lihat detailnya, simpan yang Anda suka, lalu jadikan referensi saat konsultasi.</p><span><Icon name="heart" /> Inspirasi tersimpan di perangkat Anda</span></div></div>
    <div className="gallery-toolbar">
      <div className="gallery-filters" role="group" aria-label="Filter galeri">{categories.map(category => <button type="button" key={category} aria-pressed={filter === category} onClick={() => setCategory(category)}>
        {category === 'Tersimpan' && <Icon name="heart" />}{category === 'Video' && <Icon name="play" />}{category}
        {category === 'Video' && <span className="video-count">{videoCount}</span>}
        {category === 'Tersimpan' && <span className="saved-count" aria-live="polite">{saved.length}</span>}
      </button>)}</div>
      <span className="gallery-count" aria-live="polite">{filtered.length} inspirasi</span>
    </div>
    <div className="gallery-grid">{visible.map((image, index) => <figure key={image.photo} className="gallery-tile">
      <div className="gallery-tile-photo">
        <button className={`gallery-image ${image.video ? 'gallery-video' : ''}`} type="button" onClick={() => onPhoto({ images: visible, initialIndex: index })} aria-label={`${image.video ? 'Putar video' : 'Perbesar foto'}: ${image.title}`}>
          <Photo photo={image.photo} alt={image.alt} />
          {image.video ? <><span className="gallery-play"><Icon name="play" /></span><span className="gallery-video-badge">Video</span><span className="gallery-duration">{image.duration}</span></> : <span className="gallery-zoom"><Icon name="plus" /> Lihat detail</span>}
        </button>
        <SaveButton image={image} saved={saved} onSave={onSave} />
      </div>
      <figcaption><span>{image.category}{image.video ? ' · Video' : ''}</span><h3>{image.title}</h3></figcaption>
    </figure>)}</div>
    {visible.length === 0 && <div className="gallery-empty"><Icon name="heart" /><h3>Mulai koleksi inspirasi Anda.</h3><p>Ketuk ikon hati pada foto atau video yang Anda sukai. Pilihan Anda bisa disertakan saat meminta estimasi.</p><button className="button ghost" type="button" onClick={() => setCategory('Semua')}>Jelajahi semua inspirasi</button></div>}
    {filter === 'Semua' && <div className="gallery-more"><button className="button ghost" type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Tampilkan lebih sedikit' : `Lihat semua ${gallery.length} inspirasi`}</button><p>{expanded ? 'Dokumentasi foto dan video dari Sakhia.' : 'Temukan lebih banyak foto, video, dan detail pemasangan.'}</p></div>}
  </div></section>
}

function GalleryMedia({ image }) {
  const [failed, setFailed] = useState(false)
  if (!image.video) return <Photo photo={image.photo} alt={image.alt} eager />
  const videoUrl = `${import.meta.env.BASE_URL}videos/${image.video}`
  return <>
    <video className="gallery-player" controls playsInline preload="metadata" poster={photos['./photos/' + image.photo + '.webp']} aria-label={image.alt} onError={() => setFailed(true)}>
      <source src={videoUrl} type="video/mp4" onError={() => setFailed(true)} />
      Browser Anda belum mendukung pemutar video. <a href={videoUrl}>Buka file video</a>.
    </video>
    {failed && <p className="video-error" role="alert">Video belum dapat diputar. Periksa koneksi Anda atau <a href={videoUrl} target="_blank" rel="noopener noreferrer">buka file video</a>.</p>}
  </>
}

function GalleryViewer({ images, initialIndex, saved, onSave, onClose, onQuote }) {
  const [index, setIndex] = useState(initialIndex)
  const image = images[index]
  useEffect(() => {
    function navigate(event) {
      // Keep arrow keys available for the native video controls and text fields.
      if (event.target instanceof Element && event.target.closest('video, input, textarea, select, [contenteditable]')) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        setIndex(previous => (previous + (event.key === 'ArrowLeft' ? -1 : 1) + images.length) % images.length)
      }
    }
    window.addEventListener('keydown', navigate)
    return () => window.removeEventListener('keydown', navigate)
  }, [images.length])
  return <Modal titleId="gallery-caption" onClose={onClose} className="gallery-dialog">
    <div className="viewer-image"><GalleryMedia key={image.photo} image={image} /><SaveButton image={image} saved={saved} onSave={onSave} /></div>
    <div className="gallery-caption" aria-live="polite"><p className="eyebrow">{image.category}{image.video ? ' · Video' : ''} · {index + 1} / {images.length}</p><h3 id="gallery-caption">{image.title}</h3><p>{image.detail}</p>
      <div className="viewer-actions"><button className="button primary" type="button" onClick={() => onQuote({ productId: image.productId, room: image.room, reference: image.title })}>Saya mau model seperti ini</button>
        <div className="gallery-controls"><button className="button ghost" type="button" disabled={images.length < 2} onClick={() => setIndex((index - 1 + images.length) % images.length)}>Sebelumnya</button><button className="button ghost" type="button" disabled={images.length < 2} onClick={() => setIndex((index + 1) % images.length)}>Berikutnya</button></div>
      </div>
    </div>
  </Modal>
}

function About({ onQuote }) {
  return <section className="section shell about" id="tentang" aria-labelledby="about-title"><div className="about-visual"><Photo photo="natural" alt="Gorden cokelat natural hasil pemasangan Sakhia di kamar bernuansa hangat" /><div className="about-note"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><p>Dibuat dengan perhatian.<br /><em>Dinikmati setiap hari.</em></p></div></div><div className="about-copy"><p className="eyebrow">Kenal lebih dekat dengan Sakhia</p><h2 id="about-title">Ruang Anda personal.<br /><em>Begitu juga gorden Anda.</em></h2><p>Kami adalah produsen gorden di Denpasar Barat. Dari satu jendela kamar hingga beberapa ruangan, kami membantu Anda menemukan gorden yang sesuai dengan kebutuhan, gaya, dan anggaran.</p><div className="about-benefits">{[['Pilihan langsung dari pembuatnya', 'Diskusikan kain, warna, dan detail jahitan langsung dengan tim yang menangani kebutuhan Anda.'], ['Ukuran yang mengikuti ruangan', 'Lebar, tinggi, lapisan, dan posisi rel disesuaikan dengan bukaan jendela Anda.'], ['Lebih jelas sebelum memesan', 'Bahas pilihan bahan, rincian biaya, dan jadwal pengerjaan sebelum melanjutkan pesanan.']].map(([title, description]) => <div key={title}><Icon name="check" /><div><h3>{title}</h3><p>{description}</p></div></div>)}</div><button className="text-link" type="button" onClick={() => onQuote()}>Mari bicarakan ruangan Anda</button></div></section>
}

function Process({ onQuote }) {
  return <section className="process-section"><div className="section shell process" id="cara-pesan" aria-labelledby="process-title"><div className="process-copy"><p className="eyebrow">Dari ide sampai terpasang</p><h2 id="process-title">Anda ceritakan.<br /><em>Kami bantu wujudkan.</em></h2><p>Tidak harus tahu semua detailnya sekarang. Mulai dari foto jendela, kami bantu langkah berikutnya.</p><button className="button primary" type="button" onClick={() => onQuote({ intent: 'ukur' })}><Icon name="ruler" />Minta jadwal ukur</button><span className="process-note">Jadwal dan biaya survei dikonfirmasi oleh tim.</span></div><ol className="process-list">{[['Ceritakan ruang impian Anda', 'Kirim lokasi, foto jendela, dan inspirasi yang Anda suka. Konsultasi awal gratis, tanpa harus sudah tahu ukuran.'], ['Pilih bahan & sepakati penawaran', 'Bahas model, warna, lapisan, dan pengukuran. Anda menerima rincian biaya untuk dipertimbangkan sebelum memesan.'], ['Kami produksi, lalu pasang', 'Setelah detail pesanan disepakati, gorden dibuat sesuai ukuran dan pemasangan dijadwalkan bersama Anda.']].map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol></div></section>
}

function FAQ() {
  return <section className="section shell faq" aria-labelledby="faq-title"><div><p className="eyebrow">Supaya lebih yakin</p><h2 id="faq-title">Masih ada<br /><em>yang ingin ditanyakan?</em></h2><p>Ini beberapa hal yang sering dipertimbangkan sebelum memilih gorden.</p><a className="text-link" href={chatUrl} target="_blank" rel="noopener noreferrer">Tanyakan langsung lewat WhatsApp</a></div><div className="faq-items">{faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
}

function Contact({ onQuote }) {
  return <section className="contact-section" id="kontak" aria-labelledby="contact-title"><div className="shell contact-layout"><div className="contact-copy"><p className="eyebrow">Saatnya memberi sentuhan baru</p><h2 id="contact-title">Jendela yang sama.<br /><em>Suasana yang berbeda.</em></h2><p>Kirim foto jendela Anda. Mari temukan gorden yang membuat ruang terasa lebih seperti rumah.</p><button className="button light" type="button" onClick={() => onQuote()}><Icon name="chat" />Mulai konsultasi gratis</button><span className="contact-reassurance">Bisa mulai dari satu jendela.</span></div><address className="contact-details"><strong>Sakhia Gorden Bali</strong><div><Icon name="pin" /><p>{business.address}<a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">Lihat petunjuk lokasi</a></p></div><div><Icon name="clock" /><p>{business.hours.map(line => <span key={line}>{line}</span>)}</p></div><div><Icon name="chat" /><p><a className="contact-phone" href={`tel:+${whatsappNumber}`}>+62 813-1369-1785</a><a href={chatUrl} target="_blank" rel="noopener noreferrer">Chat langsung di WhatsApp</a></p></div></address></div></section>
}

function Footer({ onPrivacy }) {
  return <footer className="footer"><div className="shell footer-main"><Brand /><p>Gorden yang pas.<br />Ruang yang terasa milik Anda.</p><div><a href="#produk">Pilihan gorden</a><a href="#pemasangan">Galeri pemasangan</a><a href="#kontak">Hubungi kami</a></div></div><div className="shell footer-bottom"><p>© {new Date().getFullYear()} Sakhia Gorden Bali</p><button type="button" onClick={onPrivacy}>Privasi</button><a href="#beranda">Kembali ke atas</a></div></footer>
}

function Privacy({ onClose }) {
  return <Modal titleId="privacy-title" onClose={onClose} className="privacy-dialog"><p className="eyebrow">Informasi pengunjung</p><h2 id="privacy-title">Privasi Anda.</h2><p>Formulir di website ini menyusun pesan konsultasi di browser Anda. Detail tidak dikirim oleh website ke server Sakhia. Saat memilih “Buka WhatsApp”, pesan diteruskan ke layanan WhatsApp untuk Anda tinjau dan kirim sendiri.</p><p>Foto dan video favorit disimpan melalui penyimpanan lokal browser pada perangkat Anda. Anda dapat menghapusnya dengan menekan kembali ikon hati atau menghapus data situs di browser.</p><p>WhatsApp dan Google Maps adalah layanan eksternal dengan kebijakan privasi masing-masing. Informasi yang Anda kirim melalui WhatsApp digunakan untuk membahas konsultasi, penawaran, dan pesanan Anda.</p><a className="text-link" href={chatUrl} target="_blank" rel="noopener noreferrer">Hubungi Sakhia tentang data konsultasi</a></Modal>
}

function useSavedPhotos() {
  const [saved, setSaved] = useState(() => {
    try { const value = JSON.parse(localStorage.getItem('sakhia-inspirasi') || '[]'); return Array.isArray(value) ? value.filter(id => gallery.some(image => image.photo === id)) : [] } catch { return [] }
  })
  useEffect(() => { try { localStorage.setItem('sakhia-inspirasi', JSON.stringify(saved)) } catch { /* Favorites remain available in this tab when storage is blocked. */ } }, [saved])
  return [saved, id => setSaved(previous => previous.includes(id) ? previous.filter(photo => photo !== id) : [...previous, id])]
}

export default function App() {
  const [quote, setQuote] = useState(null)
  const [photo, setPhoto] = useState(null)
  const [compare, setCompare] = useState(false)
  const [privacy, setPrivacy] = useState(false)
  const [saved, toggleSaved] = useSavedPhotos()
  function openQuote(initial = {}) { setPhoto(null); setCompare(false); setQuote(initial) }
  return <><a href="#konten" className="skip-link">Lewati ke konten</a><div id="beranda" /><Header onQuote={openQuote} /><main id="konten"><Hero onQuote={openQuote} /><Guide onQuote={openQuote} onCompare={() => setCompare(true)} /><Gallery onPhoto={setPhoto} saved={saved} onSave={toggleSaved} /><About onQuote={openQuote} /><Process onQuote={openQuote} /><FAQ /><Contact onQuote={openQuote} /></main><Footer onPrivacy={() => setPrivacy(true)} /><a className="floating-chat" href={chatUrl} target="_blank" rel="noopener noreferrer"><Icon name="chat" /><span>Tanya Sakhia</span></a><div className="mobile-action-bar"><a href="#pemasangan">Lihat inspirasi</a><button className="button primary" type="button" onClick={() => openQuote()}><Icon name="chat" />Konsultasi gratis</button></div>{quote && <Quote initial={quote} savedPhotos={gallery.filter(image => saved.includes(image.photo))} onClose={() => setQuote(null)} />}{photo && <GalleryViewer {...photo} saved={saved} onSave={toggleSaved} onClose={() => setPhoto(null)} onQuote={openQuote} />}{compare && <Compare onClose={() => setCompare(false)} onQuote={openQuote} />}{privacy && <Privacy onClose={() => setPrivacy(false)} />}</>
}
