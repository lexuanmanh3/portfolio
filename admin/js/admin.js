/* ============================================================
   admin/js/admin.js — Logic toàn bộ Admin Panel
   ============================================================ */

const API = '/api/admin';
let TOKEN = localStorage.getItem('admin_token') || '';

/* ---- Redirect nếu chưa đăng nhập ---- */
(async function checkAuth() {
  if (!TOKEN) { location.href = '/admin'; return; }
  try {
    const r = await apiFetch('/verify', 'GET');
    document.getElementById('sidebarUser').textContent  = r.username;
    document.getElementById('topbarUser').textContent   = r.username;
  } catch {
    localStorage.removeItem('admin_token');
    location.href = '/admin';
  }
})();

/* ============================================================
   HELPERS
   ============================================================ */

async function apiFetch(path, method = 'GET', body = null) {
  const opts = { method, headers: { Authorization: `Bearer ${TOKEN}` } };
  if (body) { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
  const r   = await fetch(API + path, opts);
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || 'Lỗi server');
  return data;
}

async function uploadFile(file) {
  const fd = new FormData();
  fd.append('image', file);
  const r    = await fetch(API + '/upload', { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: fd });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || 'Upload thất bại');
  return data.url;
}

function esc(s) {
  return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ---- Toast ---- */
function toast(msg, type = 'success') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast toast--${type}`;
  t.innerHTML = `<span>${type==='success'?'✅':type==='error'?'❌':'ℹ️'}</span>${esc(msg)}`;
  c.appendChild(t);
  setTimeout(() => { t.style.animation = 'toast-out 0.3s ease forwards'; setTimeout(()=>t.remove(), 300); }, 3000);
}

/* ---- Modal ---- */
function openModal(title, bodyHTML, onSave) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHTML;
  document.getElementById('modalOverlay').classList.remove('hidden');
  if (onSave) {
    const form = document.querySelector('#modalBody form');
    if (form) form.addEventListener('submit', onSave);
  }
}
function closeModal() { document.getElementById('modalOverlay').classList.add('hidden'); }
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target.id==='modalOverlay') closeModal(); });

/* ---- Sidebar nav ---- */
function showPanel(name) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar__item').forEach(i => {
    i.classList.toggle('active', i.dataset.panel === name);
  });
  const panel = document.getElementById(`panel-${name}`);
  if (panel) panel.classList.add('active');
  const titles = {
    dashboard:'Dashboard', hero:'Trang chủ (Hero)', about:'Giới thiệu',
    stats:'Số liệu thống kê', skills:'Kỹ năng & Công cụ', cases:'Case Study',
    services:'Dịch vụ', testimonials:'Đánh giá KH', contact:'Liên hệ',
    appearance:'Giao diện & Màu sắc', security:'Đổi mật khẩu'
  };
  document.getElementById('topbarTitle').textContent = titles[name] || name;

  /* Load data khi switch panel */
  if (name === 'stats') loadStats();
  if (name === 'skills') { loadSkills(); loadTools(); }
  if (name === 'cases') loadCases();
  if (name === 'services') loadServices();
  if (name === 'testimonials') loadTestis();
  if (name === 'hero' || name === 'about' || name === 'contact' || name === 'appearance') loadSettings(name);
}

document.querySelectorAll('.sidebar__item').forEach(item => {
  item.addEventListener('click', () => showPanel(item.dataset.panel));
});

/* Mobile sidebar toggle */
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar       = document.getElementById('sidebar');
if (window.innerWidth <= 900) sidebarToggle.style.display = 'block';
sidebarToggle?.addEventListener('click', () => sidebar.classList.toggle('open'));

/* Logout */
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('admin_token');
  localStorage.removeItem('admin_user');
  location.href = '/admin';
});

/* ============================================================
   SETTINGS — load & save
   ============================================================ */

async function loadSettings(panel) {
  try {
    const s = await apiFetch('/settings');

    if (panel === 'hero') {
      fillForm('heroForm', s, ['hero_name','hero_title','hero_tagline','hero_avatar',
        'hero_badge1_val','hero_badge1_lbl','hero_badge2_val','hero_badge2_lbl',
        'hero_badge3_val','hero_badge3_lbl','site_title','site_description','about_exp_years']);
    }
    if (panel === 'about') {
      let paragraphs = [];
      try { paragraphs = JSON.parse(s.about_paragraphs || '[]'); } catch {}
      const form = document.getElementById('aboutForm');
      if (form) {
        form.elements['about_paragraphs_raw'].value = paragraphs.join('\n');
        form.elements['footer_tagline'].value = s.footer_tagline || '';
      }
    }
    if (panel === 'contact') {
      fillForm('contactForm', s, ['contact_email','contact_phone','contact_zalo','contact_linkedin','contact_facebook']);
    }
    if (panel === 'appearance') {
      const form = document.getElementById('appearanceForm');
      if (!form) return;
      const al = s.accent_light || '#16a34a';
      const ad = s.accent_dark  || '#22c55e';
      form.elements['accent_light'].value     = al;
      form.elements['accent_light_hex'].value = al;
      form.elements['accent_dark'].value      = ad;
      form.elements['accent_dark_hex'].value  = ad;
      const theme = s.default_theme || 'light';
      form.querySelector(`input[value="${theme}"]`).checked = true;

      /* Sync color picker ↔ hex input */
      syncColorPickers(form);
    }
  } catch (e) { toast('Lỗi tải settings: ' + e.message, 'error'); }
}

function fillForm(formId, data, keys) {
  const form = document.getElementById(formId);
  if (!form) return;
  keys.forEach(k => {
    const el = form.elements[k];
    if (el) el.value = data[k] || '';
  });
}

function syncColorPickers(form) {
  const pairs = [['accent_light','accent_light_hex'], ['accent_dark','accent_dark_hex']];
  pairs.forEach(([picker, hex]) => {
    const p = form.elements[picker];
    const h = form.elements[hex];
    if (!p || !h) return;
    p.addEventListener('input', () => { h.value = p.value; });
    h.addEventListener('input', () => {
      const v = h.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(v)) p.value = v;
    });
  });
}

/* Hero form */
document.getElementById('heroForm').addEventListener('submit', async e => {
  e.preventDefault();
  const fd   = new FormData(e.target);
  const data = Object.fromEntries(fd.entries());
  try {
    await apiFetch('/settings/bulk', 'POST', data);
    toast('Đã lưu trang chủ thành công!');
  } catch(ex) { toast(ex.message, 'error'); }
});

/* About form */
document.getElementById('aboutForm').addEventListener('submit', async e => {
  e.preventDefault();
  const raw = e.target.elements['about_paragraphs_raw'].value;
  const paragraphs = raw.split('\n').map(p => p.trim()).filter(Boolean);
  const footer = e.target.elements['footer_tagline'].value;
  try {
    await apiFetch('/settings/bulk', 'POST', {
      about_paragraphs: JSON.stringify(paragraphs),
      footer_tagline: footer
    });
    toast('Đã lưu phần giới thiệu!');
  } catch(ex) { toast(ex.message, 'error'); }
});

/* Contact form */
document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  try {
    await apiFetch('/settings/bulk', 'POST', Object.fromEntries(fd.entries()));
    toast('Đã lưu thông tin liên hệ!');
  } catch(ex) { toast(ex.message, 'error'); }
});

/* Appearance form */
document.getElementById('appearanceForm').addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = Object.fromEntries(fd.entries());
  /* Dùng hex input nếu có */
  if (data.accent_light_hex) data.accent_light = data.accent_light_hex;
  if (data.accent_dark_hex)  data.accent_dark  = data.accent_dark_hex;
  delete data.accent_light_hex; delete data.accent_dark_hex;
  try {
    await apiFetch('/settings/bulk', 'POST', data);
    toast('Đã lưu cài đặt giao diện!');
  } catch(ex) { toast(ex.message, 'error'); }
});

/* Password form */
document.getElementById('passwordForm').addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = Object.fromEntries(fd.entries());
  if (data.new_password !== data.confirm_password) { toast('Mật khẩu xác nhận không khớp!', 'error'); return; }
  try {
    await apiFetch('/password', 'PUT', { current_password: data.current_password, new_password: data.new_password });
    toast('Đã đổi mật khẩu thành công!');
    e.target.reset();
  } catch(ex) { toast(ex.message, 'error'); }
});

/* ============================================================
   STATS
   ============================================================ */
async function loadStats() {
  try {
    const rows = await apiFetch('/stats');
    const body = document.getElementById('stats-table-body');
    if (!rows.length) { body.innerHTML = '<tr><td colspan="6" class="empty-state">Chưa có số liệu. <a href="#" onclick="openStatModal()">Thêm mới ↗</a></td></tr>'; return; }
    body.innerHTML = rows.map(r => `
      <tr>
        <td class="icon-cell">${esc(r.icon)}</td>
        <td><strong>${esc(r.number)}</strong></td>
        <td>${esc(r.suffix)}</td>
        <td>${esc(r.label)}</td>
        <td>${r.sort_order}</td>
        <td class="action-cell">
          <button class="btn btn--ghost btn--sm" onclick="openStatModal(${r.id})">✏️ Sửa</button>
          <button class="btn btn--danger btn--sm" onclick="deleteStat(${r.id})">🗑️ Xóa</button>
        </td>
      </tr>`).join('');
  } catch(e) { toast('Lỗi: ' + e.message, 'error'); }
}

function statForm(data = {}) {
  return `<form id="statModalForm">
    <div class="form-row">
      <div class="form-group"><label>Icon (emoji)</label><input name="icon" value="${esc(data.icon||'📊')}" placeholder="📊"></div>
      <div class="form-group"><label>Số *</label><input name="number" value="${esc(data.number||'')}" required placeholder="45"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Hậu tố (suffix)</label><input name="suffix" value="${esc(data.suffix||'')}" placeholder="+ hoặc %"></div>
      <div class="form-group"><label>Thứ tự</label><input type="number" name="sort_order" value="${data.sort_order||0}"></div>
    </div>
    <div class="form-group"><label>Nhãn hiển thị *</label><input name="label" value="${esc(data.label||'')}" required placeholder="Dự án SEO"></div>
    <input type="hidden" name="_id" value="${data.id||''}">
    <div class="mt-2"><button type="submit" class="btn btn--primary btn--full">💾 Lưu</button></div>
  </form>`;
}

function openStatModal(id) {
  if (id) {
    apiFetch('/stats').then(rows => {
      const r = rows.find(x => x.id === id);
      openModal(r ? 'Sửa số liệu' : 'Thêm số liệu', statForm(r || {}));
      document.getElementById('statModalForm').addEventListener('submit', e => saveStatHandler(e));
    });
  } else {
    openModal('Thêm số liệu mới', statForm());
    document.getElementById('statModalForm').addEventListener('submit', e => saveStatHandler(e));
  }
}

async function saveStatHandler(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const d  = Object.fromEntries(fd.entries());
  const id = d._id; delete d._id;
  try {
    if (id) await apiFetch(`/stats/${id}`, 'PUT', d);
    else    await apiFetch('/stats',        'POST', d);
    closeModal(); toast('Đã lưu số liệu!'); loadStats();
  } catch(ex) { toast(ex.message, 'error'); }
}

async function deleteStat(id) {
  if (!confirm('Xóa số liệu này?')) return;
  try { await apiFetch(`/stats/${id}`, 'DELETE'); toast('Đã xóa!'); loadStats(); }
  catch(e) { toast(e.message, 'error'); }
}

/* ============================================================
   SKILLS
   ============================================================ */
async function loadSkills() {
  try {
    const rows = await apiFetch('/skills');
    const body = document.getElementById('skills-table-body');
    if (!rows.length) { body.innerHTML = '<tr><td colspan="5" class="empty-state">Chưa có kỹ năng.</td></tr>'; return; }
    body.innerHTML = rows.map(r => {
      let tags = [];
      try { tags = JSON.parse(r.tags||'[]'); } catch {}
      return `<tr>
        <td class="icon-cell">${esc(r.icon)}</td>
        <td><strong>${esc(r.title)}</strong></td>
        <td>${tags.map(t=>`<span class="badge badge--green">${esc(t)}</span>`).join(' ')}</td>
        <td>${r.sort_order}</td>
        <td class="action-cell">
          <button class="btn btn--ghost btn--sm" onclick="openSkillModal(${r.id})">✏️</button>
          <button class="btn btn--danger btn--sm" onclick="deleteSkill(${r.id})">🗑️</button>
        </td>
      </tr>`;
    }).join('');
  } catch(e) { toast('Lỗi: ' + e.message, 'error'); }
}

function skillForm(data = {}) {
  let tags = [];
  try { tags = JSON.parse(data.tags||'[]'); } catch {}
  return `<form id="skillModalForm">
    <div class="form-row">
      <div class="form-group"><label>Icon</label><input name="icon" value="${esc(data.icon||'⚙️')}"></div>
      <div class="form-group"><label>Thứ tự</label><input type="number" name="sort_order" value="${data.sort_order||0}"></div>
    </div>
    <div class="form-group"><label>Tên kỹ năng *</label><input name="title" value="${esc(data.title||'')}" required></div>
    <div class="form-group"><label>Mô tả</label><textarea name="description">${esc(data.description||'')}</textarea></div>
    <div class="form-group">
      <label>Tags (Enter hoặc dấu phẩy để thêm)</label>
      <div class="tags-input-wrap" id="tagsWrap">
        ${tags.map(t=>`<span class="tag-chip">${esc(t)}<button type="button" onclick="removeTag(this)">×</button></span>`).join('')}
        <input type="text" id="tagInput" placeholder="Nhập tag rồi Enter...">
      </div>
      <input type="hidden" name="tags" id="tagsHidden" value="${esc(JSON.stringify(tags))}">
    </div>
    <input type="hidden" name="_id" value="${data.id||''}">
    <div class="mt-2"><button type="submit" class="btn btn--primary btn--full">💾 Lưu</button></div>
  </form>`;
}

function openSkillModal(id) {
  if (id) {
    apiFetch('/skills').then(rows => {
      const r = rows.find(x => x.id === id);
      openModal(r ? 'Sửa kỹ năng' : 'Thêm kỹ năng', skillForm(r || {}));
      initTagsInput();
      document.getElementById('skillModalForm').addEventListener('submit', saveSkillHandler);
    });
  } else {
    openModal('Thêm kỹ năng mới', skillForm());
    initTagsInput();
    document.getElementById('skillModalForm').addEventListener('submit', saveSkillHandler);
  }
}

function initTagsInput() {
  const input  = document.getElementById('tagInput');
  const hidden = document.getElementById('tagsHidden');
  const wrap   = document.getElementById('tagsWrap');
  if (!input) return;

  function addTag(val) {
    const v = val.trim().replace(/,$/, '');
    if (!v) return;
    let tags = [];
    try { tags = JSON.parse(hidden.value); } catch {}
    if (tags.includes(v)) return;
    tags.push(v);
    hidden.value = JSON.stringify(tags);
    const chip = document.createElement('span');
    chip.className = 'tag-chip';
    chip.innerHTML = `${esc(v)}<button type="button" onclick="removeTag(this)">×</button>`;
    wrap.insertBefore(chip, input);
    input.value = '';
  }

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(input.value); }
    if (e.key === 'Backspace' && !input.value) {
      const chips = wrap.querySelectorAll('.tag-chip');
      if (chips.length) chips[chips.length-1].remove();
      let tags = [];
      try { tags = JSON.parse(hidden.value); } catch {}
      tags.pop(); hidden.value = JSON.stringify(tags);
    }
  });
  wrap.addEventListener('click', () => input.focus());
}

function removeTag(btn) {
  const chip   = btn.parentElement;
  const label  = chip.textContent.replace('×','').trim();
  const hidden = document.getElementById('tagsHidden');
  let tags = [];
  try { tags = JSON.parse(hidden.value); } catch {}
  tags = tags.filter(t => t !== label);
  hidden.value = JSON.stringify(tags);
  chip.remove();
}

async function saveSkillHandler(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const d  = Object.fromEntries(fd.entries());
  const id = d._id; delete d._id;
  try {
    if (id) await apiFetch(`/skills/${id}`, 'PUT', d);
    else    await apiFetch('/skills',        'POST', d);
    closeModal(); toast('Đã lưu kỹ năng!'); loadSkills();
  } catch(ex) { toast(ex.message, 'error'); }
}

async function deleteSkill(id) {
  if (!confirm('Xóa kỹ năng này?')) return;
  try { await apiFetch(`/skills/${id}`, 'DELETE'); toast('Đã xóa!'); loadSkills(); }
  catch(e) { toast(e.message, 'error'); }
}

/* ---- Tools ---- */
async function loadTools() {
  try {
    const rows = await apiFetch('/tools');
    const body = document.getElementById('tools-table-body');
    if (!rows.length) { body.innerHTML = '<tr><td colspan="4" class="empty-state">Chưa có công cụ.</td></tr>'; return; }
    body.innerHTML = rows.map(r => `<tr>
      <td class="icon-cell">${esc(r.icon)}</td>
      <td>${esc(r.name)}</td>
      <td>${r.sort_order}</td>
      <td class="action-cell">
        <button class="btn btn--ghost btn--sm" onclick="openToolModal(${r.id})">✏️</button>
        <button class="btn btn--danger btn--sm" onclick="deleteTool(${r.id})">🗑️</button>
      </td>
    </tr>`).join('');
  } catch(e) { toast(e.message, 'error'); }
}

function toolForm(data = {}) {
  return `<form id="toolModalForm">
    <div class="form-row">
      <div class="form-group"><label>Icon</label><input name="icon" value="${esc(data.icon||'🔧')}"></div>
      <div class="form-group"><label>Thứ tự</label><input type="number" name="sort_order" value="${data.sort_order||0}"></div>
    </div>
    <div class="form-group"><label>Tên công cụ *</label><input name="name" value="${esc(data.name||'')}" required></div>
    <input type="hidden" name="_id" value="${data.id||''}">
    <div class="mt-2"><button type="submit" class="btn btn--primary btn--full">💾 Lưu</button></div>
  </form>`;
}

function openToolModal(id) {
  if (id) {
    apiFetch('/tools').then(rows => {
      const r = rows.find(x => x.id === id);
      openModal(r ? 'Sửa công cụ' : 'Thêm công cụ', toolForm(r || {}));
      document.getElementById('toolModalForm').addEventListener('submit', saveToolHandler);
    });
  } else {
    openModal('Thêm công cụ mới', toolForm());
    document.getElementById('toolModalForm').addEventListener('submit', saveToolHandler);
  }
}

async function saveToolHandler(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const d  = Object.fromEntries(fd.entries());
  const id = d._id; delete d._id;
  try {
    if (id) await apiFetch(`/tools/${id}`, 'PUT', d);
    else    await apiFetch('/tools',        'POST', d);
    closeModal(); toast('Đã lưu công cụ!'); loadTools();
  } catch(ex) { toast(ex.message, 'error'); }
}

async function deleteTool(id) {
  if (!confirm('Xóa công cụ này?')) return;
  try { await apiFetch(`/tools/${id}`, 'DELETE'); toast('Đã xóa!'); loadTools(); }
  catch(e) { toast(e.message, 'error'); }
}

/* ============================================================
   CASE STUDIES
   ============================================================ */
const INDUSTRY_MAP = { ecommerce:'E-Commerce', fintech:'Tài chính', health:'Sức khoẻ', saas:'SaaS / Tech', other:'Khác' };

async function loadCases() {
  try {
    const rows = await apiFetch('/case-studies');
    document.getElementById('dash-cases').textContent = rows.length;
    const body = document.getElementById('cases-table-body');
    if (!rows.length) { body.innerHTML = '<tr><td colspan="6" class="empty-state">Chưa có case study.</td></tr>'; return; }
    body.innerHTML = rows.map(r => `<tr>
      <td><span class="badge badge--green">${INDUSTRY_MAP[r.industry]||r.industry}</span></td>
      <td><strong>${esc(r.title)}</strong></td>
      <td style="color:var(--text-2);font-size:0.8rem">${esc(r.domain)}</td>
      <td>${r.sort_order}</td>
      <td>${r.is_visible ? '<span class="badge badge--green">Hiện</span>' : '<span class="badge badge--yellow">Ẩn</span>'}</td>
      <td class="action-cell">
        <button class="btn btn--ghost btn--sm" onclick="openCaseModal(${r.id})">✏️ Sửa</button>
        <button class="btn btn--danger btn--sm" onclick="deleteCase(${r.id})">🗑️</button>
      </td>
    </tr>`).join('');
  } catch(e) { toast(e.message, 'error'); }
}

function caseForm(data = {}) {
  let metrics = [];
  try { metrics = JSON.parse(data.metrics||'[]'); } catch {}
  while (metrics.length < 3) metrics.push({ val:'', lbl:'' });

  return `<form id="caseModalForm">
    <div class="form-row">
      <div class="form-group"><label>Ngành *</label>
        <select name="industry" required>
          ${Object.entries(INDUSTRY_MAP).map(([k,v])=>`<option value="${k}" ${data.industry===k?'selected':''}>${v}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label>Tên dự án *</label><input name="title" value="${esc(data.title||'')}" required></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Domain</label><input name="domain" value="${esc(data.domain||'')}"></div>
      <div class="form-group"><label>Thứ tự</label><input type="number" name="sort_order" value="${data.sort_order||0}"></div>
    </div>
    <div class="form-group"><label>Vấn đề</label><textarea name="problem">${esc(data.problem||'')}</textarea></div>
    <div class="form-group"><label>Giải pháp</label><textarea name="solution">${esc(data.solution||'')}</textarea></div>

    <div style="border:1px solid var(--border);border-radius:8px;padding:16px;margin-bottom:16px">
      <strong style="font-size:0.85rem;display:block;margin-bottom:12px">Biểu đồ Before/After</strong>
      <div class="form-group"><label>Nhãn chỉ số</label><input name="ba_label" value="${esc(data.ba_label||'Traffic/tháng')}"></div>
      <div class="form-row">
        <div class="form-group"><label>Trước — Giá trị</label><input name="ba_before_val" value="${esc(data.ba_before_val||'')}"></div>
        <div class="form-group"><label>Trước — % thanh (0-100)</label><input type="number" name="ba_before_pct" value="${data.ba_before_pct||15}" min="1" max="100"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Sau — Giá trị</label><input name="ba_after_val" value="${esc(data.ba_after_val||'')}"></div>
        <div class="form-group"><label>Sau — % thanh (0-100)</label><input type="number" name="ba_after_pct" value="${data.ba_after_pct||75}" min="1" max="100"></div>
      </div>
    </div>

    <div style="border:1px solid var(--border);border-radius:8px;padding:16px;margin-bottom:16px">
      <strong style="font-size:0.85rem;display:block;margin-bottom:12px">3 Chỉ số kết quả</strong>
      ${metrics.slice(0,3).map((m,i)=>`
        <div class="form-row" style="margin-bottom:10px">
          <div class="form-group" style="margin-bottom:0"><label>Kết quả ${i+1} — Số</label><input name="metric_val_${i}" value="${esc(m.val)}" placeholder="+321%"></div>
          <div class="form-group" style="margin-bottom:0"><label>Kết quả ${i+1} — Nhãn</label><input name="metric_lbl_${i}" value="${esc(m.lbl)}" placeholder="Organic Traffic"></div>
        </div>`).join('')}
    </div>

    <div class="form-row">
      <div class="form-group">
        <div class="toggle-wrap" style="margin-top:6px">
          <label class="toggle-switch"><input type="checkbox" name="is_visible" value="1" ${data.is_visible!==0?'checked':''}><span class="toggle-switch__track"></span></label>
          <span class="toggle-label">Hiển thị trên portfolio</span>
        </div>
      </div>
    </div>
    <input type="hidden" name="_id" value="${data.id||''}">
    <div class="mt-2"><button type="submit" class="btn btn--primary btn--full">💾 Lưu Case Study</button></div>
  </form>`;
}

function openCaseModal(id) {
  if (id) {
    apiFetch('/case-studies').then(rows => {
      const r = rows.find(x => x.id === id);
      openModal('Sửa Case Study', caseForm(r || {}));
      document.getElementById('caseModalForm').addEventListener('submit', saveCaseHandler);
    });
  } else {
    openModal('Thêm Case Study mới', caseForm());
    document.getElementById('caseModalForm').addEventListener('submit', saveCaseHandler);
  }
}

async function saveCaseHandler(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const d  = Object.fromEntries(fd.entries());
  const id = d._id; delete d._id;

  const metrics = [0,1,2].map(i => ({ val: d[`metric_val_${i}`]||'', lbl: d[`metric_lbl_${i}`]||'' })).filter(m=>m.val||m.lbl);
  d.metrics     = JSON.stringify(metrics);
  d.is_visible  = d.is_visible === '1' ? 1 : 0;
  [0,1,2].forEach(i => { delete d[`metric_val_${i}`]; delete d[`metric_lbl_${i}`]; });

  try {
    if (id) await apiFetch(`/case-studies/${id}`, 'PUT', d);
    else    await apiFetch('/case-studies',        'POST', d);
    closeModal(); toast('Đã lưu case study!'); loadCases();
  } catch(ex) { toast(ex.message, 'error'); }
}

async function deleteCase(id) {
  if (!confirm('Xóa case study này?')) return;
  try { await apiFetch(`/case-studies/${id}`, 'DELETE'); toast('Đã xóa!'); loadCases(); }
  catch(e) { toast(e.message, 'error'); }
}

/* ============================================================
   SERVICES
   ============================================================ */
async function loadServices() {
  try {
    const rows = await apiFetch('/services');
    document.getElementById('dash-services').textContent = rows.length;
    const body = document.getElementById('services-table-body');
    if (!rows.length) { body.innerHTML = '<tr><td colspan="6" class="empty-state">Chưa có dịch vụ.</td></tr>'; return; }
    body.innerHTML = rows.map(r => `<tr>
      <td class="icon-cell">${esc(r.icon)}</td>
      <td><strong>${esc(r.name)}</strong></td>
      <td style="font-size:0.8rem">${esc(r.price)}</td>
      <td>${r.is_featured ? '<span class="badge badge--green">★ Nổi bật</span>' : '—'}</td>
      <td>${r.sort_order}</td>
      <td class="action-cell">
        <button class="btn btn--ghost btn--sm" onclick="openServiceModal(${r.id})">✏️</button>
        <button class="btn btn--danger btn--sm" onclick="deleteService(${r.id})">🗑️</button>
      </td>
    </tr>`).join('');
  } catch(e) { toast(e.message, 'error'); }
}

function serviceForm(data = {}) {
  let features = [];
  try { features = JSON.parse(data.features||'[]'); } catch {}
  while (features.length < 3) features.push('');

  return `<form id="serviceModalForm">
    <div class="form-row">
      <div class="form-group"><label>Icon</label><input name="icon" value="${esc(data.icon||'🚀')}"></div>
      <div class="form-group"><label>Thứ tự</label><input type="number" name="sort_order" value="${data.sort_order||0}"></div>
    </div>
    <div class="form-group"><label>Tên dịch vụ *</label><input name="name" value="${esc(data.name||'')}" required></div>
    <div class="form-row">
      <div class="form-group"><label>Giá</label><input name="price" value="${esc(data.price||'')}" placeholder="Từ 12.000.000₫/tháng"></div>
      <div class="form-group" style="display:flex;align-items:flex-end;padding-bottom:2px">
        <div class="toggle-wrap">
          <label class="toggle-switch"><input type="checkbox" name="is_featured" value="1" ${data.is_featured?'checked':''}><span class="toggle-switch__track"></span></label>
          <span class="toggle-label">Đánh dấu nổi bật</span>
        </div>
      </div>
    </div>
    <div class="form-group"><label>Mô tả</label><textarea name="description">${esc(data.description||'')}</textarea></div>
    <div style="border:1px solid var(--border);border-radius:8px;padding:16px;margin-bottom:16px">
      <strong style="font-size:0.85rem;display:block;margin-bottom:12px">Tính năng / Bao gồm (mỗi dòng 1 mục)</strong>
      <div class="features-list" id="featuresList">
        ${features.map((f,i)=>`
          <div class="feature-row">
            <div class="form-group"><input name="feat_${i}" value="${esc(f)}" placeholder="Tính năng ${i+1}"></div>
            <button type="button" class="btn-icon" onclick="addFeatureRow(this)">+</button>
          </div>`).join('')}
      </div>
      <button type="button" class="btn btn--ghost btn--sm mt-1" onclick="addFeatureRow()">+ Thêm tính năng</button>
    </div>
    <input type="hidden" name="_id" value="${data.id||''}">
    <div class="mt-2"><button type="submit" class="btn btn--primary btn--full">💾 Lưu dịch vụ</button></div>
  </form>`;
}

function addFeatureRow(btn) {
  const list = document.getElementById('featuresList');
  const idx  = list.querySelectorAll('.feature-row').length;
  const row  = document.createElement('div');
  row.className = 'feature-row';
  row.innerHTML = `<div class="form-group"><input name="feat_${idx}" placeholder="Tính năng mới"></div>
    <button type="button" class="btn-icon" onclick="this.closest('.feature-row').remove()">×</button>`;
  list.appendChild(row);
}

function openServiceModal(id) {
  if (id) {
    apiFetch('/services').then(rows => {
      const r = rows.find(x => x.id === id);
      openModal('Sửa dịch vụ', serviceForm(r || {}));
      document.getElementById('serviceModalForm').addEventListener('submit', saveServiceHandler);
    });
  } else {
    openModal('Thêm dịch vụ mới', serviceForm());
    document.getElementById('serviceModalForm').addEventListener('submit', saveServiceHandler);
  }
}

async function saveServiceHandler(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const d  = Object.fromEntries(fd.entries());
  const id = d._id; delete d._id;

  const features = [];
  let i = 0;
  while (d[`feat_${i}`] !== undefined) {
    if (d[`feat_${i}`].trim()) features.push(d[`feat_${i}`].trim());
    delete d[`feat_${i}`]; i++;
  }
  d.features   = JSON.stringify(features);
  d.is_featured = d.is_featured === '1' ? 1 : 0;

  try {
    if (id) await apiFetch(`/services/${id}`, 'PUT', d);
    else    await apiFetch('/services',        'POST', d);
    closeModal(); toast('Đã lưu dịch vụ!'); loadServices();
  } catch(ex) { toast(ex.message, 'error'); }
}

async function deleteService(id) {
  if (!confirm('Xóa dịch vụ này?')) return;
  try { await apiFetch(`/services/${id}`, 'DELETE'); toast('Đã xóa!'); loadServices(); }
  catch(e) { toast(e.message, 'error'); }
}

/* ============================================================
   TESTIMONIALS
   ============================================================ */
async function loadTestis() {
  try {
    const rows = await apiFetch('/testimonials');
    document.getElementById('dash-testis').textContent = rows.length;
    const body = document.getElementById('testis-table-body');
    if (!rows.length) { body.innerHTML = '<tr><td colspan="7" class="empty-state">Chưa có đánh giá.</td></tr>'; return; }
    body.innerHTML = rows.map(r => `<tr>
      <td class="icon-cell">${esc(r.avatar)}</td>
      <td><strong>${esc(r.name)}</strong></td>
      <td style="font-size:0.8rem">${esc(r.role)}</td>
      <td>${'★'.repeat(r.rating)}</td>
      <td>${r.sort_order}</td>
      <td>${r.is_visible?'<span class="badge badge--green">Hiện</span>':'<span class="badge badge--yellow">Ẩn</span>'}</td>
      <td class="action-cell">
        <button class="btn btn--ghost btn--sm" onclick="openTestiModal(${r.id})">✏️</button>
        <button class="btn btn--danger btn--sm" onclick="deleteTesti(${r.id})">🗑️</button>
      </td>
    </tr>`).join('');
  } catch(e) { toast(e.message, 'error'); }
}

function testiForm(data = {}) {
  return `<form id="testiModalForm">
    <div class="form-row">
      <div class="form-group"><label>Avatar (emoji)</label><input name="avatar" value="${esc(data.avatar||'👤')}"></div>
      <div class="form-group"><label>Số sao (1-5)</label><input type="number" name="rating" value="${data.rating||5}" min="1" max="5"></div>
    </div>
    <div class="form-group"><label>Họ tên *</label><input name="name" value="${esc(data.name||'')}" required></div>
    <div class="form-group"><label>Chức vụ / Công ty</label><input name="role" value="${esc(data.role||'')}"></div>
    <div class="form-group"><label>Nội dung nhận xét *</label><textarea name="content" style="height:120px" required>${esc(data.content||'')}</textarea></div>
    <div class="form-row">
      <div class="form-group"><label>Thứ tự</label><input type="number" name="sort_order" value="${data.sort_order||0}"></div>
      <div class="form-group" style="display:flex;align-items:flex-end;padding-bottom:2px">
        <div class="toggle-wrap">
          <label class="toggle-switch"><input type="checkbox" name="is_visible" value="1" ${data.is_visible!==0?'checked':''}><span class="toggle-switch__track"></span></label>
          <span class="toggle-label">Hiển thị</span>
        </div>
      </div>
    </div>
    <input type="hidden" name="_id" value="${data.id||''}">
    <div class="mt-2"><button type="submit" class="btn btn--primary btn--full">💾 Lưu đánh giá</button></div>
  </form>`;
}

function openTestiModal(id) {
  if (id) {
    apiFetch('/testimonials').then(rows => {
      const r = rows.find(x => x.id === id);
      openModal('Sửa đánh giá', testiForm(r || {}));
      document.getElementById('testiModalForm').addEventListener('submit', saveTestiHandler);
    });
  } else {
    openModal('Thêm đánh giá mới', testiForm());
    document.getElementById('testiModalForm').addEventListener('submit', saveTestiHandler);
  }
}

async function saveTestiHandler(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const d  = Object.fromEntries(fd.entries());
  const id = d._id; delete d._id;
  d.is_visible = d.is_visible === '1' ? 1 : 0;
  try {
    if (id) await apiFetch(`/testimonials/${id}`, 'PUT', d);
    else    await apiFetch('/testimonials',        'POST', d);
    closeModal(); toast('Đã lưu đánh giá!'); loadTestis();
  } catch(ex) { toast(ex.message, 'error'); }
}

async function deleteTesti(id) {
  if (!confirm('Xóa đánh giá này?')) return;
  try { await apiFetch(`/testimonials/${id}`, 'DELETE'); toast('Đã xóa!'); loadTestis(); }
  catch(e) { toast(e.message, 'error'); }
}

/* ============================================================
   DASHBOARD — tải đếm số liệu
   ============================================================ */
async function loadDashboard() {
  try {
    const [cases, services, testis] = await Promise.all([
      apiFetch('/case-studies'),
      apiFetch('/services'),
      apiFetch('/testimonials'),
    ]);
    document.getElementById('dash-cases').textContent    = cases.length;
    document.getElementById('dash-services').textContent = services.length;
    document.getElementById('dash-testis').textContent   = testis.length;
  } catch {}
}

/* ============================================================
   INIT
   ============================================================ */
loadDashboard();
