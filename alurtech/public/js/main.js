// Load artikel saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    loadArticles();
});

// Fungsi untuk mengambil artikel dari API
async function loadArticles() {
    try {
        const response = await fetch('/api/articles');
        const data = await response.json();
        
        if (data.success) {
            displayArticles(data.data);
        } else {
            showError('Gagal memuat artikel');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Terjadi kesalahan saat memuat artikel');
    }
}

// Fungsi untuk menampilkan artikel di halaman
function displayArticles(articles) {
    const container = document.getElementById('articlesContainer');
    
    if (!articles || articles.length === 0) {
        container.innerHTML = '<p>Belum ada artikel.</p>';
        return;
    }
    
    let html = '';
    articles.forEach(article => {
        html += `
            <div class="article-card">
                ${article.image_url ? `<img src="${article.image_url}" alt="${article.title}">` : ''}
                <div class="content">
                    <h3>${article.title}</h3>
                    <p class="excerpt">${article.excerpt || article.content.substring(0, 150) + '...'}</p>
                    <div class="meta">
                        <span>${new Date(article.created_at).toLocaleDateString('id-ID')}</span>
                        <span>👁️ ${article.views || 0} views</span>
                    </div>
                    <a href="/artikel.html?id=${article.id}" class="read-more">Baca selengkapnya →</a>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Fungsi untuk search artikel
async function searchArticles() {
    const query = document.getElementById('searchInput').value;
    
    if (!query.trim()) {
        loadArticles();
        return;
    }
    
    try {
        // Nanti kita buat endpoint search
        const response = await fetch(`/api/articles/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        
        if (data.success) {
            displayArticles(data.data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function showError(message) {
    const container = document.getElementById('articlesContainer');
    container.innerHTML = `<p class="error">${message}</p>`;
}