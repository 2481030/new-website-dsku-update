const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz8C5e0-VlZT2FFTjvhl4oTytm87qodRaAtC94LQ6KamUs25yeuE-tsaUBHdDupXb284g/exec';

const DATA_DEPARTEMEN = [
  {
    id: 'sekolah_sabat',
    judul: '1. Sekolah Sabat',
    items: [
      { no: 1, label: 'Jumlah anggota SS', type: 'number' },
      { no: 2, label: 'Beginner', type: 'number' },
      { no: 3, label: 'Kindergarten', type: 'number' },
      { no: 4, label: 'Primary (SD)', type: 'number' },
      { no: 5, label: 'Junior (Setingkat SD)', type: 'number' },
      { no: 6, label: 'Earliteen (Remaja)', type: 'number' },
      { no: 7, label: 'Youth (Pemuda)', type: 'number' },
      { no: 8, label: 'Adult (Dewasa)', type: 'number' },
      { no: 9, label: 'Jumlah UKSS', type: 'number' },
      { no: 10, label: 'Jumlah guru SS di Jemaat', type: 'number' },
      { no: 11, label: 'Jumlah guru SS yang sudah dilatih', type: 'number' },
      { no: 12, label: 'Jumlah anggota UKSS yang mendoakan 1 jiwa atau lebih', type: 'number' },
      { no: 13, label: 'Jumlah target yang didoakan oleh anggota UKSS', type: 'number' },
      { no: 14, label: 'Jumlah anggota UKSS yang sudah peduli pada target 1 jiwa per keluarga', type: 'number' },
      { no: 15, label: 'Jumlah jiwa yang sudah dibawa ke KPA oleh anggota SS', type: 'number' },
      { no: 16, label: 'Jumlah komite SS triwulan ini', type: 'number' },
      { no: 17, label: 'Melakukan ibadah SS Anak-anak terpisah dari SS dewasa', type: 'select', options: ['Ya', 'Tidak'] },
      { no: 18, label: 'Jumlah anggota aktif membaca Alkitab tiap hari (Follow the Bible)', type: 'number' },
      { no: 19, label: 'Jumlah anggota yang hadir di acara SS', type: 'number' },
      { no: 20, label: 'Jumlah anggota yang hadir tepat waktu di acara SS', type: 'number' },
      { no: 21, label: 'Jumlah pelatihan dan seminar SS yang dilakukan triwulan ini', type: 'number' },
      { no: 22, label: 'Jumlah anggota yang hadir pada Sabat ke-2', type: 'number' },
      { no: 23, label: 'Jumlah anggota yang hadir pada Sabat ke-7', type: 'number' },
      { no: 24, label: 'Jumlah anggota yang Renungan Pagi setiap hari', type: 'number' },
      { no: 25, label: 'Jumlah anggota yang belajar SS setiap hari', type: 'number' },
      { no: 26, label: 'Jumlah anggota yang hadir Rabu malam', type: 'number' },
      { no: 27, label: 'Jumlah anggota yang hadir Jumat malam/Vesper', type: 'number' },
      { no: 28, label: 'Jumlah anggota yang melakukan doa 777 dan 1752', type: 'number' },
      { no: 29, label: 'Jumlah KK yang aktif', type: 'number' }
    ]
  },
  {
    id: 'penginjilan_perorangan',
    judul: '2. Penginjilan Perorangan',
    items: [
      { no: 1, label: 'Jumlah anggota yang terlibat dalam penginjilan', type: 'number' },
      { no: 2, label: 'Jumlah penginjilan di jemaat', type: 'number' },
      { no: 3, label: 'Jumlah buku penginjilan yang dibagikan', type: 'number' },
      { no: 4, label: 'Baptisan hasil kaum awam', type: 'number' },
      { no: '5a', label: 'Bible Correspondence School - Enrollment (Pendaftar)', type: 'number' },
      { no: '5b', label: 'Bible Correspondence School - Graduate (Tamat)', type: 'number' },
      { no: '5c', label: 'Bible Correspondence School - Baptis', type: 'number' },
      { no: 6, label: 'Community Service Unit', type: 'number' },
      { no: 7, label: 'Jumlah Pelmas', type: 'number' }
    ]
  },
  {
    id: 'penatalayanan',
    judul: '3. Penatalayanan',
    items: [
      { no: 1, label: 'Jumlah anggota jemaat', type: 'number' },
      { no: 2, label: 'Jumlah seminar Penatalayanan', type: 'number' },
      { no: 3, label: 'Jumlah kegiatan promosi Penatalayanan yang dilaksanakan', type: 'number' },
      { no: 4, label: 'Jumlah keluarga yang dikunjungi dan diberi program sosialisasi Penatalayanan', type: 'number' },
      { no: 5, label: 'Jumlah sertifikasi yang dilaksanakan untuk Pendidikan Dasar Penatalayanan', type: 'number' },
      { no: 6, label: 'Jumlah Pendeta/Direktur/Administrator/Pemimpin Jemaat Lokal sebagai Pendidik Dasar Penatalayanan', type: 'number' },
      { no: 7, label: 'Jumlah khotbah Penatalayanan tentang Penatalayanan yang Alkitabiah', type: 'number' },
      { no: 8, label: 'Jumlah unit pembayar persepuluhan', type: 'number' },
      { no: 9, label: 'Jumlah gereja yang melakukan promosi video persepuluhan dan persembahan Penatalayanan', type: 'number' },
      { no: 10, label: 'Jumlah anggota jemaat yang menerapkan rencana persembahan gabungan', type: 'number' },
      { no: 11, label: 'Jumlah Pendeta/pekerja yang menerapkan rencana persembahan gabungan', type: 'number' }
    ]
  },
  {
    id: 'rumah_tangga',
    judul: '4. Rumah Tangga',
    items: [
      { no: '1a', label: 'Jumlah Rumah Tangga/Keluarga Advent - Keluarga muda (0-10 Thn)', type: 'number' },
      { no: '1b', label: 'Jumlah Rumah Tangga/Keluarga Advent - Keluarga madya (11-20 Thn)', type: 'number' },
      { no: '1c', label: 'Jumlah Rumah Tangga/Keluarga Advent - Keluarga dewasa (>21 Thn)', type: 'number' },
      { no: '1d', label: 'Jumlah Rumah Tangga/Keluarga Advent - Orangtua tunggal', type: 'number' },
      { no: 2, label: 'Jumlah keluarga GMAHK yang belajar Alkitab secara regular', type: 'number' },
      { no: 3, label: 'Jumlah keluarga GMAHK yang mengadakan kebaktian pagi tiap hari', type: 'number' },
      { no: 4, label: 'Jumlah keluarga GMAHK yang mengadakan kebaktian malam tiap hari', type: 'number' },
      { no: 5, label: 'Jumlah keluarga yang berpartisipasi dalam doa 777', type: 'number' },
      { no: 6, label: 'Jumlah keluarga yang berpartisipasi menghafal ayat hafalan', type: 'number' },
      { no: 7, label: 'Jumlah jemaat yang melaksanakan Pekan Doa RT', type: 'number' },
      { no: 8, label: 'Jumlah jemaat yang melaksanakan Sabat Pernikahan dan RT Kristen', type: 'number' },
      { no: 9, label: 'Jumlah jemaat yang melaksanakan Sabat Bersama keluarga', type: 'number' },
      { no: 10, label: 'Jumlah orangtua memiliki Waktu sendiri Bersama Tuhan', type: 'number' },
      { no: 11, label: 'Jumlah retreat/perkemahan keluarga', type: 'number' },
      { no: 12, label: 'Jumlah seminar untuk orangtua', type: 'number' },
      { no: 13, label: 'Jumlah seminar untuk memperkaya pernikahan', type: 'number' },
      { no: 14, label: 'Jumlah seminar untuk orang muda yang dan akan bertunangan', type: 'number' },
      { no: 15, label: 'Jumlah seminar untuk yang single', type: 'number' },
      { no: 16, label: 'Jumlah penyuluhan pernikahan', type: 'number' },
      { no: 17, label: 'Jumlah pelayanan untuk manula/lansia', type: 'number' },
      { no: 18, label: 'Jumlah pelayanan konseling melalui telepon', type: 'number' },
      { no: 19, label: 'Jumlah pelmas (kerja bakti/charity clinic)', type: 'number' },
      { no: 20, label: 'Jumlah kelompok kecil/KPA RT', type: 'number' },
      { no: 21, label: 'Jumlah KKR RT', type: 'number' },
      { no: 22, label: 'Jumlah baptisan', type: 'number' }
    ]
  },
  {
    id: 'pelayanan_anak',
    judul: '5. Pelayanan Anak-anak',
    items: [
      { no: 1, label: 'Jumlah jemaat yang mempunyai koordinator pelayanan anak-anak', type: 'number' },
      { no: '2a', label: 'Jumlah anak SSAA - Baby step (0-12 Bln)', type: 'number' },
      { no: '2b', label: 'Jumlah anak SSAA - Beginner (1-3 Thn)', type: 'number' },
      { no: '2c', label: 'Jumlah anak SSAA - Kindergarten (4-6 Thn)', type: 'number' },
      { no: '2d', label: 'Jumlah anak SSAA - Primary (7-9 Thn)', type: 'number' },
      { no: '2e', label: 'Jumlah anak SSAA - Junior (10-12 Thn)', type: 'number' },
      { no: '2f', label: 'Jumlah anak SSAA - Earliteen (13-14 Thn)', type: 'number' },
      { no: '3a', label: 'Jumlah guru - Kelas Baby step', type: 'number' },
      { no: '3b', label: 'Jumlah guru - Kelas Beginner', type: 'number' },
      { no: '3c', label: 'Jumlah guru - Kelas Kindergarten', type: 'number' },
      { no: '3d', label: 'Jumlah guru - Kelas Primary', type: 'number' },
      { no: '3e', label: 'Jumlah guru - Kelas Junior/Power point', type: 'number' },
      { no: '3f', label: 'Jumlah guru - Kelas Earliteen', type: 'number' },
      { no: '4a', label: 'Sekolah Alkitab Liburan (SAL) - Offline', type: 'number' },
      { no: '4b', label: 'Sekolah Alkitab Liburan (SAL) - Online', type: 'number' },
      { no: '5a', label: 'Jangkauan keluar selain SAL - Panti Asuhan/Werda', type: 'number' },
      { no: '5b', label: 'Jangkauan keluar selain SAL - Melayani siaran radio', type: 'number' },
      { no: 6, label: 'Kerja bakti, welcome baby, keterampilan, dll', type: 'number' },
      { no: 7, label: 'Jumlah jemaat yang mengadakan kelas baptisan pada anak < 15 tahun', type: 'number' },
      { no: 8, label: 'Jumlah anak yang sudah dibaptis berumur < 15 tahun', type: 'number' },
      { no: 9, label: 'Jumlah jangkauan keluar dan pelayanan kepada masyarakat yang melibatkan anak', type: 'number' },
      { no: '10a', label: 'Seminar pelatihan pemimpin/guru SS Anak-anak - Online', type: 'number' },
      { no: '10b', label: 'Seminar pelatihan pemimpin/guru SS Anak-anak - Offline', type: 'number' },
      { no: 11, label: 'Pelatihan pemuridan kepada anak-anak (KID - Kids In Discipleship)', type: 'number' },
      { no: 12, label: 'Jumlah orangtua yang mendampingi kelas Baby Step (0-12 bln)', type: 'number' }
    ]
  },
  {
    id: 'pelayanan_komunikasi',
    judul: '6. Pelayanan Komunikasi',
    items: [
      { no: 1, label: 'Apakah Poster Mission Reach26 sudah sampai ke Group WA Jemaat?', type: 'select', options: ['Sudah', 'Belum'] },
      { no: 2, label: 'Berapa banyak jemaat yang sudah membuat Misi & Visi GMAHK Se-Dunia?', type: 'number' },
      { no: 3, label: 'Berapa banyak jemaat yang sudah membuat Spanduk Program Mission Reach 2026?', type: 'number' },
      { no: 4, label: 'Berapa banyak anggota jemaat turut membagikan Firman Tuhan melalui Media Sosial?', type: 'number' },
      { no: 5, label: 'Berapa banyak anggota jemaat membagikan Firman Tuhan ke Group WA Non Advent?', type: 'number' },
      { no: 6, label: 'Berapa kali mengadakan Siaran Radio di wilayah anda?', type: 'number' },
      { no: 7, label: 'Berapa jumlah jam siaran digunakan?', type: 'number' },
      { no: 8, label: 'Jumlah anggota jemaat mendengarkan & membagikan Link Adventist World Radio (AWR)', type: 'number' },
      { no: '9a', label: 'Hope Channel Indonesia - Melalui YouTube', type: 'number' },
      { no: '9b', label: 'Hope Channel Indonesia - Melalui Facebook', type: 'number' },
      { no: '9c', label: 'Hope Channel Indonesia - Melalui Satelit Parabola', type: 'number' },
      { no: 10, label: 'Apakah Jemaat sudah memiliki Website?', type: 'select', options: ['Ya', 'Tidak'] },
      { no: 11, label: 'Apa nama Website Jemaat Anda?', type: 'text' },
      { no: 12, label: 'Berapa banyak anggota jemaat terlibat dalam penginjilan Digital?', type: 'number' },
      { no: '13a', label: 'Nama Akun Jemaat di Facebook', type: 'text' },
      { no: '13b', label: 'Nama Channel Jemaat di YouTube', type: 'text' },
      { no: '13c', label: 'Nama Akun Instagram Jemaat', type: 'text' },
      { no: '13d', label: 'Nama Akun TikTok Jemaat', type: 'text' },
      { no: 14, label: 'Jumlah produksi rekaman Video (Lagu rohani, Kesaksian, Renungan, dll)', type: 'number' },
      { no: 15, label: 'Berapa kali Pelatihan Pembuatan Konten Rohani Digital di Jemaat?', type: 'number' },
      { no: 16, label: 'Berapa kali mengadakan Ibadah/Kebaktian atau KKR Live Streaming?', type: 'number' },
      { no: 17, label: 'Berapa kali kegiatan berkenalan dengan FKUB, Pemerintah setempat atau tokoh Masyarakat?', type: 'number' },
      { no: 18, label: 'Berapa kali kegiatan berkenalan dengan Tokoh Agama atau Pendeta Gereja Non Advent?', type: 'number' },
      { no: 19, label: 'Jumlah Anggota Jemaat yang Berpendidikan dalam bidang Hukum?', type: 'number' },
      { no: 20, label: 'Jumlah Seminar Komunikasi di Jemaat?', type: 'number' },
      { no: 21, label: 'Berapa jumlah Peserta Seminar Komunikasi di Jemaat?', type: 'number' },
      { no: 22, label: 'Apakah Jemaat sudah membuat Budget/Anggaran Departemen Komunikasi?', type: 'select', options: ['Ya', 'Tidak'] },
      { no: '23a', label: 'Tim Digital Evangelism - Orang Non Advent didoakan secara online', type: 'number' },
      { no: '23b', label: 'Tim Digital Evangelism - Orang yang menunjukkan simpati', type: 'number' },
      { no: '23c', label: 'Tim Digital Evangelism - Jumlah sahabat rohani melalui Media Sosial', type: 'number' },
      { no: '23d', label: 'Tim Digital Evangelism - Orang yang dilayani kebutuhan secara digital', type: 'number' },
      { no: '23e', label: 'Tim Digital Evangelism - Orang Non SDA mengikuti Pelajaran Alkitab / KPA Online', type: 'number' },
      { no: '23f', label: 'Tim Digital Evangelism - Orang dibaptiskan berkat Cell Phone Evangelism', type: 'number' },
      { no: 24, label: 'Apakah lokasi Gereja sudah terdaftar di Google Map?', type: 'select', options: ['Sudah', 'Belum'] },
      { no: 25, label: 'Mengirimkan Berita Kegiatan Pelayanan ke Group WA Komunikasi / Warta DSKU?', type: 'select', options: ['Ya', 'Tidak'] },
      { no: 26, label: 'Jumlah BULETIN DIGITAL yang dibuat di Jemaat', type: 'number' },
      { no: 27, label: 'Jumlah Podcast Rohani yang dibuat', type: 'number' },
      { no: '28a', label: 'Nama Pemimpin Komunikasi Jemaat', type: 'text' },
      { no: '28b', label: 'No. HP / WA Pemimpin Komunikasi Jemaat', type: 'text' },
      { no: 29, label: 'Hal-hal lain yang sudah dilakukan Jemaat untuk Cell Phone Evangelism', type: 'text' }
    ]
  },
  {
    id: 'berkebutuhan_khusus',
    judul: '7. Berkebutuhan Khusus (APM)',
    items: [
      { no: 1, label: 'Cacat melihat/buta (Tulis nama-nama)', type: 'text' },
      { no: 2, label: 'Cacat mendengar/tuli (Tulis nama-nama)', type: 'text' },
      { no: 3, label: 'Cacat berbicara/bisu (Tulis nama-nama)', type: 'text' },
      { no: 4, label: 'Autis/down syndrome (Tulis nama-nama)', type: 'text' },
      { no: 5, label: 'Kesulitan mengurus diri sendiri/cacat fisik (Tulis nama-nama)', type: 'text' }
    ]
  },
  {
    id: 'pelayanan_bwa',
    judul: '8. Pelayanan BWA',
    items: [
      { no: 1, label: 'Retreat BWA (jumlah kali)', type: 'number' },
      { no: '2a', label: 'Jumlah Wanita hadir pada retreat BWA - SDA', type: 'number' },
      { no: '2b', label: 'Jumlah Wanita hadir pada retreat BWA - Non SDA', type: 'number' },
      { no: 3, label: 'Pelatihan dan seminar', type: 'number' },
      { no: 4, label: 'Beasiswa dari BWA Jemaat', type: 'number' },
      { no: 5, label: 'Jumlah BWA yang hadir pada sertifikasi kepemimpinan', type: 'number' },
      { no: 6, label: 'Jumlah yang ditamatkan dari sertifikasi kepemimpinan', type: 'number' },
      { no: 7, label: 'Jumlah baptisan KKR BWA', type: 'number' },
      { no: 8, label: 'Jumlah anggota BWA yang murtad dan ditarik kembali', type: 'number' },
      { no: 9, label: 'Jumlah pertemuan penginjilan BWA', type: 'number' },
      { no: 10, label: 'Khotbah khusus BWA', type: 'number' }
    ]
  },
  {
    id: 'pelayanan_literatur',
    judul: '9. Pelayanan Literatur',
    items: [
      { no: 1, label: 'Jumlah penginjil literatur di jemaat', type: 'number' },
      { no: 2, label: 'Jumlah khotbah literatur', type: 'number' },
      { no: 3, label: 'Jumlah Rally day oleh PL jemaat setempat', type: 'number' },
      { no: 4, label: 'Jumlah anggota berlangganan RTK', type: 'number' },
      { no: 5, label: 'Jumlah anggota berlangganan koran, majalah, dll', type: 'number' },
      { no: 6, label: 'Jumlah biaya berlangganan TV kabel, majalah per bulan', type: 'number' },
      { no: 7, label: 'Jumlah pemuda yang pasif (menganggur) tamat SMA', type: 'number' },
      { no: 8, label: 'Jumlah keluarga yang tidak ada pekerjaan tetap', type: 'number' },
      { no: 9, label: 'Jumlah promosi pelayanan literatur', type: 'number' },
      { no: 10, label: 'Jumlah anggota jemaat terlibat jadi PL', type: 'number' },
      { no: 11, label: 'Jumlah siswa yang terlibat PL', type: 'number' },
      { no: 12, label: 'Jumlah KKR literatur jemaat', type: 'number' },
      { no: 13, label: 'Jumlah baptisan hasil kontak PL Jemaat', type: 'number' },
      { no: 14, label: 'Jumlah seminar/workshop penerbitan/literatur', type: 'number' },
      { no: 15, label: 'Jumlah peserta seminar', type: 'number' }
    ]
  },
  {
    id: 'roh_nubuat',
    judul: '10. Pelayanan Roh Nubuat',
    items: [
      { no: 1, label: 'Khotbah Roh Nubuat (jumlah kali)', type: 'number' },
      { no: '2a', label: 'Acara khusus - Minggu sembahyang Roh Nubuat', type: 'number' },
      { no: '2b', label: 'Acara khusus - Sabat Roh Nubuat', type: 'number' },
      { no: '2c', label: 'Acara khusus - Seminar Roh Nubuat', type: 'number' },
      { no: 3, label: 'Penggunaan buku Roh Nubuat (Rabu Malam, Vesper, PA, KPA, RT, BWA)', type: 'number' },
      { no: 4, label: 'Promosi buku-buku Roh Nubuat', type: 'number' },
      { no: 5, label: 'Jumlah anggota yang memiliki buku-buku Roh Nubuat', type: 'number' }
    ]
  },
  {
    id: 'pelayanan_ndr',
    judul: '11. Pelayanan NDR',
    items: [
      { no: 1, label: 'Jumlah seminar/pelatihan yang dilakukan oleh dept. NDR/IEL', type: 'number' },
      { no: 2, label: 'Jumlah Care group baru', type: 'number' },
      { no: 3, label: 'Jumlah Care group yang sudah ada', type: 'number' },
      { no: 4, label: 'Jumlah care group yang melakukan jangkauan keluar', type: 'number' },
      { no: 5, label: 'Jumlah tamu non SDA yang dibawa hadir ke gereja', type: 'number' },
      { no: 6, label: 'Jumlah tamu non SDA yang ditindaklanjuti untuk dilayani', type: 'number' },
      { no: 7, label: 'Jumlah anggota murtad yang dimenangkan kembali', type: 'number' },
      { no: 8, label: 'Jumlah baptisan melalui care group', type: 'number' }
    ]
  },
  {
    id: 'pemuda_advent',
    judul: '12. Pemuda Advent (PA)',
    items: [
      { no: '1a', label: 'Klub Adventurer - Jumlah klub Adventurer yang berjalan', type: 'number' },
      { no: '1b', label: 'Klub Adventurer - Jumlah Pembina Adventurer', type: 'number' },
      { no: '1c', label: 'Klub Adventurer - Anggota Adventurer (4-9 Tahun)', type: 'number' },
      { no: '2a', label: 'Klub Pathfinder - Jumlah klub Pathfinder yang berjalan', type: 'number' },
      { no: '2b', label: 'Klub Pathfinder - Jumlah Pembina Pathfinder', type: 'number' },
      { no: '2c', label: 'Klub Pathfinder - Anggota Pathfinder (10-15 Tahun)', type: 'number' },
      { no: '3a', label: 'Klub Master Guide - Jumlah Klub Master Guide', type: 'number' },
      { no: '3b', label: 'Klub Master Guide - Anggota Master Guide', type: 'number' },
      { no: '3c', label: 'Klub Master Guide - Calon Master Guide (16 tahun ke atas)', type: 'number' },
      { no: '4a', label: 'Senior Youth Leadership (SYL) - Jumlah Pemuda yang sudah SYL', type: 'number' },
      { no: '4b', label: 'Senior Youth Leadership (SYL) - Jumlah pelatihan SYL sedang berjalan', type: 'number' },
      { no: '4c', label: 'Senior Youth Leadership (SYL) - Jumlah peserta yang sedang ikut SYL', type: 'number' },
      { no: '5a', label: 'Ambassador (16-21 thn) - Jumlah Pemuda yang sudah Ambassador', type: 'number' },
      { no: '5b', label: 'Ambassador (16-21 thn) - Jumlah klub Ambassador yang berjalan', type: 'number' },
      { no: '5c', label: 'Ambassador (16-21 thn) - Jumlah anggota klub Ambassador', type: 'number' },
      { no: '6a', label: 'Pemuda Dewasa (21-31+ thn) - Jumlah Pemuda di jemaat', type: 'number' },
      { no: '6b', label: 'Pemuda Dewasa (21-31+ thn) - Jumlah perkumpulan PA Dewasa yang berjalan', type: 'number' },
      { no: 7, label: 'Public Campus Ministry (PCM) - Jumlah Mahasiswa di P. Tinggi non Advent', type: 'number' },
      { no: '8a', label: 'Anggota PA ikut Kepengurusan jemaat - PA Junior', type: 'number' },
      { no: '8b', label: 'Anggota PA ikut Kepengurusan jemaat - PA Senior', type: 'number' },
      { no: '9a', label: 'Pertumbuhan Kerohanian - Anggota PA Berdoa Setiap Hari', type: 'number' },
      { no: '9b', label: 'Pertumbuhan Kerohanian - Anggota PA ikut Youth Prayer Network', type: 'number' },
      { no: '9c', label: 'Pertumbuhan Kerohanian - Anggota PA melakukan renungan pagi', type: 'number' },
      { no: '9d', label: 'Pertumbuhan Kerohanian - Anggota PA membaca Alkitab secara teratur', type: 'number' },
      { no: '9e', label: 'Pertumbuhan Kerohanian - Anggota PA membaca buku Roh Nubuat teratur', type: 'number' },
      { no: '9f', label: 'Pertumbuhan Kerohanian - Anggota PA memiliki buku SS & belajar teratur', type: 'number' },
      { no: '9g', label: 'Pertumbuhan Kerohanian - Anggota PA aktif mengikuti acara PA Sabat sore', type: 'number' },
      { no: '9h', label: 'Pertumbuhan Kerohanian - Jumlah PA mengikuti 10 hari berdoa', type: 'number' },
      { no: '9i', label: 'Pertumbuhan Kerohanian - Jumlah PA ikut Pekan Doa', type: 'number' },
      { no: '10a', label: 'Pelayanan & Kepemimpinan - Anggota PA terlibat pelayanan Sabat ke-7', type: 'number' },
      { no: '10b', label: 'Pelayanan & Kepemimpinan - Club PA Junior/Senior berjalan setiap Sabat', type: 'number' },
      { no: '10c', label: 'Pelayanan & Kepemimpinan - Anggota PA mengikuti Pelatihan/seminar', type: 'number' },
      { no: '10d', label: 'Pelayanan & Kepemimpinan - Anggota PA melayani di hari Sabat', type: 'number' },
      { no: '10e', label: 'Pelayanan & Kepemimpinan - Anggota PA ikut dalam vocal grup/paduan suara', type: 'number' },
      { no: '10f', label: 'Pelayanan & Kepemimpinan - Anggota PA yang ikut melawat', type: 'number' },
      { no: '11a', label: 'Misi - Jumlah pemuda hadir/terlibat di KPA Pemuda/KOM', type: 'number' },
      { no: '11b', label: 'Misi - Jumlah pemuda mengadakan/terlibat KKR Pemuda/VoY', type: 'number' },
      { no: '11c', label: 'Misi - Jumlah pemuda mengadakan kegiatan sosial/pelmas', type: 'number' },
      { no: '11d', label: 'Misi - Jumlah pemuda kembali ke gereja yang sudah lama hilang', type: 'number' },
      { no: '11e', label: 'Misi - Jumlah pemuda terlibat pembagian buku penginjilan', type: 'number' },
      { no: '11f', label: 'Misi - Jumlah pemuda yang dibaptiskan', type: 'number' },
      { no: 12, label: 'Kegiatan-kegiatan lain PA di Jemaat (Nama kegiatan/Tempat/Tanggal/Peserta)', type: 'text' },
      { no: 13, label: 'Jumlah baptisan hasil KKR pemuda', type: 'number' },
      { no: 14, label: 'Jumlah pelantikan kelas-kelas kemajuan', type: 'number' }
    ]
  },
  {
    id: 'kesehatan_pendidikan',
    judul: '13. Kesehatan & Pendidikan',
    items: [
      { no: 'K1', label: '[Kesehatan] Petunjuk prinsip Kesehatan / Bahan khotbah / Seminar Kesehatan', type: 'number' },
      { no: 'K2', label: '[Kesehatan] Sertifikasi Kesehatan / Pekan doa Kesehatan / Hari doa & puasa', type: 'number' },
      { no: 'K3', label: '[Kesehatan] Promosi buku Diet & Makanan / Hidup yang Terbaik', type: 'number' },
      { no: 'K4', label: '[Kesehatan] Demo/kelas memasak & Promosi makanan sehat', type: 'number' },
      { no: 'K5', label: '[Kesehatan] Petunjuk perawatan gigi & Pencegahan jantung/kanker/narkoba', type: 'number' },
      { no: 'K6', label: '[Kesehatan] Evangelisasi Kesehatan / Siaran Radio & TV / Kampanye kesehatan', type: 'number' },
      { no: 'K7', label: '[Kesehatan] Charity clinic / Health expo / Pelayanan di mall', type: 'number' },
      { no: 'K8', label: '[Kesehatan] Seminar tanpa tembakau/alkohol / KKR / KPA Kesehatan', type: 'number' },
      { no: 'K9', label: '[Kesehatan] Olahraga bersama & Pembagian traktat/sticker Kesehatan', type: 'number' },
      { no: 'K10', label: '[Kesehatan] Jumlah gereja menyajikan makanan vegetarian saat potluck', type: 'number' },
      { no: 'K11', label: '[Kesehatan] Jumlah anggota jemaat yang sudah vegetarian', type: 'number' },
      { no: 'P1', label: '[Pendidikan] Jumlah guru indeks', type: 'number' },
      { no: 'P2', label: '[Pendidikan] Jumlah guru non indeks', type: 'number' },
      { no: 'P3', label: '[Pendidikan] Jumlah guru SDA', type: 'number' },
      { no: 'P4', label: '[Pendidikan] Jumlah guru non SDA', type: 'number' },
      { no: 'P5', label: '[Pendidikan] Jumlah siswa SDA', type: 'number' },
      { no: 'P6', label: '[Pendidikan] Jumlah siswa non SDA', type: 'number' },
      { no: 'P7', label: '[Pendidikan] Jumlah guru yang belum mengikuti summer school', type: 'number' },
      { no: 'P8', label: '[Pendidikan] Jumlah KPA', type: 'number' },
      { no: 'P9', label: '[Pendidikan] Jumlah baptisan', type: 'number' }
    ]
  }
];

let aktifUser = null;
let sedangMenyimpan = false;

/* ============================================================
   Pembantu tampilan: memakai Notif (notif.js) jika tersedia,
   dan otomatis kembali ke alert/confirm bawaan jika belum dimuat.
   ============================================================ */
function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

const UI = {
  sukses(judul, teks) {
    if (window.Notif) return Notif.success(judul, teks);
    alert(teks);
  },
  gagal(judul, teks) {
    if (window.Notif) return Notif.error(judul, teks);
    alert(teks);
  },
  async tanya(opsi) {
    if (window.Notif) return Notif.confirm(opsi);
    return confirm(opsi.text || opsi.title || 'Lanjutkan?');
  }
};

async function kirimKeAppsScript(payload) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return await res.json();
}

async function inisialisasiDashboard() {
  const rawUser = localStorage.getItem('dsku_user');
  if (!rawUser) {
    window.location.href = 'login.html';
    return;
  }

  try {
    aktifUser = JSON.parse(rawUser);
  } catch (e) {
    localStorage.removeItem('dsku_user');
    window.location.href = 'login.html';
    return;
  }

  if (!aktifUser || !aktifUser.email) {
    window.location.href = 'login.html';
    return;
  }

  const labelEl = document.getElementById('pengisi-label');
  if (labelEl) {
    labelEl.textContent = `Pengisi: ${aktifUser.nama || aktifUser.email} (${aktifUser.email})`;
  }

  const tahunEl = document.getElementById('tahun');
  const statTahunEl = document.getElementById('stat-tahun');
  if (tahunEl && statTahunEl) {
    statTahunEl.textContent = tahunEl.value || '2026';
  }

  isiIdentitasOtomatis();

  bangunTabDepartemen();
  await muatRiwayat();
}

/* Mengisi jemaat dan distrik dari akun yang login (hanya jika kolomnya masih kosong). */
function isiIdentitasOtomatis() {
  const jemaatEl = document.getElementById('jemaat');
  const distrikEl = document.getElementById('distrik');
  if (aktifUser && aktifUser.jemaat && jemaatEl && !jemaatEl.value) {
    jemaatEl.value = aktifUser.jemaat;
  }
  if (aktifUser && aktifUser.distrik && distrikEl && !distrikEl.value) {
    distrikEl.value = aktifUser.distrik;
  }
}

function bangunTabDepartemen() {
  const navEl = document.getElementById('dept-nav');
  const panelsEl = document.getElementById('dept-panels');
  if (!navEl || !panelsEl) return;

  navEl.innerHTML = '';
  panelsEl.innerHTML = '';

  DATA_DEPARTEMEN.forEach((dept, index) => {
    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.className = `dept-tab ${index === 0 ? 'active' : ''}`;
    tabBtn.textContent = dept.judul;
    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('.dept-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.dept-panel').forEach(p => p.classList.remove('active'));
      tabBtn.classList.add('active');
      document.getElementById(`panel-${dept.id}`).classList.add('active');
    });
    navEl.appendChild(tabBtn);

    const panel = document.createElement('div');
    panel.id = `panel-${dept.id}`;
    panel.className = `dept-panel ${index === 0 ? 'active' : ''}`;

    const rowsHtml = dept.items.map(item => {
      const inputName = `${dept.id}__${item.no}`;
      let fieldHtml = '';

      if (item.type === 'select') {
        const opts = (item.options || []).map(o => `<option value="${o}">${o}</option>`).join('');
        fieldHtml = `<select class="item-input" name="${inputName}"><option value="">-- Pilih --</option>${opts}</select>`;
      } else if (item.type === 'text') {
        fieldHtml = `<input class="item-input" type="text" name="${inputName}" placeholder="Isi keterangan..." />`;
      } else {
        fieldHtml = `<input class="item-input" type="number" min="0" name="${inputName}" placeholder="0" />`;
      }

      return `
        <div class="row-item">
          <span class="row-no">${item.no}.</span>
          <span>${item.label}</span>
          ${fieldHtml}
        </div>
      `;
    }).join('');

    panel.innerHTML = `<h3 class="dept-heading">${dept.judul}</h3>${rowsHtml}`;
    panelsEl.appendChild(panel);
  });
}

const formLaporan = document.getElementById('form-laporan-triwulan');
if (formLaporan) {
  formLaporan.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!aktifUser) return;
    if (sedangMenyimpan) return; /* cegah klik ganda saat data masih dikirim */

    const dataDepartemen = {};
    DATA_DEPARTEMEN.forEach(dept => {
      dataDepartemen[dept.id] = {};
      dept.items.forEach(item => {
        const el = document.querySelector(`[name="${dept.id}__${item.no}"]`);
        if (el && el.value !== '') {
          dataDepartemen[dept.id][item.no] = {
            label: item.label,
            nilai: el.value
          };
        }
      });
    });

    const payload = {
      action: 'simpan_laporan',
      email_pengisi: aktifUser.email,
      nama_pendeta: document.getElementById('nama_pendeta').value.trim(),
      distrik: document.getElementById('distrik').value.trim(),
      jemaat: document.getElementById('jemaat').value.trim(),
      triwulan: document.getElementById('triwulan').value,
      tahun: parseInt(document.getElementById('tahun').value, 10),
      data_departemen: dataDepartemen
    };

    sedangMenyimpan = true;
    try {
      const result = await kirimKeAppsScript(payload);
      if (result.status !== 'success') {
        UI.gagal('Gagal Menyimpan Laporan', result.message || 'Terjadi kesalahan pada server.');
        return;
      }

      UI.sukses('Laporan Berhasil Disimpan', 'Laporan Triwulan Jemaat sudah tersimpan di Google Sheets.');
      e.target.reset();
      document.getElementById('tahun').value = '2026';
      document.getElementById('stat-tahun').textContent = '2026';
      isiIdentitasOtomatis(); /* jemaat dan distrik terisi kembali setelah form direset */
      await muatRiwayat();
    } catch (err) {
      UI.gagal('Koneksi Gagal', 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda lalu coba lagi.\n(' + err.message + ')');
    } finally {
      sedangMenyimpan = false;
    }
  });
}

async function muatRiwayat() {
  const tbody = document.getElementById('riwayat-tbody');
  if (!tbody || !aktifUser) return;

  try {
    const result = await kirimKeAppsScript({ action: 'riwayat', email: aktifUser.email });
    if (result.status !== 'success') {
      tbody.innerHTML = `<tr><td colspan="7">Gagal memuat riwayat: ${escapeHtml(result.message || 'Error')}</td></tr>`;
      return;
    }

    const list = result.data || [];
    const statTotal = document.getElementById('stat-total-laporan');
    if (statTotal) statTotal.textContent = String(list.length);

    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7">Belum ada laporan triwulan tersimpan.</td></tr>';
      return;
    }

    tbody.innerHTML = list.map((item, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${escapeHtml(item.jemaat || '-')}</td>
        <td>${escapeHtml(item.distrik || '-')}</td>
        <td>${escapeHtml(item.nama_pendeta || '-')}</td>
        <td>${escapeHtml(item.triwulan || '-')} (${escapeHtml(item.tahun || '-')})</td>
        <td>${item.tanggal ? new Date(item.tanggal).toLocaleDateString('id-ID') : '-'}</td>
        <td>${item.row ? `<button type="button" class="btn-delete" onclick="hapusLaporan(${Number(item.row)})">Hapus</button>` : 'Tersimpan'}</td>
      </tr>
    `).join('');
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="7">Gagal memuat riwayat: ${escapeHtml(err.message)}</td></tr>`;
  }
}

async function hapusLaporan(row) {
  const yakin = await UI.tanya({
    title: 'Hapus laporan ini?',
    text: 'Laporan triwulan akan dihapus permanen dari Google Sheets dan tidak bisa dikembalikan.',
    ok: 'Ya, hapus',
    cancel: 'Batal',
    danger: true
  });
  if (!yakin) return;

  try {
    const result = await kirimKeAppsScript({ action: 'hapus_laporan', row });
    if (result.status === 'success') {
      await muatRiwayat();
      UI.sukses('Laporan Dihapus', 'Laporan triwulan berhasil dihapus dari Google Sheets.');
    } else {
      UI.gagal('Gagal Menghapus Laporan', result.message || 'Terjadi kesalahan pada server.');
    }
  } catch (err) {
    UI.gagal('Koneksi Gagal', 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda lalu coba lagi.\n(' + err.message + ')');
  }
}

async function keluarAkun() {
  const yakin = await UI.tanya({
    title: 'Keluar dari akun?',
    text: 'Anda akan keluar dari dashboard dan perlu masuk kembali.',
    ok: 'Ya, keluar',
    cancel: 'Batal'
  });
  if (!yakin) return;
  try {
    localStorage.removeItem('dsku_user');
    localStorage.removeItem('dsku_aktivitas_terakhir');
  } catch (e) {}
  window.location.href = 'login.html';
}

const inputTahun = document.getElementById('tahun');
if (inputTahun) {
  inputTahun.addEventListener('input', (e) => {
    const statTahun = document.getElementById('stat-tahun');
    if (statTahun) statTahun.textContent = e.target.value || '2026';
  });
}

// Jalankan inisialisasi hanya pada halaman yang memiliki elemen dashboard
if (document.getElementById('form-laporan-triwulan')) {
  inisialisasiDashboard();
}

/* ============================================================
   AUTO LOGOUT: keluar paksa jika tidak ada aktivitas
   ============================================================ */
(function () {
  if (!document.getElementById('form-laporan-triwulan')) return;

  var BATAS_IDLE_MS = 15 * 60 * 1000;   // 15 menit tanpa aktivitas -> keluar
  var PERINGATAN_MS = 60 * 1000;        // peringatan muncul 60 detik sebelum keluar
  var KUNCI_AKTIVITAS = 'dsku_aktivitas_terakhir';
  var IKON_JAM = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

  var peringatanEl = null;
  var teksHitungEl = null;
  var sedangKeluar = false;
  var terakhirCatat = 0;

  function ke_login() {
    window.location.href = 'login.html';
  }

  function ambilAktivitas() {
    var v = parseInt(localStorage.getItem(KUNCI_AKTIVITAS), 10);
    return isNaN(v) ? Date.now() : v;
  }

  function catatAktivitas() {
    if (peringatanEl || sedangKeluar) return; /* saat peringatan tampil, hanya tombol yang boleh memperpanjang sesi */
    var now = Date.now();
    if (now - terakhirCatat < 1000) return;   /* batasi tulis ke storage 1x per detik */
    terakhirCatat = now;
    try { localStorage.setItem(KUNCI_AKTIVITAS, String(now)); } catch (e) {}
  }

  /* Pembuat modal kecil, memakai gaya dari notif.js */
  function buatModal(opsi) {
    var ov = document.createElement('div');
    ov.className = 'ntf-ov';
    var md = document.createElement('div');
    md.className = 'ntf-md';
    md.setAttribute('role', 'alertdialog');
    md.setAttribute('aria-modal', 'true');

    var ic = document.createElement('div');
    ic.className = 'ntf-ic ' + opsi.type;
    ic.innerHTML = IKON_JAM;
    md.appendChild(ic);

    var h = document.createElement('h3');
    h.className = 'ntf-tt';
    h.textContent = opsi.title;
    md.appendChild(h);

    var p = document.createElement('p');
    p.className = 'ntf-tx';
    p.textContent = opsi.text;
    md.appendChild(p);

    var ac = document.createElement('div');
    ac.className = 'ntf-ac';
    opsi.tombol.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ntf-bt ' + t.kelas;
      b.textContent = t.label;
      b.addEventListener('click', t.aksi);
      ac.appendChild(b);
    });
    md.appendChild(ac);
    ov.appendChild(md);
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('show'); });

    var tombolUtama = ac.querySelector('.ok');
    if (tombolUtama) tombolUtama.focus();
    return { overlay: ov, teks: p };
  }

  function tutupPeringatan() {
    if (peringatanEl) {
      peringatanEl.remove();
      peringatanEl = null;
      teksHitungEl = null;
    }
  }

  function lanjutkanSesi() {
    tutupPeringatan();
    terakhirCatat = 0;
    catatAktivitas();
  }

  function keluarSekarang() {
    try { localStorage.removeItem('dsku_user'); localStorage.removeItem(KUNCI_AKTIVITAS); } catch (e) {}
    ke_login();
  }

  function tampilPeringatan() {
    if (peringatanEl || sedangKeluar) return;
    if (!window.Notif) {
      /* notif.js tidak termuat: tetap jalan tanpa dialog, akan keluar otomatis saat batas tercapai */
      return;
    }
    var m = buatModal({
      type: 'warning',
      title: 'Sesi Akan Berakhir',
      text: '',
      tombol: [
        { label: 'Keluar Sekarang', kelas: 'cancel', aksi: keluarSekarang },
        { label: 'Tetap Masuk', kelas: 'ok', aksi: lanjutkanSesi }
      ]
    });
    peringatanEl = m.overlay;
    teksHitungEl = m.teks;
  }

  function paksaKeluar() {
    if (sedangKeluar) return;
    sedangKeluar = true;
    tutupPeringatan();
    try {
      localStorage.removeItem('dsku_user');
      localStorage.removeItem(KUNCI_AKTIVITAS);
      sessionStorage.setItem('dsku_sesi_berakhir', '1');
    } catch (e) {}

    if (!window.Notif) { alert('Sesi Anda berakhir karena tidak ada aktivitas. Silakan masuk kembali.'); ke_login(); return; }

    buatModal({
      type: 'error',
      title: 'Sesi Berakhir',
      text: 'Anda otomatis keluar karena terlalu lama tidak ada aktivitas. Demi keamanan data, silakan masuk kembali.',
      tombol: [{ label: 'Masuk Kembali', kelas: 'ok', aksi: ke_login }]
    });
    setTimeout(ke_login, 15000); /* jika tidak diklik, tetap diarahkan ke login */
  }

  function periksa() {
    if (sedangKeluar) return;

    /* sudah keluar dari tab lain */
    if (!localStorage.getItem('dsku_user')) { ke_login(); return; }

    var idle = Date.now() - ambilAktivitas();

    if (idle >= BATAS_IDLE_MS) {
      paksaKeluar();
    } else if (idle >= BATAS_IDLE_MS - PERINGATAN_MS) {
      tampilPeringatan();
      if (teksHitungEl) {
        var sisa = Math.max(0, Math.ceil((BATAS_IDLE_MS - idle) / 1000));
        teksHitungEl.textContent = 'Tidak ada aktivitas terdeteksi. Anda akan keluar otomatis dalam ' + sisa + ' detik.';
      }
    } else if (peringatanEl) {
      tutupPeringatan(); /* tab lain sudah aktif kembali */
    }
  }

  ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'click', 'input', 'change'].forEach(function (ev) {
    document.addEventListener(ev, catatAktivitas, { passive: true, capture: true });
  });

  /* saat tab kembali dibuka (misal setelah komputer tidur), langsung cek ulang */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') periksa();
  });

  /* mulai hitung dari saat halaman dibuka, kecuali sudah ada catatan sebelumnya */
  if (!localStorage.getItem(KUNCI_AKTIVITAS)) {
    try { localStorage.setItem(KUNCI_AKTIVITAS, String(Date.now())); } catch (e) {}
  }
  setInterval(periksa, 1000);
  periksa();
})();