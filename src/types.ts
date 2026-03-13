export type Goal = 'Immigration' | 'Study' | 'Undecided';
export type EnglishTest = 'IELTS' | 'PTE';
export type MaritalStatus = 'Single' | 'Married (Partner has Competent English & Skills)' | 'Married (Partner has Competent English only)' | 'Married (Partner not skilled/no English)';
export type DegreeLevel = 'Bachelor' | 'Master' | 'PhD' | 'Diploma';

export type CurrentEducation = 'High School' | 'Vocational' | 'Associate' | 'Bachelor' | 'Master' | 'PhD';

export interface StudentProfile {
  currentEducation: CurrentEducation;
  age: number;
  goal: Goal;
  maritalStatus: MaritalStatus;
  englishTest: EnglishTest;
  englishScore: number; // For IELTS: 6.0, 7.0 etc. For PTE: 50, 65 etc.
  academicScore: number; // GPA out of 100
  intendedLevel: DegreeLevel;
  intendedMajor: string;
}

export interface Program {
  name: string;
  level: DegreeLevel;
  ielts: number;
  pte: number;
  gpa: number;
  isGolden?: boolean; // Flag for "Three Treasures"
}

export interface University {
  id: string;
  name: string;
  location: string;
  isRegional: boolean;
  logo: string;
  programs: Program[];
}

export interface OccupationInfo {
  category: string;
  keywords: string[];
  cutoffs: {
    '189': string;
    '190': string;
    '491': string;
  };
  description: string;
}
