export type CatGender = 'male' | 'female' | 'other';
export type CatSource = 'adoption' | 'purchase' | 'stray';
export type RecordType = 'weight' | 'length' | 'medical' | 'vaccine' | 'deworming' | 'daily' | 'milestone';

export interface CatProfile {
  id: string;
  name: string;
  gender: CatGender;
  breed: string;
  birthday: string;
  color: string;
  source: CatSource;
  isNeutered: boolean;
  avatar?: string;
}

export interface WeightRecord {
  id: string;
  catId: string;
  date: string;
  weight: number; // in kg
  note?: string;
}

export interface GrowthRecord {
  id: string;
  catId: string;
  date: string;
  length?: number; // in cm
  chest?: number; // in cm
  note?: string;
}

export interface DailyRecord {
  id: string;
  catId: string;
  date: string;
  food: string;
  water: string;
  poop: string; // normal, soft, hard, etc.
  mood: string;
  note?: string;
}

export interface MedicalRecord {
  id: string;
  catId: string;
  date: string;
  type: 'vaccine' | 'deworming' | 'illness' | 'checkup';
  name: string;
  nextReminderDate?: string;
  images?: string[];
  description: string;
  doctor?: string;
  hospital?: string;
}

export interface Milestone {
  id: string;
  catId: string;
  date: string;
  title: string;
  description: string;
  image?: string;
}

export interface DiaryEntry {
  id: string;
  catId: string;
  date: string;
  content: string;
  images?: string[];
  mood: string;
}

export interface AppData {
  cats: CatProfile[];
  weightRecords: WeightRecord[];
  growthRecords: GrowthRecord[];
  dailyRecords: DailyRecord[];
  medicalRecords: MedicalRecord[];
  milestones: Milestone[];
  diaries: DiaryEntry[];
}
