export function initAdviceDetails() {
  const article=document.querySelector<HTMLElement>('article.advice-detail');
  if(!article) return;
  const links=[...article.querySelectorAll<HTMLAnchorElement>('.advice-detail-toc a[href^="#"],.advice-detail-toc-mobile a[href^="#"]')];
  const targetIds=new Set(links.map(link=>link.hash.slice(1)));
  const sections=[...article.querySelectorAll<HTMLElement>('.advice-detail-copy > section[id]')].filter(section=>targetIds.has(section.id));
  if(!sections.length) return;
  let pending=false;
  function select(id:string) {
    links.forEach(link=>{
      if(link.hash==='#'+id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function update() {
    pending=false;
    let id=sections[0].id;
    for(const section of sections) {
      if(section.getBoundingClientRect().top>155) break;
      id=section.id;
    }
    select(id);
  }
  function schedule() {
    if(pending) return;
    pending=true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('hashchange',()=>{
    const id=location.hash.slice(1);
    if(targetIds.has(id)) select(id);
  });
  if(targetIds.has(location.hash.slice(1))) select(location.hash.slice(1));
  else update();
}
