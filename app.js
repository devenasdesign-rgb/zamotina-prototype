const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
if(menuButton&&navigation){
  const closeMenu=()=>{menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Открыть меню');navigation.classList.remove('is-open')};
  menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');navigation.classList.toggle('is-open',open)});
  navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
  document.addEventListener('click',event=>{if(!event.target.closest('.header'))closeMenu()});
}
const aboutButton=document.querySelector('.text-action[aria-controls="about-dialog"]');
const aboutDialog=document.getElementById('about-dialog');
if(aboutButton&&aboutDialog){
  aboutButton.addEventListener('click',()=>aboutDialog.showModal());
  aboutDialog.querySelector('.about-dialog-close').addEventListener('click',()=>aboutDialog.close());
  aboutDialog.addEventListener('click',event=>{if(event.target===aboutDialog)aboutDialog.close()});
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

const servicesSection=document.querySelector('#services');
if(servicesSection){
  const side=servicesSection.querySelector('.services-side');
  const title=side?.querySelector('h2');
  const button=side?.querySelector('.button');
  if(side&&title&&button){
    const setButtonLift=()=>{
      if(window.innerWidth<=760)return;
      const paddingTop=parseFloat(getComputedStyle(side).paddingTop)||0;
      const lift=Math.max(0,side.offsetHeight-button.offsetHeight-paddingTop-title.offsetHeight-350);
      servicesSection.style.setProperty('--services-button-lift',`${lift}px`);
    };
    const updateScrollState=()=>{
      servicesSection.classList.toggle('is-scrolling',window.innerWidth>760&&servicesSection.getBoundingClientRect().top<=84);
    };
    setButtonLift();
    updateScrollState();
    window.addEventListener('scroll',updateScrollState,{passive:true});
    window.addEventListener('resize',()=>{setButtonLift();updateScrollState()});
    document.fonts?.ready.then(setButtonLift);
  }
}


const footerParallax=document.querySelector('.footer');
if(footerParallax&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  let frame=0;
  const updateFooterParallax=()=>{
    frame=0;
    const rect=footerParallax.getBoundingClientRect();
    if(rect.bottom<0||rect.top>window.innerHeight)return;
    const progress=Math.max(0,Math.min(1,(window.innerHeight-rect.top)/(window.innerHeight+rect.height)));
    const shift=(progress-.5)*rect.height*.24;
    footerParallax.style.setProperty('--footer-parallax-y',`${shift.toFixed(1)}px`);
  };
  const requestFooterParallax=()=>{
    if(!frame)frame=requestAnimationFrame(updateFooterParallax);
  };
  requestFooterParallax();
  window.addEventListener('scroll',requestFooterParallax,{passive:true});
  window.addEventListener('resize',requestFooterParallax);
}


const footerSocialIcons=document.querySelector('.social-icons');
if(footerSocialIcons&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  footerSocialIcons.classList.add('has-motion');
  const iconObserver=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting){
      footerSocialIcons.classList.add('is-visible');
      iconObserver.disconnect();
    }
  },{threshold:.15});
  iconObserver.observe(footerSocialIcons);
}
