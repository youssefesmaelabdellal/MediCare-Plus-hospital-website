/* faq.js — MediCare Plus FAQ Page */

/* ---- Theme ---- */
const THEME_KEY='medicare-theme';
const THEMES=['blue','green','dark','purple'];
const themeDots=document.querySelectorAll('.theme-dot');
function applyTheme(t){document.body.classList.remove(...THEMES.map(x=>'theme-'+x));document.body.classList.add('theme-'+t);themeDots.forEach(d=>d.classList.toggle('active',d.dataset.theme===t));localStorage.setItem(THEME_KEY,t);}
themeDots.forEach(d=>d.addEventListener('click',()=>applyTheme(d.dataset.theme)));
applyTheme(localStorage.getItem(THEME_KEY)||'blue');

/* ---- Mobile Menu ---- */
const menuToggle=document.getElementById('menu-toggle');
const navMobile=document.getElementById('nav-mobile');
if(menuToggle){menuToggle.addEventListener('click',()=>{const o=navMobile.classList.toggle('open');document.body.style.overflow=o?'hidden':'';});}
document.addEventListener('click',e=>{if(!e.target.closest('#navbar')&&navMobile.classList.contains('open')){navMobile.classList.remove('open');document.body.style.overflow='';}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){navMobile.classList.remove('open');document.body.style.overflow='';}});

/* ---- Login State ---- */
const currentUser=localStorage.getItem('currentUser');
const welcomeUser=document.getElementById('welcomeUser');
const loginBtn=document.getElementById('loginBtn');
const registerBtn=document.getElementById('registerBtn');
const logoutBtn=document.getElementById('logoutBtn');
if(currentUser){welcomeUser.style.display='inline';welcomeUser.textContent='👋 Hello, '+currentUser;loginBtn.style.display='none';registerBtn.style.display='none';logoutBtn.style.display='inline-block';}
if(logoutBtn) logoutBtn.addEventListener('click',()=>{localStorage.removeItem('currentUser');window.location.href='../login page/login.html';});

/* ---- Navbar Scroll ---- */
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>navbar.classList.toggle('scrolled',window.scrollY>60),{passive:true});

/* ---- Accordion ---- */
document.querySelectorAll('.faq-q').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const item=btn.closest('.faq-item');
    const isOpen=item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item.open').forEach(i=>i.classList.remove('open'));
    // Toggle clicked
    if(!isOpen) item.classList.add('open');
  });
});

/* ---- Category Filter ---- */
const allItems=document.querySelectorAll('.faq-item');
const catItems=document.querySelectorAll('.cat-item');
const noResults=document.getElementById('no-results');

// Count per category
function updateCounts(){
  const cats=['all','appointments','billing','telemedicine','records','emergency','general'];
  cats.forEach(cat=>{
    const el=document.getElementById('count-'+cat);
    if(!el) return;
    if(cat==='all'){el.textContent=allItems.length;}
    else{el.textContent=[...allItems].filter(i=>i.dataset.cat===cat).length;}
  });
}
updateCounts();

function filterCat(cat){
  catItems.forEach(c=>c.classList.toggle('active',c.dataset.cat===cat));
  document.getElementById('faq-search').value='';
  let visible=0;
  allItems.forEach(item=>{
    const show=cat==='all'||item.dataset.cat===cat;
    item.style.display=show?'':'none';
    if(show) visible++;
  });
  noResults.style.display=visible===0?'block':'none';
}

catItems.forEach(c=>c.addEventListener('click',()=>filterCat(c.dataset.cat)));

/* ---- Search ---- */
document.getElementById('faq-search').addEventListener('input',function(){
  const q=this.value.toLowerCase();
  // Reset category highlight
  catItems.forEach(c=>c.classList.toggle('active',c.dataset.cat==='all'||!q));
  if(!q){filterCat('all');return;}
  let visible=0;
  allItems.forEach(item=>{
    const text=item.textContent.toLowerCase();
    const show=text.includes(q);
    item.style.display=show?'':'none';
    if(show) visible++;
  });
  noResults.style.display=visible===0?'block':'none';
});
