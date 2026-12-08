const theme = document.querySelector('#theme');
function applyTheme(light) {
  document.body.classList.toggle('light', light);
  theme.textContent = light ? '☾' : '☀';
  theme.setAttribute('aria-pressed', String(light));
}
try { applyTheme(localStorage.getItem('theme') === 'light'); } catch { applyTheme(false); }
theme.addEventListener('click', () => {
  const light = !document.body.classList.contains('light');
  applyTheme(light);
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
});
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#resume').addEventListener('click', async () => {
  const status = document.querySelector('#resume-status');
  try {
    const response = await fetch('resume.pdf');
    if (!response.ok || !response.headers.get('content-type')?.includes('pdf')) throw new Error();
    const url = URL.createObjectURL(await response.blob());
    const link = document.createElement('a'); link.href = url; link.download = 'resume.pdf'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = '';
  } catch { status.textContent = 'Resume not uploaded yet.'; }
});
