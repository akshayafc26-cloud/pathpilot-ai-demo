import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, FileSearch, Loader2, RotateCcw, Target } from 'lucide-react';
import type { PageId, SkillGapResult, UserProfile } from '../types';
import { analyzeDemoSkillGap } from '../lib/demoEngine';
import { FIELD_CONFIGS, FICTIONAL_DEMO_PRESETS } from '../data/sampleData';
import { SkillTagInput } from '../components/SkillTagInput';
import { SkillGapChart } from '../components/SkillGapChart';
import { ErrorBanner, ResponsibleAiBanner } from '../components/StatusFeedback';

interface SkillGapPageProps {
  profile: UserProfile;
  jobDescription: string;
  skillGapResult: SkillGapResult | null;
  onUpdateSkills: (skills: string[]) => void;
  onUpdateJobDescription: (jd: string) => void;
  onUpdateResult: (result: SkillGapResult) => void;
  onNavigate: (page: PageId) => void;
}

export function SkillGapPage({
  profile,
  jobDescription,
  skillGapResult,
  onUpdateSkills,
  onUpdateJobDescription,
  onUpdateResult,
  onNavigate,
}: SkillGapPageProps) {
  const [skills, setSkills] = useState<string[]>(profile.technicalSkills);
  const [jd, setJd] = useState<string>(jobDescription);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ message: string; hint?: string } | null>(null);

  useEffect(() => {
    setSkills(profile.technicalSkills);
  }, [profile.technicalSkills]);

  useEffect(() => {
    setJd(jobDescription);
  }, [jobDescription]);

  const fieldCfg =
    FIELD_CONFIGS.find((f) => f.id === profile.fieldOfStudy) || FIELD_CONFIGS[0];

  const handleLoadFictionalSample = () => {
    const matchingPreset =
      FICTIONAL_DEMO_PRESETS.find((p) => p.shortField === profile.fieldOfStudy) ||
      FICTIONAL_DEMO_PRESETS[0];
    setJd(matchingPreset.workspace.jobDescription);
    onUpdateJobDescription(matchingPreset.workspace.jobDescription);
    if (skills.length === 0) {
      setSkills(matchingPreset.workspace.profile.technicalSkills);
      onUpdateSkills(matchingPreset.workspace.profile.technicalSkills);
    }
    if (matchingPreset.workspace.skillGapResult && skills.length === 0) {
      onUpdateResult(matchingPreset.workspace.skillGapResult);
    }
    setError(null);
  };

  const executeAnalysis = async () => {
    setError(null);

    if (skills.length === 0) {
      setError({ message: 'Please include at least one current skill.' });
      return;
    }
    if (jd.trim().length < 30) {
      setError({
        message: 'Please paste a job description (minimum 30 characters) to compare against.',
      });
      return;
    }

    onUpdateSkills(skills);
    onUpdateJobDescription(jd);

    setLoading(true);
    try {
      const result = await analyzeDemoSkillGap({
        currentSkills: skills,
        jobDescription: jd,
        education: profile.education,
        fieldOfStudy: profile.fieldOfStudy || 'General',
      });
      onUpdateResult(result);
    } catch {
      setError({ message: 'Sample skill gap analysis failed. Please click Retry.' });
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = (e: FormEvent) => {
    e.preventDefault();
    void executeAnalysis();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            AI Skill Gap Analyzer
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Compare your current skills strictly against a real job posting in any
            industry to see verified matches, transferable strengths, and priority gaps.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadFictionalSample}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1222] px-4 py-2 text-xs font-medium text-slate-200 hover:border-teal-500/50 hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Load Fictional Sample JD</span>
        </button>
      </div>

      {error && (
        <ErrorBanner
          message={error.message}
          hint={error.hint}
          onRetry={() => void executeAnalysis()}
          onDismiss={() => setError(null)}
        />
      )}

      {/* Input Form */}
      <form
        onSubmit={handleAnalyze}
        className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-6"
      >
        <SkillTagInput
          label="Your Current Skills (Synced with Profile)"
          items={skills}
          onChange={setSkills}
          placeholder="Add skills relevant to your field..."
          suggestions={fieldCfg.skillSuggestions}
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-slate-200">
              Target Job Description
            </label>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {jd.length} chars
            </span>
          </div>
          <textarea
            rows={8}
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste any job description from your field here..."
            className="w-full rounded-xl border border-slate-800 bg-[#060B18] p-4 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800 pt-5">
          <p className="text-xs text-slate-400">
            Strictly evaluates only requirements found in the pasted job description.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Comparing Skills...</span>
              </>
            ) : (
              <>
                <Target className="h-4 w-4" />
                <span>Run Skill Gap Analysis</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Results or Empty State */}
      {!skillGapResult ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-8 text-center space-y-3">
          <p className="text-sm font-medium text-slate-200">
            No skill gap analysis run yet.
          </p>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Add your skills and paste a job description above, then click
            &ldquo;Run Skill Gap Analysis&rdquo;—or click &ldquo;Load Fictional Sample JD&rdquo; to preview.
          </p>
        </div>
      ) : (
        <>
          <section className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-sky-400">
                  Skill Alignment Visualization
                </p>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  {skillGapResult.targetRole}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('roadmap')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#10192E] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-teal-500/50 hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Build Roadmap for Gaps</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <SkillGapChart
              dimensions={skillGapResult.dimensionBreakdown}
              coveragePercent={skillGapResult.coveragePercent}
            />
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
                <FileSearch className="h-4 w-4" />
                <span>Verified Job Requirements (Extracted from Pasted JD)</span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {skillGapResult.verifiedRequirements.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-2.5 border-b border-slate-800/60 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-xs text-slate-500 mt-0.5">·</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-5">
              <div>
                <h3 className="font-display text-base font-bold text-white mb-2">
                  Your Strengths &amp; Context
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {skillGapResult.strengthsExplanation}
                </p>
              </div>
              <div className="border-t border-slate-800 pt-4">
                <h3 className="font-display text-base font-bold text-white mb-2">
                  Priority Areas to Strengthen
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {skillGapResult.improvementExplanation}
                </p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-teal-400">
                Skills You Possess
              </h3>
              <ul className="space-y-2 text-xs text-slate-200">
                {skillGapResult.possessedSkills.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-amber-400">
                Needs Deeper Practice
              </h3>
              <ul className="space-y-2 text-xs text-slate-200">
                {skillGapResult.skillsToImprove.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-rose-400">
                Missing from Profile
              </h3>
              <ul className="space-y-2 text-xs text-slate-200">
                {skillGapResult.missingSkills.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1222] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-violet-300">
                Transferable Strengths
              </h3>
              <ul className="space-y-2 text-xs text-slate-200">
                {skillGapResult.transferableSkills.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          </section>

          <ResponsibleAiBanner text={skillGapResult.disclaimer} />
        </>
      )}
    </div>
  );
}
