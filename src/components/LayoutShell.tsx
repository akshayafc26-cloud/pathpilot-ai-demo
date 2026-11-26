import { useState, type ReactNode } from 'react';
import {
  Bot,
  Briefcase,
  Compass,
  Eraser,
  FileText,
  FolderGit2,
  Home,
  LayoutDashboard,
  Map,
  Menu,
  Target,
  User,
  X,
} from 'lucide-react';
import type { PageId, UserProfile } from '../types';
import { WorkspaceModeBanner } from './StatusFeedback';

interface LayoutShellProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  profile: UserProfile;
  demoLabel: string | null;
  onClearWorkspace: () => void;
  children: ReactNode;
}

const NAV_ITEMS: { id: PageId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Career Dashboard', icon: LayoutDashboard },
  { id: 'discovery', label: 'Career Discovery', icon: Compass },
  { id: 'skill-gap', label: 'Skill Gap Analyzer', icon: Target },
  { id: 'roadmap', label: 'Learning Roadmap', icon: Map },
  { id: 'resume', label: 'Resume Assistant', icon: FileText },
  { id: 'projects', label: 'Project Ideas', icon: FolderGit2 },
  { id: 'assistant', label: 'Career Assistant', icon: Bot },
];

export function LayoutShell({
  activePage,
  onNavigate,
  profile,
  demoLabel,
  onClearWorkspace,
  children,
}: LayoutShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  if (activePage === 'home') {
    return (
      <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col">
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060B18]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
            >
              PathPilot AI
            </button>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
              <button
                type="button"
                onClick={() => handleNav('discovery')}
                className="hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
              >
                Discovery
              </button>
              <button
                type="button"
                onClick={() => handleNav('skill-gap')}
                className="hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
              >
                Skill Gap
              </button>
              <button
                type="button"
                onClick={() => handleNav('roadmap')}
                className="hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
              >
                Roadmap
              </button>
              <button
                type="button"
                onClick={() => handleNav('resume')}
                className="hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={() => handleNav('assistant')}
                className="hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
              >
                Assistant
              </button>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleNav('dashboard')}
                className="rounded-lg bg-teal-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0"
              >
                Open Dashboard
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:text-white"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-slate-800 bg-[#0B1222] px-6 py-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/70"
                >
                  <item.icon className="h-4 w-4 text-teal-400" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </header>

        <main className="flex-1">{children}</main>
      </div>
    );
  }

  const currentNav = NAV_ITEMS.find((n) => n.id === activePage);
  const displayName = profile.name.trim() || 'Guest Learner';
  const displaySub =
    profile.careerGoal.trim() ||
    (profile.fieldOfStudy ? `${profile.fieldOfStudy} Field` : 'Complete onboarding');

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-[264px] lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-800/90 bg-[#0B1222]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/80">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-teal-300 transition-colors"
          >
            PathPilot AI
          </button>
        </div>

        {/* Neutral Profile Summary */}
        <div className="px-4 py-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#10192E]/70 p-3">
            <div className="h-10 w-10 rounded-lg bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-300 shrink-0">
              <User className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-100 truncate">
                {displayName}
              </p>
              <p className="text-xs text-slate-400 truncate">{displaySub}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-teal-400' : 'text-slate-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <button
            type="button"
            onClick={onClearWorkspace}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors whitespace-nowrap"
          >
            <Eraser className="h-3.5 w-3.5" />
            <span>Start Fresh / Clear Data</span>
          </button>
          <p className="text-[11px] leading-relaxed text-slate-500">
            Standalone demo · Sample outputs do not guarantee hiring or salaries.
          </p>
        </div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-[#0B1222] border-r border-slate-800 flex flex-col h-full">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <span className="font-display text-lg font-bold text-white">
                PathPilot AI
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="rounded-lg p-1.5 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30'
                        : 'text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  onClearWorkspace();
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300"
              >
                <Eraser className="h-3.5 w-3.5" />
                <span>Start Fresh / Clear Data</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-[264px] flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-800/80 bg-[#060B18]/90 backdrop-blur-md px-4 sm:px-8 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:text-white shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0 truncate">
              <span className="text-slate-500 hidden sm:inline">Demo Workspace</span>
              <span className="text-slate-600 hidden sm:inline">/</span>
              <span className="font-semibold text-slate-100 truncate">
                {currentNav?.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
              <Briefcase className="h-3.5 w-3.5 text-teal-400" />
              <span>Goal:</span>
              <span className="font-medium text-slate-200 max-w-[180px] truncate">
                {profile.careerGoal.trim() || 'Not set'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleNav('assistant')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0"
            >
              <Bot className="h-3.5 w-3.5" />
              <span>Ask Assistant</span>
            </button>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-8 py-8">
          <WorkspaceModeBanner
            demoLabel={demoLabel}
            onClearDemo={onClearWorkspace}
          />
          {children}
        </main>
      </div>
    </div>
  );
}
