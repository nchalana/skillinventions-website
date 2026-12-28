export const shifts = [
  [2013, 'Mobile-first', 'Native and cross-platform apps, responsive web, and mobile-ready technology talent.', 'blue'],
  [2015, 'Cloud adoption', 'Infrastructure migration, AWS and Azure architecture, DevOps, and platform reliability.', 'blue'],
  [2017, 'SaaS transformation', 'Product engineering, integration layers, recurring platform support, and scalable delivery teams.', 'blue'],
  [2019, 'Data-driven enterprise', 'Data engineering, analytics pipelines, BI, reporting, and workflow intelligence.', 'teal'],
  [2020, 'Remote work at scale', 'Workforce enablement, flexible delivery pods, remote-ready systems, and global execution.', 'teal'],
  [2022, 'Cybersecurity imperative', 'Security-aware engineering, protected data flows, compliance support, and AI workflow guardrails.', 'gold'],
  [2024, 'AI-native trust systems', 'AI integration, verification, governance, Platform Intelligence, and platform engineering.', 'gold'],
  [2026, 'Agentic verification', 'Document verification, JobSearch AI agents, trust scoring, and decision-ready reports.', 'gold'],
];

export const stack = {
  'Cloud and infrastructure': 'AWS, Azure, Google Cloud, Red Hat, Linux, Windows, Ansible, Docker, VMware',
  'Enterprise systems': 'SAP, Salesforce, Oracle, PeopleSoft, JD Edwards, BAAN',
  'Engineering': 'Java, .NET, Python, SQL, Bash, PowerShell, React',
  'Mobile': 'iOS, Android, Swift, Flutter, React Native',
  'Data platforms': 'PostgreSQL, Supabase, SQLite, Firebase, Power BI, Tableau',
  'Quality and delivery': 'Selenium, Playwright, Cucumber, GitHub, Bitbucket, Jira, Azure DevOps',
  'AI and security': 'OpenAI, Copilot, Cursor, Palo Alto Networks',
  'Product design': 'Figma, Adobe, Sketch, Framer, Webflow, Miro',
};

export const roles = ['AI engineers', 'Machine learning engineers', 'Generative AI engineers', 'LLM engineers', 'MLOps engineers', 'Data engineers', 'Data scientists', 'Python developers', 'Power BI and Tableau developers', 'Business and data analysts', 'Cloud engineers', 'DevOps engineers'];

export const industries = ['IT and IT-enabled services', 'Healthcare', 'Telecommunications', 'Logistics', 'Hospitality', 'Financial services', 'Public sector'];

export const capabilities = [
  { slug: 'data-ai-delivery', nav: 'Data and AI delivery', title: 'One version of the numbers',
    short: 'Pipelines, dashboards, and AI integrations agents can rely on.',
    lead: 'When sales and finance report different totals, meetings turn into arguments about data. We clean, connect, and model it, so people and agents start from the same page.',
    agents: ['What agents need from your data', [['One version of the facts', 'Agents and people read the same customer, order, and finance records.'], ['Answers with a source', 'Every answer points back to the record or document it came from.'], ['Checks before action', 'Validation steps catch missing or conflicting data before an agent uses it.']]], fits: ['finance', 'sales', 'operations'],
    items: [['Data engineering', 'SQL, PostgreSQL, Supabase, warehouses, pipelines, data cleanup, and platform integrations.'], ['Business intelligence', 'Power BI, Tableau, dashboards, reporting models, analyst support, and executive metrics.'], ['AI integration', 'LLM workflows, retrieval architecture, prompt operations, vector databases, and validation checkpoints.'], ['Specialized domains', 'Clinical, medical, financial, operational, and compliance-sensitive data analysis.']] },
  { slug: 'cloud-platform-engineering', nav: 'Cloud and platform engineering', title: 'Infrastructure nobody has to think about',
    short: 'Migration, automation, monitoring, and day-to-day operations across cloud and hybrid.',
    lead: 'The best platform is the one that never comes up in the Monday meeting. We migrate, automate, monitor, and run cloud and hybrid environments to get you there.',
    agents: ['What agents need from your platform', [['Room to run', 'Capacity and cost limits are set before agents take on more work.'], ['Safe ways to act', 'Agents use tested runbooks and release steps, not open-ended access.'], ['A way back', 'Backup, monitoring, and rollback are in place before anything runs alone.']]], fits: ['technology-support', 'operations'],
    items: [['Infrastructure reliability', 'RHEL, Windows administration, DNS, IP networking, storage, hypervisors, containers, and incident root-cause analysis.'], ['Cloud modernization', 'Migration planning, workload readiness, cost review, backup, recovery, and reliability guardrails.'], ['Automation and DevOps', 'Ansible, Bash, PowerShell, CI/CD, runbooks, monitoring, and release consistency.'], ['Security operations', 'Firewalls, IPsec, hardening, access controls, compliance readiness, and documentation standards.']] },
  { slug: 'security-trust', nav: 'Security and trust', title: 'Say yes to AI without losing sleep',
    short: 'Hardening, identity, and access, with document and credential checks on top.',
    lead: 'Every new agent is a new user on your network. We harden the systems it touches, limit what it can open, and verify the documents it relies on.',
    agents: ['How agents stay inside the lines', [['An identity for every agent', 'Each agent gets its own access, limited to the task it does.'], ['Limits and approvals', 'Unusual amounts, new suppliers, and policy exceptions pause for sign-off.'], ['A record of every step', 'What the agent read, decided, and did is kept for review.']]], fits: ['finance', 'vendor-management', 'procurement'],
    items: [['Cybersecurity engineering', 'Endpoint security, EDR, hardening, vulnerability response, SOC support, and threat review.'], ['Identity and access', 'IDM and IAM, Microsoft 365, policy controls, audit readiness, and secure operating standards.'], ['Resume and credential screening', 'Timeline, credential, AI-language, visual, and coherence checks.'], ['Document verification', 'KYC, claims, tenant, vendor, and provider credentials checked against the procedure your team already uses.']] },
  { slug: 'technology-ecosystem', nav: 'Technology ecosystem', title: 'Get more from the systems you already paid for',
    short: 'Connect agents to the systems you run, and build what is missing.',
    lead: 'Most companies own the software they need and use a fraction of it. We connect the pieces, build what is missing, and put agents to work across them.',
    agents: ['How agents join your stack', [['Connected, not bolted on', 'Agents work through the APIs and integrations of the systems you run.'], ['Built where there is a gap', 'We engineer the apps and interfaces that agents and people share.'], ['Tested like software', 'Agent workflows go through the same review, testing, and release steps.']]], fits: ['operations', 'sales', 'marketing'],
    items: [['Application engineering', 'Java, .NET, Python, Android, iOS, React, APIs, integrations, and full-stack delivery.'], ['Enterprise systems', 'SAP, Salesforce, PeopleSoft, JD Edwards, BAAN, SQL platforms, and modernization support.'], ['Delivery tooling', 'GitHub, Bitbucket, Jira, Azure DevOps, Selenium, Playwright, Cucumber, Copilot, and Cursor.'], ['Design and experience', 'UI/UX, product design, Figma, Adobe, Miro, Webflow, and conversion-focused web delivery.']],
    steps: [['Assess', 'Map platforms, people, risks, friction, and priorities.'], ['Design', 'Define architecture, data flows, controls, roles, and roadmap.'], ['Deploy', 'Launch platform work with role-ready teams, runbooks, and owners.'], ['Scale', 'Track adoption, reliability, efficiency, and risk, then improve.']], stack: true },
  { slug: 'ai-talent-solutions', nav: 'AI talent solutions', title: 'AI, data, and cloud talent, shortlisted in 48 hours',
    short: 'Contract, direct hire, and small expert teams, matched to what you need to ship.',
    lead: 'The right engineer is usually interviewing somewhere else. We bring you vetted AI, data, cloud, and automation professionals across the US, Canada, and India while they are still available.',
    agents: ['The people behind the agents', [['Build', 'AI, LLM, and data engineers who design and connect agents.'], ['Run', 'MLOps, cloud, and DevOps engineers who keep them reliable.'], ['Improve', 'Analysts who measure results and find the next process to hand over.']]], fits: ['hr-talent-acquisition', 'technology-support'],
    items: [['AI and ML engineering', 'AI, ML, LLM, and MLOps engineers, and generative AI builders.'], ['Data and analytics', 'Data engineers, analysts, BI developers, data scientists, and reporting specialists.'], ['Cloud and delivery', 'Cloud, DevOps, SRE, and platform engineers, QA and SDET, and full-stack teams.'], ['Hiring support', 'Staff augmentation, direct hire, recruitment process outsourcing, consulting pods, and public-sector partner needs.']],
    steps: [['Tell us the outcome', 'What needs to ship, stabilize, analyze, or automate.'], ['Set the stack and level', 'Tools, seniority, region, delivery model, and start date.'], ['Interview the shortlist', 'Profiles matched to your region, rate, and urgency.']], roles: true },
];

export const products = [
  { id: 'talentos', name: 'TalentOS', what: 'Fill every requirement with the right people',
    text: 'TalentOS reads each job order and resume the way a senior recruiter does, and takes a candidate from search to signed paperwork in one place.',
    items: ['Job Intel shows what the client really wants before you search', 'Sourcing from your own resume database, ranked with reasons', 'Resumes checked and scored against the job', 'Right to represent, rate confirmation, and documents signed online'] },
  { id: 'benchos', name: 'BenchOS', what: 'Market every consultant on your bench',
    text: 'BenchOS finds the right roles for each consultant, writes a profile email for every match, and sends it from your own mailbox. Your team approves what needs a person.',
    items: ['Matches against your requirements and recent public postings', 'Candidate 360 emails sent in your name', 'Leads at companies that are hiring', 'One board for submissions, replies, interviews, and placements'] },
  { id: 'talentvms', name: 'TalentVMS', what: 'Run your vendor network in one place',
    text: 'TalentVMS gives partner firms one login to see open jobs, submit candidates, and keep their bench current, while you keep the network clean.',
    items: ['Firms are checked before they can submit', 'Your best vendors see a job first', 'Duplicate and incomplete submissions stopped early', 'Vendors can submit from the browser with a Chrome extension'] },
];

// Where the company works. "now" is present today, "next" is where it is expanding.
export const presence = {
  now: ['United States', 'Canada', 'Mexico', 'Brazil', 'India'],
  next: ['Dubai', 'Qatar', 'Germany', 'Australia', 'South Africa', 'Finland'],
};

// Who does the work at each level.
export const stages = [
  ['Assisted', 'People do the work. AI drafts, searches, and suggests.'],
  ['Automated', 'Routine steps run on their own. People handle the rest.'],
  ['Delegated', 'Agents finish whole tasks. People sign off on the exceptions.'],
  ['Self-running', 'Agents carry the process from end to end. People set the targets and check the results.'],
];

export const certifications = [
  ['NYC SBS MBE certified', 'Certified by the New York City Department of Small Business Services as a Minority-owned Business Enterprise.'],
  ['Nassau County MBE certified', 'Certified as a Minority-owned Business Enterprise in Nassau County, New York.'],
  ['E-Verify employer', 'We take part in E-Verify to confirm that our US employees are authorized to work.'],
];
