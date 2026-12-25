(() => {
  const STORAGE_KEY = 'yogeshPortfolioData';
  const MOTION_KEY = 'yogeshPortfolioMotion';
  const base = window.PORTFOLIO_DATA || {};
  let data = { ...base };
  try { const saved = localStorage.getItem(STORAGE_KEY); if (saved) data = { ...data, ...JSON.parse(saved) }; } catch (_) {}

  const $ = (selector, root = document) => root.querySelector(selector);
  const safe = (value = '') => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const setText = (selector, value) => { const el = $(selector); if (el) el.textContent = value || ''; };
  document.querySelectorAll('[data-bind]').forEach(el => { const key = el.dataset.bind; if (data[key] !== undefined) el.textContent = data[key]; });
  document.querySelectorAll('[data-href]').forEach(el => { const key = el.dataset.href; if (data[key]) el.href = data[key]; else el.removeAttribute('href'); });
  document.title = `${data.name || 'Portfolio'} — ${data.role || 'Developer'}`;
  setText('#year', new Date().getFullYear());

  const skills = $('#skillsList');
  if (skills) skills.innerHTML = (data.skills || []).map((skill, i) => `<span class="skill-chip"><small></small>${safe(skill)}</span>`).join('');
  const learning = $('#learningList');
  if (learning) learning.innerHTML = (data.learning || []).map(item => `<span>${safe(item)}</span>`).join('');

  const projects = $('#projectsGrid');
  if (projects) {
    if (!(data.projects || []).length) {
      projects.innerHTML = `<p class="project-empty">I’m building my first projects now. They’ll show up here once they’re ready to try.</p>`;
    } else {
      projects.innerHTML = data.projects.map((p, i) => `<article class="project-card"><div class="project-top"></div><h3>${safe(p.name)}</h3><p>${safe(p.description)}</p><div class="project-tags">${(p.tech || []).map(t => `<span>${safe(t)}</span>`).join('')}</div><div class="project-links">${p.demo ? `<a href="${safe(p.demo)}" target="_blank" rel="noreferrer">Live demo</a>` : ''}${p.github ? `<a href="${safe(p.github)}" target="_blank" rel="noreferrer">Source code</a>` : ''}</div></article>`).join('');
    }
  }
  const education = $('#educationList');
  if (education) education.innerHTML = (data.education || []).map((e, i) => `<article class="timeline-item"><div class="timeline-main"><h3>${safe(e.degree)}</h3><p>${safe(e.institution)}</p><small>${safe(e.detail || '')}</small></div><span class="timeline-period mono">${safe(e.period)}</span></article>`).join('');

  const email = $('#contactEmail');
  if (email) { email.textContent = `${data.email || 'Add your email'}`; email.href = data.email ? `mailto:${data.email}` : '#'; }
  const socials = $('#socialLinks');
  if (socials) socials.innerHTML = [data.github && `<a href="${safe(data.github)}" target="_blank" rel="noreferrer">GitHub</a>`, data.linkedin && `<a href="${safe(data.linkedin)}" target="_blank" rel="noreferrer">LinkedIn</a>`].filter(Boolean).join('');

  const motion = localStorage.getItem(MOTION_KEY) || 'on';
  if (motion === 'off') document.documentElement.classList.add('reduce-motion');

  const menuButton = $('#menuToggle');
  menuButton?.addEventListener('click', () => document.querySelector('.main-nav')?.classList.toggle('nav-open'));
  document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => $('.main-nav')?.classList.remove('nav-open')));

})();
