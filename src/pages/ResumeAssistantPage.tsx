import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, FileText, Loader2, RotateCcw } from 'lucide-react';
import type { ResumeAnalysisResult, UserProfile } from '../types';
import { analyzeDemoResume } from '../lib/demoEngine';
import { FICTIONAL_DEMO_PRESETS } from '../data/sampleData';
import { ErrorBanner, ResponsibleAiBanner } from '../components/StatusFeedback';

interface ResumeAssistantPageProps {
  profile: UserProfile;
  resumeText: string;
  jobDescription: string;
  analysis: ResumeAnalysisResult | null;
  onUpdateResumeText: (text: string) => void;
  onUpdateJobDescription: (jd: string) => void;
  onUpdateAnalysis: (result: ResumeAnalysisResult) => void;
}

export function ResumeAssistantPage({
  profile,
  resumeText,
  jobDescription,
  analysis,
  onUpdateResumeText,
  onUpdateJobDescription,
  onUpdateAnalysis,
}: ResumeAssistantPageProps) {
  const [resume, setResume] = useState(resumeText);
  const [jd, setJd] = useState(jobDescription);
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [error, setError] = useState<{ message: string; hint?: string } | null>(null);

  useEffect(() => {
    setResume(resumeText);
  }, [resumeText]);

  useEffect(() => {
    setJd(jobDescription);
  }, [jobDescription]);

  const handleLoadFictionalSample = () => {
    const preset =
      FICTIONAL_DEMO_PRESETS.find((p) => p.shortField === profile.fieldOfStudy) ||
      FICTIONAL_DEMO_PRESETS[0];
    setResume(preset.workspace.resumeText);
    setJd(preset.workspace.jobDescription);
    onUpdateResumeText(preset.workspace.resumeText);
    onUpdateJobDescription(preset.workspace.jobDescription);
    if (preset.workspace.resumeAnalysis) {
      onUpdateAnalysis(preset.workspace.resumeAnalysis);
    }
    setError(null);
  };

  const executeAnalyze = async () => {
    setError(null);

    if (resume.trim().length < 40) {
      setError({ message: 'Please paste your resume content (at least 40 characters).' });
      return;
    }
    if (jd.trim().length < 30) {
      setError({ message: 'Please paste a target job description to tailor against.' });
      return;
    }

    onUpdateResumeText(resume);
    onUpdateJobDescription(jd);

    setLoading(true);
    try {
      const next = await analyzeDemoResume({ resumeText: resume, jobDescription: jd });
      onUpdateAnalysis(next);
    } catch {
      setError({ message: 'Failed to run sample resume analysis. Please click Retry.' });
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = (e: FormEvent) => {
    e.preventDefault();
    void executeAnalyze();
  };

  const handleCopyBullet = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            AI Resume Improvement Assistant
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Get actionable feedback on project framing, skill organization, and
            missing job-description keywords—strictly grounded in your real experience.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadFictionalSample}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1222] px-4 py-2 text-xs font-medium text-slate-200 hover:border-teal-500/50 hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Load Fictional Sample Resume &amp; JD</span>
        </button>
      </div>

      {error && (
        <ErrorBanner
          message={error.message}
          hint={error.hint}
          onRetry={() => void executeAnalyze()}
          onDismiss={() => setError(null)}
        />
      )}

      {/* Inputs */}
      <form
        onSubmit={handleAnalyze}
        className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">
              Your Current Resume Content
            </label>
            <textarea
              rows={11}
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste plain text from your resume..."
              className="w-full rounded-xl border border-slate-800 bg-[#060B18] p-4 font-mono text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">
              Target Job Description
            </label>
            <textarea
              rows={11}
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Paste the job posting you are applying for..."
              className="w-full rounded-xl border border-slate-800 bg-[#060B18] p-4 text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800 pt-5">
          <p className="text-xs text-slate-400">
            Strict Factuality Rule: PathPilot AI never fabricates certifications, internships, or fake metrics.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Reviewing Resume...</span>
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                <span>Analyze &amp; Improve Resume</span>
              </>
            )}
          </button>
        </div>
      </form>

      {!analysis ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-200">
            No resume analysis run yet.
          </p>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Paste your resume and a job description above, or click
            &ldquo;Load Fictional Sample Resume &amp; JD&rdquo; to preview.
          </p>
        </div>
      ) : (
        <>
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-teal-400">
                Resume Strengths
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {analysis.strengths.map((s) => (
                  <li key={s}>· {s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-amber-400">
                Missing Relevant Skills from JD
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {analysis.missingRelevantSkills.map((s) => (
                  <li key={s}>· {s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-sky-400">
                Project &amp; Experience Suggestions
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {analysis.projectDescriptionSuggestions.map((s) => (
                  <li key={s}>· {s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-violet-300">
                Skills Presentation Tips
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {analysis.technicalSkillsPresentationSuggestions.map((s) => (
                  <li key={s}>· {s}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-white">
              Relevant Keywords Identified in Job Description
            </h2>
            <p className="text-xs text-slate-400">
              Include these only where they accurately describe skills or coursework you have practiced.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {analysis.relevantKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-md border border-slate-700 bg-[#060B18] px-3 py-1 font-mono text-xs text-sky-300"
                >
                  {kw}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Grounded Resume Bullet Rewrites
              </h2>
              <p className="text-xs text-slate-400">
                Rewritten using only facts from your submitted resume—never invented accomplishments.
              </p>
            </div>

            <div className="space-y-4">
              {analysis.improvedBullets.map((item, idx) => (
                <div
                  key={`${item.original}-${idx}`}
                  className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-slate-400">Original Bullet</p>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {item.original}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-teal-400">
                          Improved Grounded Bullet
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopyBullet(item.improved, idx)}
                          className="inline-flex items-center gap-1 rounded border border-slate-700 bg-[#060B18] px-2.5 py-1 text-xs text-slate-300 hover:text-white transition-colors"
                        >
                          {copiedIdx === idx ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-teal-400" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-sm font-medium text-slate-100 leading-relaxed">
                        {item.improved}
                      </p>
                    </div>
                  </div>
                  <p className="border-t border-slate-800 pt-3 text-xs text-slate-400">
                    Why this works: {item.rationale}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <ResponsibleAiBanner text={analysis.groundingNote} />
        </>
      )}
    </div>
  );
}
