// ===== DATA (NO SENSITIVE SERVER IPs OR CREDENTIALS) =====
const ROLES = [
  {
    current: true,
    title: 'DevOps Engineer',
    company: 'Casagrand Premier Builder Limited · Chennai',
    companyUrl: 'https://www.casagrand.co.in/',
    period: 'Nov 2026 – Present',
    bullets: [
      'Cut monthly AWS EC2 cost by 50% by right-sizing servers with zero downtime.',
      'Cleaned server and Docker logs, reducing disk usage from 92% to 32%.',
      'Set up and manage PostgreSQL databases on AWS Lightsail for staging apps.',
      'Deploy and maintain multiple production and staging web apps on AWS and Linux.',
      'Added GitHub Actions checks (validate, type-check, build) before stage deploys.',
      'Owned end-to-end deployments for Dockerized frontend, backend, and admin apps on AWS.',
      'Documented server details, database inventories, and cost-saving scaling policies.'
    ]
  },
  {
    current: false,
    title: 'DevOps Engineer',
    company: 'Wynsync Technologies · Chennai',
    companyUrl: 'https://wynsync.tech/in/',
    period: 'Nov 2025 – Oct 2026',
    bullets: [
      'Managed 13+ live production apps including 6 multi-tenant SaaS platforms.',
      'Cut deployment time by 95% (45 min → 2–3 min) with better CI/CD pipelines.',
      'Lowered cloud costs by 35% through resource optimization and cleanup.',
      'Deployed Docker containers on AWS ECS, EKS, and ECR with VPC setup.',
      'Built and managed cloud infrastructure using Terraform and CloudFormation.',
      'Automated routine server tasks, saving 10–12 hours every week.',
      'Set up AWS CloudWatch monitoring and managed Linux VPS servers with Nginx.'
    ]
  },
  {
    current: false,
    title: 'Support Engineer',
    company: 'JSL Cosmos',
    period: 'Jan 2023 – Oct 2024',
    bullets: [
      'Managed live Ubuntu and Debian Linux servers on VPS and AWS.',
      'Monitored server uptime and fixed day-to-day performance issues.',
      'Worked closely with developers to troubleshoot and resolve live bugs.',
      'Assisted with application deployments, SSL checks, and basic server backups.',
      'Handled Shopify store maintenance, updates, and third-party app integrations.',
      'Kept track of recurring support issues to speed up future fixes.'
    ]
  },
  {
    current: false,
    title: 'Support Engineer',
    company: 'Mahalakshmi Parcel & Logistics',
    period: 'Oct 2021 – Aug 2022',
    bullets: [
      'Maintained office IT systems, servers, and daily technical support.',
      'Troubleshot network, hardware, and software issues for branch teams.',
      'Wrote clear step-by-step fix guides (SOPs) to cut resolution time.',
      'Helped set up new user systems, software installs, and access controls.',
      'Performed routine server health checks and kept backup logs updated.',
      'Coordinated with vendors to resolve connectivity and equipment outages.'
    ]
  }
];

const SKILL_GROUPS = [
  {
    title: 'Cloud & Hosting',
    items: ['AWS EC2', 'Lightsail', 'ECS / ECR', 'VPC', 'CloudFront', 'S3 / R2']
  },
  {
    title: 'Containers & IaC',
    items: ['Docker', 'Kubernetes', 'EKS', 'Terraform', 'CloudFormation']
  },
  {
    title: 'CI/CD & Git',
    items: ['GitHub Actions', 'Jenkins', 'Git', 'GitHub']
  },
  {
    title: 'Databases & Web',
    items: ['PostgreSQL', 'pgAdmin', 'MongoDB Atlas', 'MySQL', 'Nginx']
  },
  {
    title: 'Security & Monitoring',
    items: ['IMDSv2', 'AWS IAM', 'Vault', 'Secrets Mgr', 'CloudWatch']
  },
  {
    title: 'Scripting & OS',
    items: ['Python', 'Bash', 'YAML', 'JSON', 'Ubuntu', 'Debian', 'Linux']
  }
];

const PROJECTS = {
  work: [
    {
      title: 'AWS EC2 Cost Optimization & Scaling',
      badge: '50% Cost Cut',
      desc: 'Analyzed 6 months of CloudWatch traffic to right-size production Graviton EC2 servers, cutting monthly compute spend by 50% with zero downtime.',
      tags: ['AWS EC2', 'CloudWatch', 'Right-Sizing']
    },
    {
      title: 'Production Disk Recovery & Cleanup',
      badge: '92% → 32%',
      desc: 'Audited unrotated Docker and system logs on live servers, freeing ~15 GB and cutting disk usage from 92% to 32% with zero service impact.',
      tags: ['Linux', 'Docker', 'Operations']
    },
    {
      title: 'Multi-Tenant SaaS Hosting (×6)',
      badge: '95% Faster Deploys',
      desc: 'Containerized and deployed 6 production SaaS platforms on AWS ECS/ECR with VPC isolation, cutting deployment time from 45 min to 2–3 min.',
      tags: ['AWS ECS', 'ECR', 'Docker', 'VPC']
    },
    {
      title: 'Enterprise & Admin Web Deployments',
      badge: 'End-to-End',
      desc: 'Owned Dockerized deployments for internal frontend, backend, and admin portals across AWS and Linux servers with Nginx reverse proxies.',
      tags: ['Docker', 'AWS EC2', 'Nginx', 'Linux']
    },
    {
      title: 'Centralized Staging PostgreSQL Hub',
      badge: 'Multi-App DB',
      desc: 'Set up isolated PostgreSQL instances on AWS Lightsail for multiple staging apps with clean database inventories, access rules, and backups.',
      tags: ['AWS Lightsail', 'PostgreSQL', 'Debian']
    },
    {
      title: 'CI/CD Stage Validation Gates',
      badge: 'Automation',
      desc: 'Added GitHub Actions checks (validate, type-check, build) before stage deployments to catch broken builds before they hit live servers.',
      tags: ['GitHub Actions', 'CI/CD', 'Git']
    },
    {
      title: 'AWS Cloud Migration Project',
      badge: 'Zero Data Loss',
      desc: 'Migrated a live service platform to containerized AWS infrastructure (ECS, S3, CloudFront, PostgreSQL) with full VPC isolation.',
      tags: ['AWS ECS', 'S3', 'CloudFront', 'PostgreSQL']
    },
    {
      title: 'UK E-Commerce Platform Support',
      badge: 'Live Retail',
      desc: 'Maintained a live UK retail storefront on Shopify, handling updates, third-party app integrations, and production troubleshooting.',
      tags: ['Shopify', 'Integrations', 'Support']
    }
  ],
  personal: [
    {
      title: 'CloudBill — AWS Cost & Infra Tracker',
      badge: 'In Progress',
      desc: 'Multi-client AWS infrastructure and billing dashboard using ephemeral STS AssumeRole with ExternalId, Cost Explorer sync, worker queue, and PostgreSQL RLS.',
      tags: ['Next.js', 'FastAPI', 'PostgreSQL RLS', 'AWS STS']
    },
    {
      title: 'Local-First Spending Analyzer',
      badge: 'In Progress',
      desc: 'Privacy-first tool that parses monthly bank and credit card statement PDFs locally in the browser to summarize expenses with no data upload.',
      tags: ['Local-First', 'PDF Parsing', 'Web App']
    },
    {
      title: 'Offline Android SMS Utility',
      badge: 'In Progress',
      desc: 'Offline-first Android SMS app combining a Flutter + Dart frontend with a native Kotlin Android engine.',
      tags: ['Flutter', 'Dart', 'Kotlin', 'Android']
    }
  ]
};

// ===== STATE =====
let activeTab = 'about';
let rolePage = 0;
let activeCat = 'work';
let projPage = 0;

const isMobile = () => window.matchMedia('(max-width: 860px)').matches;
const rolesPerPage = () => 1;
const projsPerPage = () => (isMobile() ? 2 : 4);

// ===== DOM REFS =====
const navButtons = document.querySelectorAll('.nav-btn');
const panels = document.querySelectorAll('.panel');
const expGrid = document.querySelector('.exp-grid');
const subButtons = document.querySelectorAll('.sub-btn');
const rolesContainer = document.getElementById('rolesContainer');
const rolePrevBtn = document.getElementById('rolePrevBtn');
const roleNextBtn = document.getElementById('roleNextBtn');
const rolePageStatus = document.getElementById('rolePageStatus');
const skillsContainer = document.getElementById('skillsContainer');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectsGrid = document.getElementById('projectsGrid');
const projPrevBtn = document.getElementById('projPrevBtn');
const projNextBtn = document.getElementById('projNextBtn');
const projPageStatus = document.getElementById('projPageStatus');
const projectRangeLabel = document.getElementById('projectRangeLabel');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const toast = document.getElementById('toast');

// ===== PRIMARY 3-BUTTON NAVIGATION =====
function setTab(tab) {
  activeTab = tab;
  navButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tab);
  });
  panels.forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === `panel-${tab}`);
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => setTab(btn.dataset.tab));
});

// ===== EXPERIENCE MOBILE TOGGLE =====
subButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.expView;
    expGrid.dataset.expView = view;
    subButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
  });
});

// ===== RENDER ROLES (PAGINATED) =====
function renderRoles() {
  const perPage = rolesPerPage();
  const totalPages = Math.ceil(ROLES.length / perPage);
  if (rolePage >= totalPages) rolePage = totalPages - 1;
  if (rolePage < 0) rolePage = 0;

  const start = rolePage * perPage;
  const slice = ROLES.slice(start, start + perPage);

  rolesContainer.innerHTML = slice
    .map(
      (r) => `
      <article class="role-item ${r.current ? 'is-current' : ''}">
        <div class="role-top">
          <h3 class="role-title">${r.title}</h3>
          <span class="role-period">${r.period}</span>
        </div>
        <div class="role-company">${
          r.companyUrl
            ? `<a href="${r.companyUrl}" target="_blank" rel="noopener noreferrer">${r.company} ↗</a>`
            : r.company
        }</div>
        <ul class="role-bullets">
          ${r.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </article>`
    )
    .join('');

  rolePageStatus.textContent = `${rolePage + 1} / ${totalPages}`;
  rolePrevBtn.disabled = rolePage === 0;
  roleNextBtn.disabled = rolePage >= totalPages - 1;
}

rolePrevBtn.addEventListener('click', () => {
  rolePage -= 1;
  renderRoles();
});

roleNextBtn.addEventListener('click', () => {
  rolePage += 1;
  renderRoles();
});

// ===== RENDER SKILLS =====
function renderSkills() {
  skillsContainer.innerHTML = SKILL_GROUPS.map(
    (g) => `
      <div class="skill-group">
        <div class="skill-group-title">${g.title}</div>
        <div class="skill-tags">
          ${g.items.map((item) => `<span class="skill-tag">${item}</span>`).join('')}
        </div>
      </div>`
  ).join('');
}

// ===== RENDER PROJECTS (FILTERED + PAGINATED) =====
function renderProjects() {
  const list = PROJECTS[activeCat] || [];
  const perPage = projsPerPage();
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (projPage >= totalPages) projPage = totalPages - 1;
  if (projPage < 0) projPage = 0;

  const start = projPage * perPage;
  const end = Math.min(start + perPage, list.length);
  const slice = list.slice(start, end);

  projectsGrid.innerHTML = slice
    .map(
      (p, i) => `
      <article class="project-card">
        <div>
          <div class="project-top">
            <span class="project-metric">${p.badge}</span>
            <span class="project-idx">${String(start + i + 1).padStart(2, '0')}</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.desc}</p>
        </div>
        <div class="project-tags">
          ${p.tags.map((t) => `<span class="project-tag">${t}</span>`).join('')}
        </div>
      </article>`
    )
    .join('');

  projectRangeLabel.textContent = `Showing ${start + 1}–${end} of ${list.length}`;
  projPageStatus.textContent = `${projPage + 1} / ${totalPages}`;
  projPrevBtn.disabled = projPage === 0;
  projNextBtn.disabled = projPage >= totalPages - 1;
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.cat;
    projPage = 0;
    filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    renderProjects();
  });
});

projPrevBtn.addEventListener('click', () => {
  projPage -= 1;
  renderProjects();
});

projNextBtn.addEventListener('click', () => {
  projPage += 1;
  renderProjects();
});

// ===== COPY EMAIL =====
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2000);
}

copyEmailBtn.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied: ${email}`);
  } catch {
    showToast(email);
  }
});

// ===== RESPONSIVE RE-PAGINATION =====
let lastMobile = isMobile();
window.addEventListener('resize', () => {
  const nowMobile = isMobile();
  if (nowMobile !== lastMobile) {
    lastMobile = nowMobile;
    rolePage = 0;
    projPage = 0;
    renderRoles();
    renderProjects();
  }
});

// ===== INIT =====
renderRoles();
renderSkills();
renderProjects();
