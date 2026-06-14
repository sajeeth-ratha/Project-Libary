document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");
  
  if (!idParam || typeof books === 'undefined') return;
  const bookId = parseInt(idParam);
  const book = books.find(b => b.id === bookId);
  if (!book) return;

  // 1. Inject Basic Info
  const titleEl = document.getElementById("book-title");
  if (titleEl) titleEl.textContent = book.title;

  const authorEl = document.getElementById("book-author");
  if (authorEl) authorEl.textContent = book.author;

  const imageEl = document.getElementById("book-image");
  if (imageEl) imageEl.src = book.image;

  const blurbEl = document.getElementById("book-blurb");
  if (blurbEl) blurbEl.textContent = book.blurb;

  const typeEl = document.getElementById("book-type"); // if exists
  if (typeEl) typeEl.textContent = book.genre;

  // Update Breadcrumb if exists
  const breadTitle = document.querySelector(".breadcrumb .active");
  if (breadTitle) breadTitle.textContent = book.title;

  // 2. Generate Format Tabs Dynamically
  const formatContainer = document.querySelector(".format-tabs-container");
  if (formatContainer) {
    let tabsHtml = `<div class="format-tab-btns">`;
    let panesHtml = `<div class="format-tab-content">`;

    book.format.forEach((fmt, idx) => {
      const status = book.formatStatuses[fmt]; // "Available" or "Checked Out"
      const isRed = status === "Checked Out";
      const colorClass = isRed ? "text-red" : "text-success";
      const iconColor = isRed ? "#dc3545" : "#28a745";
      const iconPath = isRed ? `M15 9l-6 6M9 9l6 6` : `m9 12 2 2 4-4`;
      
      let platform = "City Center Library";
      if (fmt === "eBook" || fmt === "eAudiobook") platform = "OverDrive";

      // Tab Button
      tabsHtml += `
        <button class="format-tab ${idx === 0 ? 'active' : ''}" onclick="switchFormatTab('pane-${idx}', this)">
          <strong>${fmt}</strong><br><span class="${colorClass}" style="${!isRed ? 'color:#28a745;' : ''}">${status}</span>
        </button>
      `;

      // Content Pane
      panesHtml += `
        <div id="pane-${idx}" class="format-pane" style="display: ${idx === 0 ? 'flex' : 'none'};">
          <div class="format-status">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${iconColor}" stroke="white" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><path d="${iconPath}"/>
            </svg>
            <span><strong>${fmt} <span class="${colorClass}" style="${!isRed ? 'color:#28a745;' : ''}">${status}</span></strong> from ${platform}</span>
          </div>
          <div class="format-actions">
            <button class="btn-request" onclick="window.location.href='reservation.html?book=${encodeURIComponent(book.title)}'">${status === 'Available' ? 'Borrow' : 'Request'}</button>
            <button class="btn-secondary" onclick="window.location.href='catalog.html'">Find Specific Edition</button>
            <div class="format-counts"><strong>${Math.floor(Math.random()*150)}</strong> requests &nbsp;&nbsp; <strong>${isRed ? 0 : Math.floor(Math.random()*5)+1}</strong> copies</div>
          </div>
        </div>
      `;
    });

    tabsHtml += `</div>`;
    panesHtml += `</div>`;
    formatContainer.innerHTML = tabsHtml + panesHtml;
  }

  // 3. Generate Random Recommendations
  const relatedContainers = document.querySelectorAll(".horizontal-scroll");
  relatedContainers.forEach(container => {
    // Clear static HTML
    container.innerHTML = "";
    
    // Pick 6 random books
    const shuffled = [...books].sort(() => 0.5 - Math.random());
    const randomBooks = shuffled.slice(0, 6);
    
    let html = "";
    randomBooks.forEach(b => {
      html += `
        <article class="scroll-item book-list-card fade-in" style="width: 140px; flex: 0 0 auto;">
          <a href="book-details.html?id=${b.id}" class="book-visual d-block mb-2">
            <img src="${b.image}" alt="${b.title}" style="width: 100%; aspect-ratio: 2/3; object-fit: cover; border-radius: 6px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          </a>
          <div class="book-main">
            <h3 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.2rem; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis;">
              <a href="book-details.html?id=${b.id}" style="text-decoration:none; color:inherit;">${b.title}</a>
            </h3>
            <p class="by" style="font-size: 0.8rem; color: #4f6786; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">By ${b.author}</p>
          </div>
        </article>
      `;
    });
    container.innerHTML = html;
  });

  // 4. Update window title
  document.title = `${book.title} | City Library`;

  // Generic Workable Read More & Full Details
  document.querySelectorAll(".read-more-link").forEach(btn => {
    btn.addEventListener("click", (e) => {
      // Check if it is the "Full details" button
      if (btn.textContent.includes("Full details") || btn.textContent.includes("Less details")) {
        e.preventDefault();
        const detailsGrid = document.getElementById("publication-details");
        if (detailsGrid.classList.contains("expanded")) {
          detailsGrid.classList.remove("expanded");
          detailsGrid.innerHTML = `
            <div class='details-label'>PUBLICATION</div>
            <div>Toronto, Ontario : Hamish Hamilton, 2026.</div>
          `;
          btn.innerHTML = `Full details <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>`;
        } else {
          detailsGrid.classList.add("expanded");
          detailsGrid.innerHTML += `
            <div class='details-label'>PHYSICAL DESC</div>
            <div>350 pages ; 24 cm.</div>
            <div class='details-label'>ISBN</div>
            <div>9780123456789</div>
            <div class='details-label'>LANGUAGE</div>
            <div>English</div>
            <div class='details-label'>GENRE</div>
            <div>${book.genre || "Fiction"}</div>
          `;
          btn.innerHTML = `Less details <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>`;
        }
        return;
      }
      
      // Otherwise, it is a Read More for text
      e.preventDefault();
      const paragraph = btn.previousElementSibling;
      if (!paragraph || paragraph.tagName !== "P") return;
      
      if (!paragraph.dataset.full) {
        paragraph.dataset.short = paragraph.textContent;
        paragraph.dataset.full = paragraph.textContent + " " + paragraph.textContent + " (Expanded content simulating a much longer descriptive text to show how the read more functionality fully reveals the hidden information inside the layout.)";
      }
      
      if (paragraph.classList.contains("expanded")) {
        paragraph.textContent = paragraph.dataset.short;
        paragraph.classList.remove("expanded");
        btn.innerHTML = `Read more <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>`;
      } else {
        paragraph.textContent = paragraph.dataset.full;
        paragraph.classList.add("expanded");
        btn.innerHTML = `Read less <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 15 6-6 6 6"/></svg>`;
      }
    });
  });

  // 5. Favorites Logic
  const btnFavorite = document.getElementById("btn-favorite");
  if (btnFavorite) {
    let favorites = JSON.parse(localStorage.getItem("libraryFavorites") || "[]");
    const isFav = favorites.includes(bookId);
    
    if (isFav) {
      btnFavorite.innerHTML = "❤️ Favorited";
      btnFavorite.classList.replace("btn-outline-danger", "btn-danger");
      btnFavorite.classList.add("text-white");
    }

    btnFavorite.addEventListener("click", () => {
      favorites = JSON.parse(localStorage.getItem("libraryFavorites") || "[]");
      const index = favorites.indexOf(bookId);
      if (index === -1) {
        favorites.push(bookId);
        btnFavorite.innerHTML = "❤️ Favorited";
        btnFavorite.classList.replace("btn-outline-danger", "btn-danger");
        btnFavorite.classList.add("text-white");
      } else {
        favorites.splice(index, 1);
        btnFavorite.innerHTML = "❤️ Add to Favorites";
        btnFavorite.classList.replace("btn-danger", "btn-outline-danger");
        btnFavorite.classList.remove("text-white");
      }
      localStorage.setItem("libraryFavorites", JSON.stringify(favorites));
    });
  }

  // 6. Reviews Logic
  const reviewForm = document.getElementById("review-form");
  const reviewsList = document.getElementById("reviews-list");
  
  function renderReviews() {
    if (!reviewsList) return;
    const allReviews = JSON.parse(localStorage.getItem("libraryReviews") || "[]");
    const bookReviews = allReviews.filter(r => r.bookId === bookId);
    
    if (bookReviews.length === 0) {
      reviewsList.innerHTML = `<p class="text-muted">No reviews yet. Be the first to review!</p>`;
    } else {
      reviewsList.innerHTML = bookReviews.map(r => `
        <div class="card p-3 border-0 shadow-sm rounded-4">
          <div class="d-flex justify-content-between mb-2">
            <strong>${r.user}</strong>
            <span class="text-warning" style="font-size: 1.2rem;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
          </div>
          <p class="mb-1">${r.comment}</p>
          <small class="text-muted">${new Date(r.date).toLocaleDateString()}</small>
        </div>
      `).join('');
    }
  }

  if (reviewForm) {
    renderReviews();
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rating = parseInt(document.getElementById("review-rating").value);
      const comment = document.getElementById("review-comment").value;
      const userName = localStorage.getItem("libraryUserName") || "Anonymous User";
      
      const newReview = {
        bookId: bookId,
        rating: rating,
        comment: comment,
        user: userName,
        date: new Date().toISOString()
      };
      
      const allReviews = JSON.parse(localStorage.getItem("libraryReviews") || "[]");
      allReviews.push(newReview);
      localStorage.setItem("libraryReviews", JSON.stringify(allReviews));
      
      reviewForm.reset();
      renderReviews();
    });
  }
});
