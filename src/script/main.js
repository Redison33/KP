document.addEventListener('DOMContentLoaded', () => {
  const popup = document.querySelector('.popup-cookie');
  const button = popup.querySelector('button');

  if (document.cookie.includes('cookieVSKAccepted=true')) {
    popup.style.display = 'none';
  }

  button.addEventListener('click', () => {
    document.cookie = 'cookieVSKAccepted=true;';
    popup.style.display = 'none';
  });
});
