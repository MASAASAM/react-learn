import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CurriculumModule, LearningProgressState } from '../types/learning';

const STORAGE_KEY = 'react-ts-lab-progress-v1';

const DEFAULT_PROGRESS: LearningProgressState = {
  completedSections: {},
  quizResults: {},
  studyNotes: {},
  lastVisitedSectionId: null,
  savedEditorCode: null,
  updatedAt: new Date().toISOString(),
};

function readInitialProgress(): LearningProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    return {
      completedSections:
        parsed.completedSections && typeof parsed.completedSections === 'object'
          ? parsed.completedSections
          : {},
      quizResults:
        parsed.quizResults && typeof parsed.quizResults === 'object'
          ? parsed.quizResults
          : {},
      studyNotes:
        parsed.studyNotes && typeof parsed.studyNotes === 'object'
          ? parsed.studyNotes
          : {},
      lastVisitedSectionId:
        typeof parsed.lastVisitedSectionId === 'string'
          ? parsed.lastVisitedSectionId
          : null,
      savedEditorCode:
        typeof parsed.savedEditorCode === 'string' ? parsed.savedEditorCode : null,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useLearningProgress(modules: CurriculumModule[]) {
  const [progress, setProgress] = useState<LearningProgressState>(readInitialProgress);
  const [storageStatus, setStorageStatus] = useState<'saved' | 'error'>('saved');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      setStorageStatus('saved');
    } catch {
      setStorageStatus('error');
    }
  }, [progress]);

  const allSections = useMemo(
    () => modules.flatMap((mod) => mod.sections),
    [modules]
  );

  const toggleSectionComplete = useCallback((sectionId: string) => {
    setProgress((prev) => {
      const nextCompleted = { ...prev.completedSections };
      if (nextCompleted[sectionId]) {
        delete nextCompleted[sectionId];
      } else {
        nextCompleted[sectionId] = new Date().toISOString();
      }
      return {
        ...prev,
        completedSections: nextCompleted,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const setLastVisitedSection = useCallback((sectionId: string) => {
    setProgress((prev) => {
      if (prev.lastVisitedSectionId === sectionId) return prev;
      return {
        ...prev,
        lastVisitedSectionId: sectionId,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const recordQuizAnswer = useCallback(
    (quizId: string, selectedIndex: number, correct: boolean) => {
      setProgress((prev) => ({
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [quizId]: {
            selectedIndex,
            correct,
            answeredAt: new Date().toISOString(),
          },
        },
        updatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const updateStudyNote = useCallback((sectionId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      studyNotes: {
        ...prev.studyNotes,
        [sectionId]: note,
      },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const saveEditorCode = useCallback((code: string) => {
    setProgress((prev) => {
      if (prev.savedEditorCode === code) return prev;
      return {
        ...prev,
        savedEditorCode: code,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh: LearningProgressState = {
      ...DEFAULT_PROGRESS,
      updatedAt: new Date().toISOString(),
    };
    setProgress(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      setStorageStatus('error');
    }
  }, []);

  const stats = useMemo(() => {
    const totalSections = allSections.length;
    const completedCount = allSections.filter(
      (s) => Boolean(progress.completedSections[s.id])
    ).length;
    const completionPercent =
      totalSections > 0 ? Math.round((completedCount / totalSections) * 100) : 0;

    const totalMinutes = allSections.reduce(
      (sum, s) => sum + s.estimatedMinutes,
      0
    );
    const completedMinutes = allSections
      .filter((s) => Boolean(progress.completedSections[s.id]))
      .reduce((sum, s) => sum + s.estimatedMinutes, 0);

    const quizTotal = allSections.length;
    const quizAnswered = allSections.filter(
      (s) => Boolean(progress.quizResults[s.quiz.id])
    ).length;
    const quizCorrect = allSections.filter(
      (s) => progress.quizResults[s.quiz.id]?.correct
    ).length;

    const moduleProgress = modules.map((mod) => {
      const total = mod.sections.length;
      const completed = mod.sections.filter((s) =>
        Boolean(progress.completedSections[s.id])
      ).length;
      return {
        moduleId: mod.id,
        title: mod.title,
        shortTitle: mod.shortTitle,
        orderNumber: mod.orderNumber,
        completed,
        total,
        percent: total > 0 ? Math.round((completed / total) * 100) : 0,
      };
    });

    const nextRecommendedSection =
      allSections.find((s) => !progress.completedSections[s.id]) ??
      allSections[0];

    return {
      totalSections,
      completedCount,
      completionPercent,
      totalMinutes,
      completedMinutes,
      quizTotal,
      quizAnswered,
      quizCorrect,
      moduleProgress,
      nextRecommendedSection,
    };
  }, [allSections, modules, progress.completedSections, progress.quizResults]);

  return {
    progress,
    stats,
    storageStatus,
    toggleSectionComplete,
    setLastVisitedSection,
    recordQuizAnswer,
    updateStudyNote,
    saveEditorCode,
    resetAllProgress,
  };
}
