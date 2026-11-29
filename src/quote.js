import { products, whatsappNumber } from './content.js'

export const rooms = ['Kamar tidur', 'Ruang tamu', 'Ruang keluarga', 'Ruang kerja', 'Villa / penginapan', 'Kantor / tempat usaha', 'Beberapa ruangan', 'Area lain']
export const emptyWindow = { width: '', height: '' }
export const maxWindows = 6
export const budgets = ['Belum ditentukan', 'Di bawah Rp2 juta', 'Rp2–5 juta', 'Rp5–10 juta', 'Di atas Rp10 juta']
export function todayInBali() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Makassar', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}
export function getQuoteDetails({ room, productId, area, windows, name = '', intent = 'estimasi', date = '', budget = '', notes = '', references = [] }) {
  const product = products.find(item => item.id === productId)
  const dimensions = windows.flatMap(({ width, height }, index) => width && height ? [`Jendela ${index + 1}: ${width} × ${height} cm`] : [])
  const formattedDate = date ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'Asia/Makassar' }).format(new Date(`${date}T12:00:00+08:00`)) : ''
  return [
    ...(name.trim() ? [['Nama', name.trim()]] : []),
    ['Keperluan', intent === 'ukur' ? 'Permintaan survei & pengukuran' : 'Konsultasi & estimasi'],
    ['Lokasi pemasangan', area.trim()], ['Ruangan', room],
    ['Pilihan gorden', product?.name ?? 'Minta rekomendasi'],
    ['Jumlah jendela', String(windows.length)],
    ['Ukuran perkiraan', dimensions.length ? dimensions.join('; ') + (dimensions.length < windows.length ? '; ukuran jendela lainnya belum diketahui' : '') : 'Belum tahu, perlu bantuan pengukuran'],
    ...(intent === 'ukur' ? [['Tanggal yang diinginkan', formattedDate || 'Diskusikan jadwal dengan tim']] : []),
    ...(budget ? [['Anggaran perkiraan', budget]] : []),
    ...(references.length ? [['Referensi galeri Sakhia', [...new Set(references)].join('; ')]] : []),
    ...(notes.trim() ? [['Catatan', notes.trim()]] : []),
  ]
}
export function buildWhatsAppUrl(details) {
  const message = ['Halo Sakhia Gorden Bali, saya ingin konsultasi untuk ruangan saya.', '', ...details.map(([label, value]) => `${label}: ${value}`), '', 'Mohon rekomendasi bahan, rincian biaya, dan ketersediaan jadwal ukur. Terima kasih.'].join('\n')
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}
