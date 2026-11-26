import { useEffect, useState, type FormEvent } from 'react';
import { Check, Compass, Loader2, Sparkles } from 'lucide-react';
import type {
  CareerRecommendation,
  FieldOfStudy,
  PageId,
  UserProfile,
} from '../types';
import { discoverDemoCareers } from '../lib/demoEngine';
import { FIELD_CONFIGS, FICTIONAL_DEMO_PRESETS } from '../data/sampleData';
import { SkillTagInput } from '../components/SkillTagInput';
import { ErrorBanner, ResponsibleAiBanner } from '../components/StatusFeedback';

interface CareerDiscoveryPageProps {
  profile: UserProfile;
  recommendations: CareerRecommendation[];
  onUpdateProfile: (next: UserProfile) => void;
  onUpdateRecommendations: (next: CareerRecommendation[]) => void;
  onLoadDemoPreset: (presetId: string) => void;
  onSelectGoal: (goal: string) => void;
  onNavigate: (page: PageId) => void;
}

export function CareerDiscoveryPage({
  profile,
  recommendations,
  onUpdateProfile,
  onUpdateRecommendations,
  onLoadDemoPreset,
  onSelectGoal,
  onNavigate,
}: CareerDiscoveryPageProps) {
  const [form, setForm] = useState<UserProfile>(profile);
  const [selectedDemoId, setSelectedDemoId] = useState<string>(FICTIONAL_DEMO_PRESETS[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ message: string; hint?: string } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const activeFieldConfig =
    FIELD_CONFIGS.find((f) => f.id === form.fieldOfStudy) || FIELD_CONFIGS[0];

  const executeDiscovery = async () => {
    setError(null);
    setStatusMessage(null);

    if (!form.fieldOfStudy) {
      setError({ message: 'Please choose your academic field or stream first.' });
      return;
    }
    if (!form.education.trim() && form.technicalSkills.length === 0) {
      setError({
        message: 'Please provide your degree/education or at least one skill.',
      });
      return;
    }

    onUpdateProfile(form);
    setLoading(true);
    try {
      const nextRecs = await discoverDemoCareers(form);
      onUpdateRecommendations(nextRecs);
      setStatusMessage(
        `Generated ${nextRecs.length} sample demo career recommendations tailored to your ${form.fieldOfStudy} inputs.`
      );
    } catch {
      setError({ message: 'Could not generate sample career matches. Please retry.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void executeDiscovery();
  };

  const handleSelectField = (field: Exclude<FieldOfStudy, ''>) => {
    setForm((prev) => ({ ...prev, fieldOfStudy: field }));
  };

  const handleChooseGoal = (careerTitle: string) => {
    const updated = { ...form, careerGoal: careerTitle };
    setForm(updated);
    onUpdateProfile(updated);
    onSelectGoal(careerTitle);
    setStatusMessage(`Target career goal updated to "${careerTitle}".`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Onboarding &amp; Career Discovery
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Tell us your field of study, skills, and interests across IT, Commerce, Arts,
            Science, Healthcare, Design, or Other fields to generate tailored sample career suggestions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Choose a fictional demo preset"
            value={selectedDemoId}
            onChange={(e) => setSelectedDemoId(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#0B1222] px-3 py-2 text-xs text-slate-200 focus:border-teal-500 focus:outline-none"
          >
            {FICTIONAL_DEMO_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.shortField} Fictional Demo
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              onLoadDemoPreset(selectedDemoId);
              setError(null);
              setStatusMessage('Loaded clearly labelled fictional demo data for preview.');
            }}
            className="rounded-lg border border-slate-700 bg-[#0B1222] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-teal-500/50 hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
          >
            Load Fictional Demo
          </button>
        </div>
      </div>

      {error && (
        <ErrorBanner
          message={error.message}
          hint={error.hint}
          onRetry={() => void executeDiscovery()}
          onDismiss={() => setError(null)}
        />
      )}

      {statusMessage && (
        <div className="rounded-xl border border-teal-500/30 bg-teal-500/10 px-4 py-3 text-sm text-teal-200 flex items-center justify-between gap-4">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => onNavigate('skill-gap')}
            className="text-xs font-semibold text-teal-300 hover:text-white underline whitespace-nowrap shrink-0"
          >
            Check Skill Gap →
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-6"
      >
        <div className="space-y-2.5">
          <label className="block text-sm font-medium text-slate-200">
            01. Choose Your Education Field / Stream
          </label>
          <div className="flex flex-wrap gap-2">
            {FIELD_CONFIGS.map((field) => {
              const active = form.fieldOfStudy === field.id;
              return (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => handleSelectField(field.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-teal-400 bg-teal-500 text-slate-950'
                      : 'border-slate-700 bg-[#060B18] text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {field.label}
                </button>
              );
            })}
          </div>
          {form.fieldOfStudy === 'Other' && (
            <input
              type="text"
              value={form.customField || ''}
              onChange={(e) => setForm({ ...form, customField: e.target.value })}
              placeholder="Specify your field (e.g., Law, Hospitality, Education, Architecture)"
              className="mt-2 w-full sm:w-96 rounded-lg border border-slate-800 bg-[#060B18] px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none"
            />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">
              Your Name or Nickname (Optional)
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Leave blank or enter a preferred display name"
              className="w-full rounded-lg border border-slate-800 bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">
              Education &amp; Degree
            </label>
            <input
              type="text"
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
              placeholder={activeFieldConfig.degreePlaceholder}
              className="w-full rounded-lg border border-slate-800 bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">
              Current Experience Level
            </label>
            <select
              value={form.experienceLevel}
              onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
              className="w-full rounded-lg border border-slate-800 bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-100 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="">Select experience level...</option>
              <option value="College Student (1st-3rd Year)">College Student (1st–3rd Year)</option>
              <option value="Final Year Student / Internship Seeker">Final Year Student / Internship Seeker</option>
              <option value="Fresh Graduate / Entry-Level Seeker">Fresh Graduate / Entry-Level Seeker</option>
              <option value="Career Switcher (0-1 Year)">Career Switcher (0–1 Year)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">
              Target Career Goal (Optional)
            </label>
            <input
              type="text"
              value={form.careerGoal}
              onChange={(e) => setForm({ ...form, careerGoal: e.target.value })}
              placeholder={activeFieldConfig.goalPlaceholder}
              className="w-full rounded-lg border border-slate-800 bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <SkillTagInput
            label="Domain & Technical Skills"
            items={form.technicalSkills}
            onChange={(technicalSkills) => setForm({ ...form, technicalSkills })}
            placeholder="Add a skill and press Enter"
            suggestions={activeFieldConfig.skillSuggestions}
          />

          <SkillTagInput
            label="Soft Skills"
            items={form.softSkills}
            onChange={(softSkills) => setForm({ ...form, softSkills })}
            placeholder="Add soft skills (e.g., Communication, Teamwork)"
            suggestions={[
              'Analytical Thinking',
              'Problem Solving',
              'Written Communication',
              'Team Collaboration',
              'Presentation',
            ]}
          />

          <SkillTagInput
            label="Interests"
            items={form.interests}
            onChange={(interests) => setForm({ ...form, interests })}
            placeholder="Add topics or areas you enjoy"
            suggestions={activeFieldConfig.interestSuggestions}
          />

          <SkillTagInput
            label="Preferred Work Areas"
            items={form.preferredWorkAreas}
            onChange={(preferredWorkAreas) => setForm({ ...form, preferredWorkAreas })}
            placeholder="Add preferred industries or roles"
            suggestions={activeFieldConfig.workAreaSuggestions}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800 pt-5">
          <p className="text-xs text-slate-400">
            Save your profile or run the local demo matcher to explore career suggestions.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onUpdateProfile(form);
                setStatusMessage('Profile saved in browser storage.');
              }}
              className="rounded-lg border border-slate-700 bg-[#060B18] px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-slate-500 transition-colors whitespace-nowrap shrink-0"
            >
              Save Profile
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Matching Roles...</span>
                </>
              ) : (
                <>
                  <Compass className="h-4 w-4" />
                  <span>Discover Career Paths</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Sample Demo Career Recommendations
            </h2>
            <p className="text-xs text-slate-400">
              Clearly labelled demo matches based on your inputs · Select any role to set it as your active career goal.
            </p>
          </div>
          {recommendations.length > 0 && (
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {recommendations.length} paths evaluated
            </span>
          )}
        </div>

        {recommendations.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-8 text-center space-y-3">
            <p className="text-sm font-medium text-slate-200">
              No career recommendations generated yet.
            </p>
            <p className="text-xs text-slate-400 max-w-lg mx-auto">
              Choose your field of study and add your skills above, then click
              &ldquo;Discover Career Paths&rdquo;—or select a clearly labelled Fictional Demo preset to preview example results.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recommendations.map((career) => {
              const isSelected =
                profile.careerGoal.toLowerCase() === career.title.toLowerCase();

              return (
                <article
                  key={career.id || career.title}
                  className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'border-teal-500/60 bg-[#0E1A2E]'
                      : 'border-slate-800 bg-[#0B1222]'
                  }`}
                >
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-400 mb-1.5">
                        <span className="text-teal-400 font-medium">
                          {career.suitabilityLabel}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-teal-300 font-semibold">
                            <Check className="h-3.5 w-3.5" />
                            Active Goal
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {career.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-300">
                      {career.whyItSuitsYou}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-800/80 pt-4 text-xs">
                      <div className="space-y-1.5">
                        <p className="font-semibold text-slate-200">
                          Relevant Existing Skills
                        </p>
                        <ul className="space-y-1 text-slate-300">
                          {career.relevantExistingSkills.map((sk) => (
                            <li key={sk}>· {sk}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-1.5">
                        <p className="font-semibold text-slate-200">
                          Skills to Strengthen
                        </p>
                        <ul className="space-y-1 text-amber-200/90">
                          {career.skillsToImprove.map((sk) => (
                            <li key={sk}>· {sk}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-slate-800/80 pt-4 space-y-2 text-xs">
                      <p className="font-semibold text-slate-200">
                        Beginner-Friendly Projects / Case Studies
                      </p>
                      <ul className="space-y-1 text-sky-300/90">
                        {career.beginnerProjects.map((proj) => (
                          <li key={proj}>· {proj}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-slate-800/80 pt-4 space-y-2 text-xs">
                      <p className="font-semibold text-slate-200">
                        Recommended Next Steps
                      </p>
                      <ol className="space-y-1 text-slate-300 list-decimal list-inside">
                        {career.nextSteps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleChooseGoal(career.title)}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                          : 'bg-teal-500 text-slate-950 hover:bg-teal-400'
                      }`}
                    >
                      {isSelected ? 'Selected as Target Goal' : 'Set as Career Goal'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        handleChooseGoal(career.title);
                        onNavigate('roadmap');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Plan Roadmap</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <ResponsibleAiBanner text="Career recommendations above are sample/demo outputs generated locally from your profile inputs. They are advisory exploration aids and not guarantees of employment." />
    </div>
  );
}
