/**
 * Open roles: the "Open roles" section of the Technical Talent page (moved
 * from Technology Strategy 2026-12-10),
 * the /careers/ page, and one page per role at /careers/<ref>/ (for example
 * /careers/jd-1025/), each with JobPosting structured data.
 *
 * source: the job descriptions in Hemang's "Website JD" folder (2026-12-09):
 *   JD-1025 Senior ERP Functional Lead.docx
 *   JD-1026 D365 FO Solution Architect.docx
 *   JD-1027 D365 FO Functional Consultant Finance.docx
 * and two more sent on 2026-12-10 (in Downloads):
 *   JD-1028 Power BI Developer D365.docx
 *   JD-1029 Microsoft Fabric Developer.docx
 * and one sent on 2026-12-11 (in Downloads):
 *   JD-1030 Director Enterprise Applications.docx
 * and one sent on 2026-12-15 (in Downloads), numbered JD-1031 here:
 *   JD Bio Memory.docx (Senior Proxmox Virtualization Engineer)
 * Copied as written. JD-1031's long JD is tightened: its six responsibility
 * areas are one list, and its "Success Criteria", which repeat the
 * deliverables, are left out. Each of the first three files' "ENGAGEMENT TERMS" block (fees, conversion
 * and payment terms) is marked "Internal – for partner and client review
 * only. Not for distribution to candidates." and is never published.
 *
 * A role shows only while `active` is true. With no active role the
 * Technical Talent section disappears, and /careers/ says there are no open roles. An inactive role
 * keeps its page, so a link already shared still opens: it says the role is
 * no longer open, is marked noindex and is left out of the sitemap.
 */
export interface JobFact {
  label: string;
  value: string;
}

export interface JobSection {
  heading: string;
  items: string[];
}

export interface Job {
  /** The JD's reference, e.g. "JD-1025". Also the card's anchor. */
  ref: string;
  title: string;
  /** The line under the title, e.g. the platform. */
  platform?: string;
  active: boolean;
  /** The JD's header table, in its order. The first three show on the card. */
  facts: JobFact[];
  /** "About the role": the first paragraph shows on the card. */
  about: string[];
  sections: JobSection[];
  skills: string[];
  /** The day the role was first published on the site (JobPosting datePosted). */
  posted: string;
  /** JobPosting structured data only; the page shows the JD's own wording. */
  employmentType: ('FULL_TIME' | 'CONTRACTOR')[];
  /** Where the role is based (on-site or hybrid). */
  place?: { locality?: string; region: string; country: string };
  /** A remote role: the country the candidate must be in. */
  remoteCountry?: string;
  /** The card's animated illustration (src/components/careers/RoleArt.astro). Decorative only. */
  art: RoleArtKind;
  /**
   * The role has a hiring poster (Hemang, 2026-12-11) in public/careers/posters/:
   * <ref>.png as supplied (the download) and <ref>.webp, 720px wide, for the page.
   */
  poster?: boolean;
  /** A high-priority hire (Hemang): listed first everywhere and badged "High priority". */
  priority?: boolean;
}

export type RoleArtKind = 'erp' | 'architecture' | 'ledger' | 'dashboard' | 'pipeline' | 'hub' | 'virtualization';

const D365 = 'Microsoft Dynamics 365 Finance & Operations';

export const jobs: Job[] = [
  {
    ref: 'JD-1025',
    poster: true,
    title: 'Senior ERP Functional Lead',
    platform: D365,
    active: true,
    art: 'erp',
    posted: '2026-12-09',
    employmentType: ['CONTRACTOR'],
    place: { locality: 'Addison', region: 'TX', country: 'US' },
    facts: [
      { label: 'Location', value: 'Addison, TX (Dallas area) – Hybrid' },
      { label: 'Engagement', value: 'Contract to Hire (conversion to full-time after 6–12 months)' },
      { label: 'Experience', value: '7+ years ERP, including 5+ years hands-on D365 F&O' },
      { label: 'Work Authorization', value: 'US Citizen or Green Card holder' },
      { label: 'Travel', value: 'Less than one week per month, domestic and international' },
    ],
    about: [
      'Our client, a global industrial manufacturer headquartered in Dallas, is transforming how it operates on Microsoft Dynamics 365 Finance & Operations. This role leads the functional delivery of D365 F&O implementations, enhancements and process-improvement initiatives, acting as the bridge between business stakeholders, internal IT and implementation partners from requirements through go-live and stabilization.',
      'The ideal candidate pairs deep D365 F&O expertise with knowledge of manufacturing or project-based businesses, builds credibility with stakeholders, challenges assumptions constructively, and drives projects to successful outcomes.',
    ],
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Lead the functional delivery of assigned D365 F&O projects, enhancements and business-improvement initiatives',
          'Serve as the primary functional lead between business stakeholders, implementation partners and IT',
          'Facilitate requirements workshops and solution design sessions, translating business needs into practical, scalable ERP solutions',
          'Document current- and future-state processes, functional designs, user stories, use cases and acceptance criteria',
          'Review and validate designs from internal teams and partners, promoting standard functionality where appropriate',
          'Hold implementation partners accountable for deliverables, quality and timelines, escalating risks and issues early',
          'Coordinate functional testing, defect management, deployment planning, cutover and hypercare',
          'Drive process standardization across Finance, Supply Chain, Manufacturing and Operations',
        ],
      },
      {
        heading: 'Required qualifications',
        items: [
          'Bachelor’s degree in Engineering, Finance, Supply Chain, Business Administration or a related field, or equivalent experience',
          '5+ years of hands-on Microsoft Dynamics 365 Finance & Operations experience',
          '7+ years of ERP implementation, enhancement and support experience',
          'Experience leading functional workstreams or solution delivery on ERP projects',
          'Strong understanding of manufacturing, supply chain, procurement, inventory, operations and financial processes',
          'Proven ability to produce requirements, functional designs, test scripts and process documentation',
          'Excellent communication with technical and non-technical audiences, including executive-ready presentations',
          'Strong proficiency in Excel and Visio',
        ],
      },
      {
        heading: 'Preferred qualifications',
        items: [
          'Industrial, engineered-to-order, make-to-stock or project manufacturing experience',
          'Warehouse management, production control, planning, costing and shop floor processes',
          'ERP integrations, ISV solutions and data migration',
          'Azure DevOps and Agile delivery',
          'Consulting background in ERP delivery or business transformation',
          'Microsoft D365 Finance, Supply Chain Management or Manufacturing certification',
        ],
      },
    ],
    skills: [
      'D365 F&O',
      'Functional Leadership',
      'Solution Design',
      'Fit-Gap Analysis',
      'Requirements Workshops',
      'User Stories',
      'UAT & Testing',
      'Cutover & Hypercare',
      'Partner Management',
      'Process Improvement',
    ],
  },
  {
    ref: 'JD-1026',
    poster: true,
    title: 'D365 F&O Solution Architect',
    platform: D365,
    active: true,
    art: 'architecture',
    posted: '2026-12-09',
    employmentType: ['CONTRACTOR'],
    place: { locality: 'Addison', region: 'TX', country: 'US' },
    facts: [
      { label: 'Location', value: 'Addison, TX (Dallas area) – Hybrid' },
      { label: 'Engagement', value: 'Contract to Hire (conversion to full-time after 6–12 months)' },
      { label: 'Experience', value: '10+ years ERP, including 7+ years hands-on D365 F&O' },
      { label: 'Work Authorization', value: 'US Citizen or Green Card holder' },
      { label: 'Travel', value: 'Less than one week per month, domestic and international' },
    ],
    about: [
      'Our client, a global industrial manufacturer headquartered in Dallas, is seeking an ERP Solution Architect to own the quality, integrity and timely delivery of its Dynamics 365 Finance & Operations solutions across the enterprise.',
      'You will provide solution leadership across the ERP project portfolio, guide a team of senior and junior functional leads, and continue building the client’s reusable D365 template so that future projects, sites and rollouts are delivered faster and more consistently.',
    ],
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Own the overall quality and integrity of ERP solution designs across assigned projects',
          'Establish design principles, solution standards and governance for ERP delivery',
          'Lead the development and refinement of the D365 template: processes, configuration, integration patterns, controls, data standards and reusable deliverables',
          'Provide architecture guidance to functional leads, technical teams, business stakeholders and implementation partners',
          'Review functional specifications, solution options, test scope and deployment readiness',
          'Challenge customization requests that add complexity or technical debt without business value',
          'Identify cross-project dependencies, design conflicts and risks, and contribute to go/no-go decisions',
          'Evaluate ISV solutions and integrations, and support acquisition integrations and rollout planning',
        ],
      },
      {
        heading: 'Required qualifications',
        items: [
          'Bachelor’s degree in Information Systems, Computer Science, Engineering, Finance, Supply Chain or a related field, or equivalent experience',
          '10+ years of ERP implementation, enhancement and business applications experience',
          '7+ years of hands-on D365 F&O experience (or equivalent enterprise ERP; D365 F&O strongly preferred)',
          'Experience as a Solution Architect, Lead Functional Consultant or Solution Lead on ERP implementations',
          'Design leadership across multiple areas: Finance, Supply Chain, Procurement, Inventory, Manufacturing, Planning, Warehouse or Project Operations',
          'Experience governing designs produced by internal teams and external partners',
          'Track record on large-scale rollouts, acquisitions, migrations or transformation programs',
          'Strong stakeholder management, facilitation and influence without direct authority',
        ],
      },
      {
        heading: 'Preferred qualifications',
        items: [
          'Global or multi-site manufacturing ERP deployments',
          'Middleware, data migration, master data governance, reporting and analytics',
          'Experience running an architecture review board or design authority',
          'Experience building ERP templates or global process models',
          'Microsoft Certified: Dynamics 365 Solution Architect Expert; TOGAF or Agile certifications a plus',
        ],
      },
    ],
    skills: [
      'D365 F&O',
      'Solution Architecture',
      'Design Governance',
      'ERP Template Design',
      'Integration Patterns',
      'Data Migration',
      'Finance & SCM',
      'Manufacturing',
      'Stakeholder Leadership',
      'Partner Oversight',
    ],
  },
  {
    ref: 'JD-1027',
    poster: true,
    title: 'D365 F&O Functional Consultant – Finance',
    platform: D365,
    active: true,
    art: 'ledger',
    posted: '2026-12-09',
    employmentType: ['FULL_TIME'],
    remoteCountry: 'MX',
    facts: [
      { label: 'Location', value: 'Mexico – Remote' },
      { label: 'Engagement', value: 'Full-Time' },
      { label: 'Experience', value: '5–8 years D365 F&O, including 2+ years in application support' },
      { label: 'Working Hours', value: '9:00 AM – 6:00 PM Central Time, Monday–Friday, with rotating on-call' },
      { label: 'Work Authorization', value: 'Based in Mexico and authorized to work in Mexico' },
    ],
    about: [
      'Our client, a global industrial manufacturer, is looking for a Finance specialist to serve as the primary Finance consultant for its live Dynamics 365 Finance & Operations environment.',
      'You will resolve L2/L3 Finance incidents, deliver change and enhancement requests, and partner with a Supply Chain consultant and a support team in India, using your working knowledge of SCM to trace how operational transactions reach the ledger.',
    ],
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Resolve L2 and L3 Finance incidents within SLA, identifying root cause and escalating code defects with clear reproduction steps',
          'Support month-, quarter- and year-end close across GL, AP, AR, Fixed Assets, Cash & Bank, Tax and Budgeting',
          'Troubleshoot financial dimensions, posting profiles, ledger journals, intercompany transactions and bank reconciliation',
          'Trace procure-to-pay, order-to-cash and inventory transactions through to the general ledger with the SCM consultant',
          'Assess business impact to prioritize incidents and changes, and communicate status clearly',
          'Run structured end-of-shift handovers with the teams in Mexico and India',
          'Deliver change requests end to end: requirements, fit-gap, functional design, configuration, UAT and go-live',
          'Manage Microsoft one-version updates through regression testing and post-update validation, and maintain runbooks and knowledge articles',
        ],
      },
      {
        heading: 'Required qualifications',
        items: [
          '5–8 years of D365 F&O experience, including at least 2 years in application support',
          'Deep functional expertise in D365 F&O Finance: GL, AP, AR, Fixed Assets, Cash & Bank, Tax, Budgeting and financial dimensions',
          'Working knowledge of SCM: Procurement, Sales, Inventory and costing',
          'Understanding of Procure-to-Pay, Order-to-Cash and Record-to-Report flows',
          'Hands-on L2/L3 support in an ITSM tool such as Azure DevOps, ServiceNow or Jira',
          'Experience supporting clients from a distributed, multi-time-zone team',
          'Ability to write functional design documents and UAT scripts',
          'Fluent written and spoken English and confidence working directly with US stakeholders',
        ],
      },
      {
        heading: 'Preferred qualifications',
        items: [
          'Microsoft certification MB-310 (Finance)',
          'Project Management and Accounting: contracts, WIP, billing rules, revenue recognition and forecasting',
          'Exposure to US clients, US GAAP and US tax requirements',
          'Data management framework, Power Platform, or banking and tax integrations',
        ],
      },
    ],
    skills: [
      'D365 F&O Finance',
      'General Ledger',
      'AP / AR',
      'Fixed Assets',
      'Month-End Close',
      'L2/L3 Support',
      'Fit-Gap',
      'Functional Design',
      'UAT',
      'SCM Integration',
    ],
  },
  {
    ref: 'JD-1028',
    title: 'Power BI Developer',
    platform: 'Microsoft Fabric | Dynamics 365 Analytics',
    active: true,
    art: 'dashboard',
    posted: '2026-12-10',
    employmentType: ['FULL_TIME'],
    remoteCountry: 'MX',
    facts: [
      { label: 'Location', value: 'Mexico – Remote (any location)' },
      { label: 'Engagement', value: 'Full-Time' },
      { label: 'Experience', value: 'Senior level – independently owns the full BI lifecycle' },
      { label: 'Work Authorization', value: 'Based in Mexico and authorized to work in Mexico' },
      { label: 'Language', value: 'Fluent written and spoken English' },
    ],
    about: [
      'Our client is looking for a strong, technically independent Power BI developer, not just a report builder. You will own the complete BI lifecycle, from requirements analysis and solution design through development, deployment, troubleshooting and production support.',
      'You will work across Power BI and Microsoft Fabric, build optimized semantic models on a sound dimensional design, and partner with business stakeholders to turn their questions into scalable analytical solutions.',
    ],
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Independently design, develop, deploy and support end-to-end Power BI and analytics solutions',
          'Develop advanced DAX calculations, Power Query transformations and optimized semantic models',
          'Write SQL queries and perform data analysis and troubleshooting',
          'Build on Microsoft Fabric, including Lakehouse, Warehouse, OneLake and Direct Lake',
          'Implement CI/CD practices using Git, Azure DevOps and Power BI deployment pipelines',
          'Investigate production issues, data discrepancies, refresh failures and performance bottlenecks',
          'Perform end-to-end data validation, reconciliation and root-cause analysis',
          'Collaborate with business stakeholders to translate requirements into scalable analytical solutions',
        ],
      },
      {
        heading: 'Required qualifications',
        items: [
          'Power BI: advanced DAX, Power Query, semantic modeling and performance optimization',
          'SQL: complex queries, CTEs and window functions',
          'Microsoft Fabric: Lakehouse, Warehouse, Direct Lake and Data Pipelines',
          'CI/CD: Git, Azure DevOps and deployment pipelines',
          'Data modeling: star schema, dimensional modeling and data architecture',
          'Production support: independent troubleshooting, monitoring and incident resolution',
          'Fluent written and spoken English and confidence working directly with US stakeholders',
        ],
      },
      {
        heading: 'Preferred qualifications',
        items: [
          'Experience with ERP data, ideally Microsoft Dynamics 365',
          'DAX Studio and Tabular Editor',
          'Microsoft certification PL-300 or DP-600',
        ],
      },
    ],
    skills: [
      'Power BI',
      'DAX',
      'Power Query',
      'Semantic Modeling',
      'SQL',
      'Microsoft Fabric',
      'Direct Lake',
      'Azure DevOps',
      'Star Schema',
      'Production Support',
    ],
  },
  {
    ref: 'JD-1029',
    title: 'Microsoft Fabric Developer',
    platform: 'Data Engineering | Azure | PySpark',
    active: true,
    art: 'pipeline',
    posted: '2026-12-10',
    employmentType: ['FULL_TIME'],
    remoteCountry: 'MX',
    facts: [
      { label: 'Location', value: 'Mexico – Remote (any location)' },
      { label: 'Engagement', value: 'Full-Time' },
      { label: 'Experience', value: '4–8 years in data engineering, with hands-on Microsoft Fabric' },
      { label: 'Work Authorization', value: 'Based in Mexico and authorized to work in Mexico' },
      { label: 'Language', value: 'Fluent written and spoken English' },
    ],
    about: [
      'Our client is looking for an experienced Microsoft Fabric developer to design, build and maintain scalable data engineering solutions on the Microsoft data platform.',
      'You will build modern data pipelines, implement transformation logic, develop Lakehouse and Data Warehouse architectures on OneLake, and enable reliable data integration and analytics in close collaboration with architects, analysts and BI developers.',
    ],
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Design, develop and maintain end-to-end data engineering solutions on Microsoft Fabric',
          'Build and manage pipelines with Fabric Data Factory and pipeline orchestration',
          'Develop and optimize Lakehouse and Data Warehouse solutions on OneLake',
          'Implement data transformation with PySpark, Spark SQL and SQL',
          'Work across Fabric components including Notebooks, Dataflows Gen2 and Semantic Models',
          'Integrate data from Azure SQL Database, Azure Data Lake Storage, REST APIs and other enterprise systems',
          'Develop and optimize ETL/ELT workflows for business intelligence and analytics',
          'Apply data security, governance, monitoring and performance optimization practices',
          'Participate in code reviews, technical discussions, troubleshooting and production support',
        ],
      },
      {
        heading: 'Required qualifications',
        items: [
          '4–8 years of experience in data engineering, data development or a related role',
          'Hands-on experience with Microsoft Fabric and its core components',
          'Strong SQL, including complex queries, joins, stored procedures and query optimization',
          'Hands-on experience with PySpark and Spark SQL',
          'Strong understanding of ETL/ELT concepts and data pipeline development',
          'Experience with Lakehouse and Data Warehouse architectures',
          'Good knowledge of Azure cloud data services',
          'Understanding of dimensional modeling and star and snowflake schemas',
          'Fluent written and spoken English and experience working in Agile/Scrum teams',
        ],
      },
      {
        heading: 'Preferred qualifications',
        items: [
          'Azure Data Factory, Azure Data Lake Storage and Azure Databricks',
          'Azure DevOps, Git, CI/CD pipelines and deployment automation',
          'Power BI, DAX and semantic modeling',
          'Delta Lake, Parquet and data partitioning strategies',
          'Data Vault modeling and enterprise data warehouse concepts',
          'Microsoft Purview, data governance and security',
          'Python scripting and REST API integrations',
          'Microsoft certification DP-600 or DP-700',
        ],
      },
    ],
    skills: [
      'Microsoft Fabric',
      'OneLake',
      'Lakehouse',
      'Data Factory',
      'PySpark',
      'Spark SQL',
      'SQL',
      'ETL / ELT',
      'Azure',
      'Dimensional Modeling',
    ],
  },
  {
    ref: 'JD-1030',
    poster: true,
    title: 'Director, Enterprise Applications',
    platform: 'ERP | Integrations | Vendor Management',
    active: true,
    art: 'hub',
    posted: '2026-12-11',
    employmentType: ['FULL_TIME'],
    // The JD names the state only: the exact location is shared after screening.
    place: { region: 'NC', country: 'US' },
    facts: [
      { label: 'Location', value: 'North Carolina – On-site' },
      { label: 'Engagement', value: 'Full-Time (direct hire with the client)' },
      { label: 'Experience', value: 'Senior applications leadership with direct ERP ownership' },
      { label: 'Work Authorization', value: 'Authorized to work in the United States' },
    ],
    about: [
      'Our client, an established US company, needs a senior leader for its ERP-centered applications portfolio. The role owns strategy, integration standards and vendor decisions.',
      'Client name, exact location and full job description are shared after a screening call.',
    ],
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Own the enterprise applications strategy, roadmap and budget',
          'Lead the ERP platform through upgrades, enhancements and daily operation',
          'Set integration and API standards across ERP, commerce and SaaS systems',
          'Select and manage vendors, and run delivery through one disciplined SDLC',
          'Find and deliver automation and AI opportunities with business leaders',
        ],
      },
      {
        heading: 'Required qualifications',
        items: [
          'Proven leadership of enterprise application teams or portfolios',
          'Direct ownership of a tier-one ERP such as SAP, Oracle or Microsoft Dynamics 365',
          'Working knowledge of core ERP processes across finance, supply chain and operations',
          'Hands-on experience with APIs and system integration',
          'Experience with vendor selection, contracts and cost management',
          'Clear communication with executive audiences',
        ],
      },
      {
        heading: 'Preferred qualifications',
        items: [
          'Experience connecting ERP with commerce and trading-partner systems',
          'Background in a product-based business such as manufacturing or distribution',
        ],
      },
    ],
    skills: ['Applications Strategy', 'ERP Leadership', 'Integration & APIs', 'Vendor Management'],
  },
  {
    // Source file "JD Bio Memory.docx" has no reference number: JD-1031 is the next in sequence.
    // The file names Tech Transpire as the company; the site never does (CLAUDE.md), so no company is named.
    ref: 'JD-1031',
    title: 'Senior Proxmox Virtualization Engineer',
    priority: true, // Hemang, 2026-12-15: "keep this job as a high priority"
    platform: 'Proxmox VE | KVM/QEMU | Linux | ZFS',
    active: true,
    art: 'virtualization',
    posted: '2026-12-15',
    employmentType: ['CONTRACTOR'],
    place: { locality: 'Boston', region: 'MA', country: 'US' },
    facts: [
      { label: 'Location', value: 'Boston, MA – Onsite' },
      { label: 'Engagement', value: 'Independent Contractor, project-based (short-term)' },
      { label: 'Duration', value: 'Estimated 24–36 hours over about 3–5 business days' },
      { label: 'Experience', value: '5+ years in systems engineering, infrastructure administration or virtualization' },
      { label: 'Project', value: 'Proxmox VE installation, configuration and validation' },
    ],
    about: [
      'This short-term engagement needs an experienced Proxmox engineer to install, configure and validate a Proxmox Virtual Environment (VE) on existing physical server hardware: a standalone server, local storage on disks inside the same system, test virtual machines, and validation that the environment works and is stable.',
      'The ideal candidate is a hands-on infrastructure engineer who can independently assess the existing infrastructure, perform the installation, resolve technical issues and document successful operation. Experience configuring standalone Proxmox environments without external SAN, NAS or distributed storage is essential.',
      'Preference will be given to engineers who have independently completed Proxmox installations on existing physical server hardware and can demonstrate practical troubleshooting experience.',
    ],
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Assess the existing server hardware for Proxmox compatibility: processor virtualization support, memory, storage controllers, network interfaces, disks, firmware and drivers',
          'Install a supported version of Proxmox VE and configure host networking, management interfaces, DNS, administrative access, baseline security, repositories and updates',
          'Configure local storage on the server’s internal disks with ZFS, LVM or LVM-thin, and validate capacity, read/write and persistence after a restart',
          'Provision and configure up to two Linux and/or Windows test virtual machines: virtual CPUs, memory, disks, network interfaces and guest operating systems',
          'Test VM startup, shutdown, restart, console access, virtual networking, disk operations and snapshots where supported',
          'Run an end-to-end functional validation of the environment, including controlled restart and recovery testing',
          'Identify, troubleshoot and resolve hardware, storage, virtualization and guest operating system issues',
          'Document the Proxmox version, hardware, networking, storage and test VM configurations, with a pass/fail validation checklist and recommended remediation',
          'Give the client’s designated administrator a brief technical walkthrough',
        ],
      },
      {
        heading: 'Required qualifications',
        items: [
          '5+ years of professional experience in systems engineering, infrastructure administration or virtualization',
          'Demonstrated hands-on experience installing and configuring Proxmox VE',
          'Strong Linux administration skills, particularly in Debian-based environments',
          'Experience with KVM/QEMU virtualization',
          'Experience configuring ZFS, LVM and LVM-thin storage',
          'Understanding of physical server hardware, RAID controllers, disks and storage interfaces',
          'Experience configuring Linux networking, bridges, VLANs and virtual network interfaces',
          'Experience deploying and troubleshooting Linux and Windows virtual machines',
          'Experience performing infrastructure validation and documenting test results',
          'Ability to work independently with minimal supervision',
        ],
      },
      {
        heading: 'Preferred qualifications',
        items: [
          'Proxmox VE deployments in production environments',
          'Dell PowerEdge, HPE ProLiant or Lenovo ThinkSystem servers',
          'Hardware and software RAID configurations',
          'Enterprise SSD and NVMe storage',
          'Proxmox backup and snapshot functionality',
          'Linux command-line administration and shell scripting',
          'VMware ESXi, Hyper-V or other virtualization platforms',
          'Prior consulting experience delivering short-duration infrastructure implementations',
        ],
      },
      {
        heading: 'Expected deliverables',
        items: [
          'An installed and operational Proxmox VE host',
          'Configured and validated local storage',
          'Up to two operational test virtual machines',
          'Completed functional validation results',
          'Documented configuration and identified issues',
          'A brief administrator knowledge-transfer session',
        ],
      },
      {
        heading: 'What to include when you apply',
        items: [
          'Your resume or professional background',
          'A summary of your previous Proxmox VE deployment experience',
          'Your experience configuring ZFS or LVM-based local storage',
          'Your availability for a short-term engagement',
          'Your hourly consulting rate',
          'Your ability and willingness to work onsite',
        ],
      },
    ],
    skills: [
      'Proxmox VE',
      'KVM/QEMU',
      'Debian Linux',
      'ZFS',
      'LVM / LVM-thin',
      'RAID',
      'Linux Bridges & VLANs',
      'Windows Server',
      'BIOS/UEFI',
      'Hardware Diagnostics',
    ],
  },
];

/** Open roles, high-priority ones first, otherwise in the order above. */
export const activeJobs = jobs.filter((j) => j.active).sort((a, b) => Number(!!b.priority) - Number(!!a.priority));

/** A role's own page, e.g. /careers/jd-1025/ (pass through href() for links). */
export const jobPath = (j: Pick<Job, 'ref'>) => `/careers/${j.ref.toLowerCase()}/`;

/** A role's hiring poster files (pass through href()), or null if it has none. */
export const jobPoster = (j: Pick<Job, 'ref' | 'poster'>) => {
  if (!j.poster) return null;
  const base = `/careers/posters/${j.ref.toLowerCase()}`;
  return { png: `${base}.png`, webp: `${base}.webp`, width: 720, height: 900 };
};

/** The pages of roles no longer open: kept for shared links, out of the sitemap. */
export const closedJobPaths = jobs.filter((j) => !j.active).map(jobPath);

/** "Mail Us": an email to the site address, the role named in the subject. */
export const jobMail = (email: string, j?: Pick<Job, 'ref' | 'title'>) =>
  `mailto:${email}?subject=${encodeURIComponent(j ? `Application: ${j.ref} ${j.title}` : 'Job application: ')}`;
