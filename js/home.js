document.addEventListener("DOMContentLoaded", () => {
  if (typeof books === 'undefined') return;

  const featuredGrid = document.getElementById("featured-books-grid");
  if (featuredGrid) {
    // Pick 8 random books
    const shuffled = [...books].sort(() => 0.5 - Math.random());
    const featuredBooks = shuffled.slice(0, 8);
    
    let html = "";
    featuredBooks.forEach(b => {
      html += `
        <div class="col fade-in">
          <a class="b text-decoration-none text-dark d-block h-100" href="book-details.html?id=${b.id}">
            <img src="${b.image}" alt="${b.title}" class="img-fluid rounded mb-2 shadow-sm" style="width:100%; aspect-ratio: 2/3; object-fit: cover;">
            <h3 class="h6 fw-bold mb-1 text-truncate-2" title="${b.title}">${b.title}</h3>
            <p class="text-muted small mb-0 text-truncate-2" title="${b.author}">${b.author}</p>
          </a>
        </div>
      `;
    });
    
    featuredGrid.innerHTML = html;
  }

  // Auto-suggestions logic
  const searchInput = document.getElementById("hero-search-input");
  const suggestionsBox = document.getElementById("search-suggestions");
  
  if (searchInput && suggestionsBox && typeof books !== 'undefined') {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (!query) {
        suggestionsBox.style.display = "none";
        return;
      }
      
      const results = books.filter(b => 
        b.title.toLowerCase().includes(query) || 
        b.author.toLowerCase().includes(query)
      ).slice(0, 5);
      
      if (results.length > 0) {
        suggestionsBox.innerHTML = results.map(b => `
          <a href="book-details.html?id=${b.id}" class="list-group-item list-group-item-action d-flex align-items-center gap-3 border-0 border-bottom">
            <img src="${b.image}" alt="${b.title}" style="width: 40px; height: 60px; object-fit: cover; border-radius: 4px;">
            <div>
              <h6 class="mb-0 fw-bold text-dark text-decoration-none">${b.title}</h6>
              <small class="text-muted text-decoration-none">By ${b.author}</small>
            </div>
          </a>
        `).join('');
        suggestionsBox.style.display = "block";
      } else {
        suggestionsBox.innerHTML = `<div class="list-group-item text-muted border-0">No results found</div>`;
        suggestionsBox.style.display = "block";
      }
    });

    // Hide suggestions on outside click
    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.style.display = "none";
      }
    });
  }
});
