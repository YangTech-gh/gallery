(()=>{const p=document.createElement('div');p.className='yt-progress';p.setAttribute('aria-hidden','true');document.body.append(p);
const sub=location.pathname.includes('/oral-harmony/')||location.pathname.includes('/gsap-modern-sites/');
const base=sub?'../':'';
const nav=document.createElement('nav');nav.className='yt-nav';nav.setAttribute('aria-label','Yang Tech');
[['Galeria','index.html'],['Conceitos','index.html#conceitos'],['Pacotes','index.html#pacotes']].forEach(([t,h])=>{const a=document.createElement('a');a.textContent=t;a.href=base+h;nav.append(a)});document.body.append(nav);
const top=document.createElement('button');top.className='yt-top';top.textContent='↑';top.setAttribute('aria-label','Voltar ao topo');top.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});document.body.append(top);
/* Cartão de venda nos conceitos (não na galeria nem nas páginas legais) */
const page=location.pathname.split('/').pop();
const legal=['index.html','','licenca.html','politica-de-cookies.html'].includes(page);
let sellOff=false;try{sellOff=!!sessionStorage.getItem('yt-sell-off')}catch(e){}
if(!legal&&!sellOff){
  const name=(document.title||'esta clínica').split('—')[0].split('|')[0].trim();
  const msg=encodeURIComponent('Olá! Vi o conceito de site da '+name+' na galeria da Yang Tech e quero conversar sobre colocar no ar.');
  const card=document.createElement('aside');card.className='yt-sell';card.setAttribute('aria-label','Proposta Yang Tech');
  card.innerHTML='<button class="x" aria-label="Fechar">✕</button><strong>Conceito criado pela Yang Tech</strong>'
    +'<p>Esta é uma proposta navegável — ainda não é o site oficial. Gostou? A gente ajusta com suas fotos, horários e WhatsApp e publica.</p>'
    +'<div class="row"><a class="main" target="_blank" rel="noopener" href="https://wa.me/5519999148596?text='+msg+'">Quero este site</a>'
    +'<a class="alt" href="mailto:earth.tupa@gmail.com?subject='+encodeURIComponent('Conceito '+name+' — quero no ar')+'">E-mail</a></div>';
  card.querySelector('.x').onclick=()=>{card.remove();document.body.classList.remove('yt-has-sell');try{sessionStorage.setItem('yt-sell-off','1')}catch(e){}};
  /* aparece apos o hero/CTA inicial, sem bloquear a primeira tela */
  const show=()=>{document.body.append(card);document.body.classList.add('yt-has-sell')};
  if('requestIdleCallback' in window)requestIdleCallback(show,{timeout:2500});else setTimeout(show,1400);
}
let raf=0;const paint=()=>{raf=0;const h=document.documentElement;p.style.transform='scaleX('+Math.min(1,h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))+')'};
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(paint)},{passive:true});paint();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('yt-in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -4% 0px'});
document.querySelectorAll('section,article').forEach(el=>{el.classList.add('yt-reveal');io.observe(el)});}
document.querySelectorAll('img:not([loading])').forEach((i,idx)=>{const r=i.getBoundingClientRect();if(idx>0&&r.top>innerHeight*1.25){i.loading='lazy';i.decoding='async';i.fetchPriority='low'}else if(!i.decoding)i.decoding='async'});
})();
