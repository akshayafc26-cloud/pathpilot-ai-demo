import type {
  CareerRecommendation,
  ChatMessage,
  FieldOfStudy,
  ImprovedBulletPoint,
  LearningRoadmapResult,
  ProjectRecommendation,
  ResumeAnalysisResult,
  SkillDimension,
  SkillGapResult,
  UserProfile,
} from '../types';

function delay(ms = 380): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function normalize(text: string): string {
  return text.toLowerCase().trim();
}

interface CareerTemplate {
  id: string;
  title: string;
  field: Exclude<FieldOfStudy, ''>;
  coreSkills: string[];
  whyTemplate: string;
  projects: string[];
  nextSteps: string[];
}

const CAREER_CATALOG: CareerTemplate[] = [
  // IT
  {
    id: 'it-data-analyst',
    title: 'Data Analyst',
    field: 'IT',
    coreSkills: ['SQL (JOINs & CTEs)', 'Python (pandas)', 'Excel / Pivot Tables', 'Power BI / Tableau', 'Descriptive Statistics'],
    whyTemplate: 'Combines structured querying, data cleaning, and visual reporting to turn raw datasets into clear decisions.',
    projects: ['Public Dataset Retention & Trend Dashboard', 'Automated CSV Quality Check & KPI Summary'],
    nextSteps: ['Practice 20 multi-table SQL aggregation queries.', 'Build one interactive dashboard with a 1-page insight summary.'],
  },
  {
    id: 'it-web-developer',
    title: 'Web Developer',
    field: 'IT',
    coreSkills: ['HTML5 & Semantic Markup', 'CSS / Tailwind', 'JavaScript / TypeScript', 'React or Modern UI', 'REST APIs'],
    whyTemplate: 'Ideal for builders who enjoy turning layouts, user flows, and API data into responsive web applications.',
    projects: ['Accessible Task & Study Planner Web App', 'Interactive Public API Explorer'],
    nextSteps: ['Build a responsive multi-view CRUD project with clean state management.', 'Deploy your demo site to a free static host.'],
  },
  {
    id: 'it-software-developer',
    title: 'Software Developer',
    field: 'IT',
    coreSkills: ['Data Structures & Algorithms', 'Object-Oriented Design', 'Git & Version Control', 'Unit Testing', 'SQL & APIs'],
    whyTemplate: 'Focuses on writing maintainable, tested application logic and backend services across software products.',
    projects: ['CLI & Web Issue Triage Utility with Unit Tests', 'Modular Inventory Service with Clean API Contracts'],
    nextSteps: ['Write automated unit tests for a small project.', 'Practice foundational problem-solving patterns in your primary language.'],
  },
  {
    id: 'it-cloud-engineer',
    title: 'Cloud Engineer',
    field: 'IT',
    coreSkills: ['Linux CLI', 'Docker & Containers', 'Cloud Networking & IAM', 'CI/CD Workflows', 'Infrastructure Basics'],
    whyTemplate: 'Connects application code to reliable hosting, automated deployments, and scalable cloud infrastructure.',
    projects: ['Containerized Web App with Automated Build Checks', 'Static Site & Monitoring Alert Setup'],
    nextSteps: ['Containerize a sample web service using Docker.', 'Practice Linux permissions, logs, and environment configuration.'],
  },
  {
    id: 'it-cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    field: 'IT',
    coreSkills: ['TCP/IP Networking', 'OWASP Top 10', 'Linux Security', 'Log Analysis', 'Risk Assessment'],
    whyTemplate: 'Suited for investigative thinkers interested in defending systems, reviewing logs, and preventing vulnerabilities.',
    projects: ['Log Anomaly Parser Script', 'OWASP Top 10 Security Checklist Audit on a Sample App'],
    nextSteps: ['Review common web vulnerabilities and how input validation stops them.', 'Practice reading authentication and network logs.'],
  },
  {
    id: 'it-ai-engineer',
    title: 'AI Application Developer',
    field: 'IT',
    coreSkills: ['Python / TypeScript', 'API Integration', 'Structured Prompting', 'Evaluation Datasets', 'Vector Search Basics'],
    whyTemplate: 'Bridges software engineering and applied AI workflows to build practical, grounded user tools.',
    projects: ['Course Notes Search & Q&A Prototype', 'Structured Document Summarizer with Citation Checks'],
    nextSteps: ['Strengthen core software engineering and JSON schema validation first.', 'Build a small prototype with clear accuracy test cases.'],
  },

  // Commerce
  {
    id: 'com-financial-analyst',
    title: 'Financial Analyst',
    field: 'Commerce',
    coreSkills: ['Microsoft Excel (XLOOKUP, Pivot Tables)', '3-Statement Modeling', 'Financial Ratio Analysis', 'Variance Reporting', 'Power BI'],
    whyTemplate: 'Aligns commercial accounting literacy with budgeting, forecasting, and executive decision support.',
    projects: ['3-Year Public Company Financial Ratio Workbook', 'Monthly Budget vs. Actual Variance Tracker'],
    nextSteps: ['Build a linked 3-statement model in Excel from a public annual report.', 'Summarize margin drivers in a concise 1-page memo.'],
  },
  {
    id: 'com-business-ops',
    title: 'Business Operations Analyst',
    field: 'Commerce',
    coreSkills: ['Spreadsheet Modeling', 'Process Mapping', 'KPI Reporting', 'SQL Basics', 'Stakeholder Presentations'],
    whyTemplate: 'Bridges commercial awareness and operational metrics to streamline workflows and spot bottlenecks.',
    projects: ['Order Fulfillment & Lead-Time Bottleneck Case Study', 'Weekly Sales Pipeline Dashboard'],
    nextSteps: ['Practice turning raw sales CSVs into clear weekly KPI summaries.', 'Learn basic SQL grouping queries for operational reporting.'],
  },
  {
    id: 'com-audit-associate',
    title: 'Audit & Compliance Associate',
    field: 'Commerce',
    coreSkills: ['Financial Accounting Standards', 'Internal Controls Testing', 'Workpaper Documentation', 'Excel Reconciliation', 'Risk Sampling'],
    whyTemplate: 'Strong fit for detail-oriented commerce graduates skilled in verifying financial records and controls.',
    projects: ['Expense Reimbursement Control Checklist & Audit Sample', 'Ledger Reconciliation Template'],
    nextSteps: ['Practice cross-checking trial balances and documenting discrepancies cleanly.', 'Review standard internal control frameworks.'],
  },
  {
    id: 'com-marketing-analyst',
    title: 'Digital Marketing Analyst',
    field: 'Commerce',
    coreSkills: ['Campaign Attribution', 'Google Analytics / Web Metrics', 'Excel Cohort Tracking', 'Customer Segmentation', 'Presentation Decks'],
    whyTemplate: 'Combines commercial mindset with audience metrics to measure campaign ROI and conversion funnels.',
    projects: ['Simulated E-Commerce Funnel Drop-Off Analysis', 'Multi-Channel Campaign ROI Scorecard'],
    nextSteps: ['Analyze sample conversion funnel data in Excel or Looker Studio.', 'Practice writing clear channel recommendations.'],
  },
  {
    id: 'com-supply-chain',
    title: 'Supply Chain & Procurement Analyst',
    field: 'Commerce',
    coreSkills: ['Inventory Forecasting', 'Vendor Cost Comparison', 'Excel Solver / Modeling', 'ERP / Tally Fundamentals', 'Demand Planning'],
    whyTemplate: 'Applies quantitative commerce skills to inventory turnover, supplier evaluation, and logistics cost control.',
    projects: ['Safety Stock & Reorder Point Calculator Workbook', 'Supplier Lead-Time Comparison Matrix'],
    nextSteps: ['Model reorder points and carrying costs in Excel.', 'Study basic inventory turnover and ABC classification.'],
  },
  {
    id: 'com-management-trainee',
    title: 'Commercial Management Trainee',
    field: 'Commerce',
    coreSkills: ['Cross-Functional Communication', 'Market Sizing', 'Commercial Budgeting', 'Client Presentations', 'Project Tracking'],
    whyTemplate: 'Offers rotational exposure across sales operations, finance, and strategy for well-rounded commerce grads.',
    projects: ['Local Market Entry & Pricing Case Brief', 'Quarterly Business Review Slide Deck'],
    nextSteps: ['Prepare 2 structured commercial case studies.', 'Practice concise executive presentation storytelling.'],
  },

  // Arts
  {
    id: 'arts-content-strategist',
    title: 'Content Strategist & Editorial Associate',
    field: 'Arts',
    coreSkills: ['Editorial Writing', 'Audience Research', 'Content Calendars', 'SEO Fundamentals', 'Performance Analytics'],
    whyTemplate: 'Turns strong writing, storytelling, and cultural insight into structured brand and educational communication.',
    projects: ['30-Day Editorial Campaign & Audience Brief', 'Multi-Format Knowledge Hub Redesign Copy'],
    nextSteps: ['Build 3 varied writing samples targeting distinct audiences.', 'Learn basic content engagement metrics.'],
  },
  {
    id: 'arts-policy-research',
    title: 'Policy & Social Research Associate',
    field: 'Arts',
    coreSkills: ['Qualitative Research', 'Policy Brief Writing', 'Literature Synthesis', 'Survey Design', 'Data Interpretation'],
    whyTemplate: 'Matches humanities research rigor with evidence-backed policy analysis and clear public-sector reporting.',
    projects: ['2-Page Local Public Policy Evidence Brief', 'Community Survey Questionnaire & Findings Summary'],
    nextSteps: ['Write a crisp 800-word policy memo citing verified public statistics.', 'Practice summarizing complex reports into executive takeaways.'],
  },
  {
    id: 'arts-ux-writer',
    title: 'UX Writer & Content Designer',
    field: 'Arts',
    coreSkills: ['Microcopy Clarity', 'Information Architecture', 'User Empathy', 'Tone & Voice Guidelines', 'Accessibility Language'],
    whyTemplate: 'Applies precision language skills to make software interfaces, onboarding flows, and error messages effortless.',
    projects: ['Onboarding Flow Microcopy Rewrite Case Study', 'Product Voice & Error-Message Style Guide'],
    nextSteps: ['Audit an everyday app’s confusing error messages and rewrite them clearly.', 'Learn basic Figma framing to present copy in context.'],
  },
  {
    id: 'arts-hr-coordinator',
    title: 'People Operations & HR Coordinator',
    field: 'Arts',
    coreSkills: ['Structured Interviewing', 'Candidate Communication', 'Onboarding Coordination', 'Policy Documentation', 'Spreadsheet Tracking'],
    whyTemplate: 'Blends interpersonal empathy, organizational clarity, and written communication for talent and workplace teams.',
    projects: ['New-Hire 30-Day Onboarding Playbook', 'Structured Behavioral Interview Rubric'],
    nextSteps: ['Design a clear candidate experience checklist.', 'Practice spreadsheet tracking for hiring pipelines.'],
  },
  {
    id: 'arts-pr-comms',
    title: 'Public Relations & Communications Specialist',
    field: 'Arts',
    coreSkills: ['Press Releases', 'Media Outreach', 'Stakeholder Messaging', 'Crisis Comms Basics', 'Event Coordination'],
    whyTemplate: 'Ideal for articulate communicators managing external narratives, media kits, and community partnerships.',
    projects: ['Product Launch Press Kit & Media Pitch', 'Community Event Communications Plan'],
    nextSteps: ['Draft a mock press release and FAQ sheet for a campus or civic initiative.', 'Assemble a clean writing portfolio.'],
  },
  {
    id: 'arts-market-research',
    title: 'Qualitative Market Research Analyst',
    field: 'Arts',
    coreSkills: ['Interview Moderation', 'Thematic Coding', 'Survey Design', 'Consumer Insight Decks', 'Report Writing'],
    whyTemplate: 'Bridges psychology/sociology observation skills with product and consumer decision-making.',
    projects: ['5-Participant Student Habit Study & Insight Deck', 'Competitor Messaging Comparison'],
    nextSteps: ['Conduct 5 structured peer interviews and group findings by theme.', 'Present takeaways in a 6-slide visual brief.'],
  },

  // Science
  {
    id: 'sci-research-analyst',
    title: 'Research & Data Analyst',
    field: 'Science',
    coreSkills: ['Statistical Analysis', 'Experimental Design', 'R or Python Basics', 'Scientific Writing', 'Spreadsheet Modeling'],
    whyTemplate: 'Applies hypothesis testing and rigorous quantitative discipline to industry, lab, or policy datasets.',
    projects: ['Open Environmental Dataset Statistical Analysis', 'Reproducible Lab Results Summary Notebook'],
    nextSteps: ['Practice descriptive and inferential checks on a clean public dataset.', 'Document methodology clearly for non-specialists.'],
  },
  {
    id: 'sci-qa-specialist',
    title: 'Quality Assurance & Testing Specialist',
    field: 'Science',
    coreSkills: ['SOP Documentation', 'Root-Cause Analysis', 'Compliance Audits', 'Deviation Logging', 'Precision Measurement'],
    whyTemplate: 'Suited for methodical science grads who excel at protocol adherence, quality checks, and defect prevention.',
    projects: ['Standard Operating Procedure (SOP) Audit Checklist', 'Sample Batch Quality Deviation Report'],
    nextSteps: ['Review ISO/GMP quality documentation principles.', 'Practice writing clear, reproducible defect reports.'],
  },
  {
    id: 'sci-lab-ops',
    title: 'Laboratory Operations Associate',
    field: 'Science',
    coreSkills: ['Lab Safety & Calibration', 'Inventory & Sample Tracking', 'LIMS Basics', 'Protocol Documentation', 'Team Coordination'],
    whyTemplate: 'Combines hands-on laboratory familiarity with equipment scheduling, compliance, and sample workflows.',
    projects: ['Lab Reagent Inventory & Expiry Tracker', 'Equipment Calibration Schedule Template'],
    nextSteps: ['Document standard lab safety and sample-chain workflows.', 'Highlight practical instrumentation coursework clearly.'],
  },
  {
    id: 'sci-environmental',
    title: 'Environmental & Sustainability Analyst',
    field: 'Science',
    coreSkills: ['Environmental Metrics', 'Regulatory Reporting', 'Excel / GIS Basics', 'Impact Assessment', 'Technical Writing'],
    whyTemplate: 'Channels natural-science training into emissions tracking, water/air quality reporting, and sustainability audits.',
    projects: ['Campus Energy & Waste Audit Baseline Report', 'Regional Air-Quality Trend Summary'],
    nextSteps: ['Analyze a public environmental dataset and summarize compliance thresholds.', 'Learn basic ESG reporting terminology.'],
  },
  {
    id: 'sci-bioinformatics',
    title: 'Bioinformatics & Computational Assistant',
    field: 'Science',
    coreSkills: ['Python / R Scripting', 'Biological Databases', 'Data Cleaning', 'Sequence / Assay Analysis', 'Reproducible Notebooks'],
    whyTemplate: 'Connects life-science domain literacy with scripting to organize and analyze experimental datasets.',
    projects: ['Public Gene/Protein Metadata Explorer Script', 'Assay Results Visualization Notebook'],
    nextSteps: ['Practice parsing CSV/FASTA-style structured files in Python or R.', 'Document analysis steps clearly.'],
  },
  {
    id: 'sci-regulatory',
    title: 'Technical & Regulatory Documentation Associate',
    field: 'Science',
    coreSkills: ['Technical Writing', 'Regulatory Standards', 'Literature Review', 'Document Control', 'Cross-Team Review'],
    whyTemplate: 'Ideal for science graduates who communicate technical evidence clearly for compliance and product teams.',
    projects: ['Product Safety Summary Sheet', 'Literature Evidence Matrix for a Sample Study'],
    nextSteps: ['Practice translating dense research papers into structured 1-page briefs.', 'Study document version-control habits.'],
  },

  // Healthcare
  {
    id: 'hc-clinical-research',
    title: 'Clinical Research Coordinator',
    field: 'Healthcare',
    coreSkills: ['Good Clinical Practice (GCP)', 'Screening & Consent Logs', 'Medical Terminology', 'EDC Systems', 'Cross-Team Scheduling'],
    whyTemplate: 'Matches healthcare literacy, empathy, and meticulous documentation with clinical trial coordination.',
    projects: ['Mock Clinical Trial Intake & Consent Checklist', 'Participant Visit Scheduling Tracker'],
    nextSteps: ['Study core ICH-GCP principles and informed consent workflows.', 'Practice maintaining accurate compliance logs.'],
  },
  {
    id: 'hc-informatics',
    title: 'Health Informatics Associate',
    field: 'Healthcare',
    coreSkills: ['EHR Workflows', 'Healthcare Data Privacy', 'Excel / SQL Basics', 'Quality Metrics', 'Clinical Terminology'],
    whyTemplate: 'Bridges patient-care context and operational data to improve clinic reporting and record accuracy.',
    projects: ['De-Identified Clinic Wait-Time & Appointment Audit', 'Patient Intake Data Quality Checklist'],
    nextSteps: ['Practice summarizing de-identified healthcare datasets in Excel.', 'Review patient data privacy principles.'],
  },
  {
    id: 'hc-public-health',
    title: 'Public Health Program Analyst',
    field: 'Healthcare',
    coreSkills: ['Epidemiology Basics', 'Survey Analysis', 'Community Outreach Planning', 'Program Evaluation', 'Brief Writing'],
    whyTemplate: 'Applies population-health training to community wellness programs, outbreak tracking, and outreach reporting.',
    projects: ['Community Preventive Health Survey Summary', 'Outreach Campaign Impact Scorecard'],
    nextSteps: ['Analyze a public community-health dataset and summarize disparities.', 'Practice writing concise stakeholder memos.'],
  },
  {
    id: 'hc-hospital-ops',
    title: 'Healthcare Operations Coordinator',
    field: 'Healthcare',
    coreSkills: ['Clinic Scheduling', 'Patient Communication', 'Resource Allocation', 'Compliance Documentation', 'Excel Tracking'],
    whyTemplate: 'Suited for organized healthcare grads improving patient flow, staffing coordination, and clinic readiness.',
    projects: ['Outpatient Slot Utilization & No-Show Reduction Plan', 'Clinic Onboarding Checklist'],
    nextSteps: ['Model clinic appointment capacity scenarios in a spreadsheet.', 'Highlight teamwork and patient-facing practicums.'],
  },
  {
    id: 'hc-medical-writing',
    title: 'Medical & Patient Education Writer',
    field: 'Healthcare',
    coreSkills: ['Plain-Language Health Literacy', 'Clinical Evidence Review', 'Medical Terminology', 'Citation Accuracy', 'Editorial Structure'],
    whyTemplate: 'Turns clinical knowledge into accurate, accessible guides for patients, clinicians, and health platforms.',
    projects: ['Plain-Language Patient Care Leaflet Series', 'Annotated Clinical Guideline Summary'],
    nextSteps: ['Rewrite a complex clinical topic into clear 6th-to-8th-grade reading level.', 'Verify every claim against reputable guidelines.'],
  },
  {
    id: 'hc-quality',
    title: 'Healthcare Quality & Patient Safety Analyst',
    field: 'Healthcare',
    coreSkills: ['Root-Cause Analysis', 'Safety Audits', 'KPI Dashboards', 'Accreditation Standards', 'Process Improvement'],
    whyTemplate: 'Focuses on reducing clinical errors, tracking safety indicators, and supporting accreditation readiness.',
    projects: ['Medication Checklist Audit Simulation', 'Patient Safety Incident Trend Brief'],
    nextSteps: ['Learn Plan-Do-Study-Act (PDSA) quality improvement cycles.', 'Practice charting monthly safety indicators.'],
  },

  // Design
  {
    id: 'des-ux-ui',
    title: 'UX/UI Designer',
    field: 'Design',
    coreSkills: ['Figma Prototyping', 'Wireframing', 'Visual Hierarchy', 'WCAG Accessibility', 'Usability Testing'],
    whyTemplate: 'Blends visual craft with user-centered problem solving to design clear, responsive digital interfaces.',
    projects: ['Accessible Student Transit Companion Flow', 'Multi-Step Onboarding Redesign Case Study'],
    nextSteps: ['Build 2 end-to-end case studies showing problem, iterations, and test feedback.', 'Audit contrast and focus states across your screens.'],
  },
  {
    id: 'des-product-designer',
    title: 'Product Designer',
    field: 'Design',
    coreSkills: ['Product Thinking', 'Interaction Flows', 'Design Systems', 'User Research Synthesis', 'Stakeholder Critique'],
    whyTemplate: 'Focuses on end-to-end product experiences, balancing user needs, edge cases, and business goals.',
    projects: ['End-to-End Booking Flow with Edge-Case States', 'Reusable Component & Token Library'],
    nextSteps: ['Document design trade-offs and empty/error states in your case studies.', 'Practice 5-minute portfolio walkthroughs.'],
  },
  {
    id: 'des-brand-visual',
    title: 'Brand & Visual Designer',
    field: 'Design',
    coreSkills: ['Typography & Grid Systems', 'Color Identity', 'Editorial Layout', 'Presentation Design', 'Brand Guidelines'],
    whyTemplate: 'Ideal for designers passionate about cohesive visual identities, campaigns, and editorial storytelling.',
    projects: ['Complete Visual Identity & Style Guide for a Fictional Brand', 'Editorial Event Poster & Social Kit'],
    nextSteps: ['Show real-world mockups of typography and grid discipline.', 'Explain rationale behind color and type pairings.'],
  },
  {
    id: 'des-systems',
    title: 'Design Systems Specialist',
    field: 'Design',
    coreSkills: ['Figma Variants & Tokens', 'Spacing & Radius Math', 'WCAG AA Compliance', 'Component Documentation', 'Developer Handoff'],
    whyTemplate: 'Suited for systematic designers who love reusable UI architecture, consistency, and accessibility rigor.',
    projects: ['Multi-State Input, Table & Card Component Library', 'Design Token Naming & Handoff Guide'],
    nextSteps: ['Rebuild 8 core UI components with auto-layout and documented states.', 'Include accessibility notes for engineers.'],
  },
  {
    id: 'des-ux-researcher',
    title: 'UX Researcher',
    field: 'Design',
    coreSkills: ['Moderated Usability Testing', 'Interview Scripting', 'Affinity Mapping', 'Survey Analysis', 'Insight Presentations'],
    whyTemplate: 'Centers on understanding human behavior, uncovering friction, and guiding product teams with evidence.',
    projects: ['5-User Usability Benchmark Study', 'Heuristic Evaluation & Prioritized Fix Report'],
    nextSteps: ['Run 4–5 moderated task tests on a public website and synthesize insights.', 'Practice separating observations from assumptions.'],
  },
  {
    id: 'des-accessibility',
    title: 'Accessibility & Inclusive Design Specialist',
    field: 'Design',
    coreSkills: ['WCAG 2.2 Guidelines', 'Color Contrast & Typography', 'Keyboard & Screen-Reader Flows', 'Inclusive Copy', 'Audit Reporting'],
    whyTemplate: 'Channels design craft into ensuring digital products work seamlessly for people of all abilities.',
    projects: ['WCAG Accessibility Audit & Remediation Prototype', 'Inclusive Form Design Pattern Guide'],
    nextSteps: ['Test a prototype using keyboard-only navigation and contrast tools.', 'Document concrete accessibility fixes.'],
  },

  // Other
  {
    id: 'oth-project-coord',
    title: 'Project Coordinator',
    field: 'Other',
    coreSkills: ['Timeline & Milestone Tracking', 'Meeting Facilitation', 'Risk & Blocker Logs', 'Stakeholder Updates', 'Spreadsheet Reporting'],
    whyTemplate: 'Fits organized, proactive graduates across any discipline who keep teams aligned and deliverables on track.',
    projects: ['12-Week Event or Program Execution Plan', 'Cross-Team Risk & Dependency Tracker'],
    nextSteps: ['Build a clean milestone tracker with owners and deadlines.', 'Practice writing crisp weekly status summaries.'],
  },
  {
    id: 'oth-operations-assoc',
    title: 'Operations Associate',
    field: 'Other',
    coreSkills: ['Workflow Documentation', 'Spreadsheet Analysis', 'Vendor / Client Coordination', 'Quality Checks', 'Problem Solving'],
    whyTemplate: 'Applies structured execution and day-to-day problem solving across logistics, services, or growing organizations.',
    projects: ['Standard Operating Procedure (SOP) Playbook', 'Service Turnaround Bottleneck Audit'],
    nextSteps: ['Document a repeatable process step-by-step with clear checklists.', 'Highlight coordination experience clearly.'],
  },
  {
    id: 'oth-training-coord',
    title: 'Learning & Training Coordinator',
    field: 'Other',
    coreSkills: ['Curriculum Structuring', 'Workshop Facilitation', 'Feedback Surveys', 'Presentation Materials', 'Program Scheduling'],
    whyTemplate: 'Ideal for graduates who enjoy teaching, organizing workshops, and designing clear learning materials.',
    projects: ['4-Module Beginner Workshop Guide & Rubric', 'Participant Feedback Summary Report'],
    nextSteps: ['Design a 45-minute structured workshop outline with exercises.', 'Practice summarizing learner feedback into action items.'],
  },
  {
    id: 'oth-client-success',
    title: 'Client Success & Support Associate',
    field: 'Other',
    coreSkills: ['Active Listening', 'Issue Triage', 'Onboarding Guides', 'Written Communication', 'CRM / Ticket Tracking'],
    whyTemplate: 'Turns empathy, clear explanation, and structured follow-through into strong client retention.',
    projects: ['Customer Onboarding Welcome Guide & FAQ', 'Support Issue Escalation Triage Matrix'],
    nextSteps: ['Practice writing empathetic, concise replies to sample client scenarios.', 'Build a clean troubleshooting checklist.'],
  },
  {
    id: 'oth-program-analyst',
    title: 'Program & NGO Operations Analyst',
    field: 'Other',
    coreSkills: ['Program Evaluation', 'Grant / Impact Reporting', 'Budget Tracking', 'Community Outreach', 'Written Briefs'],
    whyTemplate: 'Connects mission-driven organization skills with measurable program tracking and stakeholder reporting.',
    projects: ['Community Program Impact Scorecard', 'Annual Volunteer & Budget Allocation Sheet'],
    nextSteps: ['Practice linking program activities to clear output metrics.', 'Draft a concise 1-page program summary.'],
  },
  {
    id: 'oth-business-support',
    title: 'Executive & Business Support Associate',
    field: 'Other',
    coreSkills: ['Research Briefs', 'Calendar & Priority Management', 'Deck Preparation', 'Cross-Team Follow-Up', 'Confidentiality'],
    whyTemplate: 'Great entry point for adaptable graduates supporting leadership teams with research, coordination, and memos.',
    projects: ['3-Competitor Landscape Briefing Memo', 'Quarterly Meeting Agenda & Action-Item System'],
    nextSteps: ['Practice distilling a 10-page report into a 1-page executive brief.', 'Showcase reliability and clear writing.'],
  },
];

export async function discoverDemoCareers(
  profile: UserProfile
): Promise<CareerRecommendation[]> {
  await delay(420);

  const chosenField = profile.fieldOfStudy || 'IT';
  const pool =
    chosenField === 'Other'
      ? CAREER_CATALOG.filter((c) => c.field === 'Other')
      : CAREER_CATALOG.filter((c) => c.field === chosenField);

  const activePool = pool.length >= 4 ? pool : CAREER_CATALOG.slice(0, 6);
  const userSkills = profile.technicalSkills;
  const userSoft = profile.softSkills;
  const combinedUser = [...userSkills, ...userSoft];
  const goalNorm = normalize(profile.careerGoal);
  const interestsNorm = profile.interests.map(normalize);
  const areasNorm = profile.preferredWorkAreas.map(normalize);

  const scored = activePool.map((item) => {
    let score = 0;
    const titleNorm = normalize(item.title);
    if (goalNorm && (titleNorm.includes(goalNorm) || goalNorm.includes(titleNorm))) {
      score += 50;
    }
    for (const interest of interestsNorm) {
      if (
        normalize(item.whyTemplate).includes(interest) ||
        item.coreSkills.some((s) => normalize(s).includes(interest))
      ) {
        score += 10;
      }
    }
    for (const area of areasNorm) {
      if (titleNorm.includes(area) || normalize(item.whyTemplate).includes(area)) {
        score += 10;
      }
    }

    const matchedSkills = combinedUser.filter((us) => {
      const usClean = normalize(us).replace(/\(.*?\)/g, '').trim();
      return (
        usClean.length > 1 &&
        item.coreSkills.some(
          (cs) => normalize(cs).includes(usClean) || usClean.includes(normalize(cs).split(' ')[0])
        )
      );
    });

    score += matchedSkills.length * 8;

    return { item, score, matchedSkills };
  });

  scored.sort((a, b) => b.score - a.score);

  return scored.map(({ item, matchedSkills }, index) => {
    const relevantExistingSkills =
      matchedSkills.length > 0
        ? matchedSkills
        : combinedUser.slice(0, 3).length > 0
        ? combinedUser.slice(0, 3)
        : ['Foundational coursework & willingness to learn'];

    const skillsToImprove = item.coreSkills.filter(
      (cs) =>
        !combinedUser.some((us) => {
          const usClean = normalize(us).replace(/\(.*?\)/g, '').trim();
          return usClean.length > 1 && normalize(cs).includes(usClean);
        })
    );

    const alignmentNote =
      index === 0
        ? `Strongest Sample Match (${item.field} Demo)`
        : index <= 2
        ? `Aligned ${item.field} Option (Sample Demo)`
        : `Adjacent ${item.field} Path (Sample Demo)`;

    const userContextText = profile.education.trim()
      ? `Given your ${profile.education.trim()} background${
          profile.careerGoal.trim() ? ` and interest in ${profile.careerGoal.trim()}` : ''
        }, `
      : 'Based on your selected inputs, ';

    return {
      id: item.id,
      title: item.title,
      suitabilityLabel: alignmentNote,
      whyItSuitsYou: `${userContextText}${item.whyTemplate.charAt(0).toLowerCase()}${item.whyTemplate.slice(1)}`,
      relevantExistingSkills,
      skillsToImprove: skillsToImprove.length > 0 ? skillsToImprove.slice(0, 4) : item.coreSkills.slice(0, 3),
      beginnerProjects: item.projects,
      nextSteps: item.nextSteps,
    };
  });
}

const KNOWN_JD_KEYWORDS = [
  'SQL',
  'Python',
  'Excel',
  'Microsoft Excel',
  'Power BI',
  'Tableau',
  'Looker Studio',
  'JavaScript',
  'TypeScript',
  'React',
  'HTML',
  'CSS',
  'Git',
  'Docker',
  'Figma',
  'Wireframing',
  'Prototyping',
  'WCAG',
  'Accessibility',
  'Usability Testing',
  'Financial Modeling',
  'Accounting',
  'Forecasting',
  'Variance Analysis',
  'Pivot Tables',
  'XLOOKUP',
  'VLOOKUP',
  'GCP',
  'Good Clinical Practice',
  'EDC',
  'EHR',
  'Medical Terminology',
  'Clinical Documentation',
  'Written Communication',
  'Communication',
  'Project Coordination',
  'Statistical Analysis',
  'Qualitative Research',
  'SEO',
  'Content Strategy',
  'KPIs',
  'Data Cleaning',
  'Data Visualization',
  'pandas',
  'R',
];

export async function analyzeDemoSkillGap(params: {
  currentSkills: string[];
  jobDescription: string;
  education: string;
  fieldOfStudy: string;
}): Promise<SkillGapResult> {
  await delay(420);

  const jdText = params.jobDescription.trim();
  const jdLower = jdText.toLowerCase();

  // Extract explicit bullet lines or requirement phrases directly from the pasted JD
  const lines = jdText
    .split(/\r?\n/)
    .map((l) => l.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter((l) => l.length >= 18 && l.length <= 160);

  const bulletReqs = lines.slice(0, 6);
  const detectedKeywords = KNOWN_JD_KEYWORDS.filter((kw) =>
    jdLower.includes(kw.toLowerCase())
  );

  const verifiedRequirements =
    bulletReqs.length >= 2
      ? bulletReqs
      : detectedKeywords.length > 0
      ? detectedKeywords.map((k) => `Listed requirement / keyword: ${k}`)
      : ['General role responsibilities described in pasted posting'];

  const possessedSkills: string[] = [];
  const skillsToImprove: string[] = [];
  const transferableSkills: string[] = [];

  for (const skill of params.currentSkills) {
    const isBeginner = /\b(beginner|basic|intro)\b/i.test(skill);
    const baseSkill = skill.replace(/\(.*?\)/g, '').trim().toLowerCase();
    const matchedInJd =
      baseSkill.length > 1 &&
      (jdLower.includes(baseSkill) ||
        baseSkill
          .split(/\s+/)
          .some((word) => word.length > 3 && jdLower.includes(word)));

    if (matchedInJd) {
      if (isBeginner) {
        skillsToImprove.push(`${skill} (listed at beginner level; deepen for role expectations)`);
      } else {
        possessedSkills.push(skill);
      }
    } else {
      transferableSkills.push(skill);
    }
  }

  const missingSkills = detectedKeywords.filter((kw) => {
    const kwLower = kw.toLowerCase();
    return !params.currentSkills.some((sk) => {
      const cleanSk = sk.replace(/\(.*?\)/g, '').trim().toLowerCase();
      return cleanSk.includes(kwLower) || kwLower.includes(cleanSk);
    });
  });

  const totalSignals = Math.max(
    possessedSkills.length + skillsToImprove.length + missingSkills.length,
    1
  );
  const weightedMatches = possessedSkills.length + skillsToImprove.length * 0.5;
  const coveragePercent = Math.min(
    92,
    Math.max(18, Math.round((weightedMatches / totalSignals) * 100))
  );

  const dimSeeds =
    detectedKeywords.length >= 3
      ? detectedKeywords.slice(0, 5)
      : ['Core Domain Skills', 'Tools & Software', 'Analytical Method', 'Documentation', 'Communication'];

  const dimensionBreakdown: SkillDimension[] = dimSeeds.map((dim) => {
    const dimLower = dim.toLowerCase();
    const userHasFull = possessedSkills.some((s) =>
      s.toLowerCase().includes(dimLower) || dimLower.includes(s.replace(/\(.*?\)/g, '').trim().toLowerCase())
    );
    const userHasPartial = skillsToImprove.some((s) =>
      s.toLowerCase().includes(dimLower) || dimLower.includes(s.replace(/\(.*?\)/g, '').trim().toLowerCase())
    );

    return {
      dimension: dim,
      currentLevel: userHasFull ? 78 : userHasPartial ? 48 : 24,
      targetLevel: 82,
    };
  });

  const firstLineTitle =
    jdText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .find((l) => l.length > 4 && l.length < 75) || `${params.fieldOfStudy || 'Target'} Role`;

  return {
    targetRole: `${firstLineTitle} (Sample Demo Comparison)`,
    verifiedRequirements,
    possessedSkills:
      possessedSkills.length > 0
        ? possessedSkills
        : ['No exact keyword overlap detected yet — check Transferable Strengths'],
    skillsToImprove:
      skillsToImprove.length > 0
        ? skillsToImprove
        : ['Deepen practical application of core tools listed in the posting'],
    missingSkills:
      missingSkills.length > 0
        ? missingSkills.slice(0, 6)
        : ['Review the specific responsibilities above for domain nuances not yet listed in your profile'],
    transferableSkills:
      transferableSkills.length > 0
        ? transferableSkills
        : ['Academic problem-solving and foundational study habits'],
    coveragePercent,
    dimensionBreakdown,
    strengthsExplanation:
      possessedSkills.length > 0
        ? `Your profile already covers ${possessedSkills.join(', ')} directly mentioned in the job description, along with ${
            transferableSkills.length
          } transferable skill(s) that add context.`
        : `While your current skill tags don't match exact keywords in this posting yet, your ${
            params.education || params.fieldOfStudy || 'academic'
          } background and transferable skills provide a starting base.`,
    improvementExplanation:
      missingSkills.length > 0
        ? `Based strictly on the pasted job text, the highest-priority topics to add next are ${missingSkills
            .slice(0, 3)
            .join(', ')}.`
        : `Focus on moving any beginner-level skills into documented projects or case studies aligned with the posting.`,
    disclaimer:
      'Sample Demo Analysis — generated locally in your browser from your entered skills and pasted job description. Not live AI and not a guarantee of hiring.',
  };
}

export async function generateDemoRoadmap(params: {
  careerGoal: string;
  fieldOfStudy: string;
  currentSkills: string[];
  weeklyHours: number;
}): Promise<LearningRoadmapResult> {
  await delay(400);

  const goal = params.careerGoal.trim() || `${params.fieldOfStudy || 'Career'} Specialist`;
  const hours = Math.max(4, Math.min(35, params.weeklyHours || 10));
  const totalHours = 96;
  const totalEstimatedWeeks = Math.max(3, Math.ceil(totalHours / hours));

  const existingSummary =
    params.currentSkills.length > 0
      ? `Adapts around your existing skills (${params.currentSkills.slice(0, 4).join(', ')}) so you advance straight into applied ${goal} practice.`
      : `Starts cleanly from foundational ${goal} concepts and builds toward portfolio-ready execution.`;

  return {
    careerGoal: `${goal} (Sample Demo Roadmap)`,
    weeklyHours: hours,
    totalEstimatedWeeks,
    adaptationNote: `Sample Demo Plan · ${existingSummary}`,
    stages: [
      {
        id: 'demo-stage-1',
        stageKey: 'beginner',
        title: `Stage 1: Core Foundations for ${goal}`,
        estimatedHours: 30,
        focusSummary: `Establish reliable day-to-day fluency in the core concepts and tools expected in entry-level ${goal} work.`,
        topics: [
          `Key terminology, workflows, and quality standards in ${goal}`,
          `Structured problem-solving and data/document organization`,
          `Core tool practice building on ${params.currentSkills[0] || 'entry-level fundamentals'}`,
        ],
        practicalExercises: [
          `Complete 3 focused guided exercises applying ${goal} basics to realistic sample scenarios.`,
          `Document what worked and common errors in a structured study log.`,
        ],
        miniProjects: [`Starter ${goal} Practice Brief & Summary Artifact`],
        checklist: [
          { id: 'rm-1', label: `Review core ${goal} fundamentals & terminology`, completed: false },
          { id: 'rm-2', label: 'Complete 3 hands-on foundational exercises', completed: false },
          { id: 'rm-3', label: 'Publish starter practice artifact with notes', completed: false },
        ],
      },
      {
        id: 'demo-stage-2',
        stageKey: 'intermediate',
        title: `Stage 2: Applied ${goal} Projects & Case Work`,
        estimatedHours: 38,
        focusSummary: `Move beyond tutorials into realistic, messy problems that mirror what ${goal} teams solve every week.`,
        topics: [
          `Intermediate workflows, edge cases, and error-checking habits`,
          `Synthesizing outputs into clear charts, briefs, or deliverables`,
          `Peer review and structured feedback iteration`,
        ],
        practicalExercises: [
          `Take an unpolished sample problem or public dataset and clean/organize it end-to-end.`,
          `Write a 1-page executive summary explaining your decisions and trade-offs.`,
        ],
        miniProjects: [`End-to-End ${goal} Portfolio Case Study`],
        checklist: [
          { id: 'rm-4', label: `Build a complete intermediate ${goal} case project`, completed: false },
          { id: 'rm-5', label: 'Write a 1-page summary of findings & methodology', completed: false },
          { id: 'rm-6', label: 'Review work against a real job posting checklist', completed: false },
        ],
      },
      {
        id: 'demo-stage-3',
        stageKey: 'job-prep',
        title: `Stage 3: Portfolio Polish & ${goal} Interview Prep`,
        estimatedHours: 28,
        focusSummary: `Package your verified coursework and projects clearly for applications and behavioral/practical interviews.`,
        topics: [
          `Writing grounded, factual resume bullets from real projects`,
          `Structuring 3-minute project walkthroughs (Problem -> Action -> Outcome)`,
          `Scenario and role-specific interview practice`,
        ],
        practicalExercises: [
          `Refine your resume using the Resume Assistant without adding unverified claims.`,
          `Run 3 timed practice walkthroughs explaining your main portfolio artifact.`,
        ],
        miniProjects: [`Complete ${goal} Application & Portfolio Package`],
        checklist: [
          { id: 'rm-7', label: 'Polish top 2 portfolio artifacts with clear READMEs/briefs', completed: false },
          { id: 'rm-8', label: 'Tailor resume bullets to target job keywords', completed: false },
          { id: 'rm-9', label: 'Complete 3 mock scenario walkthroughs', completed: false },
        ],
      },
    ],
  };
}

export async function analyzeDemoResume(params: {
  resumeText: string;
  jobDescription: string;
}): Promise<ResumeAnalysisResult> {
  await delay(420);

  const resume = params.resumeText.trim();
  const resumeLower = resume.toLowerCase();
  const jdLower = params.jobDescription.toLowerCase();

  const strengths: string[] = [];
  if (/\b(education|university|college|b\.|m\.|degree|diploma)\b/i.test(resume)) {
    strengths.push('Clearly identifies academic degree/education background.');
  }
  if (/\b(project|experience|practicum|internship|coursework)\b/i.test(resume)) {
    strengths.push('Includes concrete academic project or practical experience entries.');
  }
  if (/\b(skills|tools|languages|competencies)\b/i.test(resume)) {
    strengths.push('Separates skills cleanly so reviewers can scan core tools quickly.');
  }
  if (strengths.length === 0) {
    strengths.push('Provides a starting foundation that can be organized into Education, Skills, and Projects sections.');
  }

  const jdKeywords = KNOWN_JD_KEYWORDS.filter((kw) => jdLower.includes(kw.toLowerCase()));
  const missingRelevantSkills = jdKeywords.filter(
    (kw) => !resumeLower.includes(kw.toLowerCase())
  );

  // Extract real bullet points from the user's resume to produce grounded rewrites
  const bulletLines = resume
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => /^[-•*]/.test(l) || (l.length > 25 && l.length < 180 && /^[A-Z]/.test(l)))
    .map((l) => l.replace(/^[-•*]\s*/, '').trim())
    .filter((l) => l.split(' ').length >= 5)
    .slice(0, 3);

  const improvedBullets: ImprovedBulletPoint[] =
    bulletLines.length > 0
      ? bulletLines.map((orig) => {
          const cleaned = orig.replace(/\.$/, '');
          const startsWeak = /^(made|did|helped|built|created|worked on|assisted)\b/i.test(cleaned);
          const improved = startsWeak
            ? cleaned
                .replace(/^made\b/i, 'Designed and structured')
                .replace(/^did\b/i, 'Executed')
                .replace(/^helped\b/i, 'Supported team efforts to')
                .replace(/^built\b/i, 'Developed and organized')
                .replace(/^created\b/i, 'Produced and structured')
                .replace(/^worked on\b/i, 'Contributed to')
                .replace(/^assisted\b/i, 'Collaborated to support') +
              ', ensuring clear documentation and accuracy based on stated project scope.'
            : `${cleaned}—clearly detailing methods and outcomes grounded strictly in your stated work.`;

          return {
            original: orig,
            improved,
            rationale:
              'Sample Demo Rewrite: Strengthens action phrasing while preserving only the facts present in your original bullet.',
          };
        })
      : [
          {
            original: 'No bullet lines starting with "-" or "•" were detected in your pasted resume.',
            improved: 'Add 2–3 bullet points under each project starting with "- " describing what you built, analyzed, or coordinated.',
            rationale: 'Using "-" bullet lines enables grounded line-by-line review.',
          },
        ];

  return {
    strengths,
    missingRelevantSkills:
      missingRelevantSkills.length > 0
        ? missingRelevantSkills.slice(0, 6)
        : ['No major keyword gaps detected from standard role terms — focus on clear impact phrasing.'],
    projectDescriptionSuggestions: [
      'Start each project bullet with a clear action verb followed by the specific tool/method used and the concrete deliverable produced.',
      'Only include metrics or outcomes you actually measured during coursework or projects.',
    ],
    technicalSkillsPresentationSuggestions: [
      'Group your skills into 2–3 readable categories (e.g., Core Methods, Software & Tools, Communication) rather than one long list.',
      'Keep honest qualifiers if you are still at a beginner level with a specific tool.',
    ],
    relevantKeywords:
      jdKeywords.length > 0
        ? jdKeywords.slice(0, 10)
        : ['Communication', 'Analysis', 'Documentation', 'Teamwork'],
    improvedBullets,
    groundingNote:
      'Sample Demo Output — rewrites use only lines present in your submitted resume. No unverified internships, certifications, or metrics were added.',
  };
}

export async function generateDemoProjects(params: {
  careerGoal: string;
  fieldOfStudy: string;
  currentSkills: string[];
  experienceLevel: string;
}): Promise<ProjectRecommendation[]> {
  await delay(400);

  const goal = params.careerGoal.trim() || `${params.fieldOfStudy || 'Entry-Level'} Role`;
  const field = params.fieldOfStudy || 'IT';
  const skillPreview =
    params.currentSkills.length > 0
      ? params.currentSkills.slice(0, 3)
      : ['Core Domain Research', 'Spreadsheets / Documentation', 'Presentation Slides'];

  const fieldSpecificStacks: Record<string, string[][]> = {
    IT: [
      ['SQL (SQLite / PostgreSQL)', 'Python / Excel', 'Markdown Docs'],
      ['Python (pandas)', 'Streamlit / Plotly', 'Git'],
      ['React / HTML & CSS', 'TypeScript', 'JSON Data'],
      ['Docker', 'Python / Node', 'Automated Tests'],
    ],
    Commerce: [
      ['Microsoft Excel', 'Public Annual Reports', 'PowerPoint'],
      ['Excel Power Query', 'Power BI', 'Variance Templates'],
      ['Google Sheets / Excel', 'Market Survey Data', 'Executive Memo'],
      ['SQL Basics', 'Excel Modeling', 'KPI Scorecard'],
    ],
    Healthcare: [
      ['Microsoft Excel', 'De-Identified Public Health Data', 'Briefing Doc'],
      ['SOP Templates', 'Compliance Checklists', 'Spreadsheet Logs'],
      ['Survey Tools', 'Descriptive Statistics', 'Visual Charts'],
      ['EHR Workflow Diagrams', 'Data Quality Rubric', 'Presentation Deck'],
    ],
    Design: [
      ['Figma', 'WCAG Contrast Checker', 'Wireframe Flows'],
      ['Figma Variants & Auto-Layout', 'Style Guide Docs', 'Component Kit'],
      ['Usability Test Script', 'Interview Synthesis Board', 'Prototype'],
      ['Interactive Prototype', 'Accessibility Audit Checklist', 'Case Study Deck'],
    ],
    Arts: [
      ['Primary Source Synthesis', 'Policy Brief Template', 'Visual Summary'],
      ['Editorial Calendar', 'Audience Research Notes', 'Writing Samples'],
      ['Qualitative Interview Guide', 'Thematic Matrix', 'Slide Deck'],
      ['UX Microcopy Audit', 'Style Guidelines', 'Before/After Mockups'],
    ],
    Science: [
      ['R / Python or Excel', 'Public Scientific Dataset', 'Methodology Report'],
      ['SOP Documentation', 'Quality Audit Log', 'Deviation Matrix'],
      ['Inventory Tracker Sheet', 'Calibration Checklist', 'Lab Guide'],
      ['Literature Evidence Table', 'Statistical Summary', 'Poster / Brief'],
    ],
    Other: [
      ['Spreadsheet Tracker', 'Milestone Plan', 'Status Memo'],
      ['SOP Playbook', 'Workflow Diagram', 'Checklist'],
      ['Survey Form', 'Feedback Summary Sheet', 'Presentation Deck'],
      ['Knowledge Base FAQ', 'Triage Matrix', 'Onboarding Guide'],
    ],
  };

  const stacks = fieldSpecificStacks[field] || fieldSpecificStacks.Other;

  return [
    {
      id: `proj-demo-1-${Date.now()}`,
      title: `${goal} Starter Case Brief & Workflow Audit (Sample Demo)`,
      realWorldProblem: `Beginners aiming for ${goal} often lack concrete proof showing they can organize real-world information cleanly.`,
      techStack: [...new Set([...skillPreview.slice(0, 2), ...stacks[0]])],
      aiFeatures: 'Optional: Summarize your final findings into a clear 5-bullet stakeholder takeaway.',
      difficulty: 'Beginner',
      skillsDeveloped: ['Structured Problem Framing', 'Foundational Tool Execution', 'Clear Documentation'],
      expectedOutcome: `A clean, shareable 1-page ${goal} starter artifact ready to discuss in interviews.`,
      status: 'suggested',
    },
    {
      id: `proj-demo-2-${Date.now()}`,
      title: `Applied ${goal} Bottleneck & Insight Tracker (Sample Demo)`,
      realWorldProblem: `Teams struggle to spot recurring patterns, delays, or quality errors when working from scattered raw records.`,
      techStack: stacks[1],
      aiFeatures: 'Draft plain-language weekly anomaly summaries alongside your verified calculations or audit notes.',
      difficulty: 'Intermediate',
      skillsDeveloped: ['Data / Process Hygiene', 'Insight Synthesis', 'Visual Reporting'],
      expectedOutcome: 'An interactive dashboard, prototype, or structured workbook paired with a written decision memo.',
      status: 'suggested',
    },
    {
      id: `proj-demo-3-${Date.now()}`,
      title: `End-to-End ${goal} Stakeholder Portfolio Study (Sample Demo)`,
      realWorldProblem: `Employers look for candidates who understand user/business context, edge cases, and practical trade-offs—not just isolated steps.`,
      techStack: stacks[2],
      aiFeatures: 'Compare human review notes against automated summarization checks for quality assurance.',
      difficulty: 'Intermediate',
      skillsDeveloped: ['End-to-End Ownership', 'Stakeholder Communication', 'Trade-Off Reasoning'],
      expectedOutcome: `A comprehensive portfolio case study demonstrating practical ${goal} readiness.`,
      status: 'suggested',
    },
    {
      id: `proj-demo-4-${Date.now()}`,
      title: `Automated Quality & Checklist System for ${goal} (Sample Demo)`,
      realWorldProblem: `Manual quality reviews consume hours and introduce avoidable human oversight errors.`,
      techStack: stacks[3],
      aiFeatures: 'Generate structured review checklists tailored to recurring submission standards.',
      difficulty: 'Stretch',
      skillsDeveloped: ['Systematic Thinking', 'Quality Assurance', 'Process Automation'],
      expectedOutcome: 'A reusable template or tool showcasing proactive problem-solving above typical entry-level portfolios.',
      status: 'suggested',
    },
  ];
}

export async function generateDemoAssistantReply(params: {
  message: string;
  profile: UserProfile;
  history: ChatMessage[];
}): Promise<string> {
  await delay(450);

  const q = params.message.toLowerCase();
  const field = params.profile.fieldOfStudy || 'your chosen field';
  const goal = params.profile.careerGoal.trim() || `an entry-level role in ${field}`;
  const skills = params.profile.technicalSkills;
  const hours = params.profile.weeklyStudyHours || 10;

  const skillText =
    skills.length > 0
      ? `your current skills (${skills.slice(0, 4).join(', ')})`
      : 'starting from fundamentals';

  if (q.includes('30 day') || q.includes('next 30') || q.includes('plan')) {
    return `[Sample Demo Response]

Here is a practical 30-day focus plan for ${goal} at ~${hours} hours/week, building on ${skillText}:

- Week 1 (Foundations): Pick one real job posting in ${field} and run the Skill Gap Analyzer to list the top 2–3 missing skills.
- Week 2 (Core Practice): Dedicate your study blocks to hands-on exercises on your single highest-priority gap rather than watching passive tutorials.
- Week 3 (Mini-Project): Create one clean, well-documented portfolio artifact or case brief solving a realistic ${goal} problem.
- Week 4 (Packaging): Update 2–3 resume bullets based strictly on what you completed, and practice explaining your project in 3 minutes.

Note: This is a simulated demo response tailored locally to your profile inputs.`;
  }

  if (q.includes('resume') || q.includes('cv')) {
    return `[Sample Demo Response]

To strengthen your resume for ${goal} without inventing experience:

- Lead with relevant coursework, academic projects, or practicums that reflect ${field} skills.
- Start each bullet with an action verb (e.g., Analyzed, Designed, Coordinated, Audited, Built) followed by the tool/method used and the concrete output.
- Mirror exact terminology from your target job description only where it truthfully matches your experience.
- Use the Resume Assistant tab to paste your resume and a job posting for line-by-line grounded suggestions.

Note: This is a simulated demo response tailored locally to your profile inputs.`;
  }

  if (q.includes('project') || q.includes('portfolio') || q.includes('case')) {
    return `[Sample Demo Response]

For ${goal}, one strong, well-documented project beats five unfinished tutorials:

- Choose a realistic problem common in ${field} (such as analyzing a public dataset, auditing a workflow, designing an accessible user flow, or preparing a financial/policy brief).
- Build on ${skillText} so you can finish a working version within 2–3 weeks.
- Include a crisp summary explaining the problem, your steps, and what you learned.
- Visit the Project Ideas page to generate 4 tailored briefs for ${goal}.

Note: This is a simulated demo response tailored locally to your profile inputs.`;
  }

  if (q.includes('skill') || q.includes('learn first')) {
    return `[Sample Demo Response]

When preparing for ${goal} starting from ${skillText}:

- Prioritize the 2–3 foundational skills that show up repeatedly in entry-level ${field} job postings.
- Pair every concept with an immediate practical exercise so you build verifiable proof rather than passive familiarity.
- Use the Learning Roadmap page to generate a 3-stage checklist paced to your ${hours} hours/week schedule.

Note: This is a simulated demo response tailored locally to your profile inputs.`;
  }

  return `[Sample Demo Response]

Based on your ${field} profile targeting ${goal} (${hours} hrs/week available):

- Clarify your target: Compare your current skills (${skills.length > 0 ? skills.join(', ') : 'add skills in Career Discovery'}) against 2–3 real job postings in the Skill Gap Analyzer.
- Build practical proof: Focus on one tangible portfolio deliverable in the Project Ideas section.
- Prepare honestly: Keep your resume grounded in actual coursework and projects using the Resume Assistant.

Ask about your "next 30 days", "resume tips", "first skills", or "portfolio projects" for more specific demo guidance!`;
}
