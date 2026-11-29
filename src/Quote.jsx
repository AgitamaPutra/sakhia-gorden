import React, { useEffect, useRef, useState } from 'react'
import Modal from './Modal.jsx'
import Icon from './Icons.jsx'
import { products } from './content.js'
import { budgets, buildWhatsAppUrl, emptyWindow, getQuoteDetails, maxWindows, rooms, todayInBali } from './quote.js'

export default function Quote({ initial, savedPhotos = [], onClose }) {
  const [room, setRoom] = useState(initial.room ?? '')
  const [productId, setProductId] = useState(initial.productId ?? '')
  const [intent, setIntent] = useState(initial.intent ?? 'estimasi')
  const [area, setArea] = useState('')
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [budget, setBudget] = useState('')
  const [notes, setNotes] = useState('')
  const [includeSaved, setIncludeSaved] = useState(true)
  const [windows, setWindows] = useState([{ ...emptyWindow }])
  const [review, setReview] = useState(false)
  const [dimensionError, setDimensionError] = useState('')
  const heading = useRef(null)
  const hasReviewed = useRef(false)
  useEffect(() => {
    if (review || hasReviewed.current) heading.current.focus()
    if (review) hasReviewed.current = true
  }, [review])
  const references = [...(initial.reference ? [initial.reference] : []), ...(includeSaved ? savedPhotos.map(image => image.title) : [])]
  const details = getQuoteDetails({ room, productId, area, windows, name, intent, date, budget, notes, references })
  function updateWindow(index, key, value) {
    setDimensionError('')
    setWindows(previous => previous.map((window, position) => position === index ? { ...window, [key]: value } : window))
  }
  function showReview(event) {
    event.preventDefault()
    const areaInput = event.currentTarget.elements.area
    if (!area.trim()) {
      areaInput.setCustomValidity('Tulis area atau kecamatan pemasangan.')
      areaInput.reportValidity()
      return
    }
    const incomplete = windows.findIndex(({ width, height }) => Boolean(width) !== Boolean(height))
    if (incomplete !== -1) {
      setDimensionError(`Lengkapi lebar dan tinggi jendela ${incomplete + 1}, atau kosongkan keduanya.`)
      return
    }
    setReview(true)
  }
  return <Modal titleId="quote-title" onClose={onClose} className="quote-dialog">
    <div className="quote-progress" aria-label={`Langkah ${review ? 2 : 1} dari 2`}><span className={!review ? 'current' : ''}>1. Kebutuhan Anda</span><span className={review ? 'current' : ''}>2. Tinjau & lanjutkan</span></div>
    <p className="eyebrow">{review ? 'Selangkah lebih dekat' : 'Mulai dari ruangan Anda'}</p>
    <h2 id="quote-title" ref={heading} tabIndex={-1}>{review ? 'Sudah sesuai?' : 'Mari cari yang pas.'}</h2>
    {review ? <><p className="muted">Periksa detailnya, lalu lanjutkan percakapan dengan tim Sakhia.</p><dl className="review-list">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p className="form-notice"><Icon name="chat" />Pesan belum dikirim. Anda bisa menambahkan foto jendela dan mengubah pesan di WhatsApp. Permintaan jadwal perlu konfirmasi tim.</p><div className="quote-actions"><button type="button" className="button ghost" onClick={() => setReview(false)}>Ubah detail</button><a href={buildWhatsAppUrl(details)} target="_blank" rel="noopener noreferrer" className="button primary"><Icon name="chat" />Buka WhatsApp</a></div></> : <form className="quote-form" onSubmit={showReview}>
      <p className="muted">Konsultasi awal gratis. Belum tahu ukuran atau bahannya? Tidak masalah.</p>
      <fieldset className="intent-options"><legend className="sr-only">Keperluan konsultasi</legend><label><input type="radio" name="intent" value="estimasi" checked={intent === 'estimasi'} onChange={() => setIntent('estimasi')} /><span><Icon name="chat" />Tanya model & estimasi</span></label><label><input type="radio" name="intent" value="ukur" checked={intent === 'ukur'} onChange={() => setIntent('ukur')} /><span><Icon name="ruler" />Minta jadwal ukur</span></label></fieldset>
      <div className="form-grid"><label>Nama Anda <span className="optional">(opsional)</span><input name="name" autoComplete="given-name" value={name} onChange={e => setName(e.target.value)} placeholder="Bagaimana kami menyapa Anda?" maxLength={70} /></label><label>Lokasi pemasangan <span className="required-note">*</span><input name="area" value={area} onChange={event => { event.target.setCustomValidity(''); setArea(event.target.value) }} placeholder="Contoh: Sanur, Denpasar" maxLength={100} required /></label></div>
      <div className="form-grid"><label>Jenis ruangan <span className="required-note">*</span><select name="room" value={room} onChange={event => setRoom(event.target.value)} required><option value="">Pilih ruangan</option>{rooms.map(item => <option key={item}>{item}</option>)}</select></label><label>Pilihan gorden<select name="product" value={productId} onChange={event => setProductId(event.target.value)}><option value="">Bantu saya memilih</option>{products.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label></div>
      {intent === 'ukur' && <label>Tanggal ukur yang diinginkan <span className="optional">(opsional)</span><input type="date" name="date" min={todayInBali()} value={date} onChange={e => setDate(e.target.value)} /><span className="field-help">Tim akan mengonfirmasi ketersediaan, area layanan, dan biaya survei.</span></label>}
      <fieldset className="windows"><legend>Perkiraan ukuran jendela <span>(opsional)</span></legend><p className="muted field-help">Lebar × tinggi bukaan dalam cm. Boleh dikosongkan jika belum tahu.</p>{windows.map(({ width, height }, index) => <div className="window-row" key={index}><span>Jendela {index + 1}</span><input aria-label={`Lebar jendela ${index + 1} dalam cm`} placeholder="Lebar (cm)" type="number" min="1" max="2000" inputMode="numeric" value={width} required={height !== ''} onChange={event => updateWindow(index, 'width', event.target.value)} /><span className="dimension-times" aria-hidden="true">×</span><input aria-label={`Tinggi jendela ${index + 1} dalam cm`} placeholder="Tinggi (cm)" type="number" min="1" max="2000" inputMode="numeric" value={height} required={width !== ''} onChange={event => updateWindow(index, 'height', event.target.value)} />{windows.length > 1 && <button type="button" className="remove-window" aria-label={`Hapus jendela ${index + 1}`} onClick={() => { setDimensionError(''); setWindows(previous => previous.filter((_, position) => position !== index)) }}><Icon name="close" /></button>}</div>)}{dimensionError && <p className="field-error" role="alert">{dimensionError}</p>}{windows.length < maxWindows && <button type="button" className="text-link add-window" onClick={() => setWindows(previous => [...previous, { ...emptyWindow }])}>+ Tambah jendela</button>}</fieldset>
      <details className="quote-extras"><summary>Tambahkan anggaran & catatan <span className="optional">(opsional)</span></summary><div><label>Anggaran perkiraan<select value={budget} onChange={e => setBudget(e.target.value)}><option value="">Pilih jika sudah ada</option>{budgets.map(item => <option key={item}>{item}</option>)}</select><span className="field-help">Membantu pemilihan bahan, bukan daftar harga.</span></label><label>Catatan kebutuhan<textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} maxLength={1000} placeholder="Warna yang disukai, rel yang sudah ada, atau jumlah ruangan…" /></label></div></details>
      {initial.reference && <p className="reference-note"><Icon name="heart" /><span>Referensi pilihan: <strong>{initial.reference}</strong></span></p>}
      {savedPhotos.length > 0 && <label className="checkbox-label"><input type="checkbox" checked={includeSaved} onChange={e => setIncludeSaved(e.target.checked)} /><span>Sertakan {savedPhotos.length} inspirasi tersimpan dalam pesan</span></label>}
      <button type="submit" className="button primary quote-next">Tinjau permintaan saya</button><p className="form-privacy">Detail disusun di perangkat Anda dan diteruskan saat Anda membuka WhatsApp.</p>
    </form>}
  </Modal>
}
