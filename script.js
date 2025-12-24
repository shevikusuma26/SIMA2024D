// === LOGIN CHECK ===
// Di bagian dropdown menu, tambahkan link ke task.html
// Update ini sudah dilakukan di file task.html di atas
function checkLogin() {
    const currentPage = window.location.pathname.split('/').pop();
    
    // Skip login check for login page and emergency login
    if (currentPage === 'login.html' || currentPage === 'emergency_login.html') {
        return;
    }
    
    // Check if user is logged in
    if (localStorage.getItem('userLoggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }
}

// Panggil checkLogin ketika halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    checkLogin();
    
    // ... kode yang sudah ada
});

// === DATA DUMMY FALLBACK (Jika API gagal) ===

// Jadwal Kuliah Fallback
const jadwalData = [
  { hari: 'Senin', jam: '07:00-08:40', matakuliah: 'Basis Data Lanjut', dosen: 'Asmunin', ruang: 'K20104' },
  { hari: 'Senin', jam: '08:40-10:20', matakuliah: 'Praktikum Basis Data Lanjut', dosen: 'Asmunin', ruang: 'K20104' },
  { hari: 'Senin', jam: '14:40-16:20', matakuliah: 'Pemrograman Berorientasi Objek', dosen: 'Binti Kholifah', ruang: 'K20103' },
  { hari: 'Senin', jam: '16:20-18:00', matakuliah: 'Praktikum Pemrograman Berorientasi Objek', dosen: 'Binti Kholifah', ruang: 'K20103' },
  { hari: 'Selasa', jam: '14:40-16:20', matakuliah: 'Pemrograman Game', dosen: 'Dodik Arwin Dermawan', ruang: 'Lab Komputer' },
  { hari: 'Selasa', jam: '16:20-18:00', matakuliah: 'Praktikum Pemrograman Game', dosen: 'Dodik Arwin Dermawan', ruang: 'Lab Komputer' },
  { hari: 'Rabu', jam: '13:00-15:30', matakuliah: 'Kecerdasan Buatan', dosen: 'Salamun Rohman Nudin', ruang: 'K20103' },
  { hari: 'Kamis', jam: '07:00-08:40', matakuliah: 'Analisis dan Disain Perangkat Lunak', dosen: 'M. Adamu Islam Mashuri', ruang: 'K20104' },
  { hari: 'Kamis', jam: '08:40-09:30', matakuliah: 'Praktikum ADPL', dosen: 'M. Adamu Islam Mashuri', ruang: 'K20104' },
  { hari: 'Kamis', jam: '10:20-12:00', matakuliah: 'Pemrograman Web', dosen: 'Faris Abdi El Hakim', ruang: 'K20105' },
  { hari: 'Kamis', jam: '13:00-14:40', matakuliah: 'Praktikum Pemrograman Web', dosen: 'Faris Abdi El Hakim', ruang: 'K20105' },
  { hari: 'Jumat', jam: '08:40-10:20', matakuliah: 'Kewarganegaraan', dosen: 'Muhammad Ilyas Marzuki', ruang: 'Virtual' }
];

// Anggota Kelas Fallback
const anggotaKelas = [
  { nama: 'Muhammad Ikbar Nur Irsyad', nim: '24091397105' },
  { nama: 'Muhammad Ibnu Tsalits', nim: '24091397106' },
  { nama: 'Shevi Kusuma Wardani', nim: '24091397107' },
  { nama: 'Janatul Fitri', nim: '24091397108' },
  { nama: 'Nuria Fatih Annisa', nim: '24091397109' },
  { nama: 'Fikro Nabila', nim: '24091397110' },
  { nama: 'Sindy Febriana', nim: '24091397112' },
  { nama: 'Septiana Dwi Lestari', nim: '24091397113' },
  { nama: 'Risqon Abdy Pratama', nim: '24091397115' },
  { nama: 'Fitrya Chalifatus Zahro', nim: '24091397117' },
  { nama: 'Agnesia Hega Putri', nim: '24091397118' },
  { nama: 'Zaldi Putra Pradani', nim: '24091397119' },
  { nama: 'El Syifa Sawitri', nim: '24091397120' },
  { nama: 'Tesalonika Agri Uli Elisabeth Hutajulu', nim: '24091397122' },
  { nama: 'Anggun Amaylia Abdillah', nim: '24091397123' },
  { nama: 'Anatoly Aquila Katimin', nim: '24091397125' },
  { nama: 'Allen Deviana Ayu', nim: '24091397126' },
  { nama: 'Nur Isma Ulaiyah', nim: '24091397127' },
  { nama: 'Alida Nayla Faizah', nim: '24091397128' },
  { nama: 'Firman Ardiansyah', nim: '24091397129' },
  { nama: 'Naufal Ihsan Awari', nim: '24091397131' },
  { nama: 'Pramudya Danish Ersyandi', nim: '24091397134' },
  { nama: 'Muhammad Musonnif Aminuddin', nim: '24091397135' },
  { nama: 'Alifah Nurul Fitriyani', nim: '24091397136' },
  { nama: 'Syafira Aulia Hidayat', nim: '24091397137' },
  { nama: 'Aditya Nur Firmansyah', nim:'24091397138'}
];

// Pengumuman Fallback
const pengumumanData = [
  '📢 UTS dimulai tanggal 13 Oktober 2025!',
  '📚 Pengumpulan tugas besar Pemrograman Web maksimal 18 Oktober.',
  '📆 Kuliah Kamis 16 Oktober ditiadakan.',
  '🎓 Seminar kelas diadakan 25 Oktober di Gedung K02.01.03.',
  '🆕 Deadline Ujian Akhir: 15 Desember 2025.'
];

const galeriData = [
  { src: 'gambar1.jpg', alt: 'Mata Kuliah PJOK di Lidah Wetan', fallback: 'https://via.placeholder.com/300x200?text=Kegiatan+1' },
  { src: 'gambar2.jpg', alt: 'Bajang MI 24 di Fakultas Vokasi', fallback: 'https://via.placeholder.com/300x200?text=Kegiatan+2' },
  { src: 'gambar3.jpg', alt: 'Bukber Semester 2 di Jl. Tunjungan', fallback: 'https://via.placeholder.com/300x200?text=Kegiatan+3' },
  { src: 'gambar4.jpg', alt: 'Mata Kuliah PJOK di Ketintang', fallback: 'https://via.placeholder.com/300x200?text=Kegiatan+4' },
  { src: 'gambar5.jpg', alt: 'Supporteran di Lidah Wetan', fallback: 'https://via.placeholder.com/300x200?text=Kegiatan+5' },
  { src: 'gambar6.jpg', alt: 'UAS Semester 2 di Fakultas Vokasi', fallback: 'https://via.placeholder.com/300x200?text=Kegiatan+6' },
];

// === FUNGSI API INTEGRATION ===

// Fungsi untuk mengambil jadwal dari API
async function loadJadwalFromAPI() {
    try {
        const response = await fetch('http://localhost:5000/api/jadwal');
        if (!response.ok) throw new Error('Network response was not ok');
        const jadwalData = await response.json();
        window.currentJadwalData = jadwalData;
        renderJadwalFromAPI(jadwalData);
    } catch (error) {
        console.error('Error loading jadwal from API:', error);
        // Fallback ke data static jika API gagal
        console.log('Using fallback jadwal data');
        tampilkanJadwal();
    }
}

// Fungsi render jadwal dari API
function renderJadwalFromAPI(data) {
    const tbody = document.querySelector('#tabel-jadwal tbody');
    if (!tbody) return;

    const searchTerm = (document.getElementById('search-jadwal')?.value || '').toLowerCase();
    const selectedHari = document.getElementById('filter-hari')?.value || '';

    const filteredJadwal = data.filter(({ hari, mata_kuliah, dosen }) => 
        (!selectedHari || hari === selectedHari) &&
        (!searchTerm || 
         mata_kuliah.toLowerCase().includes(searchTerm) || 
         dosen.toLowerCase().includes(searchTerm))
    );

    tbody.innerHTML = filteredJadwal.map((item, index) => `
        <tr class="jadwal-row fade-in" style="animation-delay: ${index * 0.1}s">
            <td class="hari-cell">${item.hari}</td>
            <td class="jam-cell">${item.jam}</td>
            <td class="matkul-cell">${item.mata_kuliah}</td>
            <td class="dosen-cell">${item.dosen}</td>
            <td class="ruang-cell">${item.ruang}</td>
        </tr>
    `).join('');

    // Update total MK
    const totalMK = document.getElementById('total-mk');
    if (totalMK) {
        totalMK.textContent = filteredJadwal.length;
        totalMK.classList.add('update-glow');
        setTimeout(() => totalMK.classList.remove('update-glow'), 500);
    }
}

// Fungsi untuk mengambil anggota dari API
async function loadAnggotaFromAPI() {
    try {
        const response = await fetch('http://localhost:5000/api/anggota');
        if (!response.ok) throw new Error('Network response was not ok');
        const anggotaData = await response.json();
        window.currentAnggotaData = anggotaData;
        renderAnggotaFromAPI(anggotaData);
    } catch (error) {
        console.error('Error loading anggota from API:', error);
        // Fallback ke data static
        console.log('Using fallback anggota data');
        tampilkanAnggotaKelas();
    }
}

function renderAnggotaFromAPI(data) {
    const grid = document.getElementById('members-grid');
    if (!grid) return;

    const searchTerm = (document.getElementById('search-anggota')?.value || '').toLowerCase();
    
    const filteredAnggota = data.filter(({ nama, nim }) => 
        !searchTerm || nama.toLowerCase().includes(searchTerm) || nim.includes(searchTerm)
    );

    const renderData = filteredAnggota.map(({ nama, nim }) => {
        const words = nama.split(' ');
        const avatar = (words[0][0] + (words[1] ? words[1][0] : words[0][1])).toUpperCase();
        return { nama, nim, avatar };
    });

    grid.innerHTML = renderData.map(({ nama, nim, avatar }, index) => `
        <div class="member-card fade-in" style="animation-delay: ${index * 0.15}s">
            <div class="member-avatar">${avatar}</div>
            <h4>${nama}</h4>
            <p>NIM: ${nim}</p>
        </div>
    `).join('');

    const totalAnggota = document.getElementById('total-anggota');
    if (totalAnggota) {
        totalAnggota.textContent = filteredAnggota.length;
        totalAnggota.classList.add('update-glow');
        setTimeout(() => totalAnggota.classList.remove('update-glow'), 500);
    }
}

// Fungsi untuk mengambil pengumuman dari API
async function loadPengumumanFromAPI() {
    try {
        const response = await fetch('api/pengumuman.php');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const result = await response.json();
        
        if (result.success) {
            renderPengumumanFromAPI(result.data);
        } else {
            throw new Error(result.message || 'Failed to load announcements');
        }
    } catch (error) {
        console.error('Error loading pengumuman from API:', error);
        // Fallback ke data static
        console.log('Using fallback pengumuman data');
        tampilkanPengumuman();
    }
}

// Fungsi render pengumuman dari API
function renderPengumumanFromAPI(data) {
    const container = document.getElementById('announcements');
    if (!container) return;

    if (data.length === 0) {
        container.innerHTML = '<p class="no-data">Tidak ada pengumuman saat ini.</p>';
        return;
    }

    container.innerHTML = data.map((p, i) => `
        <div class="announcement fade-in" style="animation-delay: ${i * 0.1}s">
            <div class="announcement-header">
                <h3>${p.judul}</h3>
                <span class="announcement-date">${formatDate(p.tanggal)}</span>
            </div>
            <p>${p.isi}</p>
            ${p.created_at ? `<small>Diposting: ${formatDateTime(p.created_at)}</small>` : ''}
        </div>
    `).join('');
}

// Format tanggal
function formatDate(dateString) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function formatDateTime(dateTimeString) {
    return new Date(dateTimeString).toLocaleString('id-ID');
}

// Pengumuman Fallback
function tampilkanPengumuman() {
    const container = document.getElementById('announcements');
    if (!container) return;

    container.innerHTML = pengumumanData.map((p, i) => `
        <div class="announcement fade-in" style="animation-delay: ${i * 0.2}s">
            <div class="announcement-header">
                <h3>${p.split(' ')[0] === '📢' ? p.substring(2) : p}</h3>
                <span class="announcement-date">${getRandomDate()}</span>
            </div>
            <p>${p.split(' ')[0] === '📢' ? p.substring(2) : p}</p>
        </div>
    `).join('');
}

// Helper untuk tanggal random (fallback)
function getRandomDate() {
    const dates = [
        '1 Oktober 2024',
        '5 Oktober 2024', 
        '15 Oktober 2024',
        '20 Oktober 2024',
        '25 November 2024'
    ];
    return dates[Math.floor(Math.random() * dates.length)];
}

// Fungsi untuk kirim pesan kontak ke API dengan fallback
async function submitPesanKontak(formData) {
    try {
        const response = await fetch('http://localhost:5000/api/kontak', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('Error sending message to API:', error);
        // Return success false agar fallback dijalankan
        return { 
            success: false, 
            message: 'Tidak dapat terhubung ke server. Pesan disimpan secara lokal.' 
        };
    }
}
// Fungsi untuk menampilkan toast notification
function showToast(message, type = 'info') {
    // Cek jika toast container sudah ada
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            max-width: 300px;
        `;
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 12px 20px;
        margin-bottom: 10px;
        border-radius: 4px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;

    toastContainer.appendChild(toast);

    // Hapus toast setelah 3 detik
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Tambahkan CSS untuk animasi toast
const toastStyles = `
@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
@keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}
`;
// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = toastStyles;
document.head.appendChild(styleSheet);
// === FUNGSI FALLBACK (Jika API tidak tersedia) ===
// Jadwal Fallback
function tampilkanJadwal() {
    const tbody = document.querySelector('#tabel-jadwal tbody');
    if (!tbody) return;

    const searchTerm = (document.getElementById('search-jadwal')?.value || '').toLowerCase();
    const selectedHari = document.getElementById('filter-hari')?.value || '';

    const filteredJadwal = jadwalData.filter(({ hari, matakuliah, dosen }) => 
        (!selectedHari || hari === selectedHari) &&
        (!searchTerm || matakuliah.toLowerCase().includes(searchTerm) || dosen.toLowerCase().includes(searchTerm))
    );

    tbody.innerHTML = filteredJadwal.map((item, index) => `
        <tr class="jadwal-row fade-in" style="animation-delay: ${index * 0.1}s">
            <td class="hari-cell">${item.hari}</td>
            <td class="jam-cell">${item.jam}</td>
            <td class="matkul-cell">${item.matakuliah}</td>
            <td class="dosen-cell">${item.dosen}</td>
            <td class="ruang-cell">${item.ruang}</td>
        </tr>
    `).join('');

    const totalMK = document.getElementById('total-mk');
    if (totalMK) {
        totalMK.textContent = filteredJadwal.length;
        totalMK.classList.add('update-glow');
        setTimeout(() => totalMK.classList.remove('update-glow'), 500);
    }
}

// Anggota Fallback
function tampilkanAnggotaKelas() {
    const grid = document.getElementById('members-grid');
    if (!grid) return;

    const searchTerm = (document.getElementById('search-anggota')?.value || '').toLowerCase();
    const filteredAnggota = anggotaKelas.filter(({ nama, nim }) => 
        !searchTerm || nama.toLowerCase().includes(searchTerm) || nim.includes(searchTerm)
    );

    const renderData = filteredAnggota.map(({ nama, nim }) => {
        const words = nama.split(' ');
        const avatar = (words[0][0] + (words[1] ? words[1][0] : words[0][1])).toUpperCase();
        return { nama, nim, avatar };
    });

    grid.innerHTML = renderData.map(({ nama, nim, avatar }, index) => `
        <div class="member-card fade-in" style="animation-delay: ${index * 0.15}s">
            <div class="member-avatar">${avatar}</div>
            <h4>${nama}</h4>
            <p>NIM: ${nim}</p>
        </div>
    `).join('');

    const totalAnggota = document.getElementById('total-anggota');
    if (totalAnggota) {
        totalAnggota.textContent = filteredAnggota.length;
        totalAnggota.classList.add('update-glow');
        setTimeout(() => totalAnggota.classList.remove('update-glow'), 500);
    }
}

// Pengumuman Fallback
function tampilkanPengumuman() {
    const container = document.getElementById('announcements');
    if (!container) return;

    container.innerHTML = pengumumanData.map((p, i) => `
        <div class="announcement fade-in" style="animation-delay: ${i * 0.2}s">${p}</div>
    `).join('');
}

// === FUNGSI UMUM ===

// Utility Debounce untuk Search Smooth
function debounce(func, delay) {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// Ekspor Jadwal CSV
function exportJadwal() {
    try {
        const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const filename = `Jadwal_Kelas_2024D_${timestamp}.csv`;
        
        let csvContent = 'Jadwal Kuliah Kelas 2024D - Prodi Manajemen Informatika UNESA\n';
        csvContent += 'Hari,Jam,Mata Kuliah,Dosen,Ruang\n';
        
        // Gunakan data dari API atau fallback
        const dataToExport = window.currentJadwalData || jadwalData;
        
        dataToExport.forEach((item) => {
            const hari = item.hari || item.hari;
            const jam = item.jam || item.jam;
            const matkul = item.mata_kuliah || item.matakuliah;
            const dosen = item.dosen || item.dosen;
            const ruang = item.ruang || item.ruang;
            
            csvContent += `"${hari.replace(/"/g, '""')}","${jam.replace(/"/g, '""')}","${matkul.replace(/"/g, '""')}","${dosen.replace(/"/g, '""')}","${ruang.replace(/"/g, '""')}"\n`;
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        if (typeof showToast === 'function') {
            showToast(`Jadwal berhasil diekspor sebagai ${filename}. Cek folder Downloads Anda.`, 'success');
        } else {
            alert(`Jadwal berhasil diekspor sebagai ${filename}.`);
        }
    } catch (error) {
        console.warn('Ekspor CSV gagal:', error);
        if (typeof showToast === 'function') {
            showToast('Ekspor gagal. Coba lagi atau periksa browser permissions.', 'error');
        } else {
            alert('Ekspor gagal. Silakan coba lagi.');
        }
    }
}

// Fungsi Render Galeri
function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.innerHTML = galeriData.map(({ src, alt, fallback }, index) => {
        return `
        <div class="gallery-item fade-in" style="animation-delay: ${index * 0.2}s" onclick="openLightbox('${src}', '${alt}', '${fallback}')">
            <img src="${src}" alt="${alt}" class="gallery-img" 
                 onerror="this.src='${fallback}'; this.classList.add('fallback-img'); console.warn('Gambar ${alt} tidak ditemukan di assets. Menggunakan fallback placeholder.');"
                 loading="lazy">
            <div class="gallery-overlay">${alt}</div>
        </div>
        `;
    }).join('');

    // Lightbox functionality
    window.openLightbox = (originalSrc, alt, fallback) => {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox-modal fade-in';
        lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="${originalSrc || fallback}" alt="${alt}" class="lightbox-img">
            <button class="lightbox-close" onclick="closeLightbox()">&times;</button>
            <button class="lightbox-prev" onclick="prevGalleryImage()">&#8249;</button>
            <button class="lightbox-next" onclick="nextGalleryImage()">&#8250;</button>
            <span class="lightbox-caption">${alt}</span>
        </div>
        `;
        lightbox.onclick = (e) => e.target === lightbox && closeLightbox();
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        let lightboxInterval = setInterval(nextGalleryImage, 3000);
        lightbox.onmouseenter = () => clearInterval(lightboxInterval);
        lightbox.onmouseleave = () => lightboxInterval = setInterval(nextGalleryImage, 3000);
    };

    window.closeLightbox = () => {
        const lightbox = document.querySelector('.lightbox-modal');
        if (lightbox) {
            lightbox.classList.add('fade-out');
            clearInterval(window.lightboxInterval);
            setTimeout(() => {
                lightbox.remove();
                document.body.style.overflow = 'auto';
            }, 300);
        }
    };

    let currentGalleryIndex = 0;
    window.nextGalleryImage = () => {
        currentGalleryIndex = (currentGalleryIndex + 1) % galeriData.length;
        const lightboxImg = document.querySelector('.lightbox-img');
        const lightboxCaption = document.querySelector('.lightbox-caption');
        const { src, alt, fallback } = galeriData[currentGalleryIndex];
        lightboxImg.src = src;
        lightboxImg.onerror = () => lightboxImg.src = fallback;
        lightboxCaption.textContent = alt;
        lightboxImg.classList.add('zoom-transition');
        setTimeout(() => lightboxImg.classList.remove('zoom-transition'), 300);
    };

    window.prevGalleryImage = () => {
        currentGalleryIndex = (currentGalleryIndex - 1 + galeriData.length) % galeriData.length;
        const lightboxImg = document.querySelector('.lightbox-img');
        const lightboxCaption = document.querySelector('.lightbox-caption');
        const { src, alt, fallback } = galeriData[currentGalleryIndex];
        lightboxImg.src = src;
        lightboxImg.onerror = () => lightboxImg.src = fallback;
        lightboxCaption.textContent = alt;
        lightboxImg.classList.add('zoom-transition');
        setTimeout(() => lightboxImg.classList.remove('zoom-transition'), 300);
    };

    // Keyboard Support
    document.addEventListener('keydown', (e) => {
        if (document.querySelector('.lightbox-modal')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextGalleryImage();
            if (e.key === 'ArrowLeft') prevGalleryImage();
        }
    });
}

// Chat Functions
let messages = [];

function loadMessages() {
    try {
        messages = JSON.parse(localStorage.getItem('chatMessages')) || [];
    } catch {
        messages = [];
    }
}

function renderMessages() {
    const chatBox = document.getElementById('chat-messages');
    if (!chatBox) return;

    chatBox.innerHTML = messages.map((msg, i) => `
        <div class="chat-message fade-in" style="animation-delay: ${i * 0.1}s;">${msg}</div>
    `).join('');

    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('chat-text');
    if (!input) return;

    const text = input.value.trim();
    if (!text) return;

    messages.push(text);
    localStorage.setItem('chatMessages', JSON.stringify(messages));
    input.value = '';
    renderMessages();
}

// Mode Gelap
function toggleMode() {
    document.body.classList.toggle('dark-mode');
    document.body.classList.add('flash');
    setTimeout(() => document.body.classList.remove('flash'), 400);
    
    // Simpan preferensi mode
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

// Fungsi untuk handle form kontak
async function validateAndSubmitForm(e) {
    e.preventDefault();
    const nama = document.getElementById('nama')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const pesan = document.getElementById('pesan')?.value.trim();

    // Validasi
    if (!nama) {
        alert('Nama tidak boleh kosong!');
        return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Email harus dalam format yang valid (contoh: example@email.com)!');
        return;
    }
    if (pesan.length < 10) {
        alert('Pesan minimal 10 karakter!');
        return;
    }

    // Kirim ke PHP API
    try {
        const result = await submitContactToPHP({ nama, email, pesan });
        
        if (result.success) {
            showContactSuccess(nama);
            e.target.reset();
        } else {
            // Fallback ke localStorage jika PHP API gagal
            console.warn('PHP API gagal, menggunakan fallback localStorage');
            saveContactMessage({ nama, email, pesan });
            showContactSuccess(nama);
            e.target.reset();
        }
    } catch (error) {
        console.error('Error sending message:', error);
        // Fallback ke localStorage
        saveContactMessage({ nama, email, pesan });
        showContactSuccess(nama);
        e.target.reset();
    }
}

// Kirim pesan kontak ke PHP API
async function submitContactToPHP(formData) {
    try {
        const response = await fetch('api/contact.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'sendContact',
                nama: formData.nama,
                email: formData.email,
                pesan: formData.pesan
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('Error sending message to PHP API:', error);
        throw error;
    }
}

// Fallback: Simpan pesan ke localStorage
function saveContactMessage(messageData) {
    try {
        const storedMessages = JSON.parse(localStorage.getItem('contactMessages')) || [];
        const newMessage = {
            ...messageData,
            id: Date.now(),
            tanggal: new Date().toLocaleString('id-ID'),
            status: 'baru'
        };
        
        storedMessages.unshift(newMessage);
        localStorage.setItem('contactMessages', JSON.stringify(storedMessages));
        
        console.log('Pesan disimpan di localStorage:', newMessage);
        return true;
    } catch (error) {
        console.error('Gagal menyimpan pesan ke localStorage:', error);
        return false;
    }
}

// Fallback: Simpan pesan ke localStorage
function saveMessageToLocalStorage(messageData) {
    try {
        const storedMessages = JSON.parse(localStorage.getItem('contactMessages')) || [];
        storedMessages.push({
            ...messageData,
            timestamp: new Date().toISOString(),
            id: Date.now()
        });
        localStorage.setItem('contactMessages', JSON.stringify(storedMessages));
        console.log('Pesan disimpan di localStorage:', messageData);
    } catch (error) {
        console.error('Gagal menyimpan pesan ke localStorage:', error);
    }
}

// Tampilkan pesan sukses
function showContactSuccess(nama) {
    alert(`✅ Terima kasih, ${nama}! Pesan Anda telah berhasil dikirim.`);
    
    // Opsional: Tampilkan notifikasi yang lebih modern
    if (typeof showToast === 'function') {
        showToast(`Pesan dari ${nama} berhasil dikirim!`, 'success');
    }
}
// Fungsi Animasi Counter Statistik
function initCounterStats() {
    const stats = {
        mk: { el: document.getElementById('stat-mk'), target: 12 },
        anggota: { el: document.getElementById('stat-anggota'), target: 26 },
        pengumuman: { el: document.getElementById('stat-pengumuman'), target: 5 }
    };

    Object.values(stats).forEach(stat => {
        if (stat.el) {
            let current = 0;
            const increment = stat.target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= stat.target) {
                    current = stat.target;
                    clearInterval(timer);
                }
                stat.el.textContent = Math.floor(current);
            }, 20);
        }
    });
}

// Fungsi Scroll Animation
function initScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Staggered Entry Stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = `${index * 0.2}s`;
            entry.target.classList.add('fade-in');
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Fungsi untuk menampilkan info user yang modern
function displayUserInfo() {
    const userName = localStorage.getItem('userName');
    const userNIM = localStorage.getItem('userNIM');
    
    if (userName && userNIM) {
        console.log(`User logged in: ${userName} (${userNIM})`);
        
        // Buat avatar dari inisial nama
        const getInitials = (name) => {
            const words = name.split(' ');
            return (words[0][0] + (words[1] ? words[1][0] : words[0][1])).toUpperCase();
        };
        
        const userInfoElement = document.createElement('div');
        userInfoElement.className = 'user-info-dropdown';
        userInfoElement.innerHTML = `
            <div class="user-info">
                <div class="user-avatar">${getInitials(userName)}</div>
                <div class="user-details">
                    <div class="user-name">${userName.split(' ')[0]}</div>
                    <div class="user-nim">${userNIM}</div>
                </div>
                <div class="user-status"></div>
            </div>
            <div class="user-dropdown-menu">
                <div class="user-dropdown-item">
                    <i>👤</i>
                    <span>${userName}</span>
                </div>
                <div class="user-dropdown-item">
                    <i>🎓</i>
                    <span>${userNIM}</span>
                </div>
                <div class="user-dropdown-divider"></div>
                <a href="profile.html" class="user-dropdown-item">
                    <i>⚙️</i>
                    <span>Edit Profil</span>
                </a>
                <div class="user-dropdown-divider"></div>
                <a href="#" class="user-dropdown-item" onclick="logout()">
                    <i>🚪</i>
                    <span>Logout</span>
                </a>
            </div>
        `;
        
        // Tambahkan ke header
        const header = document.querySelector('header .header-content');
        if (header) {
            // Hapus user info lama jika ada
            const oldUserInfo = header.querySelector('.user-info-dropdown');
            if (oldUserInfo) {
                oldUserInfo.remove();
            }
            header.appendChild(userInfoElement);
        }
    }
}

// Fungsi logout
function logout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        localStorage.removeItem('userLoggedIn');
        localStorage.removeItem('userNIM');
        localStorage.removeItem('userName');
        window.location.href = 'login.html';
    }
}

// Fungsi untuk update user info real-time
function updateUserInfo() {
    const userName = localStorage.getItem('userName');
    const userElements = document.querySelectorAll('.user-name, .user-details .user-name');
    
    userElements.forEach(element => {
        if (userName) {
            element.textContent = userName.split(' ')[0];
        }
    });
}

// Panggil fungsi di DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    displayUserInfo();
    updateUserInfo();
    
    // Auto-update user info setiap 5 detik (optional)
    setInterval(updateUserInfo, 5000);
});
// Fungsi untuk compact header behavior
function initCompactHeader() {
    let lastScrollY = window.scrollY;
    const header = document.querySelector('header');
    const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 60;

    // Hide header on scroll down, show on scroll up
    window.addEventListener('scroll', () => {
        if (window.innerWidth > 768) { // Only on desktop
            if (window.scrollY > lastScrollY && window.scrollY > headerHeight) {
                // Scroll down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scroll up
                header.style.transform = 'translateY(0)';
            }
            lastScrollY = window.scrollY;
        }
    });

    // Add shadow when scrolled
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'var(--shadow)';
        }
    });
}

// Panggil di DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    initCompactHeader();
    // ... fungsi lainnya
});
// === INISIALISASI ===
document.addEventListener('DOMContentLoaded', () => {
    // Load data dari API atau fallback
    if (document.getElementById('tabel-jadwal')) {
        loadJadwalFromAPI();
        
        // Event listeners untuk jadwal
        const searchInputJadwal = document.getElementById('search-jadwal');
        const filterHari = document.getElementById('filter-hari');
        
        if (searchInputJadwal) {
            searchInputJadwal.addEventListener('input', debounce(() => {
                // Gunakan API data jika tersedia, fallback jika tidak
                if (window.currentJadwalData) {
                    renderJadwalFromAPI(window.currentJadwalData);
                } else {
                    tampilkanJadwal();
                }
            }, 300));
        }
        
        if (filterHari) {
            filterHari.addEventListener('change', () => {
                if (window.currentJadwalData) {
                    renderJadwalFromAPI(window.currentJadwalData);
                } else {
                    tampilkanJadwal();
                }
            });
        }
    }
    
    if (document.getElementById('members-grid')) {
        loadAnggotaFromAPI();
        
        // Event listener untuk anggota
        const searchInputAnggota = document.getElementById('search-anggota');
        if (searchInputAnggota) {
            searchInputAnggota.addEventListener('input', debounce(() => {
                if (window.currentAnggotaData) {
                    renderAnggotaFromAPI(window.currentAnggotaData);
                } else {
                    tampilkanAnggotaKelas();
                }
            }, 300));
        }
    }
    
    if (document.getElementById('announcements')) {
        loadPengumumanFromAPI();
    }
    
    if (document.getElementById('gallery-grid')) {
        renderGallery();
    }
    
    // Chat functionality
    loadMessages();
    renderMessages();
    
    // Event untuk chat
    const chatSendBtn = document.getElementById('chat-send');
    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', sendMessage);
    }
    // Mobile Menu Functionality
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('nav') && !event.target.closest('.menu-toggle')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });

        // Close menu when window is resized to desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }
}

// Update DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    // ... kode yang sudah ada
});
    // Event untuk form kontak
    const formKontak = document.getElementById('form-kontak');
    if (formKontak) {
        formKontak.addEventListener('submit', validateAndSubmitForm);
    }
    
    // Mode toggle
    const modeToggle = document.getElementById('toggle-mode');
    if (modeToggle) {
        modeToggle.addEventListener('click', toggleMode);
    }
    
    // Load saved mode preference
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
        document.body.classList.add('dark-mode');
    }
    
    // Stats animation
    document.querySelectorAll('.stat').forEach(stat => statsObserver.observe(stat));
    
    // Counter stats (hanya di home)
    if (document.getElementById('stat-mk')) {
        initCounterStats();
    }
    
    // Scroll animation
    initScrollAnimation();
    
    // Ekspor button
    const exportBtn = document.querySelector('button[onclick="exportJadwal()"]');
    if (exportBtn && !exportBtn.hasAttribute('data-bound')) {
        exportBtn.addEventListener('click', exportJadwal);
        exportBtn.setAttribute('data-bound', 'true');
    }
});

// Global variables untuk menyimpan data API
window.currentJadwalData = null;
window.currentAnggotaData = null;
// Fungsi untuk menampilkan info user yang modern
function displayUserInfo() {
    const userName = localStorage.getItem('userName');
    const userNIM = localStorage.getItem('userNIM');
    
    if (userName && userNIM) {
        console.log(`User logged in: ${userName} (${userNIM})`);
        
        // Buat avatar dari inisial nama
        const getInitials = (name) => {
            const words = name.split(' ');
            return (words[0][0] + (words[1] ? words[1][0] : words[0][1])).toUpperCase();
        };
        
        const userInfoElement = document.createElement('div');
        userInfoElement.className = 'user-info-dropdown';
        userInfoElement.innerHTML = `
            <div class="user-info">
                <div class="user-avatar">${getInitials(userName)}</div>
                <div class="user-details">
                    <div class="user-name">${userName.split(' ')[0]}</div>
                    <div class="user-nim">${userNIM}</div>
                </div>
                <div class="user-status"></div>
            </div>
            <div class="user-dropdown-menu">
                <div class="user-dropdown-item">
                    <i>👤</i>
                    <span>${userName}</span>
                </div>
                <div class="user-dropdown-item">
                    <i>🎓</i>
                    <span>${userNIM}</span>
                </div>
                <div class="user-dropdown-divider"></div>
                <a href="profile.html" class="user-dropdown-item">
                    <i>⚙️</i>
                    <span>Edit Profil</span>
                </a>
                <div class="user-dropdown-divider"></div>
                <a href="#" class="user-dropdown-item" onclick="logout()">
                    <i>🚪</i>
                    <span>Logout</span>
                </a>
            </div>
        `;
        
        // Tambahkan ke header
        const header = document.querySelector('header .header-content');
        if (header) {
            // Hapus user info lama jika ada
            const oldUserInfo = header.querySelector('.user-info-dropdown');
            if (oldUserInfo) {
                oldUserInfo.remove();
            }
            header.appendChild(userInfoElement);
        }
    }
}

// Fungsi untuk update user info real-time
function updateUserInfo() {
    const userName = localStorage.getItem('userName');
    const userElements = document.querySelectorAll('.user-name, .user-details .user-name');
    
    userElements.forEach(element => {
        if (userName) {
            element.textContent = userName.split(' ')[0];
        }
    });
    
    // Update avatar juga
    const avatarElements = document.querySelectorAll('.user-avatar');
    avatarElements.forEach(avatar => {
        const words = userName.split(' ');
        const initials = (words[0][0] + (words[1] ? words[1][0] : words[0][1])).toUpperCase();
        avatar.textContent = initials;
    });
}
// === AUTHENTICATION FUNCTIONS ===

// Check if user is logged in
function checkAuth() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const currentPage = window.location.pathname.split('/').pop();
    
    // Pages that don't require login
    const publicPages = ['login.html', 'emergency_login.html'];
    
    if (!isLoggedIn && !publicPages.includes(currentPage)) {
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
}

// Get current user with verification
function getCurrentUser() {
    const user = {
        nim: localStorage.getItem('userNIM'),
        name: localStorage.getItem('userName'),
        email: localStorage.getItem('userEmail'),
        role: localStorage.getItem('userRole')
    };
    
    // Verify user data exists
    if (!user.nim || !user.name) {
        console.warn('User data incomplete, redirecting to login');
        logout();
        return null;
    }
    
    return user;
}

// Logout function
function logout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        localStorage.removeItem('userLoggedIn');
        localStorage.removeItem('userNIM');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userRole');
        window.location.href = 'login.html';
    }
}

// Verify session on page load
async function verifySession() {
    const user = getCurrentUser();
    if (!user) return false;
    
    try {
        const response = await fetch('api/auth.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'verify',
                nim: user.nim
            })
        });
        
        const data = await response.json();
        
        if (!data.success) {
            console.warn('Session invalid:', data.message);
            logout();
            return false;
        }
        
        return true;
    } catch (error) {
        console.error('Session verification failed:', error);
        // Allow continuation for offline use
        return true;
    }
}

// Update DOMContentLoaded in script.js
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!checkAuth()) return;
    
    // Verify session (optional - can be commented for performance)
    // verifySession();
    
    // ... existing code ...
    
    // Update user info display with role
    displayUserInfo();
});

// Update displayUserInfo function to show role
function displayUserInfo() {
    const user = getCurrentUser();
    if (!user) return;
    
    console.log(`👤 User: ${user.name} (${user.nim}) - ${user.role}`);
    
    // Update avatar and user info in header
    const getInitials = (name) => {
        const words = name.split(' ');
        return (words[0][0] + (words[1] ? words[1][0] : words[0][1])).toUpperCase();
    };
    
    const userInfoElement = document.createElement('div');
    userInfoElement.className = 'user-info-dropdown';
    userInfoElement.innerHTML = `
        <div class="user-info">
            <div class="user-avatar">${getInitials(user.name)}</div>
            <div class="user-details">
                <div class="user-name">${user.name.split(' ')[0]}</div>
                <div class="user-nim">${user.nim} • ${user.role === 'admin' ? 'Admin' : 'Mahasiswa'}</div>
            </div>
            <div class="user-status"></div>
        </div>
        <div class="user-dropdown-menu">
            <div class="user-dropdown-item">
                <i>👤</i>
                <span>${user.name}</span>
            </div>
            <div class="user-dropdown-item">
                <i>🎓</i>
                <span>${user.nim}</span>
            </div>
            <div class="user-dropdown-item">
                <i>🔑</i>
                <span>${user.role === 'admin' ? 'Administrator' : 'Mahasiswa'}</span>
            </div>
            <div class="user-dropdown-divider"></div>
            <a href="profile.html" class="user-dropdown-item">
                <i>⚙️</i>
                <span>Edit Profil</span>
            </a>
            <div class="user-dropdown-divider"></div>
            <a href="#" class="user-dropdown-item" onclick="logout()">
                <i>🚪</i>
                <span>Logout</span>
            </a>
        </div>
    `;
    
    // Add to header
    const header = document.querySelector('header .header-content');
    if (header) {
        const oldUserInfo = header.querySelector('.user-info-dropdown');
        if (oldUserInfo) oldUserInfo.remove();
        header.appendChild(userInfoElement);
    }
}
// GANTI bagian form handler di DOMContentLoaded:
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== TASK SYSTEM INITIALIZING ===');
    
    // Load tasks pertama kali
    setTimeout(() => {
        loadTasks();
    }, 500);
    
    // Setup form dengan lebih banyak debug
    const taskForm = document.getElementById('task-form');
    console.log('Form element found:', !!taskForm);
    
    if (taskForm) {
        taskForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('📝 Form submitted!');
            
            // Ambil nilai form
            const titleInput = document.getElementById('task-title');
            const descInput = document.getElementById('task-description');
            const deadlineInput = document.getElementById('task-deadline');
            const prioritySelect = document.getElementById('task-priority');
            
            const title = titleInput.value;
            const description = descInput.value;
            const deadline = deadlineInput.value;
            const priority = prioritySelect.value;
            
            console.log('Form values:', {
                title: title,
                description: description,
                deadline: deadline,
                priority: priority
            });
            
            // Validasi
            if (!title || title.trim() === '') {
                showTaskNotification('Judul tugas harus diisi!', 'error');
                titleInput.focus();
                return;
            }
            
            if (!deadline) {
                showTaskNotification('Deadline harus diisi!', 'error');
                deadlineInput.focus();
                return;
            }
            
            // Kirim ke server
            const success = await addTask(title, description, deadline, priority);
            
            if (success) {
                // Reset form
                taskForm.reset();
                
                // Set default deadline ke 7 hari lagi
                const nextWeek = new Date();
                nextWeek.setDate(nextWeek.getDate() + 7);
                deadlineInput.valueAsDate = nextWeek;
                
                console.log('✅ Form reset done');
            }
        });
    } else {
        console.error('❌ ERROR: Form dengan ID "task-form" tidak ditemukan!');
    }
    
    // Setup search dan filter
    const searchInput = document.getElementById('task-search');
    const filterSelect = document.getElementById('task-filter');
    
    if (searchInput) {
        searchInput.addEventListener('input', updateTaskDisplay);
        console.log('Search input listener added');
    }
    
    if (filterSelect) {
        filterSelect.addEventListener('change', updateTaskDisplay);
        console.log('Filter select listener added');
    }
    
    // Set default deadline
    const deadlineInput = document.getElementById('task-deadline');
    if (deadlineInput) {
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        deadlineInput.valueAsDate = nextWeek;
        console.log('Default deadline set:', deadlineInput.value);
    }
    
    // Tambahkan tombol debug
    addDebugButtons();
});

// Fungsi tambah tombol debug
function addDebugButtons() {
    const controls = document.querySelector('.task-controls');
    if (!controls) return;
    
    const debugDiv = document.createElement('div');
    debugDiv.style.marginTop = '10px';
    debugDiv.innerHTML = `
        <button onclick="testAddTask()" style="background: #ff6b6b; color: white; border: none; padding: 8px 12px; border-radius: 4px; margin-right: 5px; cursor: pointer;">
            Test Add Task
        </button>
        <button onclick="testAPI()" style="background: #4ecdc4; color: white; border: none; padding: 8px 12px; border-radius: 4px; margin-right: 5px; cursor: pointer;">
            Test API
        </button>
        <button onclick="location.reload()" style="background: #45b7d1; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer;">
            Refresh
        </button>
    `;
    
    controls.appendChild(debugDiv);
}

// Fungsi test add task
async function testAddTask() {
    console.log('🧪 Testing add task...');
    
    // Data test
    const testData = {
        title: 'TEST TASK ' + new Date().toLocaleTimeString(),
        description: 'Ini adalah task test dari debug button',
        deadline: new Date().toISOString().split('T')[0], // Hari ini
        priority: 'high'
    };
    
    console.log('Test data:', testData);
    
    const success = await addTask(
        testData.title,
        testData.description,
        testData.deadline,
        testData.priority
    );
    
    if (success) {
        console.log('✅ Test task added successfully');
    } else {
        console.log('❌ Test task failed');
    }
}