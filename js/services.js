// Minimal service copy (you can edit freely)
const SERVICE_CONTENT = {
  "routine-blood": {
    title: "Routine Blood Investigations",
    blurb: "Quick, reliable lab panels to screen overall health and detect common pediatric conditions.",
    points: [
      "CBC, CRP, ESR, blood sugar & thyroid profile",
      "Anemia work-up and infection markers",
      "Results reviewed with clear next steps"
    ]
  },
  "neonatal": {
    title: "Neonatal Screening & Genetic Testing",
    blurb: "Early identification of metabolic and genetic disorders to start timely care.",
    points: [
      "Heel-prick newborn screening panel",
      "Guidance on confirmatory tests when required",
      "Family counseling and referral pathways"
    ]
  },
  "growth": {
    title: "Growth Monitoring",
    blurb: "Regular tracking plotted on standard growth charts for early detection of issues.",
    points: [
      "Weight, height, BMI & head circumference",
      "Nutrition advice tailored to age",
      "Action plan for faltering growth"
    ]
  },
  "developmental": {
    title: "Developmental Assessment",
    blurb: "Milestone screening with validated tools and early intervention guidance.",
    points: [
      "Gross & fine motor, speech-language, social skills",
      "Parent-friendly home stimulation plan",
      "Referral to therapy if indicated"
    ]
  },
  "vaccination": {
    title: "All Kinds of Vaccination",
    blurb: "Comprehensive immunization as per IAP/WHO schedules with reminders.",
    points: [
      "Infant, child & adolescent vaccines",
      "Catch-up plans for missed doses",
      "Vaccine counseling & safety monitoring"
    ]
  },
  "opd": {
    title: "OPD Services",
    blurb: "Same-day consultations for common pediatric problems.",
    points: [
      "Fever, cough, cold, allergies & skin issues",
      "Dietary and sleep concerns",
      "Clear prescriptions and follow-up plan"
    ]
  },
  "emergency": {
    title: "Emergency Services",
    blurb: "Rapid assessment, first-aid and stabilization before referral if needed.",
    points: [
      "Breathing difficulty, dehydration, injuries",
      "Fever convulsions and acute allergic reactions",
      "On-call support during OPD hours"
    ]
  },
  "outdoor": {
    title: "Outdoor Checkup",
    blurb: "Health camps and vaccination drives at schools/crèches and communities.",
    points: [
      "Basic screening & growth checks",
      "Immunization outreach with consent",
      "Health education for parents & staff"
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('svc-modal');
  const title = document.getElementById('svc-title');
  const blurb = document.getElementById('svc-blurb');
  const list  = document.getElementById('svc-points');
  const closeBtn = modal.querySelector('.svc-close');

  // open
  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-open');
      const data = SERVICE_CONTENT[key];
      if (!data) return;

      title.textContent = data.title;
      blurb.textContent = data.blurb;
      list.innerHTML = data.points.map(p => `<li>${p}</li>`).join('');

      modal.setAttribute('aria-hidden','false');
      closeBtn.focus();
      document.body.style.overflow = 'hidden';
    });
  });

  // close helpers
  const close = () => {
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  };
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') close(); });
});
