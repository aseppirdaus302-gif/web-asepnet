/**
 * NetConek - RT/RW Net Website
 * JavaScript utama untuk semua fungsionalitas
 * VERSI TERBARU - Dengan fitur redirect WhatsApp
 */
// ==================== WAIT UNTIL DOM FULLY LOADED ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - Initializing all functions');
    
    // Inisialisasi semua fungsi dengan pengecekan elemen
    initNavbar();
    initActiveNav();
    initFaqToggle();
    initScrollToTop();
    initSmoothScroll();
    initPaymentDeepLink();
    initFormValidation();
    initAutoFillPaket();
    initContactForm();
    initPilihPaket();
    initScrollAnimation();
    
    // Global notification function
    window.showNotification = showNotification;
});

// ==================== NAVIGASI MOBILE - FIXED ====================
function initNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (!hamburger || !navMenu) {
        console.log('Navbar elements not found');
        return;
    }
    
    console.log('Navbar initialized');
    
    // Toggle menu saat hamburger diklik
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        console.log('Hamburger clicked - Menu active:', navMenu.classList.contains('active'));
    });
    
    // Close menu saat link diklik
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu saat klik di luar
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Reset menu saat resize window
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ==================== ACTIVE NAVIGATION - FIXED ====================
function initActiveNav() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    if (!navLinks.length) return;
    
    // Dapatkan nama file halaman saat ini
    let currentPage = window.location.pathname.split('/').pop();
    
    // Default ke index.html jika path kosong
    if (!currentPage || currentPage === '') {
        currentPage = 'index.html';
    }
    
    console.log('Current page:', currentPage);
    
    // Hapus semua class active terlebih dahulu
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Tambahkan class active ke link yang sesuai
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        // Cocokkan dengan current page
        if (href === currentPage) {
            link.classList.add('active');
            console.log('Active link set:', href);
        }
        
        // Special case untuk index
        if (currentPage === 'index.html' && href === 'index.html') {
            link.classList.add('active');
        }
    });
}

// ==================== FAQ TOGGLE - FIXED ====================
function initFaqToggle() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (!faqItems.length) {
        console.log('No FAQ items found');
        return;
    }
    
    console.log('FAQ initialized -', faqItems.length, 'items');
    
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            // Hapus event listener lama dengan clone
            const newQuestion = question.cloneNode(true);
            question.parentNode.replaceChild(newQuestion, question);
            
            // Tambah event listener baru
            newQuestion.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Tutup FAQ lain yang terbuka
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle FAQ yang diklik
                item.classList.toggle('active');
                console.log('FAQ toggled:', index);
            });
        }
    });
}

// ==================== SCROLL TO TOP - FIXED ====================
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollTop');
    
    if (!scrollBtn) {
        console.log('Scroll button not found');
        return;
    }
    
    console.log('Scroll to top initialized');
    
    // Cek posisi scroll
    function checkScrollPosition() {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    }
    
    // Event listener scroll
    window.addEventListener('scroll', checkScrollPosition);
    
    // Click event
    scrollBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Cek posisi awal
    checkScrollPosition();
}

// ==================== SMOOTH SCROLL - FIXED ====================
function initSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    if (!anchors.length) return;
    
    anchors.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== PAYMENT DEEP LINK - FIXED ====================
function initPaymentDeepLink() {
    const paymentButtons = document.querySelectorAll('.btn-payment');
    
    if (!paymentButtons.length) {
        console.log('No payment buttons found');
        return;
    }
    
    console.log('Payment deep link initialized');
    
    paymentButtons.forEach((button, index) => {
        // Hapus event listener lama
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        // Tambah event listener baru
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const paymentCard = this.closest('.payment-card');
            
            if (!paymentCard) {
                console.log('Payment card not found');
                return;
            }
            
            const deeplink = paymentCard.dataset.deeplink;
            const metode = paymentCard.dataset.metode;
            const metodeName = metode ? metode.toUpperCase() : 'Pembayaran';
            
            console.log('Payment clicked:', metode, deeplink);
            
            // Deteksi device mobile
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            if (isMobile && deeplink) {
                // Coba buka aplikasi dengan deep link
                const iframe = document.createElement('iframe');
                iframe.style.display = 'none';
                iframe.src = deeplink;
                document.body.appendChild(iframe);
                
                // Notifikasi
                showNotification(`Membuka ${metodeName}...`, 'info');
                
                // Fallback jika aplikasi tidak terinstall
                setTimeout(function() {
                    if (iframe.parentNode) {
                        document.body.removeChild(iframe);
                    }
                    showNotification(`${metodeName} tidak ditemukan. Silakan lakukan transfer manual.`, 'error');
                }, 2000);
            } else if (!isMobile) {
                showNotification('Silakan akses dari perangkat mobile untuk membuka aplikasi.', 'info');
                
                // Tampilkan informasi rekening
                const rekeningElement = paymentCard.querySelector('p');
                if (rekeningElement && rekeningElement.textContent.includes('No. Rek')) {
                    showNotification(rekeningElement.textContent, 'info');
                }
            } else {
                showNotification('Link pembayaran tidak tersedia', 'error');
            }
        });
    });
}

// ==================== FORM VALIDATION - FIXED & ENHANCED ====================
function initFormValidation() {
    const formDaftar = document.getElementById('formDaftar');
    
    if (!formDaftar) {
        console.log('Registration form not found');
        return;
    }
    
    console.log('Form validation initialized');
    
    // Set default tanggal min untuk input date
    const tanggalInput = document.getElementById('tanggal');
    if (tanggalInput) {
        const today = new Date().toISOString().split('T')[0];
        tanggalInput.setAttribute('min', today);
        console.log('Date min set to:', today);
    }
    
    // Auto-fill dari URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const paketParam = urlParams.get('paket');
    
    if (paketParam) {
        const paketSelect = document.getElementById('paket');
        if (paketSelect) {
            const paketValue = paketParam.toLowerCase();
            
            // Cari option yang sesuai
            for (let i = 0; i < paketSelect.options.length; i++) {
                const option = paketSelect.options[i];
                if (option.value === paketValue) {
                    paketSelect.value = paketValue;
                    showNotification(`Paket ${paketParam.charAt(0).toUpperCase() + paketParam.slice(1)} telah dipilih`, 'success');
                    console.log('Auto-filled package:', paketParam);
                    break;
                }
            }
        }
    }
    
    // Submit handler
    formDaftar.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Form submitted - validating...');
        
        let isValid = true;
        
        // Reset semua error
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        
        // Validasi Nama
        const nama = document.getElementById('nama');
        if (nama) {
            const namaValue = nama.value.trim();
            if (!namaValue) {
                showFieldError(nama, 'Nama lengkap harus diisi');
                isValid = false;
            } else if (namaValue.length < 3) {
                showFieldError(nama, 'Nama minimal 3 karakter');
                isValid = false;
            } else {
                clearFieldError(nama);
            }
        }
        
        // Validasi Email
        const email = document.getElementById('email');
        if (email) {
            const emailValue = email.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailValue) {
                showFieldError(email, 'Email harus diisi');
                isValid = false;
            } else if (!emailRegex.test(emailValue)) {
                showFieldError(email, 'Format email tidak valid');
                isValid = false;
            } else {
                clearFieldError(email);
            }
        }
        
        // Validasi Telepon
        const telepon = document.getElementById('telepon');
        if (telepon) {
            const teleponValue = telepon.value.trim();
            const phoneDigits = teleponValue.replace(/[^0-9]/g, '');
            
            if (!teleponValue) {
                showFieldError(telepon, 'Nomor telepon harus diisi');
                isValid = false;
            } else if (phoneDigits.length < 10 || phoneDigits.length > 13) {
                showFieldError(telepon, 'Nomor telepon harus 10-13 digit');
                isValid = false;
            } else {
                clearFieldError(telepon);
            }
        }
        
        // Validasi Alamat
        const alamat = document.getElementById('alamat');
        if (alamat) {
            const alamatValue = alamat.value.trim();
            if (!alamatValue) {
                showFieldError(alamat, 'Alamat harus diisi');
                isValid = false;
            } else if (alamatValue.length < 10) {
                showFieldError(alamat, 'Alamat terlalu pendek');
                isValid = false;
            } else {
                clearFieldError(alamat);
            }
        }
        
        // Validasi RT
        const rt = document.getElementById('rt');
        if (rt) {
            const rtValue = rt.value.trim();
            if (!rtValue) {
                showFieldError(rt, 'RT harus diisi');
                isValid = false;
            } else if (!/^\d+$/.test(rtValue) || rtValue.length > 3) {
                showFieldError(rt, 'RT harus angka (max 3 digit)');
                isValid = false;
            } else {
                clearFieldError(rt);
            }
        }
        
        // Validasi RW
        const rw = document.getElementById('rw');
        if (rw) {
            const rwValue = rw.value.trim();
            if (!rwValue) {
                showFieldError(rw, 'RW harus diisi');
                isValid = false;
            } else if (!/^\d+$/.test(rwValue) || rwValue.length > 3) {
                showFieldError(rw, 'RW harus angka (max 3 digit)');
                isValid = false;
            } else {
                clearFieldError(rw);
            }
        }
        
        // Validasi Paket
        const paket = document.getElementById('paket');
        if (paket) {
            if (!paket.value) {
                showFieldError(paket, 'Pilih paket internet');
                isValid = false;
            } else {
                clearFieldError(paket);
            }
        }
        
        // Validasi Periode
        const periode = document.getElementById('periode');
        if (periode) {
            if (!periode.value) {
                showFieldError(periode, 'Pilih periode langganan');
                isValid = false;
            } else {
                clearFieldError(periode);
            }
        }
        
        // Validasi Tanggal
        const tanggal = document.getElementById('tanggal');
        if (tanggal) {
            if (!tanggal.value) {
                showFieldError(tanggal, 'Pilih tanggal instalasi');
                isValid = false;
            } else {
                const selectedDate = new Date(tanggal.value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (selectedDate < today) {
                    showFieldError(tanggal, 'Tanggal tidak boleh sebelum hari ini');
                    isValid = false;
                } else {
                    clearFieldError(tanggal);
                }
            }
        }
        
        // Validasi Persetujuan
        const persetujuan = document.getElementById('persetujuan');
        if (persetujuan && !persetujuan.checked) {
            showNotification('Anda harus menyetujui Syarat & Ketentuan', 'error');
            isValid = false;
        }
        
        // Jika validasi sukses
        if (isValid) {
            console.log('Form validation PASSED');
            
            // Kirim ke WhatsApp
            sendToWhatsApp();
            
            // Tampilkan notifikasi
            showNotification('Mengalihkan ke WhatsApp...', 'success');
            
        } else {
            console.log('Form validation FAILED');
            showNotification('Mohon periksa kembali form Anda', 'error');
            
            // Scroll ke error pertama
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
}

// ==================== SEND TO WHATSAPP - NEW FUNCTION ====================
function sendToWhatsApp() {
    // Ambil semua nilai form
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const telepon = document.getElementById('telepon').value.trim();
    const alamat = document.getElementById('alamat').value.trim();
    const rt = document.getElementById('rt').value.trim();
    const rw = document.getElementById('rw').value.trim();
    const paketSelect = document.getElementById('paket');
    const paket = paketSelect.options[paketSelect.selectedIndex].text;
    const periodeSelect = document.getElementById('periode');
    const periode = periodeSelect.options[periodeSelect.selectedIndex].text;
    const tanggal = document.getElementById('tanggal').value;
    
    // Format tanggal ke format Indonesia
    const tanggalFormatted = formatDateToIndonesian(tanggal);
    
    // Buat pesan WhatsApp
    const message = `*PENDAFTARAN BARU - ASEPNET*
    
*Data Diri:*
• Nama: ${nama}
• Email: ${email}
• No. Telepon: ${telepon}

*Alamat:*
• Alamat Lengkap: ${alamat}
• RT/RW: ${rt}/${rw}

*Detail Layanan:*
• Paket: ${paket}
• Periode: ${periode}
• Tanggal Instalasi: ${tanggalFormatted}

Mohon segera diproses. Terima kasih.`;
    
    // Nomor WhatsApp tujuan (ganti dengan nomor admin NetConek)
    const phoneNumber = '6285782580079'; // GANTI DENGAN NOMOR WA ADMIN
    
    // Encode pesan untuk URL
    const encodedMessage = encodeURIComponent(message);
    
    // Buat URL WhatsApp
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Redirect ke WhatsApp
    window.location.href = whatsappUrl;
}

// ==================== FORMAT DATE TO INDONESIAN - NEW FUNCTION ====================
function formatDateToIndonesian(dateString) {
    const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    const date = new Date(dateString);
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day} ${month} ${year}`;
}

// Helper function untuk validasi form
function showFieldError(input, message) {
    const errorId = `error${input.id.charAt(0).toUpperCase() + input.id.slice(1)}`;
    const errorDiv = document.getElementById(errorId);
    
    if (errorDiv) {
        errorDiv.textContent = message;
    }
    
    input.classList.add('error');
    console.log('Field error:', input.id, message);
}

function clearFieldError(input) {
    const errorId = `error${input.id.charAt(0).toUpperCase() + input.id.slice(1)}`;
    const errorDiv = document.getElementById(errorId);
    
    if (errorDiv) {
        errorDiv.textContent = '';
    }
    
    input.classList.remove('error');
}

// ==================== AUTO FILL PAKET - FIXED ====================
function initAutoFillPaket() {
    // Fungsi global untuk pilih paket
    window.pilihPaket = function(paket) {
        console.log('Pilih paket called:', paket);
        
        const paketParam = paket.toLowerCase();
        window.location.href = `daftar.html?paket=${paketParam}`;
    };
}

// ==================== PILIH PAKET BUTTON - FIXED ====================
function initPilihPaket() {
    const pilihPaketButtons = document.querySelectorAll('.pilih-paket');
    
    if (!pilihPaketButtons.length) {
        console.log('No package selection buttons found');
        return;
    }
    
    console.log('Package buttons initialized');
    
    pilihPaketButtons.forEach((button, index) => {
        // Hapus event listener lama
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        // Tambah event listener baru
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            const paket = this.dataset.paket;
            console.log('Package selected:', paket);
            
            if (paket) {
                const paketParam = paket.toLowerCase();
                window.location.href = `daftar.html?paket=${paketParam}`;
            }
        });
    });
}

// ==================== CONTACT FORM - FIXED ====================
// ==================== CONTACT FORM WITH EMAIL REDIRECT ====================
function initContactForm() {
    const formKontak = document.getElementById('formKontak');
    
    if (!formKontak) {
        console.log('Contact form not found');
        return;
    }
    
    console.log('Contact form initialized with email redirect');
    
    // Hapus event listener lama dengan clone node
    const newForm = formKontak.cloneNode(true);
    formKontak.parentNode.replaceChild(newForm, formKontak);
    
    // Tambah event listener baru
    newForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Contact form submitted - redirecting to email');
        
        // Validasi form
        if (!validateContactForm()) {
            showNotification('Mohon lengkapi semua field yang wajib diisi dengan benar', 'error');
            return;
        }
        
        // Ambil nilai form
        const nama = document.getElementById('nama_kontak').value.trim();
        const email = document.getElementById('email_kontak').value.trim();
        const telepon = document.getElementById('telepon_kontak').value.trim();
        const subjek = document.getElementById('subjek').value.trim();
        const pesan = document.getElementById('pesan').value.trim();
        
        // Format pesan untuk email
        const bodyEmail = formatEmailBody(nama, email, telepon, pesan);
        
        // Buat mailto link
        const mailtoLink = `mailto:aseopirdaus@gmail.com?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(bodyEmail)}`;
        
        // Redirect ke email client
        window.location.href = mailtoLink;
        
        // Tampilkan notifikasi
        showNotification('Membuka aplikasi email...', 'success');
        
        // Simpan ke localStorage sebagai backup
        saveMessageToLocalStorage({nama, email, telepon, subjek, pesan});
        
        // Reset form setelah 2 detik
        setTimeout(() => {
            newForm.reset();
        }, 2000);
    });
}

// Validasi form kontak
function validateContactForm() {
    const nama = document.getElementById('nama_kontak');
    const email = document.getElementById('email_kontak');
    const subjek = document.getElementById('subjek');
    const pesan = document.getElementById('pesan');
    
    let isValid = true;
    
    // Reset error class
    [nama, email, subjek, pesan].forEach(field => {
        if (field) field.classList.remove('error');
    });
    
    // Validasi nama
    if (!nama.value.trim()) {
        showFieldError(nama, 'Nama harus diisi');
        isValid = false;
    } else if (nama.value.trim().length < 3) {
        showFieldError(nama, 'Nama minimal 3 karakter');
        isValid = false;
    }
    
    // Validasi email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showFieldError(email, 'Email harus diisi');
        isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
        showFieldError(email, 'Format email tidak valid');
        isValid = false;
    }
    
    // Validasi subjek
    if (!subjek.value.trim()) {
        showFieldError(subjek, 'Subjek harus diisi');
        isValid = false;
    } else if (subjek.value.trim().length < 3) {
        showFieldError(subjek, 'Subjek minimal 3 karakter');
        isValid = false;
    }
    
    // Validasi pesan
    if (!pesan.value.trim()) {
        showFieldError(pesan, 'Pesan harus diisi');
        isValid = false;
    } else if (pesan.value.trim().length < 10) {
        showFieldError(pesan, 'Pesan minimal 10 karakter');
        isValid = false;
    }
    
    return isValid;
}

// Helper untuk menampilkan error pada field
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Cari atau buat elemen error message
    let errorDiv = field.parentNode.querySelector('.field-error');
    if (!errorDiv) {
        errorDiv = document.createElement('small');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.8rem';
        errorDiv.style.marginTop = '5px';
        errorDiv.style.display = 'block';
        field.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
    
    // Hapus error message setelah 3 detik
    setTimeout(() => {
        if (errorDiv && errorDiv.parentNode) {
            errorDiv.remove();
        }
        field.classList.remove('error');
    }, 3000);
}

// Format body email
function formatEmailBody(nama, email, telepon, pesan) {
    const date = new Date();
    const tanggal = date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    return `
================================
PESAN
================================

Waktu Pengiriman: ${tanggal}

DATA PENGIRIM:
• Nama Lengkap: ${nama}
• Email: ${email}
• Nomor Telepon: ${telepon || '(tidak diisi)'}

ISI PESAN:
${pesan}

================================
    `.trim();
}

// Simpan ke localStorage sebagai cadangan
function saveMessageToLocalStorage(data) {
    try {
        let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.push({
            ...data,
            timestamp: new Date().toISOString()
        });
        
        // Batasi hanya 50 pesan terakhir
        if (messages.length > 50) {
            messages = messages.slice(-50);
        }
        
        localStorage.setItem('contactMessages', JSON.stringify(messages));
        console.log('Message saved to localStorage');
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
    }
}

// Fungsi untuk membuka WhatsApp langsung (alternatif)
window.openWhatsApp = function() {
    const nama = document.getElementById('nama_kontak')?.value.trim() || 'Tidak diisi';
    const pesan = document.getElementById('pesan')?.value.trim() || 'Tidak diisi';
    
    const message = `Halo ASEPNET, saya ${nama} ingin bertanya:\n\n${pesan}`;
    const waUrl = `https://wa.me/6285782580079?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
};

// Hapus fungsi initContactForm yang lama dan ganti dengan yang baru ini
// Pastikan di bagian DOMContentLoaded, panggil fungsi ini

// ==================== NOTIFICATION SYSTEM - FIXED ====================
function showNotification(message, type = 'success') {
    console.log('Notification:', type, message);
    
    // Hapus notifikasi lama
    const oldNotifications = document.querySelectorAll('.notification');
    oldNotifications.forEach(notif => notif.remove());
    
    // Buat container jika belum ada
    let notificationContainer = document.querySelector('.notification-container');
    
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        notificationContainer.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            z-index: 9999;
        `;
        document.body.appendChild(notificationContainer);
    }
    
    // Warna berdasarkan tipe
    let color;
    switch(type) {
        case 'success':
            color = '#10b981';
            break;
        case 'error':
            color = '#ef4444';
            break;
        case 'warning':
            color = '#f59e0b';
            break;
        default:
            color = '#3b82f6';
    }
    
    // Buat notifikasi baru
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        background: white;
        border-left: 4px solid ${color};
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
        padding: 16px 20px;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 300px;
        max-width: 400px;
        animation: slideInNotification 0.3s ease;
        position: relative;
    `;
    
    // Icon
    const icon = document.createElement('i');
    icon.className = `fas ${
        type === 'success' ? 'fa-check-circle' :
        type === 'error' ? 'fa-exclamation-circle' :
        type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'
    }`;
    icon.style.cssText = `
        font-size: 1.5rem;
        color: ${color};
    `;
    
    // Message
    const msg = document.createElement('span');
    msg.style.cssText = `
        flex: 1;
        color: #1e293b;
        font-size: 0.95rem;
        line-height: 1.5;
    `;
    msg.textContent = message;
    
    // Close button
    const closeBtn = document.createElement('i');
    closeBtn.className = 'fas fa-times';
    closeBtn.style.cssText = `
        cursor: pointer;
        opacity: 0.7;
        transition: opacity 0.3s;
        color: #64748b;
        font-size: 1.1rem;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.opacity = '1';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.opacity = '0.7';
    });
    
    closeBtn.addEventListener('click', function() {
        notification.remove();
    });
    
    // Susun elemen
    notification.appendChild(icon);
    notification.appendChild(msg);
    notification.appendChild(closeBtn);
    
    // Tambah ke container
    notificationContainer.appendChild(notification);
    
    // Auto remove setelah 5 detik
    setTimeout(function() {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutNotification 0.3s ease';
            setTimeout(function() {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Tambah CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInNotification {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutNotification {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== SCROLL ANIMATION - FIXED ====================
function initScrollAnimation() {
    const animatedElements = document.querySelectorAll(
        '.layanan-card, .paket-card, .testimoni-card, .keunggulan-item, .misi-item, .statistik-item'
    );
    
    if (!animatedElements.length) {
        console.log('No elements for scroll animation');
        return;
    }
    
    console.log('Scroll animation initialized for', animatedElements.length, 'elements');
    
    // Set initial style
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    function checkScroll() {
        animatedElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Cek apakah elemen masuk viewport
            if (rect.top < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Check on scroll
    window.addEventListener('scroll', checkScroll);
    
    // Check on load
    setTimeout(checkScroll, 200);
}

// ==================== UTILITY FUNCTIONS ====================
// Format Rupiah
window.formatRupiah = function(angka) {
    if (!angka) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(angka);
};

// Get URL parameter
window.getUrlParameter = function(name) {
    name = name.replace(/[[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
};

// Detect mobile device
window.isMobileDevice = function() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// Debug function
window.debugWebsite = function() {
    console.log('=== WEBSITE DEBUG INFO ===');
    console.log('URL:', window.location.href);
    console.log('Device:', navigator.userAgent);
    console.log('Mobile:', window.isMobileDevice());
    console.log('Navbar elements:', {
        hamburger: !!document.getElementById('hamburger'),
        navMenu: !!document.getElementById('navMenu')
    });
    console.log('Page:', window.location.pathname.split('/').pop() || 'index.html');
    console.log('==========================');
};

// Jalankan debug di console
setTimeout(() => {
    window.debugWebsite();
}, 500);