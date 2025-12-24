// === TASK MANAGEMENT SYSTEM (FLASK API VERSION) ===

const API_BASE_URL = 'http://localhost:5000/api'; // Flask API URL

// Load tasks dari Flask API
// GANTI loadTasks() dengan versi debug:
async function loadTasks() {
    const user = getCurrentUser();
    console.log('🔍 Current user for tasks:', user);
    
    if (!user || !user.nim) {
        console.error('❌ No user NIM found');
        showTaskNotification('Silakan login terlebih dahulu', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }

    console.log('📥 Loading tasks for user NIM:', user.nim);

    try {
        showLoading(true);
        
        // TEST: Coba API endpoint langsung
        const testUrl = `http://localhost:5000/api/tasks?user_nim=${user.nim}`;
        console.log('🌐 Testing URL:', testUrl);
        
        const response = await fetch(testUrl);
        console.log('📤 Response status:', response.status);
        console.log('📤 Response headers:', response.headers);
        
        const rawText = await response.text();
        console.log('📦 Raw response:', rawText);
        
        let data;
        try {
            data = JSON.parse(rawText);
        } catch (e) {
            console.error('❌ JSON parse error:', e);
            console.error('Raw text:', rawText);
            showTaskNotification('Format response tidak valid', 'error');
            return;
        }
        
        console.log('✅ Parsed data:', data);
        
        if (data.success) {
            tasks = data.tasks || [];
            console.log(`✅ Loaded ${tasks.length} tasks:`, tasks);
            
            // Debug: Tampilkan detail setiap task
            tasks.forEach((task, i) => {
                console.log(`Task ${i+1}:`, {
                    id: task.id,
                    title: task.title,
                    user_nim: task.user_nim,
                    completed: task.completed
                });
            });
            
            updateTaskDisplay();
            updateTaskStats();
        } else {
            console.error('❌ API Error:', data.message);
            showTaskNotification('Gagal memuat tugas: ' + data.message, 'error');
        }
    } catch (error) {
        console.error('❌ Network Error:', error);
        showTaskNotification('Error: Gagal menghubungi server. Pastikan Flask berjalan!', 'error');
        
        // Fallback manual untuk testing
        console.log('🔄 Trying fallback data...');
        
        // Data fallback dari screenshot database
        const fallbackTasks = [
            {
                id: 1,
                user_nim: '24091397107',
                title: 'PROJEK UAS ADPL',
                description: 'Membuat dokumen Software Requirement Specification...',
                deadline: '2025-12-15',
                priority: 'medium',
                completed: 1,
                completed_at: '2025-11-29',
                created_at: '2025-11-29',
                updated_at: '2025-11-29'
            },
            {
                id: 3,
                user_nim: '24091397107',
                title: 'PROJEK UAS PEMROGRAMAN BERORIENTASI OBJEK',
                description: 'Membuat website berbasis pygame atau tkinter dengan...',
                deadline: '2025-12-15',
                priority: 'high',
                completed: 0,
                completed_at: null,
                created_at: '2025-11-29',
                updated_at: '2025-11-29'
            }
        ];
        
        tasks = fallbackTasks.filter(task => task.user_nim === user.nim);
        console.log(`🔄 Using ${tasks.length} fallback tasks`);
        updateTaskDisplay();
        updateLocalStats();
    } finally {
        showLoading(false);
    }
}
// GANTI fungsi getCurrentUser() di tasks.js dengan ini:
function getCurrentUser() {
    try {
        // Coba ambil dari localStorage dulu
        const userData = localStorage.getItem('currentUser');
        console.log('Raw userData from localStorage:', userData);
        
        if (userData) {
            const parsed = JSON.parse(userData);
            console.log('Parsed user data:', parsed);
            
            // Cari NIM dari berbagai field (prioritaskan dari response login)
            const nim = parsed.nim || 
                       parsed.NIM || 
                       parsed.user_nim || 
                       parsed.id ||
                       localStorage.getItem('userNim');
            
            if (nim) {
                return {
                    nim: nim.toString(),
                    name: parsed.name || parsed.nama || 'User',
                    email: parsed.email || ''
                };
            }
        }
        
        // Coba dari URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const nimFromUrl = urlParams.get('nim');
        if (nimFromUrl) {
            return {
                nim: nimFromUrl,
                name: 'User from URL',
                email: ''
            };
        }
        
        // FALLBACK: Ambil NIM dari database screenshot (pilih salah satu)
        // Ganti dengan NIM Anda sendiri
        return {
            nim: '24091397107', // ← GANTI DENGAN NIM ANDA!
            name: 'User Demo',
            email: ''
        };
        
    } catch (error) {
        console.error('Error getting current user:', error);
        // Fallback untuk testing
        return {
            nim: '24091397107', // ← GANTI DENGAN NIM ANDA!
            name: 'Test User',
            email: ''
        };
    }
}
// GANTI fungsi addTask dengan ini:
async function addTask(title, description, deadline, priority) {
    console.log('=== ADD TASK STARTED ===');
    
    const user = getCurrentUser();
    if (!user || !user.nim) {
        showTaskNotification('Silakan login terlebih dahulu', 'error');
        return false;
    }

    // Validasi input
    if (!title || !title.trim()) {
        showTaskNotification('Judul tugas harus diisi!', 'error');
        return false;
    }
    
    if (!deadline) {
        showTaskNotification('Deadline harus diisi!', 'error');
        return false;
    }

    // Format data untuk API
    const taskData = {
        user_nim: user.nim,
        title: title.trim(),
        description: description ? description.trim() : '',
        deadline: deadline,
        priority: priority || 'medium'
    };

    console.log('📤 Sending task data to API:', taskData);

    try {
        showLoading(true);
        
        // Kirim ke API Flask
        const response = await fetch(`${API_BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        console.log('📥 Response status:', response.status);
        
        // Cek response
        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ Server error:', errorText);
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }
        
        const data = await response.json();
        console.log('✅ API Response:', data);
        
        if (data.success) {
            showTaskNotification(`✅ Tugas "${title}" berhasil ditambahkan!`, 'success');
            
            // Delay sebentar lalu reload tasks
            setTimeout(() => {
                loadTasks();
            }, 500);
            
            return true;
        } else {
            showTaskNotification(`❌ Gagal menambah tugas: ${data.message || 'Unknown error'}`, 'error');
            return false;
        }
        
    } catch (error) {
        console.error('❌ Error adding task:', error);
        
        let errorMessage = 'Error jaringan. Coba lagi nanti.';
        if (error.message.includes('Failed to fetch')) {
            errorMessage = 'Server tidak ditemukan. Pastikan Flask berjalan di port 5000!';
        }
        
        showTaskNotification(errorMessage, 'error');
        return false;
    } finally {
        showLoading(false);
        console.log('=== ADD TASK COMPLETED ===');
    }
}

// Tandai tugas sebagai selesai
async function completeTask(taskId) {
    const user = getCurrentUser();
    if (!user || !user.nim) {
        showTaskNotification('Silakan login terlebih dahulu', 'error');
        return false;
    }

    console.log('Completing task:', taskId);

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/complete`, {
            method: 'PUT'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Complete task response:', data);
        
        if (data.success) {
            const task = tasks.find(t => t.id == taskId);
            if (task) {
                showTaskNotification(`Tugas "${task.title}" selesai!`, 'success');
            }
            loadTasks(); // Reload dari API
            return true;
        } else {
            showTaskNotification(`Gagal menyelesaikan tugas: ${data.message}`, 'error');
            return false;
        }
    } catch (error) {
        console.error('Error completing task:', error);
        showTaskNotification('Error jaringan. Coba lagi nanti.', 'error');
        return false;
    }
}

// Hapus tugas dari Flask API
async function deleteTask(taskId) {
    const user = getCurrentUser();
    if (!user || !user.nim) {
        showTaskNotification('Silakan login terlebih dahulu', 'error');
        return false;
    }

    if (!confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
        return false;
    }

    console.log('Deleting task:', taskId);

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Delete task response:', data);
        
        if (data.success) {
            showTaskNotification('Tugas berhasil dihapus!', 'success');
            loadTasks(); // Reload dari API
            return true;
        } else {
            showTaskNotification(`Gagal menghapus tugas: ${data.message}`, 'error');
            return false;
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        showTaskNotification('Error jaringan. Coba lagi nanti.', 'error');
        return false;
    }
}

// Update statistik tugas dari Flask API
async function updateTaskStats() {
    const user = getCurrentUser();
    if (!user || !user.nim) return;

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/stats?user_nim=${user.nim}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
            const stats = data.stats;
            document.getElementById('total-tasks').textContent = stats.total || 0;
            document.getElementById('pending-tasks').textContent = stats.pending || 0;
            document.getElementById('completed-tasks').textContent = stats.completed || 0;
            document.getElementById('urgent-tasks').textContent = stats.urgent || 0;
        } else {
            console.error('Stats API error:', data.message);
            updateLocalStats(); // Fallback
        }
    } catch (error) {
        console.error('Error loading stats:', error);
        updateLocalStats(); // Fallback
    }
}

// Edit tugas (PERLU DITAMBAHKAN di app.py)
async function editTask(taskId, newTitle, newDescription, newDeadline, newPriority) {
    const user = getCurrentUser();
    if (!user || !user.nim) {
        showTaskNotification('Silakan login terlebih dahulu', 'error');
        return false;
    }

    const updateData = {
        user_nim: user.nim,
        title: newTitle.trim(),
        description: newDescription.trim(),
        deadline: newDeadline,
        priority: newPriority
    };

    console.log('Updating task:', updateData);

    try {
        // Buat endpoint PUT untuk update di app.py
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Update task response:', data);
        
        if (data.success) {
            showTaskNotification(`Tugas "${newTitle}" berhasil diperbarui!`, 'success');
            loadTasks(); // Reload dari API
            return true;
        } else {
            showTaskNotification(`Gagal memperbarui tugas: ${data.message}`, 'error');
            return false;
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showTaskNotification('Error jaringan. Coba lagi nanti.', 'error');
        return false;
    }
}

// Test API connection
async function testAPIConnection() {
    try {
        const response = await fetch(`${API_BASE_URL}/test`);
        const data = await response.json();
        console.log('API Test Result:', data);
        return true;
    } catch (error) {
        console.error('API Test Error:', error);
        return false;
    }
}