export type AppView =
  | 'dashboard'
  | 'curriculum'
  | 'playground'
  | 'api-lab'
  | 'frameworks';

export type ModuleId =
  | 'setup'
  | 'react-core'
  | 'typescript'
  | 'api'
  | 'frameworks';

export type DifficultyLevel = '初級' | '中級' | '実践';

export interface CodeBlockExample {
  filename: string;
  language: 'tsx' | 'ts' | 'bash' | 'json';
  caption: string;
  code: string;
}

export interface LessonQuiz {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PerformanceAntiPattern {
  id: string;
  title: string;
  status: 'still-bad' | 'compiler-optimized' | 'naming-scope' | 'structure-sideeffect';
  statusLabel: string;
  impactSummary: string;
  whySlow: string;
  resolutionSteps?: string[];
  compilerNote: string;
  badCode: string;
  goodCode: string;
}

export interface ComparisonPanelMeta {
  heading: string;
  subtitle: string;
  noteTitle: string;
  filterMode: 'performance' | 'general';
}

export interface CurriculumSection {
  id: string;
  moduleId: ModuleId;
  orderLabel: string;
  title: string;
  summary: string;
  level: DifficultyLevel;
  estimatedMinutes: number;
  concepts: {
    heading: string;
    body: string;
    points?: string[];
  }[];
  performanceCases?: PerformanceAntiPattern[];
  comparisonMeta?: ComparisonPanelMeta;
  codeExamples: CodeBlockExample[];
  bestPractices: string[];
  tryInEditorCode: string;
  tryInEditorTitle: string;
  quiz: LessonQuiz;
}

export interface CurriculumModule {
  id: ModuleId;
  orderNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  sections: CurriculumSection[];
}

export interface PlaygroundTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  code: string;
}

export interface QuizRecord {
  selectedIndex: number;
  correct: boolean;
  answeredAt: string;
}

export interface LearningProgressState {
  completedSections: Record<string, string>;
  quizResults: Record<string, QuizRecord>;
  studyNotes: Record<string, string>;
  lastVisitedSectionId: string | null;
  savedEditorCode: string | null;
  updatedAt: string;
}

export interface FrameworkInfo {
  id: string;
  name: string;
  tagline: string;
  renderingModes: string;
  bestFor: string;
  learningCurve: '低' | '中' | '高';
  routingStyle: string;
  starterCommand: string;
  strengths: string[];
  tradeoffs: string[];
  sampleCode: string;
  sampleFilename: string;
  categories: ('fullstack' | 'spa' | 'content' | 'mobile')[];
}

export interface MockApiEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
  title: string;
  description: string;
  statusCode: number;
  statusText: string;
  latencyMs: number;
  requestBody?: string;
  responseJson: string;
  tsInterface: string;
  reactUsageCode: string;
}
