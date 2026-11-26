import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { PageId, UserProfile, WorkspaceState } from './types';
import {
  EMPTY_WORKSPACE_STATE,
  FICTIONAL_DEMO_PRESETS,
} from './data/sampleData';
import { LayoutShell } from './components/LayoutShell';
import { LandingPage } from './pages/LandingPage';
import { CareerDiscoveryPage } from './pages/CareerDiscoveryPage';
import { SkillGapPage } from './pages/SkillGapPage';
import { LearningRoadmapPage } from './pages/LearningRoadmapPage';
import { ResumeAssistantPage } from './pages/ResumeAssistantPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { DashboardPage } from './pages/DashboardPage';
import { AssistantPage } from './pages/AssistantPage';

const STORAGE_KEY = 'pathpilot_ai_workspace_static_v1';

function loadInitialWorkspace(): WorkspaceState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
      if (parsed && parsed.profile) {
        return {
          ...EMPTY_WORKSPACE_STATE,
          ...parsed,
        };
      }
    }
  } catch {
    // Fallback to clean empty state
  }
  return EMPTY_WORKSPACE_STATE;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [workspace, setWorkspace] = useState<WorkspaceState>(loadInitialWorkspace);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Ignore storage quota errors
    }
  }, [workspace]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateWorkspace = (patch: Partial<WorkspaceState>) => {
    setWorkspace((prev) => ({
      ...prev,
      ...patch,
      lastUpdated: new Date().toISOString(),
    }));
  };

  const handleUpdateProfile = (profile: UserProfile) => {
    updateWorkspace({ profile, demoLabel: null });
  };

  const handleSelectGoal = (goal: string) => {
    setWorkspace((prev) => ({
      ...prev,
      profile: { ...prev.profile, careerGoal: goal },
      lastUpdated: new Date().toISOString(),
    }));
  };

  const handleTogglePrepItem = (id: string) => {
    setWorkspace((prev) => ({
      ...prev,
      prepChecklist: prev.prepChecklist.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const handleLoadDemoPreset = (presetId: string) => {
    const preset =
      FICTIONAL_DEMO_PRESETS.find((p) => p.id === presetId) ||
      FICTIONAL_DEMO_PRESETS[0];
    const next: WorkspaceState = {
      ...preset.workspace,
      lastUpdated: new Date().toISOString(),
    };
    setWorkspace(next);
  };

  const handleClearWorkspace = () => {
    const fresh: WorkspaceState = {
      ...EMPTY_WORKSPACE_STATE,
      lastUpdated: new Date().toISOString(),
    };
    setWorkspace(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LayoutShell
      activePage={activePage}
      onNavigate={handleNavigate}
      profile={workspace.profile}
      demoLabel={workspace.demoLabel}
      onClearWorkspace={handleClearWorkspace}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activePage}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          {activePage === 'home' && <LandingPage onNavigate={handleNavigate} />}

          {activePage === 'discovery' && (
            <CareerDiscoveryPage
              profile={workspace.profile}
              recommendations={workspace.careerRecommendations}
              onUpdateProfile={handleUpdateProfile}
              onUpdateRecommendations={(careerRecommendations) =>
                updateWorkspace({ careerRecommendations, demoLabel: null })
              }
              onLoadDemoPreset={handleLoadDemoPreset}
              onSelectGoal={handleSelectGoal}
              onNavigate={handleNavigate}
            />
          )}

          {activePage === 'skill-gap' && (
            <SkillGapPage
              profile={workspace.profile}
              jobDescription={workspace.jobDescription}
              skillGapResult={workspace.skillGapResult}
              onUpdateSkills={(technicalSkills) =>
                handleUpdateProfile({ ...workspace.profile, technicalSkills })
              }
              onUpdateJobDescription={(jobDescription) =>
                updateWorkspace({ jobDescription })
              }
              onUpdateResult={(skillGapResult) =>
                updateWorkspace({ skillGapResult })
              }
              onNavigate={handleNavigate}
            />
          )}

          {activePage === 'roadmap' && (
            <LearningRoadmapPage
              profile={workspace.profile}
              roadmap={workspace.roadmapResult}
              onUpdateRoadmap={(roadmapResult) => updateWorkspace({ roadmapResult })}
              onUpdateProfile={handleUpdateProfile}
            />
          )}

          {activePage === 'resume' && (
            <ResumeAssistantPage
              profile={workspace.profile}
              resumeText={workspace.resumeText}
              jobDescription={workspace.jobDescription}
              analysis={workspace.resumeAnalysis}
              onUpdateResumeText={(resumeText) => updateWorkspace({ resumeText })}
              onUpdateJobDescription={(jobDescription) =>
                updateWorkspace({ jobDescription })
              }
              onUpdateAnalysis={(resumeAnalysis) =>
                updateWorkspace({ resumeAnalysis })
              }
            />
          )}

          {activePage === 'projects' && (
            <ProjectsPage
              profile={workspace.profile}
              projects={workspace.projects}
              onUpdateProjects={(projects) => updateWorkspace({ projects })}
            />
          )}

          {activePage === 'dashboard' && (
            <DashboardPage
              workspace={workspace}
              onUpdateProfile={handleUpdateProfile}
              onTogglePrepItem={handleTogglePrepItem}
              onBulkUpdateWorkspace={updateWorkspace}
              onLoadDemoPreset={handleLoadDemoPreset}
              onNavigate={handleNavigate}
            />
          )}

          {activePage === 'assistant' && (
            <AssistantPage
              profile={workspace.profile}
              chatHistory={workspace.chatHistory}
              onUpdateChatHistory={(chatHistory) => updateWorkspace({ chatHistory })}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </LayoutShell>
  );
}
