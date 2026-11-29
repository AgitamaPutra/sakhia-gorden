import { clientGallery } from './clientMedia.js'

export const whatsappNumber = '6281313691785'
export const business = {
  address: 'Jl. Pulau Misol GG XX No. 10, Dauh Puri Kauh, Denpasar Barat, Bali',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Jl. Pulau Misol Gang XX No. 10, Dauh Puri Kauh, Denpasar Barat, Bali'),
  hours: ['Senin–Sabtu · 08.00–17.00 WITA', 'Minggu · 09.00–15.00 WITA'],
}

export const products = [
  { id: 'blackout', name: 'Gorden blackout', photo: 'kamar', alt: 'Referensi gorden cokelat dari plafon hingga lantai di kamar tidur', label: 'Untuk istirahat yang lebih nyaman', blurb: 'Kurangi cahaya yang mengganggu istirahat. Pilih kain blackout untuk kamar yang terasa lebih tenang, dengan warna yang menyatu dengan interior Anda.', fit: 'Kamar tidur, kamar tamu, dan ruang istirahat', light: 'Mengurangi cahaya sesuai spesifikasi kain', privacy: 'Privasi saat gorden ditutup', benefit: 'Kontrol cahaya untuk waktu istirahat', tags: ['Mengurangi cahaya', 'Privasi lebih terjaga', 'Ukuran custom'] },
  { id: 'vitrase', name: 'Gorden & vitrase', photo: 'vitrase', alt: 'Gorden abu-abu dengan lapisan vitrase putih yang menyaring cahaya', label: 'Terang yang lembut, suasana yang hangat', blurb: 'Nikmati cahaya alami tanpa silau berlebihan. Kombinasi gorden dan vitrase memberi Anda dua suasana: ringan di siang hari, lebih privat saat malam.', fit: 'Ruang tamu, ruang keluarga, dan pintu kaca', light: 'Vitrase menyaring cahaya alami', privacy: 'Tutup lapisan luar untuk privasi malam', benefit: 'Dua lapis, lebih fleksibel mengatur suasana', tags: ['Cahaya lebih lembut', 'Dua lapis kain', 'Pilihan warna'] },
  { id: 'kain', name: 'Gorden kain custom', photo: 'krem', alt: 'Gorden krem berlipat rapi pada ruangan berlantai kayu', label: 'Detail yang menyatukan seluruh ruangan', blurb: 'Warna, tekstur, dan jatuhnya kain punya peran besar. Kami bantu memilih kombinasi yang pas dengan furnitur, ukuran jendela, dan karakter ruangan Anda.', fit: 'Ruang keluarga, ruang tamu, dan bukaan lebar', light: 'Mengikuti ketebalan dan jenis kain', privacy: 'Mengikuti pilihan bahan dan lapisan', benefit: 'Warna dan ukuran mengikuti interior', tags: ['Pilihan tekstur', 'Jahitan sesuai ukuran', 'Tampilan lebih rapi'] },
  { id: 'blind', name: 'Roller blind', photo: 'blind', alt: 'Dua roller blind abu-abu pada jendela berbingkai kayu', label: 'Ringkas, praktis, tetap berkarakter', blurb: 'Solusi penutup jendela yang hemat tempat. Atur bukaan naik-turun dengan mudah untuk sudut kerja, kantor, atau jendela yang dekat dengan furnitur.', fit: 'Ruang kerja, kantor, dan jendela kecil', light: 'Mengikuti bahan dan posisi bukaan', privacy: 'Mengikuti tingkat kerapatan bahan', benefit: 'Bukaan ringkas tanpa lipatan kain', tags: ['Hemat tempat', 'Mudah diatur', 'Tampilan minimalis'] },
]

export const goals = [
  { id: 'teduh', label: 'Tidur lebih nyaman', description: 'Kurangi cahaya di kamar', productId: 'blackout', room: 'Kamar tidur', icon: 'moon' },
  { id: 'cahaya', label: 'Ruang tetap terang', description: 'Cahaya alami yang lebih lembut', productId: 'vitrase', room: 'Ruang tamu', icon: 'sun' },
  { id: 'rapi', label: 'Interior lebih serasi', description: 'Sesuaikan warna dan tekstur', productId: 'kain', room: 'Ruang keluarga', icon: 'layers' },
  { id: 'ringkas', label: 'Jendela lebih ringkas', description: 'Praktis untuk ruang kerja', productId: 'blind', room: 'Ruang kerja', icon: 'blind' },
]

const originalGallery = [
  { photo: 'suite', title: 'Tenang, seperti kamar hotel.', category: 'Kamar tidur', productId: 'blackout', room: 'Kamar tidur', alt: 'Kamar tidur dengan gorden abu-abu, tempat tidur putih, dan furnitur kayu', detail: 'Palet netral dan gorden panjang menyatukan suasana kamar.' },
  { photo: 'vitrase', title: 'Cahaya masuk, suasana lembut.', category: 'Ruang tamu', productId: 'vitrase', room: 'Ruang tamu', alt: 'Cahaya alami melewati vitrase putih di antara gorden abu-abu', detail: 'Kombinasi vitrase putih dan gorden abu-abu untuk bukaan yang terang.' },
  { photo: 'krem', title: 'Warna hangat. Lipatan rapi.', category: 'Ruang tamu', productId: 'kain', room: 'Ruang keluarga', alt: 'Gorden krem pada ruang dengan lantai kayu terang', detail: 'Warna kain yang hangat berpadu dengan lantai bernuansa kayu.' },
  { photo: 'lengkung', title: 'Mengikuti setiap sudut ruang.', category: 'Ruang tamu', productId: 'kain', room: 'Ruang tamu', alt: 'Rel gorden mengikuti sudut ruangan dengan gorden abu-abu dan vitrase', detail: 'Pemasangan mengikuti bentuk bukaan dan sudut ruangan.' },
  { photo: 'blind', title: 'Sederhana yang fungsional.', category: 'Blind', productId: 'blind', room: 'Ruang kerja', alt: 'Roller blind abu-abu dipasang pada dua jendela kecil', detail: 'Bukaan naik-turun yang ringkas untuk setiap jendela.' },
  { photo: 'natural', title: 'Sentuhan natural di kamar.', category: 'Kamar tidur', productId: 'kain', room: 'Kamar tidur', alt: 'Gorden cokelat natural pada dinding kamar bernuansa hangat', detail: 'Gorden bernuansa natural menjadi bagian dari palet hangat kamar.' },
  { photo: 'pintu', title: 'Bukaan lebar, tetap privat.', category: 'Ruang tamu', productId: 'kain', room: 'Ruang tamu', alt: 'Gorden abu-abu mengapit pintu kaca lebar berbingkai kayu', detail: 'Penutup pintu kaca yang bisa dibuka saat ingin menikmati pemandangan.' },
  { photo: 'kamar', title: 'Ruang istirahat yang personal.', category: 'Kamar tidur', productId: 'blackout', room: 'Kamar tidur', alt: 'Gorden cokelat panjang di samping tempat tidur', detail: 'Gorden dari plafon memberi kesan tinggi dan rapi pada kamar.' },
  { photo: 'classic', title: 'Klasik yang selalu terasa pas.', category: 'Ruang tamu', productId: 'vitrase', room: 'Ruang tamu', alt: 'Gorden abu-abu dengan pengikat dan vitrase pada jendela', detail: 'Gorden berpengikat dan vitrase untuk komposisi jendela klasik.' },
  { photo: 'ruang-tamu', title: 'Ruang untuk berkumpul.', category: 'Ruang tamu', productId: 'kain', room: 'Ruang tamu', alt: 'Gorden bernuansa ungu pada jendela ruang tamu', detail: 'Pilihan warna kain yang memberi karakter pada area berkumpul.' },
  { photo: 'vertikal', title: 'Rapi dari ujung ke ujung.', category: 'Ruang tamu', productId: 'kain', room: 'Ruang keluarga', alt: 'Gorden abu-abu berlipat vertikal sepanjang dinding ruangan', detail: 'Lipatan panjang yang mengikuti bukaan lebar pada ruangan.' },
  { photo: 'ruang-keluarga', title: 'Satu ruang, banyak bukaan.', category: 'Ruang tamu', productId: 'kain', room: 'Ruang keluarga', alt: 'Gorden cokelat pada beberapa pintu kaca ruang keluarga', detail: 'Warna gorden yang konsisten untuk beberapa bukaan dalam satu ruang.' },
]

export const gallery = [...clientGallery, ...originalGallery]

export const faqs = [
  { question: 'Berapa harga gorden custom?', answer: 'Harga mengikuti ukuran jendela, jenis kain, jumlah lapisan, rel, dan kebutuhan pemasangan. Kirim foto serta ukuran perkiraan melalui formulir estimasi agar Sakhia dapat menyiapkan penawaran yang sesuai. Rincian biaya dikonfirmasi sebelum Anda memesan.' },
  { question: 'Belum tahu ukuran atau jenis kain. Bisa konsultasi dulu?', answer: 'Tentu. Konsultasi awal gratis. Ceritakan ruangan dan suasana yang Anda inginkan, lalu kirim foto jendela lewat WhatsApp. Tim Sakhia akan membantu memilih model dan membahas kebutuhan pengukuran di lokasi.' },
  { question: 'Apakah bisa sekaligus ukur dan pasang?', answer: 'Sakhia menyediakan layanan survei dan pemasangan. Pilih “Minta jadwal ukur” di formulir untuk mengajukan tanggal yang Anda inginkan. Tim akan mengonfirmasi cakupan area, jadwal, dan biaya yang berlaku melalui WhatsApp.' },
  { question: 'Apakah penawaran sudah termasuk rel dan aksesori?', answer: 'Sampaikan apakah jendela sudah memiliki rel. Minta rincian kain, vitrase, rel, aksesori, dan pemasangan saat konsultasi agar penawaran sesuai dengan kebutuhan Anda.' },
  { question: 'Bisa untuk villa, kantor, atau beberapa ruangan sekaligus?', answer: 'Bisa dibahas saat konsultasi. Pilih jenis ruang yang sesuai dan tambahkan hingga enam jendela di formulir. Untuk kebutuhan lebih besar, tuliskan jumlah ruangan dan detail proyek pada kolom catatan.' },
  { question: 'Berapa lama pengerjaan dan apakah melayani luar Denpasar?', answer: 'Waktu pengerjaan mengikuti jumlah pesanan, pilihan bahan, dan antrean produksi. Sakhia berlokasi di Denpasar Barat; kirim lokasi pemasangan untuk mengonfirmasi area layanan, estimasi waktu, dan biaya perjalanan bila ada.' },
]
