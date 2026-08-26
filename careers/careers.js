/* careers.js — MediCare Plus Careers Page */

/* ---- Theme Switcher ---- */
const THEME_KEY = 'medicare-theme';
const THEMES    = ['blue','green','dark','purple'];
const themeDots = document.querySelectorAll('.theme-dot');
function applyTheme(theme){
  document.body.classList.remove(...THEMES.map(t=>'theme-'+t));
  document.body.classList.add('theme-'+theme);
  themeDots.forEach(d=>d.classList.toggle('active',d.dataset.theme===theme));
  localStorage.setItem(THEME_KEY,theme);
}
themeDots.forEach(dot=>dot.addEventListener('click',()=>applyTheme(dot.dataset.theme)));
applyTheme(localStorage.getItem(THEME_KEY)||'blue');

/* ---- Mobile Menu ---- */
const menuToggle = document.getElementById('menu-toggle');
const navMobile  = document.getElementById('nav-mobile');
if(menuToggle){
  menuToggle.addEventListener('click',()=>{
    const isOpen = navMobile.classList.toggle('open');
    document.body.style.overflow = isOpen?'hidden':'';
  });
}
document.addEventListener('click',e=>{
  if(!e.target.closest('#navbar')&&navMobile.classList.contains('open')){
    navMobile.classList.remove('open');
    document.body.style.overflow='';
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){navMobile.classList.remove('open');document.body.style.overflow='';}
});

/* ---- Navbar Scroll Shrink ---- */
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>navbar.classList.toggle('scrolled',window.scrollY>60),{passive:true});

/* ---- Login State ---- */
const currentUser=localStorage.getItem('currentUser');
const welcomeUser=document.getElementById('welcomeUser');
const loginBtn=document.getElementById('loginBtn');
const registerBtn=document.getElementById('registerBtn');
const logoutBtn=document.getElementById('logoutBtn');
if(currentUser){
  welcomeUser.style.display='inline';
  welcomeUser.textContent='👋 Hello, '+currentUser;
  loginBtn.style.display='none';
  registerBtn.style.display='none';
  logoutBtn.style.display='inline-block';
}
logoutBtn.addEventListener('click',()=>{
  localStorage.removeItem('currentUser');
  window.location.href='../login page/login.html';
});

/* ---- Job Filtering ---- */
const filterDept   = document.getElementById('filter-dept');
const filterType   = document.getElementById('filter-type');
const filterSearch = document.getElementById('filter-search');
const jobCards     = document.querySelectorAll('.job-card');
const noJobs       = document.getElementById('no-jobs');

function filterJobs(){
  const dept   = filterDept.value;
  const type   = filterType.value;
  const query  = filterSearch.value.toLowerCase();
  let visible  = 0;
  jobCards.forEach(card=>{
    const matchDept  = !dept  || card.dataset.dept === dept;
    const matchType  = !type  || card.dataset.type === type;
    const matchQuery = !query || card.textContent.toLowerCase().includes(query);
    const show = matchDept && matchType && matchQuery;
    card.style.display = show ? '' : 'none';
    if(show) visible++;
  });
  noJobs.style.display = visible===0 ? 'block' : 'none';
}

filterDept.addEventListener('change',filterJobs);
filterType.addEventListener('change',filterJobs);
filterSearch.addEventListener('input',filterJobs);

/* ---- Apply Modal ---- */
const applyModal    = document.getElementById('apply-modal');
const modalJobTitle = document.getElementById('modal-job-title');
const modalClose    = document.getElementById('modal-close');
const submitApp     = document.getElementById('submit-app');
const appSuccess    = document.getElementById('app-success');

document.querySelectorAll('.apply-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    modalJobTitle.textContent = btn.dataset.job;
    appSuccess.style.display = 'none';
    applyModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

function closeModal(){
  applyModal.style.display='none';
  document.body.style.overflow='';
}
modalClose.addEventListener('click',closeModal);
applyModal.addEventListener('click',e=>{if(e.target===applyModal)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

submitApp.addEventListener('click',()=>{
  const name  = document.getElementById('app-name').value.trim();
  const email = document.getElementById('app-email').value.trim();
  if(!name||!email){
    submitApp.style.transform='translateX(-6px)';
    setTimeout(()=>{submitApp.style.transform='translateX(6px)';},80);
    setTimeout(()=>{submitApp.style.transform='';},160);
    return;
  }
  appSuccess.style.display='block';
  submitApp.style.display='none';
  setTimeout(()=>{closeModal();submitApp.style.display='';},3000);
});
