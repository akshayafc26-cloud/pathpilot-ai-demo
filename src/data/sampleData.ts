import type { FieldOfStudy, UserProfile, WorkspaceState } from '../types';

export interface FieldConfig {
  id: Exclude<FieldOfStudy, ''>;
  label: string;
  degreePlaceholder: string;
  goalPlaceholder: string;
  skillSuggestions: string[];
  interestSuggestions: string[];
  workAreaSuggestions: string[];
}

export const FIELD_CONFIGS: FieldConfig[] = [
  {
    id: 'IT',
    label: 'IT',
    degreePlaceholder: 'e.g., B.Tech Computer Science / BCA / Diploma in IT',
    goalPlaceholder: 'e.g., Data Analyst, Web Developer, Cloud Engineer',
    skillSuggestions: ['Python', 'SQL', 'HTML/CSS', 'JavaScript', 'Git', 'Excel', 'Java'],
    interestSuggestions: ['Data Analysis', 'Web Apps', 'Cloud Infrastructure', 'Cybersecurity', 'AI Tools'],
    workAreaSuggestions: ['Software Engineering', 'Data & Analytics', 'Cloud & DevOps', 'Security Operations'],
  },
  {
    id: 'Commerce',
    label: 'Commerce',
    degreePlaceholder: 'e.g., B.Com Accounting & Finance / BBA / MBA',
    goalPlaceholder: 'e.g., Financial Analyst, Audit Associate, Business Operations Analyst',
    skillSuggestions: ['Microsoft Excel', 'Financial Modeling', 'Accounting Principles', 'Tally / ERP', 'SQL Basics', 'PowerPoint'],
    interestSuggestions: ['Corporate Finance', 'Market Research', 'Auditing & Compliance', 'Business Strategy', 'E-Commerce'],
    workAreaSuggestions: ['Financial Analysis', 'Consulting & Operations', 'Accounting & Tax', 'Commercial Banking'],
  },
  {
    id: 'Arts',
    label: 'Arts',
    degreePlaceholder: 'e.g., B.A. Psychology / B.A. Economics / Mass Communication',
    goalPlaceholder: 'e.g., Content Strategist, Policy Research Associate, HR Coordinator',
    skillSuggestions: ['Research Writing', 'Editorial Editing', 'Qualitative Analysis', 'Public Speaking', 'Social Media Analytics', 'Survey Design'],
    interestSuggestions: ['Public Policy', 'Digital Media', 'Organizational Behavior', 'Journalism', 'Education'],
    workAreaSuggestions: ['Communications & Content', 'Policy & Research', 'People & HR Operations', 'Brand Storytelling'],
  },
  {
    id: 'Science',
    label: 'Science',
    degreePlaceholder: 'e.g., B.Sc. Biotechnology / B.Sc. Physics / M.Sc. Chemistry',
    goalPlaceholder: 'e.g., Research Analyst, Quality Assurance Specialist, Lab Operations Associate',
    skillSuggestions: ['Lab Documentation', 'Statistical Analysis', 'R / Python Basics', 'Excel', 'Scientific Writing', 'Quality Control'],
    interestSuggestions: ['Applied Research', 'Environmental Science', 'Biotech & Pharma', 'Data Modeling', 'Lab Automation'],
    workAreaSuggestions: ['R&D Laboratories', 'Quality Assurance', 'Environmental & Regulatory', 'Scientific Publishing'],
  },
  {
    id: 'Healthcare',
    label: 'Healthcare',
    degreePlaceholder: 'e.g., B.Sc. Nursing / B.Pharm / Public Health / Allied Health',
    goalPlaceholder: 'e.g., Clinical Research Coordinator, Health Informatics Analyst, Public Health Associate',
    skillSuggestions: ['Clinical Documentation', 'Medical Terminology', 'Patient Communication', 'EHR Systems', 'Epidemiology Basics', 'Excel'],
    interestSuggestions: ['Public Health', 'Clinical Trials', 'Hospital Operations', 'Health Informatics', 'Patient Education'],
    workAreaSuggestions: ['Clinical Research', 'Hospital Administration', 'Healthcare Analytics', 'Community Health'],
  },
  {
    id: 'Design',
    label: 'Design',
    degreePlaceholder: 'e.g., B.Des Product Design / BFA Visual Communication',
    goalPlaceholder: 'e.g., UX/UI Designer, Product Designer, Brand Visual Designer',
    skillSuggestions: ['Figma', 'Wireframing', 'Typography', 'User Research', 'Design Systems', 'Adobe Creative Suite'],
    interestSuggestions: ['Interaction Design', 'Accessibility', 'Brand Identity', 'Motion & Visuals', 'Service Design'],
    workAreaSuggestions: ['Product & UX Design', 'Creative Studio', 'Design Research', 'Digital Brand Teams'],
  },
  {
    id: 'Other',
    label: 'Other',
    degreePlaceholder: 'e.g., B.Ed., LL.B., Hospitality Management, Vocational Degree',
    goalPlaceholder: 'e.g., Program Coordinator, Operations Associate, Legal Research Assistant',
    skillSuggestions: ['Project Coordination', 'Spreadsheet Analysis', 'Written Reporting', 'Client Communication', 'Research'],
    interestSuggestions: ['Operations', 'Education & Training', 'Community Programs', 'Legal & Compliance', 'Entrepreneurship'],
    workAreaSuggestions: ['Operations & Management', 'Public Sector & NGOs', 'Education & Advisory', 'Client Services'],
  },
];

export const EMPTY_PROFILE: UserProfile = {
  name: '',
  fieldOfStudy: '',
  customField: '',
  education: '',
  technicalSkills: [],
  softSkills: [],
  interests: [],
  preferredWorkAreas: [],
  careerGoal: '',
  experienceLevel: '',
  weeklyStudyHours: 10,
};

export const EMPTY_WORKSPACE_STATE: WorkspaceState = {
  profile: EMPTY_PROFILE,
  demoLabel: null,
  careerRecommendations: [],
  jobDescription: '',
  skillGapResult: null,
  roadmapResult: null,
  resumeText: '',
  resumeAnalysis: null,
  projects: [],
  prepChecklist: [
    { id: 'prep-1', label: 'Complete onboarding profile with field, skills, and interests', category: 'Profile', completed: false },
    { id: 'prep-2', label: 'Select a target career goal in Career Discovery', category: 'Direction', completed: false },
    { id: 'prep-3', label: 'Run skill gap comparison against a real job posting', category: 'Assessment', completed: false },
    { id: 'prep-4', label: 'Complete Stage 1 learning roadmap milestones', category: 'Learning', completed: false },
    { id: 'prep-5', label: 'Review and polish resume bullets without unverified claims', category: 'Application', completed: false },
  ],
  chatHistory: [
    {
      id: 'msg-welcome',
      role: 'assistant',
      content:
        'Welcome to PathPilot AI. Complete your profile or choose your field of study so I can give tailored advice—or ask any career question below to get started.',
      timestamp: 'Ready',
    },
  ],
  lastUpdated: new Date().toISOString(),
};

export interface FictionalDemoPreset {
  id: string;
  label: string;
  shortField: Exclude<FieldOfStudy, ''>;
  summary: string;
  workspace: WorkspaceState;
}

export const FICTIONAL_DEMO_PRESETS: FictionalDemoPreset[] = [
  {
    id: 'demo-commerce',
    label: 'Commerce Fictional Demo — Financial & Business Analyst',
    shortField: 'Commerce',
    summary: 'Fictional B.Com graduate exploring entry-level Financial Analyst roles.',
    workspace: {
      demoLabel: 'Fictional Demo: Commerce Graduate (Sample Only)',
      profile: {
        name: 'Jordan Reyes (Fictional Demo)',
        fieldOfStudy: 'Commerce',
        education: 'B.Com (Accounting & Finance) — Fictional Sample',
        technicalSkills: ['Microsoft Excel', 'Financial Accounting', 'Tally Basics', 'PowerPoint', 'Business Math'],
        softSkills: ['Analytical Reasoning', 'Written Reporting', 'Stakeholder Communication', 'Attention to Detail'],
        interests: ['Corporate Finance', 'Budget Forecasting', 'Market Research', 'Business Strategy'],
        preferredWorkAreas: ['Financial Analysis', 'Consulting & Operations'],
        careerGoal: 'Financial Analyst',
        experienceLevel: 'Fresh Graduate / Entry-Level Seeker',
        weeklyStudyHours: 10,
      },
      careerRecommendations: [
        {
          id: 'financial-analyst',
          title: 'Financial Analyst',
          suitabilityLabel: 'Strong Alignment with Commerce & Accounting Core',
          whyItSuitsYou:
            'Your B.Com accounting foundation and Excel familiarity translate directly to entry-level budgeting, variance tracking, and financial reporting workflows.',
          relevantExistingSkills: ['Financial Accounting', 'Microsoft Excel', 'Analytical Reasoning'],
          skillsToImprove: ['3-Statement Financial Modeling', 'Pivot Tables & XLOOKUP', 'Power BI / Visualization'],
          beginnerProjects: [
            'Public Retail Company 3-Year Ratio & Cash-Flow Workbook',
            'Monthly Department Budget vs. Actual Variance Tracker',
          ],
          nextSteps: [
            'Practice building a linked income statement, balance sheet, and cash-flow model in Excel.',
            'Learn Power Query basics for automating recurring monthly CSV reconciliations.',
          ],
        },
        {
          id: 'business-operations-analyst',
          title: 'Business Operations Analyst',
          suitabilityLabel: 'Strong Fit for Process & Commercial Problem Solving',
          whyItSuitsYou:
            'Combines commercial awareness, spreadsheet analysis, and clear reporting to improve revenue, inventory, and team productivity metrics.',
          relevantExistingSkills: ['Microsoft Excel', 'PowerPoint', 'Stakeholder Communication'],
          skillsToImprove: ['SQL Querying Basics', 'KPI Dashboarding', 'Process Mapping'],
          beginnerProjects: [
            'Supply Chain Lead-Time & Order Fulfillment Bottleneck Brief',
          ],
          nextSteps: [
            'Learn introductory SQL SELECT, GROUP BY, and JOINs to pull operational reports.',
          ],
        },
        {
          id: 'audit-associate',
          title: 'Audit & Compliance Associate',
          suitabilityLabel: 'Direct Academic Match with Accounting Principles',
          whyItSuitsYou:
            'Attention to detail and accounting literacy align closely with internal controls testing and financial statement verification.',
          relevantExistingSkills: ['Financial Accounting', 'Tally Basics', 'Attention to Detail'],
          skillsToImprove: ['Audit Sampling Methods', 'Regulatory Standards Overview', 'Workpaper Documentation'],
          beginnerProjects: [
            'Sample Expense Reimbursement Control Audit Checklist',
          ],
          nextSteps: [
            'Review standard audit documentation workflows and reconciliation best practices.',
          ],
        },
      ],
      jobDescription: `Junior Financial Analyst (Fictional Sample JD)

Responsibilities:
- Prepare monthly budget-vs-actual variance reports and executive summaries in Microsoft Excel and PowerPoint.
- Build and maintain 3-statement financial models and cash-flow forecasts.
- Analyze revenue, margin, and operating expense trends using pivot tables, XLOOKUP, and Power BI.
- Support cross-functional teams with clear written financial briefs.

Requirements:
- Bachelor's degree in Commerce, Finance, Economics, or related field.
- Intermediate Microsoft Excel proficiency (pivot tables, lookup formulas, basic macros/Power Query).
- Solid grasp of financial statements and accounting fundamentals.
- Strong attention to detail and written communication skills.`,
      skillGapResult: {
        targetRole: 'Junior Financial Analyst (Fictional Sample JD)',
        verifiedRequirements: [
          'Monthly budget-vs-actual variance reporting in Excel & PowerPoint',
          '3-statement financial modeling & cash-flow forecasting',
          'Pivot tables, XLOOKUP, and Power BI trend analysis',
          'Commerce/Finance degree & accounting fundamentals',
          'Written financial briefing & attention to detail',
        ],
        possessedSkills: ['Financial Accounting', 'Microsoft Excel', 'PowerPoint', 'Attention to Detail'],
        skillsToImprove: ['Advanced Excel (XLOOKUP, Power Query, Pivot Tables)', '3-Statement Financial Modeling'],
        missingSkills: ['Power BI Dashboarding', 'Cash-Flow Forecasting Case Sample'],
        transferableSkills: ['Tally ERP familiarity', 'Written Reporting'],
        coveragePercent: 58,
        dimensionBreakdown: [
          { dimension: 'Accounting Core', currentLevel: 76, targetLevel: 85 },
          { dimension: 'Excel Modeling', currentLevel: 52, targetLevel: 85 },
          { dimension: 'BI Visualization', currentLevel: 20, targetLevel: 75 },
          { dimension: 'Forecasting', currentLevel: 35, targetLevel: 75 },
          { dimension: 'Reporting & Briefs', currentLevel: 72, targetLevel: 85 },
        ],
        strengthsExplanation:
          'Strong grounding in accounting principles, spreadsheet familiarity, and presentation skills.',
        improvementExplanation:
          'Focus next on linked 3-statement modeling in Excel and building one visual variance dashboard in Power BI.',
        disclaimer:
          'Clearly labelled fictional demo data for demonstration only. Does not guarantee job offers or interviews.',
      },
      roadmapResult: {
        careerGoal: 'Financial Analyst',
        weeklyHours: 10,
        totalEstimatedWeeks: 8,
        adaptationNote:
          'Fictional demo roadmap tailored for a Commerce graduate building on existing accounting and Excel basics.',
        stages: [
          {
            id: 'comm-1',
            stageKey: 'beginner',
            title: 'Stage 1: Excel Mastery & Variance Analysis',
            estimatedHours: 25,
            focusSummary: 'Move from basic spreadsheets to dynamic formulas, pivot tables, and clean variance templates.',
            topics: ['XLOOKUP, INDEX-MATCH, SUMIFS', 'Pivot Tables & Slicers', 'Budget vs. Actual Variance Formulas'],
            practicalExercises: ['Build a 12-month expense variance tracker with dynamic conditional highlights.'],
            miniProjects: ['Simulated Retail Store Monthly P&L Summary Workbook'],
            checklist: [
              { id: 'c1', label: 'Master SUMIFS, XLOOKUP, and Pivot Tables', completed: true },
              { id: 'c2', label: 'Create a variance report template', completed: false },
            ],
          },
          {
            id: 'comm-2',
            stageKey: 'intermediate',
            title: 'Stage 2: 3-Statement Modeling & Power BI',
            estimatedHours: 30,
            focusSummary: 'Connect Income Statement, Balance Sheet, and Cash Flow models and visualize KPIs.',
            topics: ['3-Statement Linkage', 'Working Capital Assumptions', 'Power BI Financial Dashboards'],
            practicalExercises: ['Model a public company using 3 years of annual report figures.'],
            miniProjects: ['Interactive Margin & Cash-Flow Power BI Report'],
            checklist: [
              { id: 'c3', label: 'Build a balanced 3-statement model', completed: false },
              { id: 'c4', label: 'Publish a Power BI executive overview', completed: false },
            ],
          },
          {
            id: 'comm-3',
            stageKey: 'job-prep',
            title: 'Stage 3: Case Briefs & Interview Readiness',
            estimatedHours: 25,
            focusSummary: 'Package financial case studies and practice concise commercial storytelling.',
            topics: ['Executive Memo Writing', 'Financial Ratio Interpretation', 'Case Interview Drills'],
            practicalExercises: ['Write a 1-page investment/margin memo explaining key drivers.'],
            miniProjects: ['Complete Financial Analyst Portfolio Deck (PDF)'],
            checklist: [
              { id: 'c5', label: 'Document 2 portfolio models with summary memos', completed: false },
            ],
          },
        ],
      },
      resumeText: `JORDAN REYES (FICTIONAL DEMO)
B.Com Accounting & Finance Graduate

EDUCATION
Bachelor of Commerce (Accounting & Finance) — Fictional University
Coursework: Financial Accounting, Corporate Finance, Cost Accounting, Business Statistics

SKILLS
Microsoft Excel, Tally Basics, PowerPoint, Financial Statement Analysis, Written Reporting

ACADEMIC PROJECTS
Campus Cooperative Store Ledger Review
- Reviewed monthly inventory and sales sheets in Excel to categorize operating costs.
- Presented a summary slide deck to faculty advisors.`,
      resumeAnalysis: {
        strengths: [
          'Clear commerce degree and relevant accounting coursework.',
          'Includes practical spreadsheet review experience.',
        ],
        missingRelevantSkills: ['3-Statement Financial Modeling', 'Power BI', 'XLOOKUP / Pivot Tables'],
        projectDescriptionSuggestions: [
          'Specify which financial ratios or cost categories you analyzed in your campus project without inventing figures.',
        ],
        technicalSkillsPresentationSuggestions: [
          'Group skills into Spreadsheet & BI Tools, Finance & Accounting, and Reporting.',
        ],
        relevantKeywords: ['Variance Analysis', 'Pivot Tables', 'Financial Modeling', 'Power BI', 'Forecasting'],
        improvedBullets: [
          {
            original: 'Reviewed monthly inventory and sales sheets in Excel to categorize operating costs.',
            improved:
              'Analyzed monthly inventory and sales spreadsheets in Microsoft Excel to classify operating expenses and summarize cost categories for faculty review.',
            rationale: 'Highlights structured financial classification using only verified demo facts.',
          },
        ],
        groundingNote: 'Fictional demo output grounded strictly in the fictional sample resume.',
      },
      projects: [
        {
          id: 'demo-c-1',
          title: 'Public Company 3-Year Financial Ratio & Margin Workbook',
          realWorldProblem: 'Stakeholders need clear comparisons of profitability, liquidity, and working-capital trends across competitors.',
          techStack: ['Microsoft Excel', 'Annual Reports (Public PDF)', 'PowerPoint'],
          aiFeatures: 'Use AI to summarize management discussion notes alongside your verified spreadsheet calculations.',
          difficulty: 'Beginner',
          skillsDeveloped: ['Ratio Analysis', 'Clean Spreadsheet Formatting', 'Executive Summarization'],
          expectedOutcome: 'Shareable Excel workbook plus a 4-slide financial brief.',
          status: 'bookmarked',
        },
        {
          id: 'demo-c-2',
          title: 'Department Budget vs. Actual Variance Dashboard',
          realWorldProblem: 'Department leads often spot overspending weeks late when reviewing static tabular spreadsheets.',
          techStack: ['Excel Power Query', 'Power BI'],
          aiFeatures: 'Automated narrative callouts summarizing the top 3 variance drivers each month.',
          difficulty: 'Intermediate',
          skillsDeveloped: ['Variance Modeling', 'Power BI Visuals', 'Data Hygiene'],
          expectedOutcome: 'Interactive Power BI dashboard ready for portfolio screenshots.',
          status: 'suggested',
        },
      ],
      prepChecklist: [
        { id: 'prep-1', label: 'Review fictional demo profile & goals', category: 'Profile', completed: true },
        { id: 'prep-2', label: 'Explore Commerce career suggestions', category: 'Direction', completed: true },
        { id: 'prep-3', label: 'Complete Stage 1 Excel modeling tasks', category: 'Learning', completed: false },
      ],
      chatHistory: [
        {
          id: 'msg-demo',
          role: 'assistant',
          content:
            'Fictional Demo loaded (Commerce — Financial Analyst). Notice how all recommendations adapt to accounting and commercial skills. You can replace this anytime with your own profile or ask a live question below.',
          timestamp: 'Demo',
        },
      ],
      lastUpdated: new Date().toISOString(),
    },
  },
  {
    id: 'demo-it',
    label: 'IT Fictional Demo — Data Analyst',
    shortField: 'IT',
    summary: 'Fictional IT graduate with Python, HTML/CSS, and SQL basics exploring Data Analyst roles.',
    workspace: {
      demoLabel: 'Fictional Demo: IT Student (Sample Only)',
      profile: {
        name: 'Samir Patel (Fictional Demo)',
        fieldOfStudy: 'IT',
        education: 'B.Sc. Information Technology — Fictional Sample',
        technicalSkills: ['Python (Beginner)', 'SQL (Beginner)', 'HTML', 'CSS', 'Git'],
        softSkills: ['Analytical Thinking', 'Problem Solving', 'Written Communication'],
        interests: ['Data Analysis', 'Visual Storytelling', 'Automating Reports'],
        preferredWorkAreas: ['Data & Analytics', 'Software Engineering'],
        careerGoal: 'Data Analyst',
        experienceLevel: 'Final Year Student / Internship Seeker',
        weeklyStudyHours: 12,
      },
      careerRecommendations: [
        {
          id: 'data-analyst',
          title: 'Data Analyst',
          suitabilityLabel: 'Strong Alignment with SQL & Python Foundations',
          whyItSuitsYou:
            'Beginner Python and SQL combined with analytical problem-solving make entry-level product or business analytics an approachable first step.',
          relevantExistingSkills: ['Python (Beginner)', 'SQL (Beginner)', 'Analytical Thinking'],
          skillsToImprove: ['SQL JOINs & Window Functions', 'pandas Data Cleaning', 'Power BI / Tableau'],
          beginnerProjects: ['Public Transit Delay Analysis Notebook', 'E-Commerce Order Retention Dashboard'],
          nextSteps: ['Complete 20 multi-table SQL query exercises.', 'Build one visual dashboard with written insights.'],
        },
        {
          id: 'web-developer',
          title: 'Web Developer',
          suitabilityLabel: 'Direct Match with HTML, CSS & Git',
          whyItSuitsYou:
            'Existing HTML, CSS, and version control skills form the foundation for front-end or full-stack junior web development.',
          relevantExistingSkills: ['HTML', 'CSS', 'Git'],
          skillsToImprove: ['JavaScript / TypeScript', 'Responsive Layouts', 'REST APIs'],
          beginnerProjects: ['Accessible Event Schedule Web App'],
          nextSteps: ['Build an interactive JavaScript project fetching public JSON data.'],
        },
      ],
      jobDescription: `Junior Data Analyst (Fictional Sample JD)

Responsibilities:
- Write SQL queries (JOINs, CTEs, aggregations) to extract product and customer metrics.
- Clean and summarize datasets using Python (pandas) or Excel.
- Build recurring visual dashboards in Tableau, Power BI, or Looker Studio.
- Communicate findings clearly in short written briefs.

Requirements:
- Degree in IT, Computer Science, Statistics, or quantitative discipline.
- Foundational SQL and Python knowledge.
- Clear written communication and attention to data accuracy.`,
      skillGapResult: {
        targetRole: 'Junior Data Analyst (Fictional Sample JD)',
        verifiedRequirements: [
          'SQL querying (JOINs, CTEs, aggregations)',
          'Python data cleaning (pandas) or Excel',
          'BI Dashboarding (Tableau, Power BI, Looker Studio)',
          'Written insight communication',
        ],
        possessedSkills: ['SQL (Beginner)', 'Python (Beginner)', 'Written Communication'],
        skillsToImprove: ['SQL JOINs & CTEs', 'Python pandas workflows'],
        missingSkills: ['BI Dashboarding Tool (Power BI / Tableau)'],
        transferableSkills: ['HTML/CSS visual clarity', 'Git version control'],
        coveragePercent: 54,
        dimensionBreakdown: [
          { dimension: 'SQL Querying', currentLevel: 45, targetLevel: 85 },
          { dimension: 'Python Data', currentLevel: 40, targetLevel: 80 },
          { dimension: 'BI Dashboards', currentLevel: 20, targetLevel: 80 },
          { dimension: 'Communication', currentLevel: 78, targetLevel: 85 },
        ],
        strengthsExplanation: 'Solid coding fundamentals and strong written clarity.',
        improvementExplanation: 'Deepen SQL joins, practice pandas data cleaning, and ship one BI dashboard.',
        disclaimer: 'Clearly labelled fictional demo data for demonstration only.',
      },
      roadmapResult: {
        careerGoal: 'Data Analyst',
        weeklyHours: 12,
        totalEstimatedWeeks: 8,
        adaptationNote: 'Fictional demo roadmap building directly on beginner Python and SQL.',
        stages: [
          {
            id: 'it-1',
            stageKey: 'beginner',
            title: 'Stage 1: Intermediate SQL & Spreadsheets',
            estimatedHours: 32,
            focusSummary: 'Move from basic SELECT queries to multi-table JOINs, CTEs, and aggregation checks.',
            topics: ['INNER/LEFT JOINs', 'GROUP BY & HAVING', 'Common Table Expressions (CTEs)'],
            practicalExercises: ['Solve 15 retail database aggregation queries.'],
            miniProjects: ['Relational Campus Library Query Report'],
            checklist: [
              { id: 'it-c1', label: 'Complete 15 SQL JOIN exercises', completed: true },
              { id: 'it-c2', label: 'Practice CTEs and window functions', completed: false },
            ],
          },
          {
            id: 'it-2',
            stageKey: 'intermediate',
            title: 'Stage 2: Python pandas & BI Visuals',
            estimatedHours: 36,
            focusSummary: 'Clean raw CSV datasets and publish interactive dashboards.',
            topics: ['pandas DataFrames', 'Exploratory Data Analysis', 'Power BI / Tableau Public'],
            practicalExercises: ['Clean a 20,000-row public CSV and document assumptions.'],
            miniProjects: ['Public Dataset Dashboard + 1-Page Executive Brief'],
            checklist: [{ id: 'it-c3', label: 'Publish first interactive dashboard', completed: false }],
          },
          {
            id: 'it-3',
            stageKey: 'job-prep',
            title: 'Stage 3: Portfolio & Case Prep',
            estimatedHours: 28,
            focusSummary: 'Polish GitHub READMEs and practice explaining metric trade-offs.',
            topics: ['GitHub Documentation', 'Metric Case Walkthroughs'],
            practicalExercises: ['Record a 3-minute walkthrough of your main project.'],
            miniProjects: ['End-to-End Capstone Repository'],
            checklist: [{ id: 'it-c4', label: 'Polish top 2 GitHub READMEs', completed: false }],
          },
        ],
      },
      resumeText: `SAMIR PATEL (FICTIONAL DEMO)
B.Sc. Information Technology Candidate

EDUCATION
Bachelor of Science in Information Technology — Fictional Institute

SKILLS
Python (Beginner), SQL (Beginner), HTML, CSS, Git

ACADEMIC PROJECTS
Course Attendance Log App (Python, SQLite, HTML/CSS)
- Built a simple form and database table to record class attendance.`,
      resumeAnalysis: {
        strengths: ['Clear IT coursework and hands-on SQLite + Python project.'],
        missingRelevantSkills: ['pandas', 'SQL JOINs', 'Power BI / Tableau'],
        projectDescriptionSuggestions: ['Describe the relational schema and query checks performed without fabricating metrics.'],
        technicalSkillsPresentationSuggestions: ['Group tools by Querying, Programming, and Web Basics.'],
        relevantKeywords: ['SQL', 'Python', 'Data Cleaning', 'Dashboards', 'KPIs'],
        improvedBullets: [
          {
            original: 'Built a simple form and database table to record class attendance.',
            improved:
              'Built an attendance logging module using Python and SQLite, structuring relational tables to store and query student attendance records.',
            rationale: 'Highlights structured data storage using only stated facts.',
          },
        ],
        groundingNote: 'Fictional demo output grounded strictly in the fictional sample resume.',
      },
      projects: [
        {
          id: 'demo-it-1',
          title: 'Public Transit Delay & Route Reliability Explorer',
          realWorldProblem: 'Commuters and planners need clear visibility into peak-hour route delays.',
          techStack: ['SQL', 'Python (pandas)', 'Tableau Public'],
          aiFeatures: 'Optional plain-English summary of weekly route anomalies.',
          difficulty: 'Beginner',
          skillsDeveloped: ['SQL Aggregations', 'Data Cleaning', 'Dashboard Layout'],
          expectedOutcome: 'Documented notebook and interactive dashboard.',
          status: 'bookmarked',
        },
      ],
      prepChecklist: [
        { id: 'prep-1', label: 'Review fictional IT demo profile', category: 'Profile', completed: true },
        { id: 'prep-2', label: 'Practice SQL JOINs & CTEs', category: 'Learning', completed: false },
      ],
      chatHistory: [
        {
          id: 'msg-demo-it',
          role: 'assistant',
          content:
            'Fictional Demo loaded (IT — Data Analyst). Switch to your own profile anytime on Career Discovery, or ask a question below.',
          timestamp: 'Demo',
        },
      ],
      lastUpdated: new Date().toISOString(),
    },
  },
  {
    id: 'demo-healthcare',
    label: 'Healthcare Fictional Demo — Clinical & Health Informatics',
    shortField: 'Healthcare',
    summary: 'Fictional Healthcare graduate exploring Health Informatics and Clinical Research roles.',
    workspace: {
      demoLabel: 'Fictional Demo: Healthcare Graduate (Sample Only)',
      profile: {
        name: 'Maya Lin (Fictional Demo)',
        fieldOfStudy: 'Healthcare',
        education: 'B.Sc. Public Health & Allied Sciences — Fictional Sample',
        technicalSkills: ['Clinical Documentation', 'Medical Terminology', 'Microsoft Excel', 'Survey Data Entry', 'EHR Basics'],
        softSkills: ['Patient Empathy', 'Regulatory Diligence', 'Cross-Team Coordination', 'Clear Documentation'],
        interests: ['Public Health', 'Clinical Trials', 'Healthcare Quality Improvement', 'Health Informatics'],
        preferredWorkAreas: ['Clinical Research', 'Healthcare Analytics'],
        careerGoal: 'Clinical Research Coordinator',
        experienceLevel: 'Fresh Graduate / Entry-Level Seeker',
        weeklyStudyHours: 10,
      },
      careerRecommendations: [
        {
          id: 'clinical-research-coordinator',
          title: 'Clinical Research Coordinator',
          suitabilityLabel: 'Strong Alignment with Clinical Documentation & Diligence',
          whyItSuitsYou:
            'Public health training, medical terminology, and meticulous documentation directly prepare you for coordinating trial protocols and participant records.',
          relevantExistingSkills: ['Clinical Documentation', 'Medical Terminology', 'Regulatory Diligence'],
          skillsToImprove: ['Good Clinical Practice (GCP) Guidelines', 'EDC Systems', 'Protocol Deviation Tracking'],
          beginnerProjects: ['Mock Clinical Trial Intake & Consent Audit Checklist'],
          nextSteps: ['Study ICH-GCP fundamentals and clinical trial documentation standards.'],
        },
        {
          id: 'health-informatics-analyst',
          title: 'Health Informatics Associate',
          suitabilityLabel: 'Bridge Between Clinical Context & Data Quality',
          whyItSuitsYou:
            'EHR familiarity plus Excel skills position you to help clinics validate patient intake quality and operational metrics.',
          relevantExistingSkills: ['EHR Basics', 'Microsoft Excel', 'Medical Terminology'],
          skillsToImprove: ['Healthcare Data Privacy Basics', 'SQL Fundamentals', 'Quality Metric Dashboards'],
          beginnerProjects: ['Clinic Wait-Time & Appointment No-Show Summary Workbook'],
          nextSteps: ['Practice summarizing de-identified public health datasets in Excel.'],
        },
      ],
      jobDescription: `Junior Clinical Research Coordinator (Fictional Sample JD)

Responsibilities:
- Maintain accurate participant screening logs, consent checklists, and case report documentation.
- Coordinate appointment schedules with nursing and laboratory teams.
- Follow Good Clinical Practice (GCP) guidelines and data privacy protocols.
- Track enrollment milestones in Excel and Electronic Data Capture (EDC) tools.

Requirements:
- Bachelor's degree in Healthcare, Life Sciences, Nursing, or Public Health.
- Familiarity with medical terminology and clinical documentation.
- High attention to detail and empathetic communication.`,
      skillGapResult: {
        targetRole: 'Junior Clinical Research Coordinator (Fictional Sample JD)',
        verifiedRequirements: [
          'Screening logs & case report documentation',
          'Good Clinical Practice (GCP) & privacy compliance',
          'Excel & Electronic Data Capture (EDC) tracking',
          'Cross-team schedule coordination',
        ],
        possessedSkills: ['Clinical Documentation', 'Medical Terminology', 'Microsoft Excel', 'Cross-Team Coordination'],
        skillsToImprove: ['Good Clinical Practice (GCP) protocols', 'EDC workflow familiarity'],
        missingSkills: ['Formal GCP Orientation Certificate / Study'],
        transferableSkills: ['Survey Data Entry', 'Patient Empathy'],
        coveragePercent: 65,
        dimensionBreakdown: [
          { dimension: 'Clinical Docs', currentLevel: 75, targetLevel: 85 },
          { dimension: 'Regulatory / GCP', currentLevel: 35, targetLevel: 85 },
          { dimension: 'Data Tracking', currentLevel: 60, targetLevel: 80 },
          { dimension: 'Coordination', currentLevel: 80, targetLevel: 85 },
        ],
        strengthsExplanation: 'Strong healthcare vocabulary, documentation habits, and team coordination.',
        improvementExplanation: 'Focus next on GCP protocol compliance and EDC data-entry workflow literacy.',
        disclaimer: 'Clearly labelled fictional demo data for demonstration only.',
      },
      roadmapResult: {
        careerGoal: 'Clinical Research Coordinator',
        weeklyHours: 10,
        totalEstimatedWeeks: 6,
        adaptationNote: 'Fictional demo roadmap designed for a Healthcare graduate transitioning to clinical research operations.',
        stages: [
          {
            id: 'hc-1',
            stageKey: 'beginner',
            title: 'Stage 1: GCP Standards & Clinical Logs',
            estimatedHours: 20,
            focusSummary: 'Learn Good Clinical Practice, informed consent documentation, and privacy standards.',
            topics: ['ICH-GCP Principles', 'Informed Consent Workflows', 'De-Identification Basics'],
            practicalExercises: ['Audit a sample trial checklist for missing consent signatures.'],
            miniProjects: ['Trial Intake Compliance SOP Guide'],
            checklist: [{ id: 'hc-c1', label: 'Study core ICH-GCP principles', completed: false }],
          },
          {
            id: 'hc-2',
            stageKey: 'intermediate',
            title: 'Stage 2: EDC Tracking & Protocol Metrics',
            estimatedHours: 22,
            focusSummary: 'Track enrollment funnels and query resolution in spreadsheets.',
            topics: ['EDC Query Management', 'Screening Log Metrics in Excel'],
            practicalExercises: ['Build a mock recruitment funnel tracker in Excel.'],
            miniProjects: ['Simulated Multi-Site Enrollment Tracker'],
            checklist: [{ id: 'hc-c2', label: 'Build mock enrollment tracker', completed: false }],
          },
          {
            id: 'hc-3',
            stageKey: 'job-prep',
            title: 'Stage 3: Scenario Interviews & Resume Alignment',
            estimatedHours: 18,
            focusSummary: 'Prepare structured responses on compliance, empathy, and multi-team scheduling.',
            topics: ['Protocol Deviation Scenarios', 'Cross-Department Communication'],
            practicalExercises: ['Practice 5 behavioral scenarios around documentation accuracy.'],
            miniProjects: ['Clinical Coordinator Readiness Portfolio'],
            checklist: [{ id: 'hc-c3', label: 'Complete 5 scenario drills', completed: false }],
          },
        ],
      },
      resumeText: `MAYA LIN (FICTIONAL DEMO)
B.Sc. Public Health Graduate

EDUCATION
Bachelor of Science in Public Health — Fictional College

SKILLS
Clinical Documentation, Medical Terminology, Microsoft Excel, EHR Basics, Patient Communication

ACADEMIC EXPERIENCE
Community Health Survey Practicum
- Assisted faculty team in organizing anonymized community wellness survey responses in Excel.`,
      resumeAnalysis: {
        strengths: ['Relevant public health degree and real survey organization coursework.'],
        missingRelevantSkills: ['Good Clinical Practice (GCP)', 'Electronic Data Capture (EDC)'],
        projectDescriptionSuggestions: ['Clarify how data accuracy and respondent confidentiality were maintained during the practicum.'],
        technicalSkillsPresentationSuggestions: ['Highlight Clinical & Compliance skills first before general office software.'],
        relevantKeywords: ['GCP', 'Screening Logs', 'EDC', 'Medical Terminology', 'Documentation'],
        improvedBullets: [
          {
            original: 'Assisted faculty team in organizing anonymized community wellness survey responses in Excel.',
            improved:
              'Organized and verified anonymized community wellness survey records in Microsoft Excel in support of faculty public health practicum reviews.',
            rationale: 'Emphasizes data verification and privacy discipline using only stated demo facts.',
          },
        ],
        groundingNote: 'Fictional demo output grounded strictly in the fictional sample resume.',
      },
      projects: [
        {
          id: 'demo-hc-1',
          title: 'De-Identified Community Clinic Wait-Time & Scheduling Audit',
          realWorldProblem: 'Outpatient clinics experience scheduling bottlenecks during peak hours.',
          techStack: ['Microsoft Excel', 'De-Identified Public Health Datasets'],
          aiFeatures: 'Draft plain-language patient scheduling recommendations from aggregated bottlenecks.',
          difficulty: 'Beginner',
          skillsDeveloped: ['Operational Triage', 'Spreadsheet Summarization', 'Healthcare Reporting'],
          expectedOutcome: 'Clean analytical memo and bottleneck summary chart.',
          status: 'bookmarked',
        },
      ],
      prepChecklist: [
        { id: 'prep-1', label: 'Review fictional Healthcare demo profile', category: 'Profile', completed: true },
      ],
      chatHistory: [
        {
          id: 'msg-demo-hc',
          role: 'assistant',
          content:
            'Fictional Demo loaded (Healthcare — Clinical Research Coordinator). Update the profile with your own background anytime or ask a question below.',
          timestamp: 'Demo',
        },
      ],
      lastUpdated: new Date().toISOString(),
    },
  },
  {
    id: 'demo-design',
    label: 'Design Fictional Demo — UX/UI & Product Designer',
    shortField: 'Design',
    summary: 'Fictional Design graduate exploring entry-level UX/UI Designer roles.',
    workspace: {
      demoLabel: 'Fictional Demo: Design Student (Sample Only)',
      profile: {
        name: 'Elena Brooks (Fictional Demo)',
        fieldOfStudy: 'Design',
        education: 'B.Des Visual & Interaction Design — Fictional Sample',
        technicalSkills: ['Figma', 'Wireframing', 'Typography', 'Color Systems', 'Usability Testing Basics'],
        softSkills: ['Visual Storytelling', 'User Empathy', 'Design Critique', 'Presentation'],
        interests: ['Interaction Design', 'Accessibility', 'Design Systems', 'Mobile Flows'],
        preferredWorkAreas: ['Product & UX Design', 'Design Research'],
        careerGoal: 'UX/UI Designer',
        experienceLevel: 'Fresh Graduate / Entry-Level Seeker',
        weeklyStudyHours: 12,
      },
      careerRecommendations: [
        {
          id: 'ux-ui-designer',
          title: 'UX/UI Designer',
          suitabilityLabel: 'Direct Match with Figma, Wireframing & Usability Testing',
          whyItSuitsYou:
            'Strong visual hierarchy paired with foundational wireframing and user empathy maps cleanly to product design teams.',
          relevantExistingSkills: ['Figma', 'Wireframing', 'Typography', 'Usability Testing Basics'],
          skillsToImprove: ['Component Tokens & Auto-Layout', 'WCAG Accessibility Audits', 'Case Study Storytelling'],
          beginnerProjects: ['Accessible Student Transit Companion Mobile Flow'],
          nextSteps: ['Structure 2 end-to-end UX case studies showing problem, iterations, and usability findings.'],
        },
      ],
      jobDescription: `Junior UX/UI Designer (Fictional Sample JD)

Responsibilities:
- Design clear wireframes, responsive UI screens, and interactive prototypes in Figma.
- Participate in user interviews and synthesize usability findings into design updates.
- Apply WCAG contrast and accessibility standards across reusable components.

Requirements:
- Degree or portfolio in Interaction Design, Visual Communication, or related discipline.
- Hands-on proficiency in Figma and visual hierarchy fundamentals.`,
      skillGapResult: {
        targetRole: 'Junior UX/UI Designer (Fictional Sample JD)',
        verifiedRequirements: [
          'Wireframes & interactive Figma prototypes',
          'User interviews & usability synthesis',
          'WCAG accessibility & component systems',
        ],
        possessedSkills: ['Figma', 'Wireframing', 'Typography', 'Usability Testing Basics'],
        skillsToImprove: ['Interactive prototyping & Figma component variants', 'WCAG accessibility checks'],
        missingSkills: ['Structured multi-screen case study portfolio'],
        transferableSkills: ['Visual Storytelling', 'Design Critique'],
        coveragePercent: 64,
        dimensionBreakdown: [
          { dimension: 'Figma & UI', currentLevel: 72, targetLevel: 85 },
          { dimension: 'UX Research', currentLevel: 55, targetLevel: 80 },
          { dimension: 'Accessibility', currentLevel: 40, targetLevel: 80 },
          { dimension: 'Storytelling', currentLevel: 78, targetLevel: 85 },
        ],
        strengthsExplanation: 'Solid Figma foundation, visual typography sense, and critique communication.',
        improvementExplanation: 'Strengthen WCAG accessibility documentation and interactive component libraries.',
        disclaimer: 'Clearly labelled fictional demo data for demonstration only.',
      },
      roadmapResult: {
        careerGoal: 'UX/UI Designer',
        weeklyHours: 12,
        totalEstimatedWeeks: 6,
        adaptationNote: 'Fictional demo roadmap tailored for a Design graduate sharpening UX case studies.',
        stages: [
          {
            id: 'des-1',
            stageKey: 'beginner',
            title: 'Stage 1: Accessibility & Component Systems',
            estimatedHours: 24,
            focusSummary: 'Upgrade static screens into accessible, auto-layout Figma component libraries.',
            topics: ['Figma Auto-Layout & Variants', 'WCAG AA Contrast & Focus States'],
            practicalExercises: ['Audit and fix contrast & spacing on an existing student project.'],
            miniProjects: ['Accessible Form & Navigation Component Kit'],
            checklist: [{ id: 'd-c1', label: 'Build a reusable Figma component kit', completed: false }],
          },
          {
            id: 'des-2',
            stageKey: 'intermediate',
            title: 'Stage 2: End-to-End UX Case Study',
            estimatedHours: 30,
            focusSummary: 'Conduct 4–5 peer usability tests and document before/after improvements.',
            topics: ['Usability Test Script Design', 'Problem-to-Prototype Framing'],
            practicalExercises: ['Run 4 moderated task tests on a clickable prototype.'],
            miniProjects: ['Complete Mobile App Redesign Case Study'],
            checklist: [{ id: 'd-c2', label: 'Synthesize 4 usability test sessions', completed: false }],
          },
          {
            id: 'des-3',
            stageKey: 'job-prep',
            title: 'Stage 3: Portfolio Walkthroughs',
            estimatedHours: 18,
            focusSummary: 'Practice concise 5-minute case study critiques for hiring panels.',
            topics: ['Portfolio Presentation Structure', 'Trade-Off Articulation'],
            practicalExercises: ['Deliver a timed 5-minute walkthrough of your top project.'],
            miniProjects: ['Live Portfolio Deck'],
            checklist: [{ id: 'd-c3', label: 'Finalize 2 documented case studies', completed: false }],
          },
        ],
      },
      resumeText: `ELENA BROOKS (FICTIONAL DEMO)
B.Des Visual & Interaction Design Graduate

EDUCATION
Bachelor of Design — Fictional Arts Institute

SKILLS
Figma, Wireframing, Typography, Color Systems, Usability Testing

ACADEMIC PROJECTS
Campus Library Wayfinding Redesign
- Created wireframes and high-contrast signage layouts in Figma for student feedback.`,
      resumeAnalysis: {
        strengths: ['Focused design degree and relevant Figma prototyping work.'],
        missingRelevantSkills: ['WCAG Accessibility', 'Design Tokens / Variants', 'Usability Metrics'],
        projectDescriptionSuggestions: ['Explain what usability friction students faced before your redesign.'],
        technicalSkillsPresentationSuggestions: ['Separate UX Research & Accessibility from Visual & Prototyping Tools.'],
        relevantKeywords: ['Figma', 'Wireframing', 'Usability Testing', 'WCAG', 'Prototyping'],
        improvedBullets: [
          {
            original: 'Created wireframes and high-contrast signage layouts in Figma for student feedback.',
            improved:
              'Designed wireframes and high-contrast wayfinding prototypes in Figma to gather structured student usability feedback.',
            rationale: 'Highlights user-centered iteration using only stated facts.',
          },
        ],
        groundingNote: 'Fictional demo output grounded strictly in the fictional sample resume.',
      },
      projects: [
        {
          id: 'demo-d-1',
          title: 'Accessible University Course Registration Flow',
          realWorldProblem: 'Students struggle with cluttered course-selection tables and unclear prerequisite errors.',
          techStack: ['Figma', 'WCAG Contrast Checker', 'Usability Script'],
          aiFeatures: 'Concept exploration: AI conflict-checker alert microcopy tested with users.',
          difficulty: 'Intermediate',
          skillsDeveloped: ['Information Architecture', 'Accessibility', 'Prototyping'],
          expectedOutcome: 'Interactive prototype plus documented before/after UX case study.',
          status: 'bookmarked',
        },
      ],
      prepChecklist: [
        { id: 'prep-1', label: 'Review fictional Design demo profile', category: 'Profile', completed: true },
      ],
      chatHistory: [
        {
          id: 'msg-demo-des',
          role: 'assistant',
          content:
            'Fictional Demo loaded (Design — UX/UI Designer). Customize your own profile anytime or ask a career question below.',
          timestamp: 'Demo',
        },
      ],
      lastUpdated: new Date().toISOString(),
    },
  },
];
