const events = [
  { type: 'Networking', name: 'Community Networking Forum', date: '2026-05-24', dateLabel: 'May 24, 2026', place: 'Grand Hall', image: 'images/events/event-networking.png', desc: 'Connect with local leaders, creators, and readers in an open networking session.' },
  { type: 'Children', name: 'Children Story Circle', date: '2026-05-28', dateLabel: 'May 28, 2026', place: 'Kids Discovery Zone', image: 'images/events/event-children.png', desc: 'Interactive storytelling and music activities for children and families.' },
  { type: 'Community', name: 'Library Community Dinner', date: '2026-06-02', dateLabel: 'June 2, 2026', place: 'Community Lounge', image: 'images/events/event-dinner.png', desc: 'A welcoming gathering over dinner to celebrate literacy and neighborhood voices.' }
];

const grid = document.getElementById('events-grid');
const count = document.getElementById('events-count');
const search = document.getElementById('event-search');
const type = document.getElementById('event-type');
const from = document.getElementById('event-from');
const to = document.getElementById('event-to');
const clear = document.getElementById('clear-event-filters');

function render(items) {
  if (!grid) return;
  grid.innerHTML = items.map(ev => `
    <article class="col fade-in">
      <div class="card event-card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative">
        <div class="event-img-wrap position-relative">
          <span class="badge event-badge position-absolute top-0 end-0 m-3 rounded-pill px-3 py-2 z-2">${ev.type}</span>
          <img class="card-img-top event-photo z-1" src="${ev.image}" alt="${ev.name}">
        </div>
        <div class="card-body d-flex flex-column p-4">
          <h3 class="h4 fw-bold mb-3 text-dark">${ev.name}</h3>
          <div class="d-flex align-items-center mb-2 text-secondary small fw-medium">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="me-2 opacity-75"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            <span>${ev.dateLabel}</span>
          </div>
          <div class="d-flex align-items-center mb-3 text-secondary small fw-medium">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="me-2 opacity-75"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>${ev.place}</span>
          </div>
          <p class="card-text text-secondary flex-grow-1 lh-lg mt-2">${ev.desc}</p>
          <a class="btn event-btn mt-3 stretched-link fw-semibold rounded-pill py-2" href="event-details.html?event=${encodeURIComponent(ev.name)}">
            Reserve Seat
            <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>
      </div>
    </article>
  `).join('');
  if (count) count.textContent = `${items.length} Events`;
}

function apply() {
  const q = (search?.value || '').toLowerCase();
  const t = type?.value || '';
  const f = from?.value || '';
  const tt = to?.value || '';

  const out = events.filter(ev => {
    const qOk = !q || `${ev.name} ${ev.desc} ${ev.place}`.toLowerCase().includes(q);
    const tOk = !t || ev.type === t;
    const fOk = !f || ev.date >= f;
    const toOk = !tt || ev.date <= tt;
    return qOk && tOk && fOk && toOk;
  });
  render(out);
}

[search, type, from, to].forEach(el => el && el.addEventListener('input', () => { apply(); renderCalendar(); }));
if (clear) clear.addEventListener('click', () => { if(search) search.value=''; if(type) type.value=''; if(from) from.value=''; if(to) to.value=''; apply(); renderCalendar(); });
apply();

// Calendar Widget Logic
let currentCalendarDate = new Date(2026, 4, 1); // Default to May 2026

function renderCalendar() {
  const calWidget = document.getElementById('event-calendar-widget');
  if (!calWidget) return;

  const year = currentCalendarDate.getFullYear();
  const month = currentCalendarDate.getMonth();
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const currentMonthName = monthNames[month];

  // Get first day of month (0 = Sunday, 1 = Monday... but we want Mon-Sun week)
  let firstDay = new Date(year, month, 1).getDay();
  firstDay = firstDay === 0 ? 6 : firstDay - 1; // Make Monday = 0, Sunday = 6
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  let daysHtml = '';
  
  // Previous month's trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    daysHtml += `<span style="opacity: 0.2">${daysInPrevMonth - i}</span>`;
  }
  
  const selectedFrom = document.getElementById('event-from').value;

  // Current month's days
  for (let i = 1; i <= daysInMonth; i++) {
    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    const hasEvent = events.some(ev => ev.date === dateString);
    const isSelected = selectedFrom === dateString;
    
    let classes = [];
    if (hasEvent) classes.push('has-event');
    if (isSelected) classes.push('active-day');
    
    const classStr = classes.length ? ` class="${classes.join(' ')}"` : '';
    
    daysHtml += `<span${classStr} onclick="document.getElementById('event-from').value='${dateString}'; document.getElementById('event-to').value='${dateString}'; apply(); renderCalendar();">${String(i).padStart(2, '0')}</span>`;
  }
  
  // Next month's leading days to complete the 42-cell grid
  const totalCells = 42;
  const cellsUsed = firstDay + daysInMonth;
  for (let i = 1; i <= totalCells - cellsUsed; i++) {
    daysHtml += `<span style="opacity: 0.2">${String(i).padStart(2, '0')}</span>`;
  }

  calWidget.innerHTML = `
    <h2>Event Calendar</h2>
    <div class='cal-head'>
      <small>${year}</small>
      <strong>${currentMonthName}</strong>
    </div>
    <div class='cal-month'>
      <button type='button' id="prev-month-btn">&lt;</button>
      <strong>${currentMonthName} ${year}</strong>
      <button type='button' id="next-month-btn">&gt;</button>
    </div>
    <div class='week-head'><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
    <div class='days'>
      ${daysHtml}
    </div>
  `;

  document.getElementById('prev-month-btn').addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
  });
  
  document.getElementById('next-month-btn').addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
  });
}

renderCalendar();
