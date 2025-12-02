// ===============================
// FUNGSI HANDLE MENU (NAVBAR)
// ===============================
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        const category = link.getAttribute("data-category");

        navLinks.forEach(n => n.classList.remove("active"));
        link.classList.add("active");

        if (category === "home") {
            loadNews(); // load default
        } 
        else if (category === "trending") {
            loadCategoryNews("general&sortBy=popularity");
        }
        else if (category === "politics") {
            loadCategoryNews("politics");
        }
        else if (category === "sports") {
            loadCategoryNews("sports");
        }
        else if (category === "technology") {
            loadCategoryNews("technology");
        }
        else if (category === "health") {
            loadCategoryNews("health");
        }
    });
});

// ===================================
// FUNGSI AMBIL BERITA BERDASARKAN MENU
// ===================================
async function loadCategoryNews(category) {

    const API_KEY = "ISI_API_KEY_KAMU_DI_SINI";
    const url = `https://newsapi.org/v2/top-headlines?country=id&category=${category}&pageSize=20&apiKey=${API_KEY}`;

    const newsContainer = document.getElementById("newsContainer");

    newsContainer.innerHTML = `
        <p class="text-center text-gray-600 col-span-3">Loading...</p>
    `;

    try {
        const res = await fetch(url);
        const data = await res.json();

        newsContainer.innerHTML = "";

        data.articles.forEach(a => {
            newsContainer.innerHTML += `
                <div class="news-card">
                    <img src="${a.urlToImage || "https://via.placeholder.com/400"}" class="news-image">

                    <div class="news-content">
                        <span class="news-category">${a.source.name}</span>

                        <h3 class="news-title">${a.title}</h3>

                        <p class="news-excerpt line-clamp-2">
                            ${a.description || "No description available."}
                        </p>

                        <div class="news-meta">
                            <span class="news-date">
                                <i class="far fa-calendar mr-1"></i> ${new Date(a.publishedAt).toLocaleDateString("id-ID")}
                            </span>
                            <span class="news-read-time"><i class="far fa-clock mr-1"></i> 3 min</span>
                        </div>
                    </div>
                </div>
            `;
        });

    } catch (err) {
        newsContainer.innerHTML = `<p class="text-center text-red-600">Gagal memuat berita.</p>`;
    }
}
