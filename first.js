(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting) continue;
      const title=entry.target;
      observer.unobserve(title);
      title.setAttribute('aria-label',title.innerText.replace(/\s+/g,' '));
      for(const node of Array.from(title.childNodes)){
        if(node.nodeType!==3)continue;
        node.replaceWith(...node.data.split(/( +)/).map(word=>{
          if(!word.trim())return word;
          const clip=document.createElement('span');
          clip.className='reveal-word';
          const inner=document.createElement('span');
          inner.textContent=word;
          clip.append(inner);
          return clip;
        }));
      }
      const words=Array.from(title.querySelectorAll('.reveal-word'));
      const tops=words.map(w=>w.offsetTop);
      const lines=[...new Set(tops)];
      words.forEach((w,i)=>w.style.setProperty('--wait',lines.indexOf(tops[i])*110+'ms'));
    }
  });
  document.querySelectorAll('main h1,main h2,footer h2').forEach(title=>observer.observe(title));
})();