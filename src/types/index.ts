export type RiskLevel = 'low' | 'moderate' | 'high';

export interface PersonalInfo {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
}

export interface ClinicalData {
  bloodPressure: number;
  cholesterol: number;
  bloodSugar: number;
  heartRate: number;
}

export interface ECGInfo {
  chestPainType: 'typical-angina' | 'atypical-angina' | 'non-anginal' | 'asymptomatic';
  restingECG: 'normal' | 'st-t-abnormality' | 'lv-hypertrophy';
  exerciseAngina: 'yes' | 'no';
  stDepression: number;
  stSlope: 'upsloping' | 'flat' | 'downsloping';
}

export interface PredictionFormData {
  personal: PersonalInfo;
  clinical: ClinicalData;
  ecg: ECGInfo;
}

export interface PredictionResult {
  riskScore: number;
  riskLevel: RiskLevel;
  confidence: number;
  modelUsed: string;
  timestamp: string;
  recommendations: Recommendation[];
  formData: PredictionFormData;
}

export interface Recommendation {
  id: string;
  icon: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
}

export interface ModelPerformance {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
}

export interface DashboardStats {
  totalScreenings: number;
  highRiskCount: number;
  moderateRiskCount: number;
  lowRiskCount: number;
  averageRiskScore: number;
}

export type ThemeMode = 'light' | 'dark';
