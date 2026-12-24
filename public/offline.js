document.getElementById('retry').addEventListener('click', () => window.location.reload());

let theme;
try {
  theme = localStorage.getItem('theme');
} catch {
  // Storage may be disabled. Use the system preference instead.
}
if (theme !== 'light' && theme !== 'dark') {
  theme = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
document.documentElement.setAttribute('data-theme', theme);
