import { useEffect, useState, type FormEvent } from 'react';
import { CheckSquare, Clock, Loader2, Map, Square } from 'lucide-react';
import type { LearningRoadmapResult, UserProfile } from '../types';
import { generateDemoRoadmap } from '../lib/demoEngine';
import { ErrorBanner, ResponsibleAiBanner } from '../components/StatusFeedback';

interface LearningRoadmapPageProps {
  profile: UserProfile;
  roadmap: LearningRoadmapResult | null;
  onUpdateRoadmap: (next: LearningRoadmapResult) => void;
  onUpdateProfile: (next: UserProfile) => void;
}

type StageFilter = 'all' | 'beginner' | 'intermediate' | 'job-prep';

export function LearningRoadmapPage({
  profile,
  roadmap,
  onUpdateRoadmap,
  onUpdateProfile,
}: LearningRoadmapPageProps) {
  const [careerGoal, setCareerGoal] = useState(profile.careerGoal || '');
  const [weeklyHours, setWeeklyHours] = useState(profile.weeklyStudyHours || 10);
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ message: string; hint?: string } | null>(null);

  useEffect(() => {
    setCareerGoal(profile.careerGoal || '');
    setWeeklyHours(profile.weeklyStudyHours || 10);
  }, [profile.careerGoal, profile.weeklyStudyHours]);

  const allChecklist = roadmap ? roadmap.stages.flatMap((s) => s.checklist) : [];
  const completedCount = allChecklist.filter((c) => c.completed).length;
  const progressPercent =
    allChecklist.length > 0
      ? Math.round((completedCount / allChecklist.length) * 100)
      : 0;

  const handleToggleChecklist = (stageId: string, itemId: string) => {
    if (!roadmap) return;
    const nextStages = roadmap.stages.map((stage) => {
      if (stage.id !== stageId) return stage;
      return {
        ...stage,
        checklist: stage.checklist.map((item) =>
          item.id === itemId ? { ...item, completed: !item.completed } : item
        ),
      };
    });
    onUpdateRoadmap({ ...roadmap, stages: nextStages });
  };

  const executeGenerate = async () => {
    setError(null);
    if (!careerGoal.trim()) {
      setError({ message: 'Please enter a target career goal.' });
      return;
    }

    onUpdateProfile({ ...profile, careerGoal, weeklyStudyHours: weeklyHours });

    setLoading(true);
    try {
      const next = await generateDemoRoadmap({
        careerGoal,
        fieldOfStudy: profile.fieldOfStudy || 'General',
        currentSkills: profile.technicalSkills,
        weeklyHours,
      });
      onUpdateRoadmap(next);
    } catch {
      setError({ message: 'Failed to generate sample learning roadmap. Please click Retry.' });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = (e: FormEvent) => {
    e.preventDefault();
    void executeGenerate();
  };

  const visibleStages = roadmap
    ? roadmap.stages.filter(
        (s) => stageFilter === 'all' || s.stageKey === stageFilter
      )
    : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Personalized Learning Roadmap
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Structured across Beginner, Intermediate, and Job Preparation stages—adapted
            to your field, existing skills, and available weekly study hours.
          </p>
        </div>

        {roadmap && (
          <div className="text-left sm:text-right shrink-0">
            <p className="text-xs text-slate-400">Overall Completion</p>
            <p className="font-mono text-2xl font-bold text-teal-400 tabular-nums">
              {progressPercent}%{' '}
              <span className="text-xs font-normal text-slate-400">
                ({completedCount}/{allChecklist.length} tasks)
              </span>
            </p>
          </div>
        )}
      </div>

      {error && (
        <ErrorBanner
          message={error.message}
          hint={error.hint}
          onRetry={() => void executeGenerate()}
          onDismiss={() => setError(null)}
        />
      )}

      {/* Generator Controls */}
      <form
        onSubmit={handleGenerate}
        className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-end"
      >
        <div className="md:col-span-5 space-y-2">
          <label className="block text-sm font-medium text-slate-200">
            Target Career Goal
          </label>
          <input
            type="text"
            value={careerGoal}
            onChange={(e) => setCareerGoal(e.target.value)}
            placeholder="e.g., Financial Analyst, UX Designer, Clinical Coordinator"
            className="w-full rounded-lg border border-slate-800 bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="md:col-span-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <label className="font-medium text-slate-200">
              Weekly Study Time
            </label>
            <span className="font-mono text-teal-400 tabular-nums">
              {weeklyHours} hrs/week
            </span>
          </div>
          <input
            type="range"
            min={4}
            max={35}
            step={1}
            value={weeklyHours}
            onChange={(e) => setWeeklyHours(Number(e.target.value))}
            className="w-full accent-teal-500 cursor-pointer"
          />
        </div>

        <div className="md:col-span-3 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400 disabled:opacity-60 transition-colors whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Building...</span>
              </>
            ) : (
              <>
                <Map className="h-4 w-4" />
                <span>{roadmap ? 'Regenerate Roadmap' : 'Generate Roadmap'}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {!roadmap ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-200">
            No learning roadmap generated yet.
          </p>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Enter your target career goal and weekly study hours above, then click
            &ldquo;Generate Roadmap&rdquo;.
          </p>
        </div>
      ) : (
        <>
          <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="text-teal-400 font-semibold">
                    {roadmap.careerGoal}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {roadmap.weeklyHours} hrs/week
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Est. {roadmap.totalEstimatedWeeks} weeks total
                  </span>
                </div>
                <p className="text-sm text-slate-300">{roadmap.adaptationNote}</p>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#060B18] border border-slate-800 shrink-0 overflow-x-auto">
                {(
                  [
                    { key: 'all', label: 'All Stages' },
                    { key: 'beginner', label: 'Beginner' },
                    { key: 'intermediate', label: 'Intermediate' },
                    { key: 'job-prep', label: 'Job Prep' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStageFilter(tab.key)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      stageFilter === tab.key
                        ? 'bg-teal-500 text-slate-950 font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#060B18] border border-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-500 via-sky-400 to-violet-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="space-y-6">
            {visibleStages.map((stage, idx) => {
              const stageDone = stage.checklist.filter((c) => c.completed).length;
              const stageTotal = stage.checklist.length;
              return (
                <section
                  key={stage.id}
                  className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-slate-400 mb-1">
                        <span className="font-mono text-teal-400 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span className="capitalize">
                          {stage.stageKey.replace('-', ' ')} Stage
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {stage.estimatedHours} hrs
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-white">
                        {stage.title}
                      </h2>
                    </div>

                    <span className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
                      {stageDone}/{stageTotal} completed
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {stage.focusSummary}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm">
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold text-sky-400">
                        Learning Topics
                      </h3>
                      <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                        {stage.topics.map((topic) => (
                          <li key={topic}>· {topic}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold text-violet-300">
                        Practical Exercises
                      </h3>
                      <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                        {stage.practicalExercises.map((ex) => (
                          <li key={ex}>· {ex}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold text-teal-400">
                        Mini-Projects / Case Studies
                      </h3>
                      <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                        {stage.miniProjects.map((proj) => (
                          <li key={proj}>· {proj}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-slate-800 pt-5 space-y-3">
                    <h3 className="text-xs font-semibold text-slate-200">
                      Stage Completion Checklist
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {stage.checklist.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleToggleChecklist(stage.id, item.id)}
                          className={`flex items-start gap-3 rounded-xl border p-3.5 text-left text-xs transition-colors ${
                            item.completed
                              ? 'border-teal-500/40 bg-teal-500/10 text-teal-100'
                              : 'border-slate-800 bg-[#060B18] text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {item.completed ? (
                            <CheckSquare className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                          )}
                          <span className={item.completed ? 'line-through opacity-80' : ''}>
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}

      <ResponsibleAiBanner text="This roadmap is a sample demo plan generated locally in your browser from your selected goal and weekly hours. Progress checklists persist automatically in browser storage." />
    </div>
  );
}
