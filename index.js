document.addEventListener('DOMContentLoaded', () => {
  const panel = document.getElementById('sidePanel');
  const showBtn = document.getElementById('showPanel');
  const closeBtn = document.getElementById('closePanel');
  const nbtn = document.querySelector('.all'); 

  
  const openCart = () => {
    panel.classList.add('active');
  };

  
  const closeCart = () => {
    panel.classList.remove('active');
  };

  if (showBtn) showBtn.addEventListener('click', openCart);
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
  if (nbtn) nbtn.addEventListener('click', openCart);
});