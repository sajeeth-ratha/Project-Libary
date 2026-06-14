const stats = { loans: 2, reservations: 2, dueSoon: 0, fees: '$0.00' };
const loan = document.getElementById('loan-count');
const reserved = document.getElementById('reserved-count');
const due = document.getElementById('due-count');
const fees = document.getElementById('fees');
if (loan) loan.textContent = stats.loans;
if (reserved) reserved.textContent = stats.reservations;
if (due) due.textContent = stats.dueSoon;
if (fees) fees.textContent = stats.fees;

document.addEventListener('DOMContentLoaded', () => {
  // SPA Tab Switching Logic
  const tabLinks = document.querySelectorAll('.profile-menu li a');
  const tabs = document.querySelectorAll('.dashboard-tab');
  
  const tabMap = {
    'Overview': 'tab-overview',
    'Borrowed Books': 'tab-borrowed',
    'Reservations': 'tab-reservations',
    'Due Dates': 'tab-due',
    'Wishlist': 'tab-wishlist',
    'History': 'tab-history',
    'Fines & Payments': 'tab-fines',
    'Messages': 'tab-messages',
    'Settings': 'tab-settings'
  };

  function switchTab(tabName) {
    const tabId = tabMap[tabName];
    if (!tabId) return;

    // Update active state on menu
    document.querySelectorAll('.profile-menu li').forEach(li => li.classList.remove('active'));
    
    // Find the link that matches the tabName
    Array.from(tabLinks).forEach(link => {
      const span = link.querySelector('span');
      if (span && span.innerText.trim() === tabName) {
        link.parentElement.classList.add('active');
      }
    });

    // Hide all tabs
    tabs.forEach(t => {
      t.style.display = 'none';
      t.classList.remove('fade-in');
    });

    // Show selected tab
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
      selectedTab.style.display = 'block';
      // Trigger reflow to restart CSS animation
      void selectedTab.offsetWidth;
      selectedTab.classList.add('fade-in');
    }
    
    // Scroll to top on mobile smoothly
    if (window.innerWidth < 992) {
      document.querySelector('.col-lg-9').scrollIntoView({ behavior: 'smooth' });
    }
  }

  tabLinks.forEach(link => {
    const span = link.querySelector('span');
    if (!span) return;
    
    const text = span.innerText.trim();
    
    if (text === 'Log Out') {
      link.href = 'login.html';
      link.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('libraryLoggedIn');
        localStorage.removeItem('libraryUserEmail');
        localStorage.removeItem('libraryUserName');
        window.location.href = 'login.html';
      });
      return;
    }
    
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(text);
    });
  });

  // Handle "View All" links on the Overview tab
  document.querySelectorAll('.view-all-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = link.getAttribute('data-target');
      if (targetTab) {
        switchTab(targetTab);
      }
    });
  });

  // Handle unstyled dummy buttons to make them functional alerts
  document.querySelectorAll('button[type="button"]').forEach(btn => {
    if (!btn.hasAttribute('onclick')) {
      if (!btn.classList.contains('btn')) {
        btn.classList.add('btn', 'btn-sm', 'btn-outline-primary');
      }
      
      btn.addEventListener('click', () => {
        let text = btn.innerText.trim();
        if (text === 'Renew') alert('Item successfully renewed!');
        else if (text === 'Cancel') alert('Reservation cancelled.');
        else if (text === 'Reserve') alert('Item added to reservations.');
        else if (text === 'Join Queue') alert('You are now in the waitlist queue.');
        else if (text === 'Borrow Again') alert('Item added to your reservations.');
        else alert('Action completed: ' + text);
      });
    }
  });

  // Settings form handling
  const settingsForm = document.getElementById('settings-form');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = settingsForm.querySelector('button[type="submit"]');
      const originalText = btn.innerText;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Saving...';
      
      setTimeout(() => {
        btn.innerHTML = 'Saved Successfully!';
        btn.classList.replace('btn-primary', 'btn-success');
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.classList.replace('btn-success', 'btn-primary');
        }, 2000);
      }, 800);
    });
  }

  // Favorites Rendering Logic
  function renderFavorites() {
    const overviewList = document.getElementById("overview-favorites-list");
    const tabList = document.getElementById("tab-favorites-list");
    
    if (typeof books === "undefined") return;

    let favorites = JSON.parse(localStorage.getItem("libraryFavorites") || "[]");
    const favBooks = books.filter(b => favorites.includes(b.id));

    if (favBooks.length === 0) {
      const emptyMsg = `<div class="p-4 text-center text-muted">You haven't added any favorites yet. Explore the <a href="catalog.html">catalog</a> to find books you love!</div>`;
      if (overviewList) overviewList.innerHTML = emptyMsg;
      if (tabList) tabList.innerHTML = emptyMsg;
      return;
    }

    const html = favBooks.map(b => `
      <div class='item'>
        <img src='${b.image}' alt='${b.title}' onerror="this.src='images/books/book-1.svg'">
        <div class='item-info'>
          <strong><a href="book-details.html?id=${b.id}" class="text-dark text-decoration-none">${b.title}</a></strong>
          <p>${b.author}</p>
          <small class="text-warning">${'★'.repeat(Math.round(b.rating))}${'☆'.repeat(5 - Math.round(b.rating))}</small>
        </div>
        <div class='item-side'>
          <button type='button' class="btn btn-sm btn-outline-danger btn-remove-fav" data-id="${b.id}">Remove</button>
          <a href="reservation.html?book=${encodeURIComponent(b.title)}" class="btn btn-sm btn-primary mt-2">Reserve</a>
        </div>
      </div>
    `).join('');

    if (overviewList) overviewList.innerHTML = html;
    if (tabList) tabList.innerHTML = html;

    // Attach event listeners for remove buttons
    document.querySelectorAll(".btn-remove-fav").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const idToRemove = parseInt(e.target.getAttribute("data-id"));
        favorites = favorites.filter(id => id !== idToRemove);
        localStorage.setItem("libraryFavorites", JSON.stringify(favorites));
        renderFavorites();
      });
    });
  }

  renderFavorites();
});
