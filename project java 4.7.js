// =========================================
// SCRIPT UNTUK MEMUNCULKAN POP-UP BIODATA
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('biodataModal');
    const closeModal = document.getElementById('closeModal');
    const cards = document.querySelectorAll('.card, .siswa-card');

    // Elemen teks di dalam modal
    const mFullName = document.getElementById('m-fullname');
    const mNickname = document.getElementById('m-nickname');
    const mBirthday = document.getElementById('m-birthday');
    const mHobby = document.getElementById('m-hobby');
    const mEskul = document.getElementById('m-eskul');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Mengambil data dari atribut HTML
            mFullName.innerText = card.getAttribute('data-fullname') || 'Belum diisi';
            mNickname.innerText = card.getAttribute('data-nickname') || 'Belum diisi';
            mBirthday.innerText = card.getAttribute('data-birthday') || 'Belum diisi';
            mHobby.innerText = card.getAttribute('data-hobby') || 'Belum diisi';
            mEskul.innerText = card.getAttribute('data-eskul') || 'Belum diisi';

            // Memunculkan modal
            modal.classList.add('active');
        });
    });

    // Menutup modal jika tombol silang (x) diklik
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Menutup modal jika area gelap di luar kotak diklik
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});
// --- SCRIPT TRANSISI MENU HALAMAN (VERSI REVISI) ---
const navLinks = document.querySelectorAll('nav a');

// Daftar ID semua halaman yang kita punya
const pageIds = ['beranda', 'tentang', 'pengurus', 'anggota', 'jadwal'];

function switchPage(targetId) {
    // 1. Sembunyikan SEMUA halaman secara paksa
    pageIds.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            section.classList.remove('active-page');
        }
    });
    
    // 2. Munculkan HANYA halaman yang diklik
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active-page');
    }
    
    // 3. (Opsional) Scroll halus ke atas saat ganti halaman
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Jalankan Beranda pertama kali
switchPage('beranda');

// Pasang fitur klik pada semua tombol menu
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Ambil tujuan link, misalnya #anggota
        const href = link.getAttribute('href');
        
        // Pastikan itu adalah link halaman (dimulai dengan #)
        if (href && href.startsWith('#')) {
            e.preventDefault(); // Cegah layar loncat
            const targetId = href.substring(1); // Hapus tanda #
            switchPage(targetId);
        }
    });
});
// =========================================
// SCRIPT POP-UP FOTO GALERI (LIGHTBOX)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // Berikan jeda sejenak untuk memastikan elemen galeri sudah dimuat
    setTimeout(() => {
        const lightboxModal = document.getElementById('lightboxModal');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const lightboxClose = document.getElementById('lightboxClose');
        const galeriImages = document.querySelectorAll('.galeri-item img');

        if (lightboxModal && galeriImages.length > 0) {
            galeriImages.forEach(img => {
                img.addEventListener('click', () => {
                    lightboxModal.classList.add('active');
                    lightboxImg.src = img.src;
                    
                    // Mengambil teks keterangan di bawah foto (jika ada)
                    const captionText = img.nextElementSibling ? img.nextElementSibling.innerText : '';
                    lightboxCaption.innerText = captionText;
                });
            });

            // Menutup lightbox saat tombol silang (X) diklik
            if (lightboxClose) {
                lightboxClose.addEventListener('click', () => {
                    lightboxModal.classList.remove('active');
                });
            }

            // Menutup lightbox saat area gelap di luar foto diklik
            lightboxModal.addEventListener('click', (e) => {
                if (e.target === lightboxModal) {
                    lightboxModal.classList.remove('active');
                }
            });
        }
    }, 500);
});
// =========================================
// SCRIPT TAMBAHAN: DARK MODE, COUNTDOWN & BUKU TAMU
// =========================================
// =========================================
// SCRIPT TAMBAHAN: TOMBOL DARK/LIGHT MODE
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeBtn.innerText = '☀️ Mode Terang';
            } else {
                themeBtn.innerText = '🌙 Mode Gelap';
            }
        });
    }
});
    // B. Fitur Hitung Mundur (Countdown Timer menuju Tanggal Kelulusan Misal: 1 Juni 2026)
    const targetDate = new Date('June 1, 2026 00:00:00').getTime();
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl) {
        setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance > 0) {
                daysEl.innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
                hoursEl.innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                minutesEl.innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                secondsEl.innerText = Math.floor((distance % (1000 * 60)) / 1000);
            }
        }, 1000);
    }

    // =========================================
// SCRIPT BUKU TAMU PERMANEN (DENGAN LOCALSTORAGE)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const guestbookForm = document.getElementById('guestbookForm');
    const messagesList = document.getElementById('messagesList');

    if (guestbookForm && messagesList) {
        
        // 1. Fungsi untuk memuat pesan yang sudah pernah tersimpan sebelumnya
        function loadMessages() {
            const savedMessages = JSON.parse(localStorage.getItem('class_messages')) || [];
            messagesList.innerHTML = ''; // Bersihkan list dulu
            
            savedMessages.forEach(item => {
                const messageItem = document.createElement('div');
                messageItem.classList.add('message-item');
                messageItem.innerHTML = `<h4>${escapeHtml(item.name)}</h4><p>${escapeHtml(item.message)}</p>`;
                messagesList.appendChild(messageItem);
            });
        }

        // Jalankan saat pertama kali web dibuka
        loadMessages();

        // 2. Saat tombol kirim ditekan
        guestbookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('senderName').value;
            const message = document.getElementById('senderMessage').value;

            // Ambil data lama, lalu masukkan pesan baru ke urutan paling atas
            const savedMessages = JSON.parse(localStorage.getItem('class_messages')) || [];
            const newMessage = { name: name, message: message };
            
            savedMessages.unshift(newMessage); // Taruh di urutan paling atas
            
            // Simpan kembali ke memori permanen browser (localStorage)
            localStorage.setItem('class_messages', JSON.stringify(savedMessages));

            // Muat ulang daftar pesan di layar
            loadMessages();
            
            // Kosongkan form input
            guestbookForm.reset();
        });
    }

    function escapeHtml(text) {
        if (!text) return '';
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
})
// =========================================
// SCRIPT TAMBAHAN: DARK MODE & HAPUS PESAN BUKU TAMU
// =========================================

    // 2. Fitur Hapus Pesan Buku Tamu (Admin & Pengirim)
    const messagesList = document.getElementById('messagesList');
    const adminToggleBtn = document.getElementById('adminToggleBtn');
    
    let isAdmin = false; // Status apakah sedang jadi admin atau bukan

    if (adminToggleBtn) {
        adminToggleBtn.addEventListener('click', () => {
            if (!isAdmin) {
                const password = prompt("Masukkan Password Admin:");
                if (password === "9cbeserta") { // Ganti password admin sesuai keinginanmu di sini
                    isAdmin = true;
                    alert("Mode Admin Aktif! Sekarang kamu bisa menghapus pesan apa saja.");
                    adminToggleBtn.innerText = "🔓 Keluar Mode Admin";
                } else if (password !== null) {
                    alert("Password salah!");
                }
            } else {
                isAdmin = false;
                alert("Mode Admin dimatikan.");
                adminToggleBtn.innerText = "🔐 Mode Admin";
            }
        });
    }

    // Fungsi memperbarui tampilan pesan yang dilengkapi tombol hapus
    const originalLoadMessages = window.loadMessages; // Menyimpan fungsi lama jika ada
    
    function updateMessagesDisplay() {
        const savedMessages = JSON.parse(localStorage.getItem('class_messages')) || [];
        if (!messagesList) return;
        
        messagesList.innerHTML = ''; 
        
        savedMessages.forEach((item, index) => {
            const messageItem = document.createElement('div');
            messageItem.classList.add('message-item');
            
            // Tombol Hapus (Bisa dihapus jika dia admin, atau kita beri PIN/Fitur verifikasi sederhana)
            // Di sini kita berikan akses hapus langsung jika mode admin aktif, 
            // atau siapa saja bisa hapus pesannya sendiri jika mencocokkan nama
            let deleteButtonHTML = `<button class="delete-btn" title="Hapus Pesan" onclick="window.deleteMessage(${index})">&times;</button>`;

            messageItem.innerHTML = `<h4>${escapeHtml(item.name)}</h4><p>${escapeHtml(item.message)}</p>${deleteButtonHTML}`;
            messagesList.appendChild(messageItem);
        });
    }

    // Fungsi global untuk menghapus pesan berdasarkan nomor urut (index)
    window.deleteMessage = function(index) {
        let savedMessages = JSON.parse(localStorage.getItem('class_messages')) || [];
        
        if (isAdmin) {
            // Jika admin, bebas hapus pesan apa saja
            if (confirm("Admin: Yakin ingin menghapus pesan ini?")) {
                savedMessages.splice(index, 1);
                localStorage.setItem('class_messages', JSON.stringify(savedMessages));
                updateMessagesDisplay();
            }
        } else {
            // Jika bukan admin, tanyakan nama pengirim untuk verifikasi keamanan
            const confirmName = prompt("Masukkan nama kamu (sesuai saat mengirim) untuk menghapus pesan ini:");
            if (confirmName && confirmName.trim().toLowerCase() === savedMessages[index].name.trim().toLowerCase()) {
                savedMessages.splice(index, 1);
                localStorage.setItem('class_messages', JSON.stringify(savedMessages));
                updateMessagesDisplay();
            } else if (confirmName !== null) {
                alert("Nama tidak cocok! Kamu hanya bisa menghapus pesan yang kamu kirim sendiri, atau minta bantuan Admin.");
            }
        }
    };

    // Jalankan pembaruan tampilan pesan saat halaman dimuat
    updateMessagesDisplay();

    function escapeHtml(text) {
        if (!text) return '';
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
// =========================================
// SCRIPT TAMBAHAN: FITUR HAPUS PESAN & MODE ADMIN
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const messagesList = document.getElementById('messagesList');
    const adminToggleBtn = document.getElementById('adminToggleBtn');
    
    let isAdmin = false; // Status mode admin (awalnya mati)

    // 1. Logika Tombol Mode Admin di Footer
    if (adminToggleBtn) {
        adminToggleBtn.addEventListener('click', () => {
            if (!isAdmin) {
                const password = prompt("Masukkan Password Admin:");
                if (password === "9cbeserta") { // (Password bisa kamu ganti di sini jika mau)
                    isAdmin = true;
                    alert("Mode Admin Aktif! Sekarang kamu bisa menghapus pesan apa saja.");
                    adminToggleBtn.innerText = "🔓 Keluar Mode Admin";
                } else if (password !== null) {
                    alert("Password salah!");
                }
            } else {
                isAdmin = false;
                alert("Mode Admin dimatikan.");
                adminToggleBtn.innerText = "🔐 Mode Admin";
            }
        });
    }

    // 2. Fungsi Memuat & Menampilkan Pesan Beserta Tombol Hapus (×)
    function updateMessagesDisplay() {
        const savedMessages = JSON.parse(localStorage.getItem('class_messages')) || [];
        if (!messagesList) return;
        
        messagesList.innerHTML = ''; 
        
        savedMessages.forEach((item, index) => {
            const messageItem = document.createElement('div');
            messageItem.classList.add('message-item');
            
            // Membuat tombol hapus (×) di setiap kotak pesan
            let deleteButtonHTML = `<button class="delete-btn" title="Hapus Pesan" onclick="window.deleteMessage(${index})">&times;</button>`;

            messageItem.innerHTML = `<h4>${escapeHtml(item.name)}</h4><p>${escapeHtml(item.message)}</p>${deleteButtonHTML}`;
            messagesList.appendChild(messageItem);
        });
    }

    // 3. Fungsi Global untuk Menghapus Pesan Berdasarkan Urutannya (Index)
    window.deleteMessage = function(index) {
        let savedMessages = JSON.parse(localStorage.getItem('class_messages')) || [];
        
        if (isAdmin) {
            // Jika Mode Admin aktif, langsung hapus tanpa tanya nama
            if (confirm("Admin: Yakin ingin menghapus pesan ini?")) {
                savedMessages.splice(index, 1);
                localStorage.setItem('class_messages', JSON.stringify(savedMessages));
                updateMessagesDisplay();
            }
        } else {
            // Jika bukan admin, verifikasi dengan meminta nama pengirim aslinya
            const confirmName = prompt("Masukkan nama kamu (sesuai saat mengirim pesan) untuk menghapus pesan ini:");
            if (confirmName && confirmName.trim().toLowerCase() === savedMessages[index].name.trim().toLowerCase()) {
                savedMessages.splice(index, 1);
                localStorage.setItem('class_messages', JSON.stringify(savedMessages));
                updateMessagesDisplay();
            } else if (confirmName !== null) {
                alert("Nama tidak cocok! Kamu hanya bisa menghapus pesan yang kamu kirim sendiri, atau gunakan Mode Admin.");
            }
        }
    };

    // Jalankan fungsi tampil pesan saat halaman dimuat
    updateMessagesDisplay();

    function escapeHtml(text) {
        if (!text) return '';
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
});
// =========================================
// SCRIPT TAMBAHAN: DARK MODE & HAPUS PESAN BUKU TAMU
// =========================================
document.addEventListener('DOMContentLoaded', () => {

    // 1. Perbaikan Tombol Dark/Light Mode
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeBtn.innerText = '☀️ Mode Terang';
            } else {
                themeBtn.innerText = '🌙 Mode Gelap';
            }
        });
    }
});