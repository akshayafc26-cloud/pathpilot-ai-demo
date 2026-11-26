import { ArrowRight, CheckCircle2, Compass, FileText, FolderGit2, Map, ShieldCheck, Target } from 'lucide-react';
import type { PageId } from '../types';
import heroNavImg from '../assets/images/hero_career_navigation_1795708439602.jpg';
import studioImg from '../assets/images/career_discovery_studio_1795708439602.jpg';

interface LandingPageProps {
  onNavigate: (page: PageId) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="bg-[#060B18] text-slate-100">
      {/* Hero Split Section */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-7">
            <p className="text-xs font-medium tracking-wide text-teal-400">
              PathPilot AI · Interactive Career Planning Demo
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-white text-balance">
              Your Skills. Your Future. Your Next Move.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
              Discover your career potential, close your skill gaps, and build a
              personalized path to your dream role.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('discovery')}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start Career Onboarding</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1222] px-5 py-3 text-sm font-medium text-slate-200 hover:border-teal-500/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Career Dashboard</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-400">
              <span>IT, Commerce, Arts, Science, Healthcare &amp; Design</span>
              <span aria-hidden="true">·</span>
              <span>Standalone browser demo</span>
              <span aria-hidden="true">·</span>
              <span>No account or API key needed</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1222]">
              <img
                src={heroNavImg}
                alt="Architectural light beams symbolizing structured career navigation from skills to opportunity"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060B18]/90 via-[#060B18]/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-teal-300">
                    Personalized Multi-Field Guidance Demo
                  </p>
                  <p className="mt-1 text-sm text-slate-200 max-w-md">
                    Enter your academic field, skills, and goals to explore sample
                    career matches, job skill gaps, and weekly roadmaps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Workflow Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-800/80 pt-10">
          {[
            {
              num: '01.',
              title: 'Career Discovery',
              desc: 'Select your field and skills to uncover matched roles in IT, Commerce, Arts, Science, Healthcare, or Design.',
              page: 'discovery' as PageId,
              icon: Compass,
            },
            {
              num: '02.',
              title: 'Skill Gap Analysis',
              desc: 'Compare your background strictly against pasted job descriptions to spot strengths and missing skills.',
              page: 'skill-gap' as PageId,
              icon: Target,
            },
            {
              num: '03.',
              title: 'Adaptive Roadmap',
              desc: 'Follow a 3-stage study plan tailored to your field, existing knowledge, and weekly study hours.',
              page: 'roadmap' as PageId,
              icon: Map,
            },
            {
              num: '04.',
              title: 'Resume & Projects',
              desc: 'Refine factual resume bullets and explore practical portfolio work or applied case studies.',
              page: 'resume' as PageId,
              icon: FileText,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="group text-left rounded-xl border border-slate-800/90 bg-[#0B1222] p-5 hover:border-teal-500/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-teal-400 tabular-nums">
                    {item.num}
                  </span>
                  <Icon className="h-4 w-4 text-slate-400 group-hover:text-teal-400 transition-colors" />
                </div>
                <h2 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Multi-Field Spotlight */}
      <section className="border-t border-slate-800/80 bg-[#080E1F] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1222]">
              <img
                src={studioImg}
                alt="Student planning career roadmap and analyzing job skills"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060B18]/85 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5">
                <p className="text-xs text-slate-300">
                  Designed for students and fresh graduates across every discipline
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-sky-400">
                Built for Every Academic Background
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                Start from your own degree, skills, and interests
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Whether you study IT, Commerce, Arts, Science, Healthcare, or Design,
                this interactive demo adapts recommendations locally to your inputs—or lets
                you preview clearly labelled fictional sample presets with one click.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {[
                {
                  title: 'Career Discovery Demo',
                  body: 'Choose your stream and experience level to preview 6 role matches tailored to your background.',
                  page: 'discovery' as PageId,
                },
                {
                  title: 'Project & Case Recommendations',
                  body: 'Explore domain-relevant portfolio projects, research briefs, or applied case studies.',
                  page: 'projects' as PageId,
                },
                {
                  title: 'Grounded Resume Assistant',
                  body: 'Improve existing resume bullets without inventing internships, certificates, or metrics.',
                  page: 'resume' as PageId,
                },
                {
                  title: 'Interactive Career Assistant',
                  body: 'Test sample mentoring questions about your next 30 days, skill priorities, or interview prep.',
                  page: 'assistant' as PageId,
                },
              ].map((feature) => (
                <button
                  key={feature.title}
                  type="button"
                  onClick={() => onNavigate(feature.page)}
                  className="text-left rounded-xl border border-slate-800 bg-[#0B1222] p-4 hover:border-sky-400/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      {feature.title}
                    </h3>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {feature.body}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Responsible Guidance & Commitments */}
      <section className="border-t border-slate-800/80 py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-teal-400 text-xs font-semibold">
                <ShieldCheck className="h-4 w-4" />
                <span>Responsible Guidance &amp; Transparent Demo</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-white">
                Honest career preparation—never fabricated credentials
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                PathPilot AI runs as a self-contained browser demo with zero hidden API keys
                or external tracking. All outputs are clearly labelled sample/demo guidance
                and never guarantee job placement or specific salaries.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <span>Starts fresh for every user—zero hardcoded personal profiles.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <span>Clearly labels all simulated demo outputs and fictional presets.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <span>Runs 100% locally as a static website hostable anywhere for free.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/80 bg-[#060B18] py-8">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold text-slate-200">
              PathPilot AI
            </span>
            <span aria-hidden="true">·</span>
            <span>Standalone Career Planning Demo</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="hover:text-slate-300 transition-colors"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="hover:text-slate-300 transition-colors inline-flex items-center gap-1"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Projects</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('assistant')}
              className="hover:text-slate-300 transition-colors"
            >
              Assistant
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
