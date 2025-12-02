const API_KEY = "MASUKKAN_API_KEY_KAMU";
const BASE_URL = `https://newsapi.org/v2/top-headlines?country=id&pageSize=15&apiKey=${API_KEY}`;

async function loadNews() {
    try {
        const response = await fetch(BASE_URL);
        const data = await response.json();

        if (!data.articles || data.articles.length === 0) {
            console.error("Tidak ada berita ditemukan!");
            return;
        }

        // ===========================
        // 1. SET HERO BERITA
        // ===========================
        const hero = data.articles[0];
        document.getElementById("heroImage").src = hero.urlToImage || "https://via.placeholder.com/1200x600";
        document.getElementById("heroTitle").textContent = hero.title;
        document.getElementById("heroDesc").textContent = hero.description || "No description available.";

        // ===========================
        // 2. SET DAFTAR BERITA
        // ===========================
        const newsContainer = document.getElementById("newsContainer");
        newsContainer.innerHTML = "";

        data.articles.slice(1).forEach(article => {
            const card = `
                <div class="news-card">
                    <img src="${article.urlToImage || 'https://via.placeholder.com/400'}" class="news-image">

                    <div class="news-content">
                        <span class="news-category">${article.source.name}</span>

                        <h3 class="news-title">${article.title}</h3>

                        <p class="news-excerpt line-clamp-2">
                            ${article.description || "No description available."}
                        </p>

                        <div class="news-meta">
                            <span class="news-date">
                                <i class="far fa-calendar mr-1"></i>
                                ${new Date(article.publishedAt).toLocaleDateString('id-ID')}
                            </span>

                            <span class="news-read-time">
                                <i class="far fa-clock mr-1"></i> 
                                3 min
                            </span>
                        </div>
                    </div>
                </div>
            `;

            newsContainer.innerHTML += card;
        });

    } catch (err) {
        console.error("Error mengambil berita:", err);
    }
}

loadNews();
