/* admin.js — MediCare Plus Admin Panel */

/* ---- Theme ---- */
const THEME_KEY='medicare-theme';
const THEMES=['blue','green','dark','purple'];
const themeDots=document.querySelectorAll('.theme-dot');
function applyTheme(t){document.body.classList.remove(...THEMES.map(x=>'theme-'+x));document.body.classList.add('theme-'+t);themeDots.forEach(d=>d.classList.toggle('active',d.dataset.theme===t));localStorage.setItem(THEME_KEY,t);}
themeDots.forEach(d=>d.addEventListener('click',()=>applyTheme(d.dataset.theme)));
applyTheme(localStorage.getItem(THEME_KEY)||'blue');

/* ---- Admin Login ---- */
const ADMIN_CREDS={user:'admin',pass:'admin123'};
const loginGate=document.getElementById('admin-login-gate');
const dashboard=document.getElementById('admin-dashboard');
const adminUserEl=document.getElementById('admin-user-badge');

// Check if already logged in
if(sessionStorage.getItem('adminLoggedIn')==='true'){
  loginGate.style.display='none';
  dashboard.style.display='grid';
  adminUserEl.textContent='👤 '+( sessionStorage.getItem('adminUsername')||'Admin');
}

document.getElementById('admin-login-btn').addEventListener('click',()=>{
  const user=document.getElementById('admin-user').value.trim();
  const pass=document.getElementById('admin-pass').value;
  const err=document.getElementById('login-error');
  if(user===ADMIN_CREDS.user&&pass===ADMIN_CREDS.pass){
    sessionStorage.setItem('adminLoggedIn','true');
    sessionStorage.setItem('adminUsername',user);
    err.style.display='none';
    loginGate.style.display='none';
    dashboard.style.display='grid';
    adminUserEl.textContent='👤 '+user;
  } else {
    err.style.display='block';
    document.getElementById('admin-pass').value='';
    document.getElementById('admin-pass').style.borderColor='#e53935';
    setTimeout(()=>{document.getElementById('admin-pass').style.borderColor='';},2000);
  }
});

// Allow Enter key on password field
document.getElementById('admin-pass').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('admin-login-btn').click();});

// Logout
document.getElementById('admin-logout').addEventListener('click',()=>{
  sessionStorage.removeItem('adminLoggedIn');
  sessionStorage.removeItem('adminUsername');
  loginGate.style.display='flex';
  dashboard.style.display='none';
  document.getElementById('admin-user').value='';
  document.getElementById('admin-pass').value='';
});

/* ---- Sidebar Navigation ---- */
const navItems=document.querySelectorAll('.nav-item');
const sections=document.querySelectorAll('.admin-section');
const pageTitle=document.getElementById('page-title');

navItems.forEach(item=>{
  item.addEventListener('click',e=>{
    e.preventDefault();
    const sec=item.dataset.section;
    navItems.forEach(n=>n.classList.remove('active'));
    item.classList.add('active');
    sections.forEach(s=>s.classList.remove('active'));
    document.getElementById('section-'+sec).classList.add('active');
    pageTitle.textContent=item.textContent.replace(/^[^\s]+\s/,'').trim();
    // Close sidebar on mobile
    document.getElementById('sidebar').classList.remove('open');
  });
});

// Sidebar Toggle (mobile)
document.getElementById('sidebar-toggle').addEventListener('click',()=>{
  document.getElementById('sidebar').classList.toggle('open');
});

/* ---- Simple Bar Chart (Overview) ---- */
function drawChart(){
  const canvas=document.getElementById('weekly-chart');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  const dpr=window.devicePixelRatio||1;
  const W=canvas.offsetWidth;const H=canvas.offsetHeight;
  canvas.width=W*dpr;canvas.height=H*dpr;
  ctx.scale(dpr,dpr);

  const data=[82,95,74,110,128,102,88];
  const labels=['Sat','Sun','Mon','Tue','Wed','Thu','Fri'];
  const max=Math.max(...data)*1.2;
  const pad={top:20,right:20,bottom:40,left:40};
  const cW=W-pad.left-pad.right;
  const cH=H-pad.top-pad.bottom;
  const barW=cW/data.length*0.55;
  const gap=cW/data.length;

  // Get theme primary color
  const primary=getComputedStyle(document.documentElement).getPropertyValue('--primary').trim()||'#1a6fc4';
  const primaryLight=getComputedStyle(document.documentElement).getPropertyValue('--primary-light').trim()||'#e8f1fc';
  const textCol=getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim()||'#5a6478';

  ctx.clearRect(0,0,W,H);

  // Grid lines
  for(let i=0;i<=4;i++){
    const y=pad.top+cH*(1-i/4);
    ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(pad.left+cW,y);
    ctx.strokeStyle=primaryLight;ctx.lineWidth=1;ctx.stroke();
  }

  // Bars
  data.forEach((val,i)=>{
    const x=pad.left+gap*i+(gap-barW)/2;
    const barH=cH*(val/max);
    const y=pad.top+cH-barH;
    const grad=ctx.createLinearGradient(0,y,0,y+barH);
    grad.addColorStop(0,primary);grad.addColorStop(1,primary+'88');
    ctx.beginPath();
    ctx.roundRect?ctx.roundRect(x,y,barW,barH,6):ctx.rect(x,y,barW,barH);
    ctx.fillStyle=grad;ctx.fill();

    // Value label
    ctx.fillStyle=textCol;ctx.font=`700 11px Cairo,sans-serif`;ctx.textAlign='center';
    ctx.fillText(val,x+barW/2,y-6);

    // Day label
    ctx.fillStyle=textCol;ctx.font=`400 11px Cairo,sans-serif`;
    ctx.fillText(labels[i],x+barW/2,pad.top+cH+18);
  });
}

// Draw chart after short delay to ensure layout settled
setTimeout(drawChart,200);
window.addEventListener('resize',drawChart);

/* ---- LocalStorage Data Sync ---- */
function syncDashboardData(){
  const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const complaints = JSON.parse(localStorage.getItem('complaints')) || [];
  const prescriptions = JSON.parse(localStorage.getItem('prescriptions')) || [];

  const apptEl = document.getElementById('stat-appointments');
  const patEl = document.getElementById('stat-patients');
  const docEl = document.getElementById('stat-doctors');
  const cmpEl = document.getElementById('stat-complaints');
  if(apptEl) apptEl.textContent = appointments.length;
  if(patEl) patEl.textContent = users.length;
  if(docEl) docEl.textContent = new Set(appointments.map(a => a.doctor).filter(Boolean)).size || 5;
  if(cmpEl) cmpEl.textContent = complaints.length;

  const complaintsTbody = document.getElementById('complaints-tbody');
  if (complaintsTbody) {
    complaintsTbody.innerHTML = complaints.length ? complaints.map((c, index) => `
      <tr>
        <td>${c.user || "Anonymous"}</td>
        <td><span class="badge badge-warning">${c.type || "Feedback"}</span></td>
        <td>${c.message || "-"}</td>
        <td>${c.date || "Recent"}</td>
        <td><span class="badge badge-warning">Open</span></td>
        <td class="actions-cell"><button class="act-btn act-edit">Review</button></td>
      </tr>
    `).join("") : `<tr><td colspan="6">No complaints found in localStorage.</td></tr>`;
  }

  const recentTable = document.querySelector('#section-overview .data-table tbody');
  if (recentTable) {
    recentTable.innerHTML = appointments.slice(-5).reverse().map((a) => `
      <tr>
        <td>${a.name || a.user || "-"}</td>
        <td>${a.doctor || "-"}</td>
        <td>${a.specialty || "-"}</td>
        <td>${a.time || "-"}</td>
        <td><span class="badge badge-success">${a.status || "Confirmed"}</span></td>
      </tr>
    `).join("") || `<tr><td colspan="5">No appointments yet.</td></tr>`;
  }
}

syncDashboardData();

/* ---- Appointments Filter ---- */
const searchAppt=document.getElementById('search-appt');
const filterStatus=document.getElementById('filter-appt-status');
const apptRows=document.querySelectorAll('#appt-tbody tr');

function filterAppt(){
  const q=(searchAppt.value||'').toLowerCase();
  const st=(filterStatus.value||'').toLowerCase();
  apptRows.forEach(row=>{
    const text=row.textContent.toLowerCase();
    const rowStatus=row.dataset.status?.toLowerCase()||'';
    const matchQ=!q||text.includes(q);
    const matchS=!st||rowStatus===st;
    row.style.display=matchQ&&matchS?'':'none';
  });
}
if(searchAppt) searchAppt.addEventListener('input',filterAppt);
if(filterStatus) filterStatus.addEventListener('change',filterAppt);

/* ---- Patient Search ---- */
const searchPat=document.getElementById('search-patients');
const patRows=document.querySelectorAll('#patients-tbody tr');
if(searchPat){
  searchPat.addEventListener('input',function(){
    const q=this.value.toLowerCase();
    patRows.forEach(row=>{row.style.display=!q||row.textContent.toLowerCase().includes(q)?'':'none';});
  });
}

/* ---- Delete Row Confirm ---- */
document.addEventListener('click',e=>{
  if(e.target.classList.contains('act-delete')){
    if(confirm('Are you sure you want to delete this record?')){
      e.target.closest('tr')?.remove();
    }
  }
});

/* ---- Messages ---- */
const msgItems=document.querySelectorAll('.msg-item');
msgItems.forEach(item=>{
  item.addEventListener('click',()=>{
    msgItems.forEach(m=>m.classList.remove('active'));
    item.classList.add('active');
  });
});

const sendReplyBtn=document.getElementById('send-reply');
if(sendReplyBtn){
  sendReplyBtn.addEventListener('click',()=>{
    const input=document.getElementById('reply-input');
    const text=input.value.trim();
    if(!text) return;
    const mvBody=document.querySelector('.mv-body');
    const bubble=document.createElement('div');
    bubble.className='mv-bubble admin';
    bubble.textContent=text;
    mvBody.appendChild(bubble);
    mvBody.scrollTop=mvBody.scrollHeight;
    input.value='';
  });
}

/* ---- Settings Save Toast ---- */
document.querySelectorAll('.settings-grid .btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const orig=btn.textContent;
    btn.textContent='✅ Saved!';
    btn.style.background='#4caf50';
    setTimeout(()=>{btn.textContent=orig;btn.style.background='';},2000);
  });
});
