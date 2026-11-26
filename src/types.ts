export type PageId =
  | 'home'
  | 'discovery'
  | 'skill-gap'
  | 'roadmap'
  | 'resume'
  | 'projects'
  | 'dashboard'
  | 'assistant';

export type FieldOfStudy =
  | 'IT'
  | 'Commerce'
  | 'Arts'
  | 'Science'
  | 'Healthcare'
  | 'Design'
  | 'Other'
  | '';

export interface UserProfile {
  name: string;
  fieldOfStudy: FieldOfStudy;
  customField?: string;
  education: string;
  technicalSkills: string[];
  softSkills: string[];
  interests: string[];
  preferredWorkAreas: string[];
  careerGoal: string;
  experienceLevel: string;
  weeklyStudyHours: number;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  suitabilityLabel: string;
  whyItSuitsYou: string;
  relevantExistingSkills: string[];
  skillsToImprove: string[];
  beginnerProjects: string[];
  nextSteps: string[];
}

export interface SkillDimension {
  dimension: string;
  currentLevel: number;
  targetLevel: number;
}

export interface SkillGapResult {
  targetRole: string;
  verifiedRequirements: string[];
  possessedSkills: string[];
  skillsToImprove: string[];
  missingSkills: string[];
  transferableSkills: string[];
  coveragePercent: number;
  dimensionBreakdown: SkillDimension[];
  strengthsExplanation: string;
  improvementExplanation: string;
  disclaimer: string;
}

export interface RoadmapChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface RoadmapStage {
  id: string;
  stageKey: 'beginner' | 'intermediate' | 'job-prep';
  title: string;
  estimatedHours: number;
  focusSummary: string;
  topics: string[];
  practicalExercises: string[];
  miniProjects: string[];
  checklist: RoadmapChecklistItem[];
}

export interface LearningRoadmapResult {
  careerGoal: string;
  weeklyHours: number;
  totalEstimatedWeeks: number;
  adaptationNote: string;
  stages: RoadmapStage[];
}

export interface ImprovedBulletPoint {
  original: string;
  improved: string;
  rationale: string;
}

export interface ResumeAnalysisResult {
  strengths: string[];
  missingRelevantSkills: string[];
  projectDescriptionSuggestions: string[];
  technicalSkillsPresentationSuggestions: string[];
  relevantKeywords: string[];
  improvedBullets: ImprovedBulletPoint[];
  groundingNote: string;
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  realWorldProblem: string;
  techStack: string[];
  aiFeatures: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Stretch';
  skillsDeveloped: string[];
  expectedOutcome: string;
  status: 'suggested' | 'bookmarked' | 'in-progress';
}

export interface PrepChecklistItem {
  id: string;
  label: string;
  category: string;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface WorkspaceState {
  profile: UserProfile;
  demoLabel: string | null;
  careerRecommendations: CareerRecommendation[];
  jobDescription: string;
  skillGapResult: SkillGapResult | null;
  roadmapResult: LearningRoadmapResult | null;
  resumeText: string;
  resumeAnalysis: ResumeAnalysisResult | null;
  projects: ProjectRecommendation[];
  prepChecklist: PrepChecklistItem[];
  chatHistory: ChatMessage[];
  lastUpdated: string;
}
