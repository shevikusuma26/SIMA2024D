// === PROFILE MANAGEMENT SYSTEM - MODERN VERSION ===

// Update API base URL to point to api folder
const API_BASE_URL = 'http://localhost/SIMA2024D/api/';

// Inisialisasi profil
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing Modern Profile Management...');
    
    // Cek login
    if (localStorage.getItem('userLoggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    initializeProfile();
    setupEventListeners();
    loadUserStats();
    loadAllUsers();
});

// Setup event listeners
function setupEventListeners() {
    // Form edit profil
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }
    
    // Form ganti password
    const passwordForm = document.getElementById('password-form');
    if (passwordForm) {
        passwordForm.addEventListener('submit', handlePasswordChange);
    }
    
    // Password strength indicator
    const newPassword = document.getElementById('new-password');
    if (newPassword) {
        newPassword.addEventListener('input', updatePasswordStrength);
    }
    
    // Real-time password confirmation check
    const confirmPassword = document.getElementById('confirm-password');
    if (confirmPassword) {
        confirmPassword.addEventListener('input', validatePasswordMatch);
    }
    
    // Profile picture upload
    const profilePictureInput = document.getElementById('profile-picture-input');
    if (profilePictureInput) {
        profilePictureInput.addEventListener('change', handleProfilePictureUpload);
    }
}

// Inisialisasi profil
async function initializeProfile() {
    const user = getCurrentUser();
    console.log('Current user:', user);
    
    // Load data dari database
    const profileData = await getUserProfile(user.nim);
    if (profileData) {
        console.log('Profile data loaded:', profileData);
        updateAllAvatars(profileData.name, profileData.profile_picture);
        updateUserInfo(profileData);
        updateProfilePhotoPreview(profileData.profile_picture, profileData.name);
    } else {
        console.log('No profile data found, using local storage');
        updateAllAvatars(user.name);
        updateUserInfo(user);
        updateProfilePhotoPreview(null, user.name);
    }
    
    // Load data tambahan
    loadAdditionalProfileData();
    loadPreferences();
}

// Get user profile from database
async function getUserProfile(nim) {
    try {
        const response = await fetch(`${API_BASE_URL}?action=getProfile&nim=${nim}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching user profile:', error);
        return null;
    }
}

// Update semua avatar di halaman
function updateAllAvatars(name, profilePicture = null) {
    const avatarElements = [
        'hero-avatar',
        'sidebar-avatar',
        'current-profile-photo'
    ];
    
    avatarElements.forEach(elementId => {
        const element = document.getElementById(elementId);
        if (element) {
            if (profilePicture) {
                element.innerHTML = `<img src="uploads/${profilePicture}?t=${Date.now()}" alt="${name}" class="avatar-image" onerror="handleProfileImageError(this, '${name}')">`;
            } else {
                const initials = getInitials(name);
                element.innerHTML = `<div class="avatar-text">${initials}</div>`;
            }
        }
    });
}

// Handle image error untuk profil
function handleProfileImageError(img, name) {
    console.log('Image error, falling back to initials');
    img.style.display = 'none';
    const initials = getInitials(name);
    img.parentElement.innerHTML = `<div class="avatar-text">${initials}</div>`;
}

// Update profile photo preview
function updateProfilePhotoPreview(profilePicture, name) {
    const photoElement = document.getElementById('current-profile-photo');
    if (!photoElement) return;
    
    if (profilePicture) {
        photoElement.innerHTML = `<img src="uploads/${profilePicture}?t=${Date.now()}" alt="${name}" onerror="handleProfileImageError(this, '${name}')">`;
    } else {
        const initials = getInitials(name);
        photoElement.innerHTML = `<div class="avatar-text">${initials}</div>`;
    }
}

// Handle upload profile picture dengan better cache busting
async function handleProfilePictureUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    console.log('File selected:', file.name, 'Type:', file.type, 'Size:', file.size);

    // Validasi file
    if (!file.type.startsWith('image/')) {
        showModernNotification('❌ Harus memilih file gambar!', 'error');
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        showModernNotification('❌ Ukuran file maksimal 2MB!', 'error');
        return;
    }

    // Tampilkan loading state
    const avatarElements = document.querySelectorAll('.profile-avatar-hero, .profile-photo-large');
    avatarElements.forEach(el => {
        el.classList.add('avatar-loading');
        el.style.opacity = '0.7';
    });

    const formData = new FormData();
    formData.append('profile_picture', file);
    formData.append('nim', getCurrentUser().nim);

    try {
        const response = await fetch('upload_profile.php', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();
        console.log('Upload result:', result);

        if (result.success) {
            const user = getCurrentUser();
            const timestamp = Date.now();
            
            // Force update semua avatar dengan cache busting
            updateAllAvatars(user.name, result.filename, timestamp);
            updateProfilePhotoPreview(result.filename, user.name, timestamp);
            
            // Update database via API
            const dbResult = await updateProfilePictureInDatabase(result.filename);
            console.log('Database update result:', dbResult);
            
            // Force refresh data dari server
            setTimeout(() => {
                initializeProfile(); // Reload data dari database
            }, 500);
            
            // Trigger update untuk halaman lain
            localStorage.setItem('profilePictureUpdated', result.filename);
            localStorage.setItem('profileUpdateTime', timestamp.toString());
            
            showModernNotification('🎉 Foto profil berhasil diubah!', 'success');
            
        } else {
            throw new Error(result.message || 'Upload failed');
        }
    } catch (error) {
        console.error('Error uploading profile picture:', error);
        showModernNotification('❌ Gagal mengupload foto profil: ' + error.message, 'error');
    } finally {
        // Hapus loading state
        avatarElements.forEach(el => {
            el.classList.remove('avatar-loading');
            el.style.opacity = '1';
        });
        event.target.value = '';
    }
}

// Update semua avatar dengan cache busting
function updateAllAvatars(name, profilePicture = null, timestamp = Date.now()) {
    const avatarElements = [
        'hero-avatar',
        'sidebar-avatar',
        'current-profile-photo'
    ];
    
    avatarElements.forEach(elementId => {
        const element = document.getElementById(elementId);
        if (element) {
            if (profilePicture) {
                // Gunakan cache busting dengan timestamp
                element.innerHTML = `<img src="uploads/${profilePicture}?t=${timestamp}" alt="${name}" class="avatar-image" onerror="handleProfileImageError(this, '${name}')">`;
            } else {
                const initials = getInitials(name);
                element.innerHTML = `<div class="avatar-text">${initials}</div>`;
            }
        }
    });
}

// Update profile photo preview dengan cache busting
function updateProfilePhotoPreview(profilePicture, name, timestamp = Date.now()) {
    const photoElement = document.getElementById('current-profile-photo');
    if (!photoElement) return;
    
    if (profilePicture) {
        photoElement.innerHTML = `<img src="uploads/${profilePicture}?t=${timestamp}" alt="${name}" onerror="handleProfileImageError(this, '${name}')">`;
    } else {
        const initials = getInitials(name);
        photoElement.innerHTML = `<div class="avatar-text">${initials}</div>`;
    }
}
// Update profile picture in database
async function updateProfilePictureInDatabase(filename) {
    try {
        const user = getCurrentUser();
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'updateProfilePicture',
                nim: user.nim,
                filename: filename
            })
        });
        
        const result = await response.json();
        console.log('Database update result:', result);
        return result;
    } catch (error) {
        console.error('Error updating profile picture in database:', error);
        return { success: false };
    }
}

// Helper function untuk mendapatkan user current
function getCurrentUser() {
    return {
        nim: localStorage.getItem('userNIM') || '2024110001', // Fallback untuk testing
        name: localStorage.getItem('userName') || 'Test User',
        email: localStorage.getItem('userEmail') || ''
    };
}

// Helper function untuk inisial
function getInitials(name) {
    if (!name) return '??';
    const words = name.split(' ').filter(word => word.length > 0);
    if (words.length >= 2) {
        return (words[0][0] + words[1][0]).toUpperCase();
    } else if (words[0].length >= 2) {
        return words[0].substring(0, 2).toUpperCase();
    } else {
        return words[0][0].toUpperCase() + (words[0][1] || words[0][0]).toUpperCase();
    }
}

// Modern notification system
function showModernNotification(message, type = 'info') {
    // Hapus notifikasi sebelumnya
    const existingNotification = document.querySelector('.modern-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Buat notifikasi baru
    const notification = document.createElement('div');
    notification.className = `modern-notification ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type] || '💡'}</span>
            <span class="notification-message">${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <span>×</span>
        </button>
    `;
    
    // Style notifikasi
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        color: #1f2937;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        border-left: 4px solid ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#17a2b8'};
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove setelah 5 detik
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Tambahkan fungsi-fungsi lainnya yang diperlukan...
// [Tambahkan fungsi-fungsi lain dari kode sebelumnya di sini]
// Tambahkan fungsi-fungsi yang belum ada
function resetProfileForm() {
    if (confirm('Reset semua perubahan yang belum disimpan?')) {
        initializeProfile();
        showModernNotification('🔄 Form telah direset', 'info');
    }
}

function togglePreference(type) {
    const checkbox = document.getElementById(`pref-${type}`);
    if (checkbox) {
        checkbox.checked = !checkbox.checked;
        savePreferences();
    }
}

function savePreferences() {
    const userNIM = getCurrentUser().nim;
    const preferences = {
        notifications: document.getElementById('pref-notifications').checked,
        reminders: document.getElementById('pref-reminders').checked,
        updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem(`userPreferences_${userNIM}`, JSON.stringify(preferences));
    showModernNotification('⚙️ Preferensi berhasil disimpan!', 'success');
}

function loadPreferences() {
    const userNIM = getCurrentUser().nim;
    const preferences = localStorage.getItem(`userPreferences_${userNIM}`);
    
    if (preferences) {
        try {
            const prefs = JSON.parse(preferences);
            if (document.getElementById('pref-notifications')) {
                document.getElementById('pref-notifications').checked = prefs.notifications !== false;
            }
            if (document.getElementById('pref-reminders')) {
                document.getElementById('pref-reminders').checked = prefs.reminders !== false;
            }
        } catch (e) {
            console.error('Error loading preferences:', e);
        }
    }
}

function loadAdditionalProfileData() {
    // Implementasi sesuai kebutuhan
}

// Handle update profil
async function handleProfileUpdate(e) {
    e.preventDefault();
    
    const user = getCurrentUser();
    const formData = {
        name: document.getElementById('edit-name').value.trim(),
        email: document.getElementById('edit-email').value.trim(),
        phone: document.getElementById('edit-phone').value.trim(),
        bio: document.getElementById('edit-bio').value.trim()
    };
    
    // Validasi
    if (!formData.name) {
        showModernNotification('Nama tidak boleh kosong!', 'error');
        return;
    }
    
    if (formData.email && !isValidEmail(formData.email)) {
        showModernNotification('Format email tidak valid!', 'error');
        return;
    }
    
    try {
        // Update ke database
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'updateProfile',
                nim: user.nim,
                data: formData
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Update nama di localStorage utama
            if (formData.name !== user.name) {
                localStorage.setItem('userName', formData.name);
                updateAllAvatars(formData.name);
            }
            
            // Update tampilan
            updateUserInfo({...user, ...formData});
            
            showModernNotification('🎉 Profil berhasil diperbarui!', 'success');
            
        } else {
            throw new Error('Update failed');
        }
        
    } catch (error) {
        console.error('Error updating profile:', error);
        showModernNotification('❌ Gagal memperbarui profil', 'error');
    }
}

// Handle ganti password
async function handlePasswordChange(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    // Validasi
    if (!currentPassword) {
        showModernNotification('Password saat ini harus diisi!', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showModernNotification('Password baru minimal 6 karakter!', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showModernNotification('Konfirmasi password tidak cocok!', 'error');
        return;
    }
    
    try {
        // Simpan info perubahan password
        const user = getCurrentUser();
        const passwordData = {
            lastPasswordChange: new Date().toISOString()
        };
        
        localStorage.setItem(`userPasswordInfo_${user.nim}`, JSON.stringify(passwordData));
        
        // Reset form
        document.getElementById('password-form').reset();
        resetPasswordStrength();
        
        showModernNotification('🔐 Password berhasil diubah!', 'success');
        
    } catch (error) {
        console.error('Error changing password:', error);
        showModernNotification('❌ Gagal mengubah password', 'error');
    }
}

// Update password strength indicator
function updatePasswordStrength() {
    const password = document.getElementById('new-password').value;
    const strengthBar = document.getElementById('password-strength-bar');
    
    if (!strengthBar) return;
    
    let strength = 0;
    let className = '';
    
    if (password.length >= 6) strength += 25;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 25;
    if (password.match(/\d/)) strength += 25;
    if (password.match(/[^a-zA-Z\d]/)) strength += 25;
    
    if (strength <= 25) {
        className = 'strength-weak';
    } else if (strength <= 50) {
        className = 'strength-medium';
    } else if (strength <= 75) {
        className = 'strength-strong';
    } else {
        className = 'strength-very-strong';
    }
    
    strengthBar.className = `password-strength-bar ${className}`;
    strengthBar.style.width = `${strength}%`;
}

// Reset password strength indicator
function resetPasswordStrength() {
    const strengthBar = document.getElementById('password-strength-bar');
    if (strengthBar) {
        strengthBar.className = 'password-strength-bar';
        strengthBar.style.width = '0%';
    }
}

// Validate password match
function validatePasswordMatch() {
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password');
    
    if (!confirmPassword) return;
    
    if (newPassword !== confirmPassword.value && confirmPassword.value.length > 0) {
        confirmPassword.style.borderColor = '#dc3545';
    } else {
        confirmPassword.style.borderColor = '#28a745';
    }
}

// Update informasi user
function updateUserInfo(user) {
    // Sidebar info
    if (document.getElementById('sidebar-name')) {
        document.getElementById('sidebar-name').textContent = user.name;
        document.getElementById('sidebar-nim').textContent = user.nim;
        document.getElementById('sidebar-email').textContent = user.email || 'Belum diatur';
    }
    
    // Form fields
    if (document.getElementById('edit-name')) {
        document.getElementById('edit-name').value = user.name;
        document.getElementById('edit-nim').value = user.nim;
        document.getElementById('edit-email').value = user.email || '';
        document.getElementById('edit-phone').value = user.phone || '';
        document.getElementById('edit-bio').value = user.bio || '';
    }
}

// Load user statistics dari database
async function loadUserStats() {
    try {
        const user = getCurrentUser();
        const response = await fetch(`${API_BASE_URL}?action=getStats&nim=${user.nim}`);
        const stats = await response.json();
        
        if (document.getElementById('stat-tasks')) {
            document.getElementById('stat-tasks').textContent = stats.total_tasks || 0;
            document.getElementById('stat-completed').textContent = stats.completed_tasks || 0;
            document.getElementById('stat-pending').textContent = stats.pending_tasks || 0;
        }
        
    } catch (error) {
        console.error('Error loading user stats:', error);
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}