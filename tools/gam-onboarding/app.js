const STORAGE_KEY = 'gam-onboarding-network-ledger-v1';
const checks = [...document.querySelectorAll('.preflight-check')];
const openSignup = document.querySelector('#open-signup');
const signupHint = document.querySelector('#signup-hint');
const rows = document.querySelector('#network-rows');
const count = document.querySelector('#network-count');
const progressPercent = document.querySelector('#progress-percent');
const progressBar = document.querySelector('#progress-bar');
const progressLabel = document.querySelector('#progress-label');
const saveMessage = document.querySelector('#save-message');

function readNetworks() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeNetworks(networks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(networks));
}

function updateProgress() {
  const completed = checks.filter((check) => check.checked).length;
  const percent = Math.round((completed / checks.length) * 100);
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  openSignup.disabled = completed !== checks.length;
  signupHint.textContent = completed === checks.length ? '检查完成，可以进入 Google 官方页面' : `完成三项检查后继续（${completed}/3）`;
  progressLabel.textContent = completed === checks.length ? '开户前检查已完成' : '完成检查后开启官方注册流程';
  document.querySelector('#step-1').classList.toggle('done', completed === checks.length);
  document.querySelector('#step-1').classList.toggle('active', completed < checks.length);
  document.querySelector('#step-2').classList.toggle('active', completed === checks.length);
}

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso));
  } catch {
    return '—';
  }
}

function cell(text) {
  const td = document.createElement('td');
  td.textContent = text;
  return td;
}

function renderNetworks() {
  const networks = readNetworks();
  count.textContent = String(networks.length);
  rows.replaceChildren();
  if (!networks.length) {
    const tr = document.createElement('tr');
    tr.className = 'empty-row';
    const td = document.createElement('td');
    td.colSpan = 6;
    const icon = document.createElement('span');
    icon.className = 'empty-icon';
    icon.textContent = '＋';
    const title = document.createElement('strong');
    title.textContent = '还没有网络记录';
    const description = document.createElement('small');
    description.textContent = '完成 Google 官方开户后，在上方登记网络信息。';
    td.append(icon, title, description);
    tr.append(td);
    rows.append(tr);
    return;
  }

  for (const network of networks) {
    const tr = document.createElement('tr');
    const nameCell = document.createElement('td');
    const nameWrap = document.createElement('span');
    nameWrap.className = 'network-main';
    const strong = document.createElement('strong');
    strong.textContent = network.name;
    const small = document.createElement('small');
    small.textContent = network.timezone;
    nameWrap.append(strong, small);
    nameCell.append(nameWrap);
    tr.append(nameCell, cell(network.code), cell(network.currency), cell(String(network.sites.length)), cell(formatDate(network.createdAt)));
    const actionCell = document.createElement('td');
    const remove = document.createElement('button');
    remove.className = 'delete-row';
    remove.type = 'button';
    remove.setAttribute('aria-label', `删除本机台账中的 ${network.name}`);
    remove.title = '删除本机记录';
    remove.textContent = '×';
    remove.addEventListener('click', () => {
      writeNetworks(readNetworks().filter((item) => item.id !== network.id));
      renderNetworks();
      saveMessage.textContent = '已删除本机记录';
    });
    actionCell.append(remove);
    tr.append(actionCell);
    rows.append(tr);
  }
}

checks.forEach((check) => check.addEventListener('change', updateProgress));
openSignup.addEventListener('click', () => {
  if (openSignup.disabled) return;
  window.open('https://admanager.google.com/', '_blank', 'noopener,noreferrer');
  document.querySelector('#step-2').classList.add('done');
  document.querySelector('#step-2').classList.remove('active');
  document.querySelector('#step-3').classList.add('active');
  progressLabel.textContent = '已打开 Google 官方页面，完成开户后请核对网络设置';
});

document.querySelector('#network-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const network = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: String(form.get('network-name') || '').trim(),
    code: String(form.get('network-code') || '').trim(),
    timezone: String(form.get('network-timezone') || ''),
    currency: String(form.get('network-currency') || ''),
    sites: String(form.get('network-sites') || '').split(/\r?\n/).map((site) => site.trim()).filter(Boolean),
    createdAt: new Date().toISOString(),
  };
  if (!network.name || !/^[0-9]{4,20}$/.test(network.code) || !network.timezone || !network.currency) {
    saveMessage.textContent = '请填写有效的网络名称、代码、时区和货币';
    return;
  }
  const networks = readNetworks();
  if (networks.some((item) => item.code === network.code)) {
    saveMessage.textContent = '这个网络代码已在本机台账中';
    return;
  }
  try {
    writeNetworks([network, ...networks]);
    renderNetworks();
    event.currentTarget.reset();
    saveMessage.textContent = '网络信息已保存在此浏览器';
    document.querySelector('#step-3').classList.add('done');
    document.querySelector('#step-3').classList.remove('active');
    document.querySelector('#step-4').classList.add('done');
    progressLabel.textContent = '网络信息已登记在本机台账';
  } catch {
    saveMessage.textContent = '浏览器未允许本地存储，请检查隐私设置';
  }
});

document.querySelector('#export-records').addEventListener('click', () => {
  const content = JSON.stringify({ exportedAt: new Date().toISOString(), networks: readNetworks() }, null, 2);
  const blobUrl = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = 'gam-network-ledger.json';
  anchor.click();
  URL.revokeObjectURL(blobUrl);
  saveMessage.textContent = '已导出本机台账';
});

updateProgress();
renderNetworks();
