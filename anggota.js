// Display members dengan handling untuk teks panjang
function displayMembers(users) {
    const container = document.getElementById('members-grid');
    if (!container) return;
    
    const timestamp = Date.now();
    
    container.innerHTML = users.map(user => {
        // Check if content is too long
        const isLongName = user.name.length > 25;
        const isLongEmail = user.email && user.email.length > 30;
        const hasLongContent = isLongName || isLongEmail;
        
        return `
        <div class="member-card ${hasLongContent ? 'member-card--long-content' : ''}" 
             onclick="viewMemberDetail('${user.nim}')">
            <div class="member-avatar">
                ${user.profile_picture ? 
                    `<img src="../uploads/${user.profile_picture}?t=${timestamp}" alt="${user.name}" 
                         onerror="handleMemberImageError(this, '${user.name}')">` :
                    `<div class="avatar-text">${getInitials(user.name)}</div>`
                }
            </div>
            <div class="member-info">
                <h4 title="${user.name}">${user.name}</h4>
                <p class="member-nim">${user.nim}</p>
                <p class="member-email" title="${user.email || ''}">
                    ${user.email || 'Email tidak tersedia'}
                </p>
            </div>
            <div class="member-actions">
                <button class="btn-chat" onclick="event.stopPropagation(); openChat('${user.nim}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    Chat
                </button>
            </div>
        </div>
        `;
    }).join('');
}

// Improved search filter dengan debounce
function setupSearchFilter() {
    const searchInput = document.getElementById('search-anggota');
    if (!searchInput) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = e.target.value.toLowerCase().trim();
            filterMembers(searchTerm);
        }, 300);
    });
    
    // Add placeholder with example
    searchInput.placeholder = 'Cari nama, NIM, atau email...';
}

// Improved filter function
function filterMembers(searchTerm) {
    const members = document.querySelectorAll('.member-card');
    let visibleCount = 0;
    
    members.forEach(member => {
        const name = member.querySelector('h4').textContent.toLowerCase();
        const nim = member.querySelector('.member-nim').textContent.toLowerCase();
        const email = member.querySelector('.member-email').textContent.toLowerCase();
        
        const isVisible = name.includes(searchTerm) || 
                         nim.includes(searchTerm) || 
                         email.includes(searchTerm);
        
        member.style.display = isVisible ? 'flex' : 'none';
        member.style.opacity = isVisible ? '1' : '0.3';
        
        if (isVisible) visibleCount++;
    });
    
    updateTotalCount(visibleCount, searchTerm.length > 0);
    
    // Show empty state if no results
    const membersGrid = document.getElementById('members-grid');
    if (visibleCount === 0 && searchTerm.length > 0) {
        membersGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-secondary);">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
                <h3>Tidak ditemukan</h3>
                <p>Tidak ada anggota yang cocok dengan pencarian "<strong>${searchTerm}</strong>"</p>
                <button onclick="clearSearch()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--primary); color: white; border: none; border-radius: var(--radius); cursor: pointer;">
                    Tampilkan Semua
                </button>
            </div>
        `;
    }
}

// Clear search function
function clearSearch() {
    const searchInput = document.getElementById('search-anggota');
    if (searchInput) {
        searchInput.value = '';
        loadAllMembers();
    }
}