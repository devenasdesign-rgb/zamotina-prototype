const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
if(menuButton&&navigation){
  const closeMenu=()=>{menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Открыть меню');navigation.classList.remove('is-open')};
  menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');navigation.classList.toggle('is-open',open)});
  navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
  document.addEventListener('click',event=>{if(!event.target.closest('.header'))closeMenu()});
}
const aboutToggle=document.querySelector('.text-action[aria-controls="about-more"]');
if(aboutToggle){
  aboutToggle.addEventListener('click',()=>{const more=document.getElementById('about-more');const open=aboutToggle.getAttribute('aria-expanded')!=='true';more.hidden=!open;aboutToggle.setAttribute('aria-expanded',String(open));aboutToggle.firstChild.textContent=open?'Свернуть ':'Подробнее ';aboutToggle.querySelector('span').textContent=open?'−':'＋'});
}


const siteHeader=document.querySelector('.header');
if(siteHeader){
  const updateHeader=()=>siteHeader.classList.toggle('is-scrolled',window.scrollY>24);
  updateHeader();
  window.addEventListener('scroll',updateHeader,{passive:true});
}

const heroTrack=document.querySelector('.hero-track');
if(heroTrack&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  let slideIndex=2;
  let visible=true;
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:0.1});
  observer.observe(heroTrack.parentElement);
  heroTrack.addEventListener('transitionend',event=>{
    if(event.target!==heroTrack||event.propertyName!=='transform'||slideIndex!==0)return;
    heroTrack.style.transition='none';
    slideIndex=3;
    heroTrack.style.transform='translateX(-300%)';
    void heroTrack.offsetWidth;
    heroTrack.style.transition='';
  });
  setInterval(()=>{
    if(!visible||document.hidden)return;
    slideIndex--;
    heroTrack.style.transform=`translateX(-${slideIndex*100}%)`;
  },3000);
}
