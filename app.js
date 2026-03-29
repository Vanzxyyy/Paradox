const loginPage = document.getElementById('loginPage');
const mainShell = document.getElementById('mainShell');
const loginForm = document.getElementById('loginForm');
const menuItems = document.querySelectorAll('.menu-item');
const views = document.querySelectorAll('.view');
const pageTitle = document.getElementById('pageTitle');
const pageLinkers = document.querySelectorAll('[data-page-link]');
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

const titles = {
  dashboard: 'Dashboard Overview',
  instances: 'EA Instances',
  detail: 'EA Detail',
  license: 'License Center',
  settings: 'Settings / Profile',
  admin: 'Admin Panel'
};

function showShell() {
  loginPage.classList.remove('active');
  mainShell.classList.add('active');
}

function goPage(pageId) {
  views.forEach((view) => view.classList.remove('active'));
  menuItems.forEach((item) => item.classList.toggle('active', item.dataset.page === pageId));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    pageTitle.textContent = titles[pageId] || 'Paradox';
  }
}

function switchTab(tabId) {
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === tabId));
  tabContents.forEach((tab) => tab.classList.toggle('active', tab.id === `tab-${tabId}`));
}

loginForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  showShell();
  goPage('dashboard');
});

menuItems.forEach((item) => {
  item.addEventListener('click', () => goPage(item.dataset.page));
});

pageLinkers.forEach((el) => {
  el.addEventListener('click', () => goPage(el.dataset.pageLink));
});

tabs.forEach((tab) => {
  tab.addEventListener('click', () => switchTab(tab.dataset.tab));
});
