/* --- JavaScript (Logika Website) --- */

// 1. Ambil element form dan container list
const form = document.getElementById('laporForm');
const containerLaporan = document.getElementById('containerLaporan');
const jumlahLaporan = document.getElementById('jumlahLaporan');

// Modal
const loginModal = document.getElementById('loginModal');
const editModal = document.getElementById('editModal');
const loginForm = document.getElementById('loginForm');
const editForm = document.getElementById('editForm');

// Auth Elements
const btnLogin = document.getElementById('btnLogin');
const userInfo = document.getElementById('user-info');

// 2. Cek apakah ada data di LocalStorage saat halaman dibuka
let laporanData = JSON.parse(localStorage.getItem('dataLaporan')) || [];

// Cek status login
let isAdmin = localStorage.getItem('isAdmin') === 'true';
updateAuthUI();

// Tampilkan data yang ada saat pertama kali load
renderLaporan();

// ==========================================
// FUNGSI AUTENTIKASI
// ==========================================

function updateAuthUI() {
    if (isAdmin) {
        btnLogin.style.display = 'none';
        userInfo.style.display = 'block';
    } else {
        btnLogin.style.display = 'block';
        userInfo.style.display = 'none';
    }
    renderLaporan();
}

function bukaModalLogin() {
    loginModal.style.display = 'block';
}

function tutupModalLogin() {
    loginModal.style.display = 'none';
    loginForm.reset();
}

function logout() {
    isAdmin = false;
    localStorage.removeItem('isAdmin');
    updateAuthUI();
    alert('Anda telah logout.');
}

// Login
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === '123') {
        isAdmin = true;
        localStorage.setItem('isAdmin', 'true');
        updateAuthUI();
        tutupModalLogin();
        loginForm.reset();
        alert('Login berhasil! Sekarang Anda bisa Edit dan Hapus laporan.');
    } else {
        alert('Username atau Password salah!');
    }
});

// ==========================================
// FUNGSI LAPORAN
// ==========================================

// 3. Event Listener saat form disubmit
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value;
    const judul = document.getElementById('judul').value;
    const isi = document.getElementById('isi').value;
    const tanggal = new Date().toLocaleDateString('id-ID', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
    });

    const laporanBaru = {
        id: Date.now(),
        nama: nama,
        judul: judul,
        isi: isi,
        tanggal: tanggal
    };

    laporanData.unshift(laporanBaru);
    localStorage.setItem('dataLaporan', JSON.stringify(laporanData));
    
    renderLaporan();
    form.reset();
    alert('Laporan berhasil dikirim!');
});

// 4. Function untuk menampilkan laporan ke HTML
function renderLaporan() {
    containerLaporan.innerHTML = '';
    jumlahLaporan.innerText = '(' + laporanData.length + ')';

    if (laporanData.length === 0) {
        containerLaporan.innerHTML = '<p style="color: #777; font-style: italic;">Belum ada laporan masuk.</p>';
        return;
    }

    laporanData.forEach(laporan => {
        const card = document.createElement('div');
        card.className = 'laporan-card';
        
        const actionButtons = isAdmin ? 'show' : '';
        
        card.innerHTML = `
            <div class="laporan-header">
                <span class="laporan-title">${laporan.judul}</span>
                <span class="laporan-meta">${laporan.tanggal}</span>
            </div>
            <div class="laporan-body">
                <p><strong>Pelapor:</strong> ${laporan.nama}</p>
                <p>${laporan.isi}</p>
            </div>
            <div class="action-buttons ${actionButtons}">
                <button class="btn-edit" onclick="bukaModalEdit(${laporan.id})">✏️ Edit</button>
                <button class="btn-hapus" onclick="hapusLaporan(${laporan.id})">🗑️ Hapus</button>
            </div>
        `;
        
        containerLaporan.appendChild(card);
    });
}

// Hapus Laporan
function hapusLaporan(id) {
    if(confirm('Apakah Anda yakin ingin menghapus laporan ini?')) {
        laporanData = laporanData.filter(laporan => laporan.id !== id);
        localStorage.setItem('dataLaporan', JSON.stringify(laporanData));
        renderLaporan();
    }
}

// ==========================================
// FUNGSI EDIT
// ==========================================

function bukaModalEdit(id) {
    const laporan = laporanData.find(l => l.id === id);
    
    if (laporan) {
        document.getElementById('editId').value = laporan.id;
        document.getElementById('editNama').value = laporan.nama;
        document.getElementById('editJudul').value = laporan.judul;
        document.getElementById('editIsi').value = laporan.isi;
        
        editModal.style.display = 'block';
    }
}

function tutupModalEdit() {
    editModal.style.display = 'none';
}

editForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('editId').value);
    const index = laporanData.findIndex(l => l.id === id);
    
    if (index !== -1) {
        laporanData[index].nama = document.getElementById('editNama').value;
        laporanData[index].judul = document.getElementById('editJudul').value;
        laporanData[index].isi = document.getElementById('editIsi').value;
        
        localStorage.setItem('dataLaporan', JSON.stringify(laporanData));
        
        tutupModalEdit();
        renderLaporan();
        alert('Laporan berhasil diperbarui!');
    }
});

window.addEventListener('click', function(e) {
    if (e.target === loginModal) {
        tutupModalLogin();
    }
    if (e.target === editModal) {
        tutupModalEdit();
    }
});