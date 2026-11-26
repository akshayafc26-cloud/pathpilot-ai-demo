import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckSquare,
  Compass,
  Edit3,
  Loader2,
  RefreshCw,
  Square,
  User,
  X,
} from 'lucide-react';
import type { FieldOfStudy, PageId, UserProfile, WorkspaceState } from '../types';
import {
  discoverDemoCareers,
  generateDemoProjects,
  generateDemoRoadmap,
} from '../lib/demoEngine';
import { FIELD_CONFIGS, FICTIONAL_DEMO_PRESETS } from '../data/sampleData';
import { SkillTagInput } from '../components/SkillTagInput';
import { SkillGapChart } from '../components/SkillGapChart';
import { ErrorBanner, ResponsibleAiBanner } from '../components/StatusFeedback';

interface DashboardPageProps {
  workspace: WorkspaceState;
  onUpdateProfile: (next: UserProfile) => void;
  onTogglePrepItem: (id: string) => void;
  onBulkUpdateWorkspace: (patch: Partial<WorkspaceState>) => void;
  onLoadDemoPreset: (presetId: string) => void;
  onNavigate: (page: PageId) => void;
}

export function DashboardPage({
  workspace,
  onUpdateProfile,
  onTogglePrepItem,
  onBulkUpdateWorkspace,
  onLoadDemoPreset,
  onNavigate,
}: DashboardPageProps) {
  const {
    profile,
    skillGapResult,
    roadmapResult,
    projects,
    resumeAnalysis,
    prepChecklist,
  } = workspace;

  const [editingProfile, setEditingProfile] = useState(false);
  const [draftProfile, setDraftProfile] = useState<UserProfile>(profile);
  const [regenerating, setRegenerating] = useState(false);
  const [error, setError] = useState<{ message: string; hint?: string } | null>(null);

  useEffect(() => {
    setDraftProfile(profile);
  }, [profile]);

  const hasProfile =
    Boolean(profile.fieldOfStudy) ||
    Boolean(profile.education.trim()) ||
    profile.technicalSkills.length > 0;

  const roadmapItems = roadmapResult
    ? roadmapResult.stages.flatMap((s) => s.checklist)
    : [];
  const roadmapCompleted = roadmapItems.filter((i) => i.completed).length;
  const roadmapPercent =
    roadmapItems.length > 0
      ? Math.round((roadmapCompleted / roadmapItems.length) * 100)
      : 0;

  const prepCompleted = prepChecklist.filter((p) => p.completed).length;
  const activeProjects = projects.filter(
    (p) => p.status === 'bookmarked' || p.status === 'in-progress'
  );

  const executeRegenerate = async () => {
    setError(null);
    onUpdateProfile(draftProfile);

    setRegenerating(true);
    try {
      const goal = draftProfile.careerGoal.trim() || `${draftProfile.fieldOfStudy || 'Entry-Level'} Specialist`;
      const [recs, nextRoadmap, nextProjects] = await Promise.all([
        discoverDemoCareers(draftProfile),
        generateDemoRoadmap({
          careerGoal: goal,
          fieldOfStudy: draftProfile.fieldOfStudy || 'General',
          currentSkills: draftProfile.technicalSkills,
          weeklyHours: draftProfile.weeklyStudyHours || 10,
        }),
        generateDemoProjects({
          careerGoal: goal,
          fieldOfStudy: draftProfile.fieldOfStudy || 'General',
          currentSkills: draftProfile.technicalSkills,
          experienceLevel: draftProfile.experienceLevel,
        }),
      ]);

      onBulkUpdateWorkspace({
        profile: draftProfile,
        demoLabel: null,
        careerRecommendations: recs,
        roadmapResult: nextRoadmap,
        projects: nextProjects,
      });
      setEditingProfile(false);
    } catch {
      setError({ message: 'Could not regenerate sample recommendations. Please click Retry.' });
    } finally {
      setRegenerating(false);
    }
  };

  const handleSaveAndRegenerate = (e: FormEvent) => {
    e.preventDefault();
    void executeRegenerate();
  };

  const activeFieldConfig =
    FIELD_CONFIGS.find((f) => f.id === draftProfile.fieldOfStudy) || FIELD_CONFIGS[0];

  return (
    <div className="space-y-8">
      {/* Header & Profile Banner */}
      <section className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="h-14 w-14 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-300 shrink-0">
            <User className="h-7 w-7" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{profile.fieldOfStudy || 'Field not selected'}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.education || 'Education not specified'}</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-white">
              {profile.name.trim() ? `${profile.name} — ` : ''}Career Readiness Dashboard
            </h1>
            <p className="text-sm text-teal-400 font-medium">
              Selected Career Goal: {profile.careerGoal.trim() || 'Not selected yet'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setDraftProfile(profile);
              setEditingProfile((v) => !v);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#060B18] px-4 py-2 text-xs font-medium text-slate-200 hover:border-teal-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>{editingProfile ? 'Close Editor' : 'Setup / Edit Profile'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('assistant')}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ask AI Mentor</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {error && (
        <ErrorBanner
          message={error.message}
          hint={error.hint}
          onRetry={() => void executeRegenerate()}
          onDismiss={() => setError(null)}
        />
      )}

      {/* First-Run Onboarding Prompt if Profile is Empty */}
      {!hasProfile && !editingProfile && (
        <section className="rounded-2xl border border-teal-500/35 bg-[#0E1A2E] p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-lg font-bold text-white">
                Complete Your Onboarding Profile
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl">
                Choose your field (IT, Commerce, Arts, Science, Healthcare, Design, or Other),
                skills, and goals to unlock tailored sample demo guidance—or preview a clearly labelled fictional demo.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('discovery')}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-teal-400 transition-colors whitespace-nowrap"
              >
                <Compass className="h-4 w-4" />
                <span>Start Onboarding</span>
              </button>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 mr-1">Or preview fictional demo:</span>
            {FICTIONAL_DEMO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onLoadDemoPreset(preset.id)}
                className="rounded-lg border border-slate-700 bg-[#060B18] px-3 py-1.5 text-xs text-slate-200 hover:border-teal-500/50 hover:text-teal-300 transition-colors"
              >
                {preset.shortField} Fictional Demo
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Inline Profile Edit & AI Regenerate Panel */}
      {editingProfile && (
        <form
          onSubmit={handleSaveAndRegenerate}
          className="rounded-2xl border border-teal-500/40 bg-[#0E1A2E] p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="font-display text-lg font-bold text-white">
              Update Profile &amp; Regenerate Plan
            </h2>
            <button
              type="button"
              onClick={() => setEditingProfile(false)}
              aria-label="Close profile editor"
              className="text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300">
              Field / Discipline
            </label>
            <div className="flex flex-wrap gap-2">
              {FIELD_CONFIGS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() =>
                    setDraftProfile({
                      ...draftProfile,
                      fieldOfStudy: f.id as FieldOfStudy,
                    })
                  }
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                    draftProfile.fieldOfStudy === f.id
                      ? 'border-teal-400 bg-teal-500 text-slate-950 font-semibold'
                      : 'border-slate-700 bg-[#060B18] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Name (Optional)
              </label>
              <input
                type="text"
                value={draftProfile.name}
                onChange={(e) =>
                  setDraftProfile({ ...draftProfile, name: e.target.value })
                }
                placeholder="Preferred display name"
                className="w-full rounded-lg border border-slate-700 bg-[#060B18] px-3 py-2 text-sm text-white focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Education / Degree
              </label>
              <input
                type="text"
                value={draftProfile.education}
                onChange={(e) =>
                  setDraftProfile({ ...draftProfile, education: e.target.value })
                }
                placeholder={activeFieldConfig.degreePlaceholder}
                className="w-full rounded-lg border border-slate-700 bg-[#060B18] px-3 py-2 text-sm text-white focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Target Career Goal
              </label>
              <input
                type="text"
                value={draftProfile.careerGoal}
                onChange={(e) =>
                  setDraftProfile({ ...draftProfile, careerGoal: e.target.value })
                }
                placeholder={activeFieldConfig.goalPlaceholder}
                className="w-full rounded-lg border border-slate-700 bg-[#060B18] px-3 py-2 text-sm text-white focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>

          <SkillTagInput
            label="Skills"
            items={draftProfile.technicalSkills}
            onChange={(technicalSkills) =>
              setDraftProfile({ ...draftProfile, technicalSkills })
            }
            suggestions={activeFieldConfig.skillSuggestions}
          />

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onUpdateProfile(draftProfile);
                setEditingProfile(false);
              }}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-500"
            >
              Save Profile Only
            </button>
            <button
              type="submit"
              disabled={regenerating}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-400 disabled:opacity-60"
            >
              {regenerating ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Regenerating Plan...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Save &amp; Regenerate Recommendations</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* 4 KPI Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-5">
          <p className="text-xs text-slate-400">JD Skill Coverage</p>
          <p className="mt-2 font-mono text-2xl font-bold text-teal-400 tabular-nums">
            {skillGapResult ? `${Math.round(skillGapResult.coveragePercent)}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500 truncate">
            {skillGapResult ? `vs. ${skillGapResult.targetRole}` : 'Run Skill Gap Analyzer'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-5">
          <p className="text-xs text-slate-400">Roadmap Progress</p>
          <p className="mt-2 font-mono text-2xl font-bold text-sky-400 tabular-nums">
            {roadmapResult ? `${roadmapPercent}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {roadmapResult
              ? `${roadmapCompleted} of ${roadmapItems.length} milestones done`
              : 'Generate a roadmap'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-5">
          <p className="text-xs text-slate-400">Active Portfolio Projects</p>
          <p className="mt-2 font-mono text-2xl font-bold text-violet-300 tabular-nums">
            {activeProjects.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {projects.length} ideas matched
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-5">
          <p className="text-xs text-slate-400">Prep Checklist</p>
          <p className="mt-2 font-mono text-2xl font-bold text-white tabular-nums">
            {prepCompleted}/{prepChecklist.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Weekly pace: {profile.weeklyStudyHours || 10} hrs/wk
          </p>
        </div>
      </section>

      {/* Skill Gap & Skill Profile Visual */}
      <section className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Skill Profile vs. Target Role
            </h2>
            <p className="text-xs text-slate-400">
              {profile.technicalSkills.length > 0
                ? `Current skills: ${profile.technicalSkills.join(' · ')}`
                : 'No skills listed yet — add skills in Onboarding or Profile Editor'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('skill-gap')}
            className="text-xs font-medium text-teal-400 hover:text-teal-300 whitespace-nowrap shrink-0"
          >
            Open Skill Gap Analyzer →
          </button>
        </div>

        {skillGapResult ? (
          <SkillGapChart
            dimensions={skillGapResult.dimensionBreakdown}
            coveragePercent={skillGapResult.coveragePercent}
          />
        ) : (
          <div className="py-6 text-center space-y-2">
            <p className="text-sm text-slate-300">
              Compare your skills against a target job description to view your readiness chart.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('skill-gap')}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-teal-300 hover:border-teal-500/50"
            >
              Analyze a Job Description
            </button>
          </div>
        )}
      </section>

      {/* Roadmap Progress + Career Prep Checklist */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">
              Learning Roadmap Progress
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="text-xs font-medium text-teal-400 hover:text-teal-300"
            >
              Open Roadmap →
            </button>
          </div>

          {roadmapResult ? (
            <div className="space-y-4">
              {roadmapResult.stages.map((stage) => {
                const done = stage.checklist.filter((c) => c.completed).length;
                const total = stage.checklist.length;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                return (
                  <div key={stage.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200 truncate pr-2">
                        {stage.title}
                      </span>
                      <span className="font-mono text-slate-400 tabular-nums shrink-0">
                        {done}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#060B18] border border-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-teal-500 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400 py-4">
              No roadmap generated yet. Visit Learning Roadmap to create a staged plan.
            </p>
          )}

          <div className="border-t border-slate-800 pt-4 space-y-2">
            <p className="text-xs font-semibold text-slate-300">
              Resume Improvement Highlights
            </p>
            {resumeAnalysis ? (
              <ul className="space-y-1.5 text-xs text-slate-400">
                {resumeAnalysis.projectDescriptionSuggestions.slice(0, 2).map((tip) => (
                  <li key={tip}>· {tip}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">
                Paste your resume and a job posting in Resume Assistant to get grounded rewrites.
              </p>
            )}
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="text-xs font-medium text-sky-400 hover:text-sky-300 pt-1 inline-block"
            >
              Open Resume Assistant →
            </button>
          </div>
        </div>

        {/* Interactive Career Preparation Checklist */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Career Preparation Checklist
              </h2>
              <p className="text-xs text-slate-400">
                Track practical milestones toward entry-level applications
              </p>
            </div>
            <span className="font-mono text-xs text-teal-400 tabular-nums">
              {prepCompleted}/{prepChecklist.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {prepChecklist.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onTogglePrepItem(item.id)}
                className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left text-xs transition-colors ${
                  item.completed
                    ? 'border-teal-500/40 bg-teal-500/10 text-teal-100'
                    : 'border-slate-800 bg-[#060B18] text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  {item.completed ? (
                    <CheckSquare className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                  )}
                  <span className={item.completed ? 'line-through opacity-80' : ''}>
                    {item.label}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 shrink-0">
                  {item.category}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Projects Strip */}
      <section className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-white">
            Portfolio Projects &amp; Case Studies
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="text-xs font-medium text-teal-400 hover:text-teal-300"
          >
            Open Project Engine →
          </button>
        </div>

        {projects.length === 0 ? (
          <p className="text-xs text-slate-400">
            Generate domain-specific project ideas from the Project Ideas page to track your portfolio here.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(activeProjects.length > 0 ? activeProjects : projects.slice(0, 2)).map(
              (proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-slate-800 bg-[#060B18] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-sky-400 font-medium">{proj.difficulty}</span>
                    <span className="capitalize">{proj.status.replace('-', ' ')}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white">{proj.title}</h3>
                  <p className="font-mono text-[11px] text-slate-400 truncate">
                    {proj.techStack.join(' · ')}
                  </p>
                </div>
              )
            )}
          </div>
        )}
      </section>

      <ResponsibleAiBanner text="Your dashboard synthesizes self-reported skills, pasted job requirements, and locally generated sample demo guidance. Readiness percentages illustrate skill alignment rather than hiring guarantees." />
    </div>
  );
}
