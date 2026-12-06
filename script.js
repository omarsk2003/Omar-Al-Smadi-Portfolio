const menu = document.querySelector('.menu');
const links = document.querySelector('#nav-links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
document.querySelectorAll('.org img').forEach(img=>{function hide(){img.classList.add('failed');img.parentElement.classList.add('unavailable');}img.addEventListener('error',hide);if(img.complete&&!img.naturalWidth)hide();});
