const STORAGE_KEY = 'kindledger_vanilla_v1';

const CATEGORIES = [
  { id: 'old-age', name: 'Old Age Homes', headBg: '#CCFBF1', barColor: '#14B8A6', btnClass: 'btn-teal', goal: 50000, raised: 34200, donations: 412, desc: 'Medical checkups, mobility aids, nutritious meals, and elder dignity care.' },
  { id: 'orphanage', name: 'Orphanages & Youth Homes', headBg: '#E0F2FE', barColor: '#0EA5E9', btnClass: 'btn-indigo', goal: 60000, raised: 46800, donations: 538, desc: 'Schooling supplies, safe housing, books, and mentorship for children.' },
  { id: 'special-children', name: 'Special Children Homes', headBg: '#EDE9FE', barColor: '#8B5CF6', btnClass: 'btn-indigo', goal: 45000, raised: 31900, donations: 289, desc: 'Speech therapy, sensory classrooms, and adaptive assistive devices.' },
  { id: 'rehab', name: 'Rehabilitation Centers', headBg: '#FEF3C7', barColor: '#F59E0B', btnClass: 'btn-amber', goal: 40000, raised: 27600, donations: 241, desc: 'Physical therapy, counseling, vocational training, and recovery support.' },
  { id: 'food-bank', name: 'Community Food Banks', headBg: '#D1FAE5', barColor: '#10B981', btnClass: 'btn-teal', goal: 55000, raised: 44100, donations: 695, desc: 'Fresh produce boxes, community kitchens, and zero-waste grocery hubs.' },
  { id: 'disaster', name: 'Disaster & Epidemic Relief', headBg: '#FFE4E6', barColor: '#F43F5E', btnClass: 'btn-rose', goal: 80000, raised: 61400, donations: 784, desc: 'Clean water kits, emergency shelters, antibiotics, and rapid airlifts.' }
];

const CARE_CENTERS = [
  { id: 'c1', category: 'old-age', name: 'Silver Oaks Elder Sanctuary', city: 'Seattle, WA', residents: '84 Seniors', allocation: '45% Healthcare · 35% Meals · 20% Mobility', headBg: '#CCFBF1' },
  { id: 'c2', category: 'orphanage', name: 'Sunrise Haven Children Home', city: 'Portland, OR', residents: '62 Children', allocation: '50% Education · 30% Nutrition · 20% Housing', headBg: '#E0F2FE' },
  { id: 'c3', category: 'special-children', name: 'BrightSteps Inclusive Home', city: 'Tacoma, WA', residents: '40 Children', allocation: '55% Therapy · 25% Sensory Tools · 20% Care Staff', headBg: '#EDE9FE' },
  { id: 'c4', category: 'rehab', name: 'NewHorizon Recovery Center', city: 'Bellevue, WA', residents: '55 Residents', allocation: '40% Medical Rehab · 35% Vocational Skills · 25% Counseling', headBg: '#FEF3C7' }
];

const LOCAL_PLACES = [
  { id: 'p1', category: 'food-bank', name: 'Rainier Valley Community Food Bank', address: '4205 Rainier Ave S, Seattle', hours: 'Mon–Sat · 9 AM – 5 PM', needs: 'Dry grains, baby formula, canned protein', lat: 47.565, lng: -122.288 },
  { id: 'p2', category: 'old-age', name: 'Silver Oaks Elder Sanctuary', address: '1820 Greenwood Ave N, Seattle', hours: 'Daily · 10 AM – 6 PM', needs: 'Wheelchairs, winter shawls, glucose strips', lat: 47.680, lng: -122.355 },
  { id: 'p3', category: 'orphanage', name: 'Sunrise Haven Children Home', address: '912 Capitol Hill Way, Seattle', hours: 'Tue–Sun · 10 AM – 4 PM', needs: 'Backpacks, notebooks, warm jackets', lat: 47.624, lng: -122.321 },
  { id: 'p4', category: 'special-children', name: 'BrightSteps Inclusive Home', address: '3104 Ballard Ave NW, Seattle', hours: 'Mon–Fri · 9 AM – 5 PM', needs: 'Sensory kits, braille books, art supplies', lat: 47.666, lng: -122.382 },
  { id: 'p5', category: 'rehab', name: 'NewHorizon Recovery Center', address: '510 Lakeview Blvd, Bellevue', hours: 'Daily · 8 AM – 7 PM', needs: 'Hygiene kits, physical therapy bands', lat: 47.610, lng: -122.201 },
  { id: 'p6', category: 'disaster', name: 'Pacific Rapid Relief Depot', address: '205 Harbor Island Way, Seattle', hours: '24/7 Emergency Drop-Off', needs: 'Water filters, solar lanterns, first-aid kits', lat: 47.578, lng: -122.351 }
];

const PAYMENT_OPTIONS = [
  { id: 'card', name: 'Credit / Debit Card', detail: 'Visa, Mastercard, Amex · 0% donor fee' },
  { id: 'upi', name: 'UPI / Instant Bank Transfer', detail: 'Zero processing fee · Instant receipt' },
  { id: 'paypal', name: 'PayPal Giving', detail: 'One-click verified charitable checkout' },
  { id: 'bank', name: 'ACH / Wire Transfer', detail: 'Best for institutional & large grants' }
];

const REWARDS = [
  { id: 'r1', title: 'Community Hero Badge', cost: 200, desc: 'Verified supporter badge added to your donor profile.', bg: '#CCFBF1' },
  { id: 'r2', title: 'Sponsor 5 Hot Meals', cost: 400, desc: 'Redeem points to fund 5 hot meals at a local food bank.', bg: '#FFE4E6' },
  { id: 'r3', title: 'Plant 2 Native Trees', cost: 600, desc: 'Reforestation certificate issued in your name.', bg: '#D1FAE5' },
  { id: 'r4', title: 'Local Eco-Cafe Voucher', cost: 900, desc: '$15 partner voucher thanking active community donors.', bg: '#FEF3C7' }
];

const MISSIONS = [
  { id: 'm1', title: 'Coastal Flood Water & Hygiene Drive', region: 'Delta Basin District', slots: '18 volunteers needed', bg: '#FFE4E6' },
  { id: 'm2', title: 'Seasonal Flu & Epidemic Care Packs', region: 'Metro Health Zone', slots: '12 medical/logistics volunteers', bg: '#FEF3C7' },
  { id: 'm3', title: 'Weekend Food Bank Sorting & Delivery', region: 'Seattle & Bellevue Hubs', slots: '25 drivers & packers', bg: '#D1FAE5' }
];

const SKILLS = ['Medical / First Aid', 'Food Logistics', 'Driving / Delivery', 'Caregiving', 'Counseling', 'Translation'];

function defaultState() {
  return {
    categories: JSON.parse(JSON.stringify(CATEGORIES)),
    urgentNeeds: [
      { id: 'u1', title: 'Flood Relief — Clean Water & ORS Kits', region: 'Riverbank District', severity: 'Critical', needed: 500, fulfilled: 340, unit: 'kits', updated: '2 mins ago', bg: '#FFE4E6' },
      { id: 'u2', title: 'Viral Outbreak — Masks & Fever Meds', region: 'Eastside Ward', severity: 'High', needed: 800, fulfilled: 590, unit: 'packs', updated: '6 mins ago', bg: '#FEF3C7' }
    ],
    ledger: [
      { id: 'KL-9042', donor: 'Aarav Mehta', category: 'old-age', center: 'Silver Oaks Elder Sanctuary', payment: 'UPI / Instant Bank Transfer', amount: 120, date: '2026-11-28', stage: 4, note: 'Mobility & medicine support' },
      { id: 'KL-9041', donor: 'Elena Vance', category: 'orphanage', center: 'Sunrise Haven Children Home', payment: 'Credit / Debit Card', amount: 75, date: '2026-11-28', stage: 3, note: 'Winter school books' },
      { id: 'KL-9040', donor: 'Marcus Reed', category: 'disaster', center: 'Flood Relief — Clean Water & ORS Kits', payment: 'PayPal Giving', amount: 200, date: '2026-11-27', stage: 4, note: 'Emergency water filters' }
    ],
    volunteers: [
      { name: 'Priya Nair', city: 'Seattle, WA', mission: 'Coastal Flood Water & Hygiene Drive', skills: ['Medical / First Aid', 'Caregiving'], availability: 'Weekends' }
    ],
    points: 950,
    preferredPayment: 'card',
    claimedRewards: [],
    myDonations: [
      { date: '2026-11-28', receipt: 'KL-9041', category: 'Orphanages & Youth Homes', center: 'Sunrise Haven Children Home', payment: 'Credit / Debit Card', amount: 75, points: 750 }
    ]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultState();
  } catch {
    return defaultState();
  }
}

let state = loadState();
let activeTab = 'overview';
let activeCenterFilter = 'all';
let activeMapFilter = 'all';
let selectedPlaceId = LOCAL_PLACES[0].id;
let expandedLedgerId = null;
let selectedSkills = ['Food Logistics'];
let leafletMap = null;
let mapMarkers = [];

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatMoney(n) {
  return '$' + Number(n).toLocaleString();
}

function getCategory(id) {
  return state.categories.find(c => c.id === id) || state.categories[0];
}

// Navigation
function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-view').forEach(sec => {
    sec.classList.toggle('active', sec.id === 'view-' + tabId);
  });
  if (tabId === 'map') {
    setTimeout(initOrRefreshMap, 60);
  }
}

document.querySelectorAll('.nav-tab').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// Render All
function renderAll() {
  document.getElementById('nav-points').textContent = state.points.toLocaleString();
  renderOverview();
  renderCenters();
  renderMapSidebar();
  renderVolunteer();
  renderPortfolio();
}

function renderOverview() {
  const totalDonations = state.categories.reduce((s, c) => s + c.donations, 0);
  const totalRaised = state.categories.reduce((s, c) => s + c.raised, 0);

  const kpis = [
    { label: 'Total Donations Made', value: totalDonations.toLocaleString(), bg: '#CCFBF1' },
    { label: 'Total Funds Tracked', value: formatMoney(totalRaised), bg: '#D1FAE5' },
    { label: 'Active Care Centers', value: CARE_CENTERS.length + LOCAL_PLACES.length, bg: '#EDE9FE' },
    { label: 'Your Impact Points', value: state.points.toLocaleString(), bg: '#FEF3C7' }
  ];

  document.getElementById('kpi-grid').innerHTML = kpis.map(k => `
    <div class="kpi-box" style="background-color:${k.bg}">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value mono">${k.value}</div>
    </div>
  `).join('');

  document.getElementById('category-grid').innerHTML = state.categories.map(c => {
    const pct = Math.min(100, Math.round((c.raised / c.goal) * 100));
    return `
      <div class="card">
        <div class="cat-card-head" style="background-color:${c.headBg}">
          <strong>${c.name}</strong>
          <span class="mono">${c.donations} donations</span>
        </div>
        <div class="card-body">
          <p class="muted">${c.desc}</p>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%; background-color:${c.barColor}"></div>
          </div>
          <div class="stat-row mono">
            <span>Raised: <strong>${formatMoney(c.raised)}</strong></span>
            <span>Goal: ${formatMoney(c.goal)} (${pct}%)</span>
          </div>
          <button class="btn ${c.btnClass} full-width" onclick="openDonateModal('${c.id}')">Donate to ${c.name}</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('urgent-needs-list').innerHTML = state.urgentNeeds.map(u => {
    const pct = Math.min(100, Math.round((u.fulfilled / u.needed) * 100));
    return `
      <div class="card">
        <div class="card-head-strip" style="background-color:${u.bg}">
          <strong>${u.title}</strong>
          <span class="mono">${u.severity} · ${u.updated}</span>
        </div>
        <div class="card-body">
          <p class="muted">Affected Region: <strong>${u.region}</strong></p>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%; background-color:#F43F5E"></div>
          </div>
          <div class="stat-row mono">
            <span>${u.fulfilled} / ${u.needed} ${u.unit} funded</span>
            <span>${pct}%</span>
          </div>
          <button class="btn btn-rose" onclick="openDonateModal('disaster', '${u.title.replace(/'/g, "\\'")}')">Send Urgent Aid</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('places-grid').innerHTML = LOCAL_PLACES.map(p => `
    <div class="place-mini-card">
      <strong>${p.name}</strong>
      <p class="muted mt-8">${p.address}</p>
      <p class="muted">${p.hours}</p>
      <p class="mt-8" style="font-size:0.86rem"><strong>Needs:</strong> ${p.needs}</p>
    </div>
  `).join('');
}

function renderCenters() {
  const filterOptions = [
    { id: 'all', name: 'All Centers' },
    ...state.categories.slice(0, 4)
  ];

  document.getElementById('center-filters').innerHTML = filterOptions.map(f => `
    <button class="filter-btn ${activeCenterFilter === f.id ? 'active' : ''}" onclick="setCenterFilter('${f.id}')">${f.name}</button>
  `).join('');

  const visibleCenters = activeCenterFilter === 'all'
    ? CARE_CENTERS
    : CARE_CENTERS.filter(c => c.category === activeCenterFilter);

  document.getElementById('centers-grid').innerHTML = visibleCenters.map(c => {
    const cat = getCategory(c.category);
    return `
      <div class="card">
        <div class="card-head-strip" style="background-color:${c.headBg}">
          <strong>${c.name}</strong>
          <span>${c.city}</span>
        </div>
        <div class="card-body">
          <p><strong>Category:</strong> ${cat.name} · <strong>Residents:</strong> ${c.residents}</p>
          <p class="muted mt-8"><strong>Audited Split:</strong> ${c.allocation}</p>
          <div class="mt-12">
            <button class="btn ${cat.btnClass}" onclick="openDonateModal('${c.category}', '${c.name.replace(/'/g, "\\'")}')">Donate to Center</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  renderLedger();
}

function setCenterFilter(id) {
  activeCenterFilter = id;
  renderCenters();
}

function renderLedger() {
  const q = (document.getElementById('ledger-search').value || '').toLowerCase();
  const rows = state.ledger.filter(r =>
    r.id.toLowerCase().includes(q) ||
    r.donor.toLowerCase().includes(q) ||
    r.center.toLowerCase().includes(q)
  );

  const stageNames = ['1. Received', '2. Allocated', '3. Dispatched', '4. Verified Delivered'];

  document.getElementById('ledger-tbody').innerHTML = rows.map(r => {
    const cat = getCategory(r.category);
    const expanded = expandedLedgerId === r.id;
    return `
      <tr class="ledger-row" onclick="toggleLedgerRow('${r.id}')">
        <td class="mono"><strong>${r.id}</strong></td>
        <td>${r.donor}</td>
        <td>${cat.name}<br><span class="muted">${r.center}</span></td>
        <td>${r.payment}</td>
        <td class="mono"><strong>${formatMoney(r.amount)}</strong></td>
        <td><span class="stage-tag bg-mint">${stageNames[r.stage - 1]}</span></td>
      </tr>
      ${expanded ? `
        <tr>
          <td colspan="6">
            <div class="stage-steps">
              ${stageNames.map((s, idx) => `
                <div class="stage-step ${r.stage >= idx + 1 ? 'done' : ''}">
                  <strong>${s}</strong><br/>
                  <span class="muted">${r.stage >= idx + 1 ? 'Confirmed on ledger' : 'Pending verification'}</span>
                </div>
              `).join('')}
            </div>
          </td>
        </tr>
      ` : ''}
    `;
  }).join('');
}

function toggleLedgerRow(id) {
  expandedLedgerId = expandedLedgerId === id ? null : id;
  renderLedger();
}

document.getElementById('ledger-search').addEventListener('input', renderLedger);

// Map Logic (Leaflet + Graceful Fallback)
function getFilteredPlaces() {
  const q = (document.getElementById('map-search').value || '').toLowerCase();
  return LOCAL_PLACES.filter(p => {
    const matchCat = activeMapFilter === 'all' || p.category === activeMapFilter;
    const matchQuery = !q || p.name.toLowerCase().includes(q) || p.needs.toLowerCase().includes(q) || p.address.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });
}

function renderMapSidebar() {
  const filters = [{ id: 'all', name: 'All Places' }, ...state.categories];
  document.getElementById('map-filters').innerHTML = filters.map(f => `
    <button class="filter-btn ${activeMapFilter === f.id ? 'active' : ''}" onclick="setMapFilter('${f.id}')">${f.name}</button>
  `).join('');

  const places = getFilteredPlaces();
  document.getElementById('map-places-list').innerHTML = places.map(p => `
    <div class="map-place-item ${selectedPlaceId === p.id ? 'selected' : ''}" onclick="focusPlace('${p.id}')">
      <strong>${p.name}</strong>
      <p class="muted">${p.address}</p>
      <p style="font-size:0.84rem; margin-top:4px;"><strong>Drop-off needs:</strong> ${p.needs}</p>
    </div>
  `).join('') || '<p class="muted">No matching locations found.</p>';
}

function setMapFilter(id) {
  activeMapFilter = id;
  renderMapSidebar();
  initOrRefreshMap();
}

function focusPlace(id) {
  selectedPlaceId = id;
  renderMapSidebar();
  const place = LOCAL_PLACES.find(p => p.id === id);
  if (leafletMap && place) {
    leafletMap.setView([place.lat, place.lng], 13);
  }
}

function initOrRefreshMap() {
  const container = document.getElementById('map-canvas');
  if (typeof L === 'undefined') {
    container.innerHTML = '<div style="padding:24px;"><strong>Interactive Map List Mode</strong><p class="muted">Connect to the internet to load map tiles, or select any verified charity from the list on the right.</p></div>';
    return;
  }

  if (!leafletMap) {
    leafletMap = L.map('map-canvas').setView([47.62, -122.33], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMap);
  }

  leafletMap.invalidateSize();
  mapMarkers.forEach(m => m.remove());
  mapMarkers = [];

  getFilteredPlaces().forEach(p => {
    const marker = L.marker([p.lat, p.lng]).addTo(leafletMap);
    marker.bindPopup(`<strong>${p.name}</strong><br>${p.address}<br><em>${p.needs}</em>`);
    marker.on('click', () => {
      selectedPlaceId = p.id;
      renderMapSidebar();
    });
    mapMarkers.push(marker);
  });
}

document.getElementById('map-search-btn').addEventListener('click', () => {
  renderMapSidebar();
  initOrRefreshMap();
});

document.getElementById('use-location-btn').addEventListener('click', () => {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(pos => {
    if (leafletMap) {
      leafletMap.setView([pos.coords.latitude, pos.coords.longitude], 13);
      L.circleMarker([pos.coords.latitude, pos.coords.longitude], { radius: 8, color: '#E11D48' }).addTo(leafletMap).bindPopup('Your Location').openPopup();
    }
  });
});

// Volunteer
function renderVolunteer() {
  document.getElementById('missions-list').innerHTML = MISSIONS.map(m => `
    <div class="card">
      <div class="card-head-strip" style="background-color:${m.bg}">
        <strong>${m.title}</strong>
        <span>${m.region}</span>
      </div>
      <div class="card-body">
        <p class="muted">${m.slots}</p>
      </div>
    </div>
  `).join('');

  document.getElementById('vol-mission').innerHTML = MISSIONS.map(m => `<option value="${m.title}">${m.title}</option>`).join('');

  document.getElementById('vol-skills').innerHTML = SKILLS.map(skill => `
    <button type="button" class="skill-btn ${selectedSkills.includes(skill) ? 'active' : ''}" onclick="toggleSkill('${skill}')">${skill}</button>
  `).join('');

  document.getElementById('volunteers-list').innerHTML = state.volunteers.map(v => `
    <div class="card p-20">
      <strong>${v.name}</strong> · <span class="muted">${v.city}</span>
      <p style="font-size:0.88rem; margin-top:4px;">Mission: <strong>${v.mission}</strong></p>
      <p class="muted">Skills: ${v.skills.join(', ')} · ${v.availability}</p>
    </div>
  `).join('');
}

function toggleSkill(skill) {
  if (selectedSkills.includes(skill)) {
    if (selectedSkills.length > 1) selectedSkills = selectedSkills.filter(s => s !== skill);
  } else {
    selectedSkills.push(skill);
  }
  renderVolunteer();
}

document.getElementById('volunteer-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('vol-name').value.trim();
  const city = document.getElementById('vol-city').value.trim();
  const mission = document.getElementById('vol-mission').value;
  const availability = document.getElementById('vol-availability').value;

  state.volunteers.unshift({ name, city, mission, skills: [...selectedSkills], availability });
  state.points += 150;
  saveState();
  e.target.reset();
  showThankYouBanner(`Thank you for volunteering, ${name}! You earned +150 Impact Points.`);
  renderAll();
});

// Portfolio & Rewards
function renderPortfolio() {
  const totalGiven = state.myDonations.reduce((s, d) => s + d.amount, 0);
  document.getElementById('portfolio-summary').innerHTML = `
    <div>
      <h2>Your Donor Portfolio &amp; Rewards</h2>
      <p class="muted">Total Personal Contributions: <strong class="mono">${formatMoney(totalGiven)}</strong> · ${state.myDonations.length} verified receipts</p>
    </div>
    <div class="points-box">
      <span class="points-label">Available Points</span>
      <strong class="mono">${state.points.toLocaleString()}</strong>
    </div>
  `;

  document.getElementById('payment-options-list').innerHTML = PAYMENT_OPTIONS.map(opt => `
    <div class="payment-item ${state.preferredPayment === opt.id ? 'preferred' : ''}">
      <div>
        <strong>${opt.name}</strong>
        <p class="muted">${opt.detail}</p>
      </div>
      <button class="btn ${state.preferredPayment === opt.id ? 'btn-teal' : 'btn-outline'}" onclick="setPreferredPayment('${opt.id}')">
        ${state.preferredPayment === opt.id ? 'Preferred' : 'Set Default'}
      </button>
    </div>
  `).join('');

  document.getElementById('rewards-grid').innerHTML = REWARDS.map(r => `
    <div class="card">
      <div class="card-head-strip" style="background-color:${r.bg}">
        <strong>${r.title}</strong>
        <span class="mono">${r.cost} pts</span>
      </div>
      <div class="card-body">
        <p class="muted">${r.desc}</p>
        <button class="btn btn-indigo full-width mt-12" ${state.points < r.cost ? 'disabled' : ''} onclick="redeemReward('${r.id}')">
          ${state.points >= r.cost ? 'Redeem Reward' : 'Need More Points'}
        </button>
      </div>
    </div>
  `).join('');

  document.getElementById('claimed-rewards-list').innerHTML = state.claimedRewards.length
    ? state.claimedRewards.map(c => `<div class="claimed-item"><strong>${c.title}</strong> · Code: <span class="mono">${c.code}</span></div>`).join('')
    : '<p class="muted">No rewards claimed yet. Donate or volunteer to earn Impact Points!</p>';

  document.getElementById('my-donations-tbody').innerHTML = state.myDonations.map(d => `
    <tr>
      <td class="mono">${d.date}</td>
      <td class="mono"><strong>${d.receipt}</strong></td>
      <td>${d.category}</td>
      <td>${d.center}</td>
      <td>${d.payment}</td>
      <td class="mono"><strong>${formatMoney(d.amount)}</strong></td>
      <td class="mono">+${d.points}</td>
    </tr>
  `).join('');
}

function setPreferredPayment(id) {
  state.preferredPayment = id;
  saveState();
  renderPortfolio();
}

function redeemReward(id) {
  const reward = REWARDS.find(r => r.id === id);
  if (!reward || state.points < reward.cost) return;
  state.points -= reward.cost;
  const code = 'KL-RWD-' + Math.floor(1000 + Math.random() * 9000);
  state.claimedRewards.unshift({ title: reward.title, code });
  saveState();
  showThankYouBanner(`Reward redeemed: ${reward.title} (Voucher Code: ${code})`);
  renderAll();
}

// Simulate Live Field Update
document.getElementById('simulate-update-btn').addEventListener('click', () => {
  const item = state.urgentNeeds[0];
  item.fulfilled = Math.min(item.needed, item.fulfilled + 20);
  item.updated = 'Just now';
  saveState();
  renderOverview();
});

// Donate Modal & Thank You Feature
const modal = document.getElementById('donate-modal');
const formView = document.getElementById('donate-form-view');
const thankYouView = document.getElementById('donate-thankyou-view');

function populateModalOptions(categoryId = 'old-age', centerName = '') {
  const catSelect = document.getElementById('don-category');
  catSelect.innerHTML = state.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  catSelect.value = categoryId;

  const paySelect = document.getElementById('don-payment');
  paySelect.innerHTML = PAYMENT_OPTIONS.map(p => `<option value="${p.name}">${p.name}</option>`).join('');
  const pref = PAYMENT_OPTIONS.find(p => p.id === state.preferredPayment);
  if (pref) paySelect.value = pref.name;

  updateCenterDropdown(centerName);
}

function updateCenterDropdown(preferredCenter = '') {
  const catId = document.getElementById('don-category').value;
  const centerSelect = document.getElementById('don-center');
  const matching = [
    ...CARE_CENTERS.filter(c => c.category === catId).map(c => c.name),
    ...LOCAL_PLACES.filter(p => p.category === catId).map(p => p.name),
    ...(catId === 'disaster' ? state.urgentNeeds.map(u => u.title) : [])
  ];
  const list = matching.length ? matching : [getCategory(catId).name + ' General Relief Fund'];
  centerSelect.innerHTML = list.map(name => `<option value="${name}">${name}</option>`).join('');
  if (preferredCenter && list.includes(preferredCenter)) centerSelect.value = preferredCenter;
}

document.getElementById('don-category').addEventListener('change', () => updateCenterDropdown());

function openDonateModal(categoryId = 'old-age', centerName = '') {
  formView.classList.remove('hidden');
  thankYouView.classList.add('hidden');
  populateModalOptions(categoryId, centerName);
  updatePointsPreview();
  modal.classList.remove('hidden');
}

function closeDonateModal() {
  modal.classList.add('hidden');
}

document.getElementById('open-donate-btn').addEventListener('click', () => openDonateModal());
document.getElementById('close-modal-btn').addEventListener('click', closeDonateModal);
document.getElementById('donate-again-btn').addEventListener('click', () => openDonateModal());
document.getElementById('view-portfolio-btn').addEventListener('click', () => {
  closeDonateModal();
  switchTab('portfolio');
});

document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('don-amount').value = btn.dataset.amount;
    updatePointsPreview();
  });
});

document.getElementById('don-amount').addEventListener('input', updatePointsPreview);

function updatePointsPreview() {
  const amt = Math.max(1, Number(document.getElementById('don-amount').value) || 0);
  document.getElementById('points-preview').innerHTML = `You will earn <strong>+${(amt * 10).toLocaleString()} Impact Points</strong> with this donation.`;
}

document.getElementById('donate-form').addEventListener('submit', e => {
  e.preventDefault();
  const categoryId = document.getElementById('don-category').value;
  const center = document.getElementById('don-center').value;
  const amount = Math.max(1, Number(document.getElementById('don-amount').value));
  const payment = document.getElementById('don-payment').value;
  const note = document.getElementById('don-note').value.trim();

  const cat = getCategory(categoryId);
  cat.donations += 1;
  cat.raised += amount;

  const earnedPoints = amount * 10;
  state.points += earnedPoints;

  const receiptId = 'KL-' + Math.floor(1000 + Math.random() * 9000);
  const today = new Date().toISOString().slice(0, 10);

  state.ledger.unshift({
    id: receiptId,
    donor: 'You (Verified Donor)',
    category: categoryId,
    center,
    payment,
    amount,
    date: today,
    stage: 2,
    note
  });

  state.myDonations.unshift({
    date: today,
    receipt: receiptId,
    category: cat.name,
    center,
    payment,
    amount,
    points: earnedPoints
  });

  saveState();
  renderAll();

  document.getElementById('thankyou-details').innerHTML =
    `Your contribution of <strong>${formatMoney(amount)}</strong> to <strong>${center}</strong> (${cat.name}) is confirmed.<br>Receipt: <span class="mono">${receiptId}</span> · Earned <strong>+${earnedPoints} Impact Points</strong>.`;

  formView.classList.add('hidden');
  thankYouView.classList.remove('hidden');

  showThankYouBanner(`Thank you for donating ${formatMoney(amount)} to ${center}! Receipt ${receiptId} (+${earnedPoints} Impact Points).`);
});

function showThankYouBanner(text) {
  document.getElementById('banner-text').textContent = text;
  document.getElementById('thankyou-banner').classList.remove('hidden');
}

document.getElementById('close-banner-btn').addEventListener('click', () => {
  document.getElementById('thankyou-banner').classList.add('hidden');
});

// Initialize
renderAll();