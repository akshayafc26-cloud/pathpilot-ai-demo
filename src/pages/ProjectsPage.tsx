import { useEffect, useState, type FormEvent } from 'react';
import { Bookmark, Check, FolderGit2, Loader2, Play } from 'lucide-react';
import type { ProjectRecommendation, UserProfile } from '../types';
import { generateDemoProjects } from '../lib/demoEngine';
import { ErrorBanner, ResponsibleAiBanner } from '../components/StatusFeedback';

interface ProjectsPageProps {
  profile: UserProfile;
  projects: ProjectRecommendation[];
  onUpdateProjects: (next: ProjectRecommendation[]) => void;
}

type DifficultyFilter = 'All' | 'Beginner' | 'Intermediate' | 'Stretch';

export function ProjectsPage({
  profile,
  projects,
  onUpdateProjects,
}: ProjectsPageProps) {
  const [careerGoal, setCareerGoal] = useState(profile.careerGoal || '');
  const [filter, setFilter] = useState<DifficultyFilter>('All');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ message: string; hint?: string } | null>(null);

  useEffect(() => {
    setCareerGoal(profile.careerGoal || '');
  }, [profile.careerGoal]);

  const executeGenerate = async () => {
    setError(null);
    if (!careerGoal.trim()) {
      setError({ message: 'Please provide a target career goal.' });
      return;
    }

    setLoading(true);
    try {
      const next = await generateDemoProjects({
        careerGoal,
        fieldOfStudy: profile.fieldOfStudy || 'General',
        currentSkills: profile.technicalSkills,
        experienceLevel: profile.experienceLevel,
      });
      onUpdateProjects(next);
    } catch {
      setError({ message: 'Failed to generate sample project recommendations. Please click Retry.' });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = (e: FormEvent) => {
    e.preventDefault();
    void executeGenerate();
  };

  const cycleStatus = (id: string, target: 'bookmarked' | 'in-progress') => {
    onUpdateProjects(
      projects.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          status: p.status === target ? 'suggested' : target,
        };
      })
    );
  };

  const filtered = projects.filter(
    (p) => filter === 'All' || p.difficulty.toLowerCase() === filter.toLowerCase()
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            AI Project &amp; Case Study Engine
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Generate practical portfolio projects or applied case studies tailored to
            your academic field, target career goal, and current experience level.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0B1222] border border-slate-800 shrink-0">
          {(['All', 'Beginner', 'Intermediate', 'Stretch'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === lvl
                  ? 'bg-teal-500 text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <ErrorBanner
          message={error.message}
          hint={error.hint}
          onRetry={() => void executeGenerate()}
          onDismiss={() => setError(null)}
        />
      )}

      {/* Generator Bar */}
      <form
        onSubmit={handleGenerate}
        className="rounded-2xl border border-slate-800 bg-[#0B1222] p-5 flex flex-col sm:flex-row items-stretch sm:items-end gap-4"
      >
        <div className="flex-1 space-y-1.5">
          <label className="block text-xs font-medium text-slate-300">
            Target Role for Project / Case Recommendations
          </label>
          <input
            type="text"
            value={careerGoal}
            onChange={(e) => setCareerGoal(e.target.value)}
            placeholder="e.g., Financial Analyst, UX Designer, Data Analyst, Clinical Coordinator"
            className="w-full rounded-lg border border-slate-800 bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Generating Ideas...</span>
            </>
          ) : (
            <>
              <FolderGit2 className="h-4 w-4" />
              <span>Recommend Projects</span>
            </>
          )}
        </button>
      </form>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-200">
            No project recommendations generated yet.
          </p>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Enter a target career goal above and click &ldquo;Recommend Projects&rdquo;
            to receive domain-relevant portfolio briefs.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-8 text-center space-y-3">
          <p className="text-sm text-slate-300">
            No projects match the &ldquo;{filter}&rdquo; difficulty filter.
          </p>
          <button
            type="button"
            onClick={() => setFilter('All')}
            className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:border-teal-500"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id || project.title}
              className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-medium ${
                          project.difficulty === 'Beginner'
                            ? 'text-teal-400'
                            : project.difficulty === 'Intermediate'
                            ? 'text-sky-400'
                            : 'text-violet-300'
                        }`}
                      >
                        {project.difficulty} Level
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {project.status === 'in-progress'
                          ? 'In Progress'
                          : project.status === 'bookmarked'
                          ? 'Bookmarked'
                          : 'Suggested'}
                      </span>
                    </div>
                  </div>
                  <h2 className="font-display text-xl font-bold text-white">
                    {project.title}
                  </h2>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-300">
                    Real-World Problem
                  </p>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {project.realWorldProblem}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-300">
                    Recommended Tools &amp; Stack
                  </p>
                  <p className="font-mono text-xs text-sky-300 leading-relaxed">
                    {project.techStack.join(' · ')}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-violet-300">
                    AI Workflow Opportunity
                  </p>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {project.aiFeatures}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-800/80 pt-4 text-xs">
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-200">Skills Developed</p>
                    <ul className="space-y-1 text-slate-300">
                      {project.skillsDeveloped.map((sk) => (
                        <li key={sk}>· {sk}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1">
                    <p className="font-semibold text-slate-200">Expected Outcome</p>
                    <p className="text-slate-300 leading-relaxed">
                      {project.expectedOutcome}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => cycleStatus(project.id, 'in-progress')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    project.status === 'in-progress'
                      ? 'bg-teal-500 text-slate-950'
                      : 'border border-slate-700 bg-[#060B18] text-slate-200 hover:border-teal-500/50'
                  }`}
                >
                  {project.status === 'in-progress' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {project.status === 'in-progress' ? 'In Progress' : 'Start Project'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => cycleStatus(project.id, 'bookmarked')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    project.status === 'bookmarked'
                      ? 'border border-violet-500/60 bg-violet-500/15 text-violet-200'
                      : 'border border-slate-700 bg-[#060B18] text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  <span>
                    {project.status === 'bookmarked' ? 'Saved to Dashboard' : 'Bookmark'}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ResponsibleAiBanner text="Project recommendations above are sample demo briefs generated locally from your profile inputs. Focus on completing 1–2 well-documented portfolio artifacts." />
    </div>
  );
}
