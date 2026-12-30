const rootPrefix = location.pathname.includes('/pages/') ? '../' : '';
const navigation = [
['Home','index.html'],['About Us','pages/about.html'],['Our Services','pages/services.html'],
['Government Projects','pages/projects.html'],['Our Fleet','pages/fleet.html'],
['Clients','pages/clients.html'],['Gallery','pages/gallery.html'],['Contact Us','pages/contact.html']
];
const currentFile = location.pathname.split('/').pop() || 'index.html';
const header = document.getElementById('header');
if(header){
 header.innerHTML = `<div class="topbar"><div class="container topbar-inner"><span>Trusted infrastructure & logistics partner across Tamil Nadu</span><a class="topbar-yolo" href="https://yolosolutions.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="YOLO Solutions, the digital solutions division of VVS Enterprises (opens in a new tab)"><img src="${rootPrefix}images/yolo-logo.svg" alt="" width="52" height="20"><span class="ty-role">Digital solutions division of VVS Enterprises</span><span class="ty-arrow" aria-hidden="true">↗</span></a><span class="topbar-contact"><a href="tel:+91${VVS_CONTACT.phone}">+91 ${VVS_CONTACT.phoneDisplay}</a><span class="tb-phone2"> &nbsp;/&nbsp; <a href="tel:+91${VVS_CONTACT.phone2}">+91 ${VVS_CONTACT.phone2Display}</a></span> &nbsp; | &nbsp; <a href="mailto:${VVS_CONTACT.email}">${VVS_CONTACT.email}</a></span></div></div>
 <header class="header"><div class="container nav-wrap"><a class="brand" href="${rootPrefix}index.html"><img src="${rootPrefix}images/logo.png" alt="VVS Enterprises Logo" class="brand-img" loading="eager"><span class="brand-text"><b>VVS ENTERPRISES</b><small>INFRASTRUCTURE • LOGISTICS • FLEET</small></span></a><button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button><nav class="nav-links">${navigation.map(([name,path])=>`<a href="${rootPrefix+path}" class="${path.endsWith(currentFile)?'active':''} ${name==='Contact Us'?'nav-contact':''}">${name}${name==='Contact Us'?'<span>↗</span>':''}</a>`).join('').replace(/(<a [^>]*nav-contact)/, `<a class="nav-yolo" title="YOLO Solutions · Digital solutions division of VVS Enterprises" href="https://yolosolutions.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="YOLO Solutions, digital solutions division of VVS Enterprises (opens in a new tab)"><img src="${rootPrefix}images/yolo-logo-dark.svg" alt="YOLO Solutions" width="68" height="26"><span class="ny-tag">Digital<br>Solutions</span></a>$1`)}</nav></div></header>`;
}
const footer=document.getElementById('footer');
if(footer){
 footer.innerHTML=`<footer class="footer"><div class="container footer-main"><a class="brand" href="${rootPrefix}index.html"><img src="${rootPrefix}images/logo.png" alt="VVS Enterprises Logo" class="brand-img footer-brand-img" loading="lazy"><span class="brand-text"><b style="color:#fff">VVS ENTERPRISES</b><small>INFRASTRUCTURE • LOGISTICS • FLEET</small></span></a><p>Powering infrastructure. Connecting businesses.<br>Delivering excellence across Tamil Nadu.</p><div class="footer-links"><a href="${rootPrefix}pages/about.html">About Us</a><a href="${rootPrefix}pages/services.html">Services</a><a href="${rootPrefix}pages/fleet.html">Fleet</a><a href="${rootPrefix}pages/projects.html">Projects</a><a href="${rootPrefix}pages/contact.html">Contact</a></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} VVS Enterprises. All rights reserved. · Tamil Nadu, India</span><a class="footer-partner" href="https://yolosolutions.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="Website designed and developed in-house by YOLO Solutions, the digital solutions division of VVS Enterprises (opens in a new tab)"><img src="${rootPrefix}images/yolo-logo.svg" alt="" width="94" height="36"><span class="fp-text"><small>Designed &amp; developed in-house by</small><b>YOLO Solutions <em>· a VVS Enterprises company</em></b></span><span class="fp-arrow" aria-hidden="true">↗</span></a></div></footer>
 <a class="whatsapp-float" href="https://wa.me/${VVS_CONTACT.whatsapp}?text=Hello%20VVS%20Enterprises%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noopener" aria-label="WhatsApp">✆</a><button class="back-top" id="backTop" aria-label="Back to top">↑</button>`;
}
const menu=document.querySelector('.menu-toggle');
if(menu)menu.addEventListener('click',()=>{const nav=document.querySelector('.nav-links');const open=nav.classList.toggle('open');menu.textContent=open?'×':'☰';menu.setAttribute('aria-expanded',String(open));});
const resolveImg = src => src.startsWith('http') ? src : rootPrefix + src;
function serviceMarkup(s,i){return `<article class="service-card"><img src="${resolveImg(s.image)}" alt="${s.name}" width="1400" height="788" loading="lazy"><div class="service-body"><small>${String(i+1).padStart(2,'0')} / ${s.category}</small><h3>${s.name}</h3><p>${s.desc}</p><a href="${rootPrefix}pages/contact.html?service=${encodeURIComponent(s.name)}">Enquire about this service ↗</a></div></article>`;}
function fleetMarkup(v){return `<article class="fleet-card"><img src="${resolveImg(v.image)}" alt="${v.name}" width="1400" height="788" loading="lazy"><div class="fleet-card-content"><span class="fleet-spec-pill">${v.spec}</span><small>${v.type}</small><h3>${v.name}</h3><strong>${v.quantity}</strong><p>${v.desc}</p><a href="${rootPrefix}pages/contact.html?service=${encodeURIComponent(v.slug||v.name)}">Request Deployment ↗</a></div></article>`;}
const hs=document.getElementById('homeServices');if(hs)hs.innerHTML=VVS_SERVICES.slice(0,6).map(serviceMarkup).join('');
const hf=document.getElementById('homeFleet');if(hf)hf.innerHTML=VVS_FLEET.slice(0,3).map(fleetMarkup).join('');
const allServices=document.getElementById('allServices');if(allServices)allServices.innerHTML=VVS_SERVICES.map(serviceMarkup).join('');
const allFleet=document.getElementById('allFleet');
if(allFleet){allFleet.innerHTML=VVS_FLEET.map(fleetMarkup).join('');document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter-btn').forEach(x=>x.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;allFleet.querySelectorAll('.fleet-card').forEach(card=>card.classList.toggle('hidden',f!=='all'&&card.dataset.category!==f));}));}
// Correct fleet filter data attributes after cards render.
if(allFleet){[...allFleet.children].forEach((card,i)=>card.dataset.category=VVS_FLEET[i].category);}
const projects=document.getElementById('projectList');if(projects)projects.innerHTML=VVS_PROJECT_CAPABILITIES.map((x,i)=>`<div class="detail-item"><span style="color:var(--orange);margin-right:10px">${String(i+1).padStart(2,'0')}</span>${x}</div>`).join('');
const queryService=new URLSearchParams(location.search).get('service');
const serviceField=document.querySelector('[name="service"]');
if(queryService&&serviceField){
 const q=queryService.trim().toLowerCase();
 const slugMap={
  'tata-ace':'Commercial Vehicle Rental',
  'commercial-delivery':'Last-Mile Delivery Services',
  'tipper-trucks':'Commercial Vehicle Rental',
  '10-wheel-trucks':'Commercial Vehicle Rental',
  'jcb-machines':'Earthmoving Equipment Rental',
  'excavators':'Earthmoving Equipment Rental',
  'road-rollers':'Earthmoving Equipment Rental',
  'bulldozers':'Excavation & Site Preparation',
  'earthmoving':'Earthmoving Equipment Rental',
  'roadworks':'Greater Chennai Corporation Support',
  'municipal':'Greater Chennai Corporation Support',
  'logistics':'Last-Mile Delivery Services',
  'movers':'Packers & Movers'
 };
 let targetVal=slugMap[q];
 if(!targetVal){
  const exact=[...serviceField.options].find(o=>o.value.toLowerCase()===q||o.text.toLowerCase()===q);
  if(exact)targetVal=exact.value;
 }
 if(!targetVal){
  const partial=[...serviceField.options].find(o=>o.value&&q.includes(o.value.toLowerCase())||o.text.toLowerCase().includes(q));
  if(partial)targetVal=partial.value;
 }
 serviceField.value=targetVal||'Other';
}
const counters=document.querySelectorAll('[data-count]');if(counters.length){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,target=+el.dataset.count,start=performance.now();function step(now){const p=Math.min((now-start)/1000,1);el.textContent=Math.floor(target*(1-Math.pow(1-p,3)))+'+';if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);obs.unobserve(el);}),{threshold:.5});counters.forEach(x=>obs.observe(x));}
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(x=>revealObserver.observe(x));
window.addEventListener('scroll',()=>{const b=document.getElementById('backTop');if(b)b.classList.toggle('show',window.scrollY>450);},{passive:true});document.getElementById('backTop')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));