(() => {
  const KEY = 'yogeshPortfolioData', MOTION_KEY = 'yogeshPortfolioMotion';
  const original = JSON.parse(JSON.stringify(window.PORTFOLIO_DATA || {}));
  let data = { ...original };
  try { const saved = localStorage.getItem(KEY); if (saved) data = { ...data, ...JSON.parse(saved) }; } catch (_) {}
  // Phone numbers are intentionally excluded from this portfolio.
  delete data.phone;
  const form = document.querySelector('#editorForm');
  const status = document.querySelector('#saveStatus');
  const $ = s => document.querySelector(s);
  const escapeHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const csv = arr => (arr || []).join(', ');
  function fillForm() {
    Object.entries(data).forEach(([key, value]) => { const field = form.elements.namedItem(key); if (field && !['projects','education','skills','learning'].includes(key)) field.value = value ?? ''; });
    form.elements.skills.value = csv(data.skills); form.elements.learning.value = csv(data.learning);
    renderProjects(); renderEducation();
  }
  function projectCard(p = {}) { return `<div class="repeat-card project-edit"><div class="repeat-head"><strong>Project</strong><button type="button" class="remove-item">Remove</button></div><div class="form-grid"><label>Project name<input data-key="name" value="${escapeHtml(p.name)}" required/></label><label>Technologies <span class="field-hint">Comma-separated</span><input data-key="tech" value="${escapeHtml(csv(p.tech))}"/></label><label class="full-field">Description<textarea data-key="description" rows="3">${escapeHtml(p.description)}</textarea></label><label>Live demo URL<input data-key="demo" type="url" value="${escapeHtml(p.demo)}"/></label><label>GitHub repository URL<input data-key="github" type="url" value="${escapeHtml(p.github)}"/></label></div></div>`; }
  function educationCard(e = {}) { return `<div class="repeat-card education-edit"><div class="repeat-head"><strong>Education entry</strong><button type="button" class="remove-item">Remove</button></div><div class="form-grid"><label>Qualification<input data-key="degree" value="${escapeHtml(e.degree)}" required/></label><label>Institution<input data-key="institution" value="${escapeHtml(e.institution)}"/></label><label>Period<input data-key="period" value="${escapeHtml(e.period)}"/></label><label class="full-field">Details<textarea data-key="detail" rows="2">${escapeHtml(e.detail)}</textarea></label></div></div>`; }
  function renderProjects() { $('#projectEditor').innerHTML = (data.projects || []).map(projectCard).join(''); }
  function renderEducation() { $('#educationEditor').innerHTML = (data.education || []).map(educationCard).join(''); }
  function collectRepeats(selector) { return [...document.querySelectorAll(selector)].map(card => { const obj = {}; card.querySelectorAll('[data-key]').forEach(el => { obj[el.dataset.key] = el.dataset.key === 'tech' ? el.value.split(',').map(x => x.trim()).filter(Boolean) : el.value.trim(); }); return obj; }); }
  function collect() {
    const obj = { ...data };
    [...form.elements].forEach(el => { if (el.name && !['skills','learning'].includes(el.name)) obj[el.name] = el.value.trim(); });
    obj.skills = form.elements.skills.value.split(',').map(x => x.trim()).filter(Boolean);
    obj.learning = form.elements.learning.value.split(',').map(x => x.trim()).filter(Boolean);
    obj.projects = collectRepeats('.project-edit'); obj.education = collectRepeats('.education-edit');
    return obj;
  }
  function save(show = true) { data = collect(); localStorage.setItem(KEY, JSON.stringify(data)); if (show) status.textContent = 'Saved in this browser. Export the data file to publish your updates.'; }
  fillForm();
  form.addEventListener('submit', e => { e.preventDefault(); if (!form.reportValidity()) return; save(); });
  $('#addProject').addEventListener('click', () => { data.projects = collectRepeats('.project-edit'); data.projects.push({ name:'', description:'', tech:[], demo:'', github:'' }); renderProjects(); });
  $('#addEducation').addEventListener('click', () => { data.education = collectRepeats('.education-edit'); data.education.push({ degree:'', institution:'', period:'', detail:'' }); renderEducation(); });
  document.addEventListener('click', e => { if (e.target.classList.contains('remove-item')) { e.target.closest('.repeat-card').remove(); } });
  $('#exportData').addEventListener('click', () => {
    if (!form.reportValidity()) return; save(false);
    const contents = `/* Exported from Yogesh MS portfolio editor. Replace public/js/portfolio-data.js with this file */\nwindow.PORTFOLIO_DATA = ${JSON.stringify(data, null, 2)};\n`;
    const blob = new Blob([contents], { type: 'text/javascript' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'portfolio-data.js'; a.click(); URL.revokeObjectURL(url);
    status.textContent = 'Exported portfolio-data.js. Replace public/js/portfolio-data.js with this file, then redeploy the public folder.';
  });
  $('#resetData').addEventListener('click', () => { if (!confirm('Reset all editor content to the original resume-based details? This will remove your saved edits.')) return; data = JSON.parse(JSON.stringify(original)); localStorage.removeItem(KEY); fillForm(); status.textContent = 'Restored original content.'; });
  function setMotionLabel() { $('#motionToggle').textContent = localStorage.getItem(MOTION_KEY) === 'off' ? 'Enable animations' : 'Disable animations'; }
  $('#motionToggle').addEventListener('click', () => { localStorage.setItem(MOTION_KEY, localStorage.getItem(MOTION_KEY) === 'off' ? 'on' : 'off'); setMotionLabel(); });
  setMotionLabel();
})();
