// ==========================================================================
// SOHAM KSHIRSAGAR PORTFOLIO — INTERACTIVITY, SCROLLSPY & CENTRALIZED DATA
// ==========================================================================

// ==========================================================================
// 1. CENTRALIZED EDITABLE EXPERIENCE DATA
// ==========================================================================
/**
 * Centralized editable data object for internship & professional experience.
 * Update this object in ONE place to reflect changes across the portfolio.
 */
const experienceData = {
  role: "Data Science & Analytics Intern",
  company: "She Can Foundation",
  status: "Currently Ongoing",
  location: "Remote",
  description: "Working as a Data Science & Analytics Intern at She Can Foundation, contributing to data-driven initiatives focused on collecting, analyzing, and communicating insights from data. The role provides hands-on exposure to practical data science and analytics workflows while supporting projects aligned with the organization's mission of empowering women through data-driven decision-making.",
  roleFocus: [
    "Data collection and analysis",
    "Identifying trends and patterns",
    "Data visualization and reporting",
    "Python and SQL",
    "Data-driven decision support",
    "Research and analytical problem-solving"
  ]
};

// Render Experience into DOM
function renderExperience() {
  const container = document.getElementById('experienceContainer');
  if (!container) return;

  const roleFocusHtml = experienceData.roleFocus && experienceData.roleFocus.length > 0 ? `
    <div class="exp-role-focus-block">
      <h5>Role Focus</h5>
      <div class="exp-focus-grid">
        ${experienceData.roleFocus.map(item => `
          <div class="exp-focus-item">
            <span class="exp-focus-dot"></span>
            <span>${item}</span>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  container.innerHTML = `
    <article class="experience-card reveal visible">
      <div class="exp-glow-layer"></div>
      <div class="experience-card-header">
        <div class="exp-header-left">
          <div class="exp-badge-row">
            <span class="exp-role-badge">INTERNSHIP EXPERIENCE</span>
            <span class="exp-type-badge">${experienceData.location}</span>
          </div>
          <h3 class="exp-role-title">${experienceData.role}</h3>
          <div class="exp-company-row">
            <span class="exp-company-icon">🏢</span>
            <h4 class="exp-company-name">${experienceData.company}</h4>
          </div>
        </div>
        <div class="exp-status-badge">
          <span class="pulse-dot"></span>
          <span>${experienceData.status.toUpperCase()}</span>
        </div>
      </div>
      
      <div class="experience-card-body">
        <p class="exp-summary-text">${experienceData.description}</p>
        ${roleFocusHtml}
      </div>
    </article>
  `;
}

// ==========================================================================
// 2. ACTIVE NAVIGATION SCROLLSPY (INDICATES CURRENT SECTION)
// ==========================================================================
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  if (sections.length === 0) return;

  const scrollPos = window.scrollY + 160; // Offset for fixed top navbar
  let currentSectionId = '';

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      currentSectionId = section.getAttribute('id');
    }
  });

  // Default to home if near the top
  if (!currentSectionId && window.scrollY < 250) {
    currentSectionId = 'home';
  }

  // Update desktop links
  document.querySelectorAll('.nav-desktop-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const targetId = href.substring(1);
      if (targetId === currentSectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });

  // Update drawer links
  document.querySelectorAll('.drawer-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const targetId = href.substring(1);
      if (targetId === currentSectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('load', updateActiveNav);

// ==========================================================================
// 3. VERIFIED PROJECTS DATABASE (FOR MODALS & DETAILS)
// ==========================================================================
const projectDetails = {
  decision: {
    kicker: 'JAVA · SWING · JDBC · MYSQL',
    title: 'Academic Decision Engine',
    description: 'A Java desktop application designed to evaluate academic risk using student-related academic indicators such as attendance, internal marks, final marks, and backlog count.',
    overview: 'Engineered with Java Swing GUI and JDBC connectivity to a MySQL database for structured academic indicator analysis and risk evaluation.',
    tags: ['Java', 'Java Swing', 'JDBC', 'MySQL'],
    github: 'https://github.com/kshirsagarsoham95-hub/Academic_Decision_Engine'
  },
  tasksync: {
    kicker: 'HTML · CSS · JAVASCRIPT · NODE.JS',
    title: 'TaskSync',
    description: 'A task management web application featuring task organization, subtasks, focus functionality, timers, Kanban-style workflow, Gantt chart functionality, and AI-assisted features.',
    overview: 'Built using HTML, CSS, JavaScript, and Node.js with interactive task tracking, Kanban board view, Gantt timeline, and focus productivity tools.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    github: 'https://github.com/kshirsagarsoham95-hub/TaskSync'
  }
};

// ==========================================================================
// 4. THEME MANAGEMENT
// ==========================================================================
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const drawerThemeToggle = document.getElementById('drawerThemeToggle');
const savedTheme = localStorage.getItem('portfolio_theme');

if (savedTheme === 'light') {
  body.classList.add('light');
}

function toggleTheme() {
  body.classList.toggle('light');
  const isLight = body.classList.contains('light');
  localStorage.setItem('portfolio_theme', isLight ? 'light' : 'dark');
}

if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
if (drawerThemeToggle) drawerThemeToggle.addEventListener('click', toggleTheme);

// Current Year in Footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ==========================================================================
// 5. NAVIGATION DRAWER
// ==========================================================================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const menuDrawer = document.getElementById('menuDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawerLinks = document.querySelectorAll('.drawer-links a');

function openDrawer() {
  if (hamburgerBtn) hamburgerBtn.classList.add('active');
  if (menuDrawer) menuDrawer.classList.add('open');
  if (drawerBackdrop) drawerBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  if (hamburgerBtn) hamburgerBtn.classList.remove('active');
  if (menuDrawer) menuDrawer.classList.remove('open');
  if (drawerBackdrop) drawerBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', () => {
    if (menuDrawer && menuDrawer.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });
}

if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

// ==========================================================================
// 6. SCROLL REVEAL OBSERVER
// ==========================================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

function initReveals() {
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ==========================================================================
// 7. MODAL INTERACTION
// ==========================================================================
const modal = document.getElementById('projectModal');
function openProjectModal(key) {
  const p = projectDetails[key];
  if (!p || !modal) return;

  const kicker = document.getElementById('modalKicker');
  const title = document.getElementById('modalTitle');
  const desc = document.getElementById('modalDescription');
  const overview = document.getElementById('modalOverview');
  const tagsContainer = document.getElementById('modalTags');
  const githubLink = document.getElementById('modalGithub');

  if (kicker) kicker.textContent = p.kicker;
  if (title) title.textContent = p.title;
  if (desc) desc.textContent = p.description;
  if (overview) overview.textContent = p.overview;
  if (tagsContainer) tagsContainer.innerHTML = p.tags.map(tag => `<span>${tag}</span>`).join('');
  if (githubLink) githubLink.href = p.github;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Project Card Event Listeners
function initProjectCards() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const projectKey = card.dataset.project;
      if (projectKey) openProjectModal(projectKey);
    });
  });
}

const modalCloseBtn = document.querySelector('.modal-close');
const modalBackdrop = document.querySelector('.modal-backdrop');

if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeDrawer();
  }
});

// ==========================================================================
// 8. TOAST NOTIFICATION
// ==========================================================================
function showToast(msg) {
  const existing = document.getElementById('toastNotification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toastNotification';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: #0f172a;
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.4);
    padding: 10px 18px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    z-index: 9999;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 350);
  }, 2500);
}

// ==========================================================================
// 9. INITIALIZE ON DOM LOAD
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderExperience();
  initProjectCards();
  initReveals();
  updateActiveNav();
});

// Run once immediately in case script loads after DOM
renderExperience();
initProjectCards();
initReveals();
updateActiveNav();
