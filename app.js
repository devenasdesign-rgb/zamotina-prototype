const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
if(menuButton&&navigation){
  const menuHeader=menuButton.closest('.header');
  const setMenuOpen=open=>{menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');navigation.classList.toggle('is-open',open);menuHeader?.classList.toggle('menu-active',open);document.body.classList.toggle('menu-open',open)};
  const closeMenu=()=>setMenuOpen(false);
  menuButton.addEventListener('click',()=>setMenuOpen(menuButton.getAttribute('aria-expanded')!=='true'));
  menuHeader?.querySelector('.menu-backdrop')?.addEventListener('click',closeMenu);
  navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
  document.addEventListener('click',event=>{if(!event.target.closest('.header'))closeMenu()});
}
const siteHeader=document.querySelector('.header');
if(siteHeader){
  const updateHeader=()=>siteHeader.classList.toggle('is-scrolled',window.scrollY>24);
  updateHeader();
  window.addEventListener('scroll',updateHeader,{passive:true});
}

const servicesSection=document.querySelector('#services');
if(servicesSection){
  const image=servicesSection.querySelector('.services-image img');
  if(image&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    let imageFrame=0;
    const updateImageParallax=()=>{
      imageFrame=0;
      const rect=servicesSection.getBoundingClientRect();
      if(rect.bottom<0||rect.top>window.innerHeight)return;
      const progress=Math.max(0,Math.min(1,(window.innerHeight-rect.top)/(window.innerHeight+rect.height)));
      image.style.setProperty('--services-image-y',`${(-96+progress*96).toFixed(1)}px`);
    };
    const requestImageParallax=()=>{
      if(!imageFrame)imageFrame=requestAnimationFrame(updateImageParallax);
    };
    requestImageParallax();
    window.addEventListener('scroll',requestImageParallax,{passive:true});
    window.addEventListener('resize',requestImageParallax);
  }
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
