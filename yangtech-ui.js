(()=>{const p=document.createElement('div');p.className='yt-progress';document.body.append(p);
const sub=location.pathname.includes('/oral-harmony/')||location.pathname.includes('/gsap-modern-sites/');
const base=sub?'../':'';
const nav=document.createElement('nav');nav.className='yt-nav';nav.setAttribute('aria-label','Yang Tech');
[['Galeria','index.html'],['Conceitos','index.html#conceitos'],['Pacotes','index.html#pacotes']].forEach(([t,h])=>{const a=document.createElement('a');a.textContent=t;a.href=base+h;nav.append(a)});document.body.append(nav);
const top=document.createElement('button');top.className='yt-top';top.textContent='↑';top.setAttribute('aria-label','Voltar ao topo');top.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.append(top);
/* Cartão de venda nos conceitos (não na galeria nem nas páginas legais) */
const page=location.pathname.split('/').pop();
const legal=['index.html','','licenca.html','politica-de-cookies.html'].includes(page);
if(!legal&&!sessionStorage.getItem('yt-sell-off')){
  const name=(document.title||'esta clínica').split('—')[0].split('|')[0].trim();
  const msg=encodeURIComponent('Olá! Vi o conceito de site da '+name+' na galeria da Yang Tech e quero conversar sobre colocar no ar.');
  const card=document.createElement('aside');card.className='yt-sell';card.setAttribute('aria-label','Proposta Yang Tech');
  card.innerHTML='<button class="x" aria-label="Fechar">✕</button><strong>Conceito criado pela Yang Tech</strong>'
    +'<p>Esta é uma proposta navegável — ainda não é o site oficial. Gostou? A gente ajusta com suas fotos, horários e WhatsApp e publica.</p>'
    +'<div class="row"><a class="main" target="_blank" rel="noopener" href="https://wa.me/5519999148596?text='+msg+'">Quero este site</a>'
    +'<a class="alt" href="mailto:earth.tupa@gmail.com?subject='+encodeURIComponent('Conceito '+name+' — quero no ar')+'">E-mail</a></div>';
  card.querySelector('.x').onclick=()=>{card.remove();sessionStorage.setItem('yt-sell-off','1');};
  document.body.append(card);
}
addEventListener('scroll',()=>{const h=document.documentElement;p.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('yt-in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('section,article').forEach(el=>{el.classList.add('yt-reveal');io.observe(el)});
document.querySelectorAll('img:not([loading])').forEach(i=>i.loading='lazy');
})();
