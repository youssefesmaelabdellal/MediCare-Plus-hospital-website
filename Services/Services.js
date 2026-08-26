const services = [
  {
    name: "General Checkup",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="20" r="12" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <path d="M10 54c0-12 10-20 22-20s22 8 22 20" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M38 36 Q48 30 52 20 Q54 14 50 10" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="51" cy="9" r="3" fill="currentColor"/>
    </svg>`,
    desc: "Comprehensive health assessments with our expert doctors to keep you at your best.",
    details: {
      overview: "Our General Checkup service provides a thorough head-to-toe health assessment performed by experienced physicians. We evaluate your current health status, identify potential risks early, and create a personalized health plan tailored to your lifestyle and medical history.",
      includes: [
        "Full physical examination by a board-certified physician",
        "Blood pressure, heart rate and BMI measurement",
        "Complete blood count (CBC) and metabolic panel",
        "Cholesterol and blood glucose screening",
        "Vision and hearing assessment",
        "Personalized health risk report with recommendations"
      ],
      duration: "60–90 minutes",
      frequency: "Recommended annually or every 6 months for patients over 50",
      price: "From $80 per session",
      note: "Fasting for 8–10 hours before the appointment is required for accurate blood test results."
    }
  },
  {
    name: "Cardiology",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 54 C32 54 8 38 8 22 C8 14 14 8 22 8 C26 8 30 10 32 13 C34 10 38 8 42 8 C50 8 56 14 56 22 C56 38 32 54 32 54Z" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
      <polyline points="16,32 22,24 28,36 34,20 40,28 48,28" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    desc: "Advanced heart care, diagnosis and treatment by certified cardiologists.",
    details: {
      overview: "Our Cardiology department is equipped with state-of-the-art diagnostic technology and staffed by highly trained cardiologists specializing in the prevention, diagnosis, and treatment of heart disease. We offer both routine cardiac screenings and complex interventional procedures.",
      includes: [
        "Electrocardiogram (ECG/EKG) and Holter monitoring",
        "Echocardiogram (heart ultrasound)",
        "Stress test and cardiac CT angiography",
        "Hypertension management and lipid disorder treatment",
        "Cardiac rehabilitation programs",
        "Pacemaker implantation and follow-up care"
      ],
      duration: "30–120 minutes depending on procedure",
      frequency: "Annual screening recommended for adults over 40 or those with risk factors",
      price: "From $150 per consultation",
      note: "Patients on blood thinners should inform the doctor before any invasive procedure."
    }
  },
  {
    name: "Neurology",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 8 C20 8 12 17 12 26 C12 32 15 36 18 39 L18 52 C18 54 20 56 22 56 L42 56 C44 56 46 54 46 52 L46 39 C49 36 52 32 52 26 C52 17 44 8 32 8Z" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <line x1="32" y1="56" x2="32" y2="38" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="18" y1="44" x2="46" y2="44" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 26 Q27 20 32 26 Q37 32 42 26" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`,
    desc: "Specialized treatment for brain, spine and nervous system disorders.",
    details: {
      overview: "Our Neurology department offers expert care for a wide range of conditions affecting the brain, spinal cord, and peripheral nervous system. Our neurologists use cutting-edge diagnostic tools including MRI and EEG to accurately diagnose and treat neurological disorders with a patient-centered approach.",
      includes: [
        "Diagnosis and treatment of epilepsy, migraines and stroke",
        "Electroencephalogram (EEG) and nerve conduction studies",
        "MRI and CT scan interpretation by neurology specialists",
        "Management of Parkinson's disease and multiple sclerosis",
        "Sleep disorder evaluation and treatment",
        "Memory and cognitive function assessment (dementia care)"
      ],
      duration: "45–90 minutes per consultation",
      frequency: "As needed; chronic condition patients typically seen every 3–6 months",
      price: "From $180 per consultation",
      note: "Please bring a list of all current medications and any previous imaging results to your appointment."
    }
  },
  {
    name: "Pediatrics",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="14" r="8" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <path d="M18 56 L18 38 C18 32 24 28 32 28 C40 28 46 32 46 38 L46 56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <line x1="24" y1="42" x2="40" y2="42" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="36" x2="32" y2="48" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    desc: "Compassionate, specialized healthcare for infants, children and teenagers.",
    details: {
      overview: "Our Pediatrics department provides complete medical care for children from birth through age 18. Our friendly and experienced pediatricians create a safe, welcoming environment for young patients and work closely with parents to support healthy growth and development at every stage.",
      includes: [
        "Newborn care and well-baby check-ups (0–12 months)",
        "Childhood vaccination schedule and immunization tracking",
        "Growth and developmental milestone monitoring",
        "Diagnosis and treatment of common childhood illnesses",
        "Adolescent health, nutrition and mental wellness counseling",
        "Allergy testing and asthma management for children"
      ],
      duration: "30–60 minutes per visit",
      frequency: "Monthly for newborns, then per vaccination schedule; annual checkup from age 3+",
      price: "From $60 per visit",
      note: "Parents or legal guardians must be present for all visits. Bring the child's vaccination booklet."
    }
  },
  {
    name: "Dental Care",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 8 C14 8 10 14 10 20 C10 26 12 30 16 32 L20 56 C20 57 22 58 24 56 L28 42 C30 38 34 38 36 42 L40 56 C42 58 44 57 44 56 L48 32 C52 30 54 26 54 20 C54 14 50 8 42 8 C38 8 35 10 32 12 C29 10 26 8 22 8Z" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
    </svg>`,
    desc: "Full-service dental treatments from routine cleaning to advanced restorations.",
    details: {
      overview: "MediCare Plus Dental Care offers a full spectrum of dental services in a modern, comfortable clinic. From preventive care and cosmetic dentistry to complex oral surgery, our certified dentists use the latest techniques and technology to give you a healthy, confident smile.",
      includes: [
        "Professional teeth cleaning and tartar removal (scaling)",
        "Dental X-rays and comprehensive oral examination",
        "Tooth-colored fillings and cavity treatment",
        "Teeth whitening and cosmetic smile makeovers",
        "Root canal therapy and tooth extractions",
        "Dental implants, crowns, bridges and orthodontic referrals"
      ],
      duration: "30–120 minutes depending on procedure",
      frequency: "Cleaning and checkup every 6 months recommended",
      price: "From $40 for cleaning; implants from $800",
      note: "Inform your dentist of any medications or allergies, especially to local anesthetics."
    }
  },
  {
    name: "Radiology",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="14" width="44" height="36" rx="4" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <circle cx="32" cy="32" r="10" stroke="currentColor" stroke-width="3" fill="none"/>
      <circle cx="32" cy="32" r="4" stroke="currentColor" stroke-width="2.5" fill="none"/>
      <line x1="32" y1="14" x2="32" y2="22" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="42" x2="32" y2="50" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="10" y1="32" x2="22" y2="32" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="42" y1="32" x2="54" y2="32" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    desc: "High-resolution medical imaging and diagnostics for accurate, fast results.",
    details: {
      overview: "Our Radiology department provides a comprehensive range of imaging services using the most advanced equipment available. Our radiologists deliver fast, accurate reports that are essential for correct diagnosis across all medical specialties. Same-day results are available for most urgent cases.",
      includes: [
        "Digital X-ray for bones, chest and abdomen",
        "Ultrasound (abdominal, pelvic, thyroid and Doppler vascular)",
        "CT scan (computed tomography) with and without contrast",
        "MRI (magnetic resonance imaging) for brain, spine and joints",
        "Mammography for early breast cancer detection",
        "Bone density scan (DEXA) for osteoporosis screening"
      ],
      duration: "15–60 minutes depending on imaging type",
      frequency: "As requested by your physician",
      price: "From $50 for X-ray; MRI from $250",
      note: "For MRI: inform staff if you have any metal implants or pacemakers. For contrast CT: fasting 4 hours prior may be required."
    }
  }
];

/* ── Modal ── */
document.body.insertAdjacentHTML('beforeend', `
<div id="serviceModal" style="
  display:none; position:fixed; inset:0; z-index:9999;
  background:rgba(0,0,0,0.55); backdrop-filter:blur(4px);
  align-items:center; justify-content:center; padding:20px;
">
  <div id="modalBox" style="
    background:var(--card); color:var(--text);
    border-radius:20px; box-shadow:0 24px 60px rgba(0,0,0,0.25);
    max-width:640px; width:100%; max-height:88vh;
    overflow-y:auto; padding:36px 32px; position:relative;
    border:1px solid var(--border);
    animation: modalIn 0.25s ease;
  ">
    <button id="modalClose" style="
      position:absolute; top:16px; right:18px;
      background:var(--primary-light); border:none;
      width:34px; height:34px; border-radius:50%;
      font-size:18px; cursor:pointer; color:var(--primary);
      display:flex; align-items:center; justify-content:center;
      font-weight:700; transition:background 0.2s;
    ">✕</button>

    <div id="modalIcon" style="width:64px;height:64px;margin:0 auto 16px;color:var(--primary);"></div>
    <h2 id="modalTitle" style="text-align:center;font-size:22px;font-weight:800;color:var(--primary);margin-bottom:8px;"></h2>
    <p id="modalOverview" style="color:var(--text-secondary);font-size:14px;line-height:1.75;margin-bottom:22px;text-align:center;"></p>

    <div style="background:var(--primary-light);border-radius:14px;padding:20px 22px;margin-bottom:18px;">
      <h4 style="color:var(--primary);font-size:15px;font-weight:700;margin-bottom:12px;">What's Included</h4>
      <ul id="modalIncludes" style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;"></ul>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px;">
      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px 16px;">
        <p style="font-size:11px;color:var(--text-secondary);margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;">Duration</p>
        <p id="modalDuration" style="font-size:14px;font-weight:700;color:var(--text);"></p>
      </div>
      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px 16px;">
        <p style="font-size:11px;color:var(--text-secondary);margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;">Pricing</p>
        <p id="modalPrice" style="font-size:14px;font-weight:700;color:var(--text);"></p>
      </div>
      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px 16px;grid-column:1/-1;">
        <p style="font-size:11px;color:var(--text-secondary);margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;">Recommended Frequency</p>
        <p id="modalFrequency" style="font-size:14px;font-weight:700;color:var(--text);"></p>
      </div>
    </div>

    <div id="modalNoteBox" style="background:#fff8e1;border-left:4px solid #fb8c00;border-radius:0 10px 10px 0;padding:12px 16px;margin-bottom:24px;">
      <p style="font-size:12px;font-weight:700;color:#e65100;margin-bottom:4px;">Important Note</p>
      <p id="modalNote" style="font-size:13px;color:#5d3700;line-height:1.6;"></p>
    </div>

    <a href="../Appointment/appointment.html" style="
      display:block;text-align:center;
      background:var(--primary);color:#fff;
      padding:14px;border-radius:12px;
      font-weight:700;font-size:15px;
      text-decoration:none;transition:background 0.2s,transform 0.2s;
    " onmouseover="this.style.background='var(--primary-dark)';this.style.transform='translateY(-2px)'"
       onmouseout="this.style.background='var(--primary)';this.style.transform='translateY(0)'">
      Book an Appointment
    </a>
  </div>
</div>
<style>
@keyframes modalIn {
  from { opacity:0; transform:translateY(28px) scale(0.97); }
  to   { opacity:1; transform:translateY(0) scale(1); }
}
</style>
`);

const modal    = document.getElementById('serviceModal');
const modalBox = document.getElementById('modalBox');

/* ── Render cards ── */
const container = document.getElementById("servicesContainer");
container.innerHTML = services.map((s, i) => `
  <div class="service-card">
    <div class="service-icon">${s.svg}</div>
    <h3>${s.name}</h3>
    <p>${s.desc}</p>
    <button class="view-btn" data-index="${i}">View Details</button>
  </div>
`).join('');

/* ── Open modal ── */
container.addEventListener('click', function(e) {
  const btn = e.target.closest('.view-btn');
  if (!btn) return;
  const s = services[+btn.dataset.index];
  const d = s.details;

  document.getElementById('modalIcon').innerHTML       = s.svg;
  document.getElementById('modalTitle').textContent    = s.name;
  document.getElementById('modalOverview').textContent = d.overview;
  document.getElementById('modalDuration').textContent = d.duration;
  document.getElementById('modalPrice').textContent    = d.price;
  document.getElementById('modalFrequency').textContent = d.frequency;
  document.getElementById('modalNote').textContent     = d.note;

  document.getElementById('modalIncludes').innerHTML = d.includes.map(item =>
    `<li style="display:flex;align-items:flex-start;gap:10px;font-size:13.5px;color:var(--text);">
      <span style="color:var(--primary);font-weight:900;flex-shrink:0;margin-top:1px;">✓</span>
      <span>${item}</span>
    </li>`
  ).join('');

  const isDark = document.body.classList.contains('theme-dark');
  const noteBox = document.getElementById('modalNoteBox');
  noteBox.style.background = isDark ? '#2a1f00' : '#fff8e1';
  document.getElementById('modalNote').style.color = isDark ? '#f5c97a' : '#5d3700';

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
});

/* ── Close modal ── */
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (!modalBox.contains(e.target)) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function closeModal() {
  modal.style.display = 'none';
  document.body.style.overflow = '';
}
