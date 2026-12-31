document.documentElement.classList.add('js');
const m=document.getElementById('menu'),n=document.querySelector('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('ouvert'));
n.onclick=()=>{n.classList.remove('ouvert');m.setAttribute('aria-expanded',false)};
document.querySelectorAll('.yt').forEach(b=>b.addEventListener('click',()=>{const d=document.createElement('div');d.className='yt';d.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1" title="${b.getAttribute('aria-label')}" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;b.replaceWith(d)}));
