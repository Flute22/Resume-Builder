export enum AppStep {
  ROLE_INPUT = 'ROLE_INPUT',
  ANALYSIS = 'ANALYSIS',
  DRAFTING = 'DRAFTING',
  REFINE = 'REFINE'
}

export interface QuestionAnswer {
  question: string;
  answer: string;
}

export interface ResumeData {
  targetRole: string;
  qaList: QuestionAnswer[];
}

export interface GeminiError {
  message: string;
}
