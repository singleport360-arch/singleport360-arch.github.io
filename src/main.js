import './style.css';

const menuButton = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('#site-navigation');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    navigation.dataset.open = String(!open);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.dataset.open = 'false';
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.dataset.open = 'false';
      menuButton.focus();
    }
  });
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const status = button.parentElement.querySelector('[data-copy-status]');
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = '已复制';
      if (status) status.textContent = '引用格式已复制到剪贴板。';
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = button.dataset.copy;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      button.textContent = '已复制';
      if (status) status.textContent = '引用格式已复制到剪贴板。';
    }
    window.setTimeout(() => { button.textContent = '复制引用格式'; }, 1800);
  });
}
