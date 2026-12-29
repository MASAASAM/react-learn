import { useCallback, useState } from 'react';
import { CURRICULUM_MODULES } from './data/curriculum';
import { PLAYGROUND_TEMPLATES } from './data/playgroundTemplates';
import { useLearningProgress } from './hooks/useLearningProgress';
import type { AppView } from './types/learning';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { CurriculumView } from './components/CurriculumView';
import { PlaygroundView } from './components/PlaygroundView';
import { ApiLabView } from './components/ApiLabView';
import { FrameworksView } from './components/FrameworksView';

export default function App() {
  const {
    progress,
    stats,
    storageStatus,
    toggleSectionComplete,
    setLastVisitedSection,
    recordQuizAnswer,
    updateStudyNote,
    saveEditorCode,
    resetAllProgress,
  } = useLearningProgress(CURRICULUM_MODULES);

  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [activeSectionId, setActiveSectionId] = useState<string>(
    progress.lastVisitedSectionId || CURRICULUM_MODULES[0].sections[0].id
  );
  const [editorPayload, setEditorPayload] = useState<{
    code: string | null;
    title: string | null;
  }>({
    code: progress.savedEditorCode,
    title: progress.savedEditorCode ? '保存済みのコード' : null,
  });

  const handleOpenSection = useCallback(
    (sectionId: string) => {
      setActiveSectionId(sectionId);
      setLastVisitedSection(sectionId);
      setActiveView('curriculum');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastVisitedSection]
  );

  const handleContinueLearning = useCallback(() => {
    const targetId =
      stats.nextRecommendedSection?.id || CURRICULUM_MODULES[0].sections[0].id;
    handleOpenSection(targetId);
  }, [handleOpenSection, stats.nextRecommendedSection]);

  const handleOpenInEditor = useCallback((code: string, title: string) => {
    setEditorPayload({ code, title });
    setActiveView('playground');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenApiPlayground = useCallback(() => {
    const apiTemplate =
      PLAYGROUND_TEMPLATES.find((t) => t.id === 'api-async-fetch') ??
      PLAYGROUND_TEMPLATES[0];
    handleOpenInEditor(apiTemplate.code, apiTemplate.title);
  }, [handleOpenInEditor]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onContinueLearning={handleContinueLearning}
      />

      <main className="flex-1">
        {activeView === 'dashboard' && (
          <DashboardView
            modules={CURRICULUM_MODULES}
            progress={progress}
            stats={stats}
            storageStatus={storageStatus}
            onToggleSection={toggleSectionComplete}
            onOpenSection={handleOpenSection}
            onNavigate={setActiveView}
            onResetProgress={resetAllProgress}
          />
        )}

        {activeView === 'curriculum' && (
          <CurriculumView
            modules={CURRICULUM_MODULES}
            activeSectionId={activeSectionId}
            progress={progress}
            onSelectSection={handleOpenSection}
            onToggleComplete={toggleSectionComplete}
            onRecordQuiz={recordQuizAnswer}
            onUpdateNote={updateStudyNote}
            onOpenInEditor={handleOpenInEditor}
          />
        )}

        {activeView === 'playground' && (
          <PlaygroundView
            initialCode={editorPayload.code}
            initialTitle={editorPayload.title}
            onSaveCode={saveEditorCode}
          />
        )}

        {activeView === 'api-lab' && (
          <ApiLabView onOpenApiPlayground={handleOpenApiPlayground} />
        )}

        {activeView === 'frameworks' && <FrameworksView />}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>React &amp; TS Lab — React・TypeScript 実践学習スタジオ</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveView('dashboard')}
              className="hover:text-slate-900 transition-colors"
            >
              進捗ダッシュボード
            </button>
            <button
              type="button"
              onClick={() => setActiveView('curriculum')}
              className="hover:text-slate-900 transition-colors"
            >
              カリキュラム
            </button>
            <button
              type="button"
              onClick={() => setActiveView('playground')}
              className="hover:text-slate-900 transition-colors"
            >
              TSX エディタ
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
