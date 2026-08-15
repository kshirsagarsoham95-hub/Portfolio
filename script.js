// ==========================================================================
// SOHAM KSHIRSAGAR PORTFOLIO — INTERACTIVITY & LOGIC
// ==========================================================================

// Theme management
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

// Hamburger Menu & Slide-out Drawer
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

// Scroll Reveal Animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Project Deep Dive Database
const projectDetails = {
  community: {
    kicker: 'JAVA · JAVASCRIPT · TIDB CLOUD · SQL',
    title: 'Anonymous Community Problem Solving Platform',
    description: 'A platform empowering community members to report civic and institutional issues anonymously, propose transparent solutions, and track problem resolution status without social friction or fear of bias.',
    overview: 'Engineered using Java, JavaScript, responsive modern frontend components, and TiDB Cloud for high-reliability distributed SQL storage. Implemented secure CRUD queries, status workflows, and responsive dashboard interfaces.',
    tags: ['Java', 'JavaScript', 'HTML5', 'CSS3', 'TiDB Cloud', 'MySQL / SQL', 'RESTful API'],
    github: 'https://github.com/kshirsagarsoham95-hub'
  },
  factory: {
    kicker: 'TABLEAU · MICROSOFT EXCEL · BUSINESS INTELLIGENCE',
    title: 'Factory Performance & Equality Analysis Dashboard',
    description: 'An interactive analytical dashboard engineered to track manufacturing line downtimes, isolate root cause machine failures, and analyze workforce equality distribution.',
    overview: 'Built comprehensive Tableau dashboards utilizing calculated fields, parameter controls, and multi-factor classification algorithms that categorize workforce equality into Fair, Unfair, and Highly Discriminative tiers to give leadership actionable operational clarity.',
    tags: ['Tableau Desktop', 'Microsoft Excel', 'Data Cleaning', 'Data Modeling', 'Downtime Analysis', 'KPI Dashboards'],
    github: 'https://github.com/kshirsagarsoham95-hub'
  },
  decision: {
    kicker: 'JAVA · SWING · JDBC · MYSQL',
    title: 'Academic Decision Engine',
    description: 'A desktop application created to evaluate student academic risk using attendance ratios, internal performance, backlog markers, and examination indicators.',
    overview: 'Built with Java Swing and connected via JDBC to a normalized MySQL database. Implements robust rule-based logic to categorize academic risk, generate diagnostic reports, and assist faculty in proactive student mentorship.',
    tags: ['Java', 'Java Swing', 'JDBC', 'MySQL', 'Relational Databases', 'Rule Engine'],
    github: 'https://github.com/kshirsagarsoham95-hub/Academic_Decision_Engine'
  },
  tasksync: {
    kicker: 'JAVASCRIPT · NODE.JS · KANBAN · GANTT',
    title: 'TaskSync Workflow & Productivity Suite',
    description: 'A full-scale productivity and task management suite featuring Kanban workflows, Gantt timeline tracking, multi-tenant isolation, and focus timers.',
    overview: 'Engineered a dynamic UI and robust client/server workflow that isolates tasks by user profiles, supports subtasks, tags, deadline management, and AI-assisted workflow planning.',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'REST APIs', 'Productivity Tools'],
    github: 'https://github.com/kshirsagarsoham95-hub/TaskSync'
  }
};

// Modal Interaction
const modal = document.getElementById('projectModal');
function openProjectModal(key) {
  const p = projectDetails[key];
  if (!p || !modal) return;

  document.getElementById('modalKicker').textContent = p.kicker;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalDescription').textContent = p.description;
  document.getElementById('modalOverview').textContent = p.overview;
  
  const tagsContainer = document.getElementById('modalTags');
  tagsContainer.innerHTML = p.tags.map(tag => `<span>${tag}</span>`).join('');
  
  const githubLink = document.getElementById('modalGithub');
  githubLink.href = p.github;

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
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const projectKey = card.dataset.project;
    if (projectKey) openProjectModal(projectKey);
  });
});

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

// Contact Quick Actions & Form Handler
function copyContact(text, label) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`${label} copied to clipboard!`);
    }).catch(() => {
      prompt('Copy to clipboard:', text);
    });
  } else {
    prompt('Copy to clipboard:', text);
  }
}

function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('contactName')?.value || '';
  const email = document.getElementById('contactEmail')?.value || '';
  const message = document.getElementById('contactMessage')?.value || '';

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const bodyText = encodeURIComponent(`Hi Soham,\n\n${message}\n\nFrom: ${name} (${email})`);
  
  window.location.href = `mailto:kshirsagarsoham95@gmail.com?subject=${subject}&body=${bodyText}`;
  showToast('Opening your email client...');
}

// Toast Notification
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
