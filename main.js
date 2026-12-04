// Hover effect on social icons (touch devices)
document.querySelectorAll('.social-link').forEach(link => {
  link.addEventListener('touchstart', () => link.classList.add('hovered'));
  link.addEventListener('touchend', () => {
    setTimeout(() => link.classList.remove('hovered'), 300);
  });
});

// Hover effect on project buttons (touch devices)
document.querySelectorAll('.btn-proj').forEach(btn => {
  btn.addEventListener('touchstart', () => btn.classList.add('active-touch'));
  btn.addEventListener('touchend', () => {
    setTimeout(() => btn.classList.remove('active-touch'), 300);
  });
});
