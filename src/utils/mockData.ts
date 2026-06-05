import type { ModelPerformance, DashboardStats } from '../types';

export const modelPerformanceData: ModelPerformance[] = [
  { name: 'Logistic Regression', accuracy: 82, precision: 79, recall: 81, f1Score: 80 },
  { name: 'Decision Tree', accuracy: 76, precision: 74, recall: 78, f1Score: 76 },
  { name: 'Random Forest', accuracy: 98, precision: 96, recall: 97, f1Score: 97 },
];

export const riskDistributionData = [
  { name: 'Low Risk', value: 42, fill: '#10b981' },
  { name: 'Moderate Risk', value: 33, fill: '#f59e0b' },
  { name: 'High Risk', value: 25, fill: '#ef4444' },
];

export const predictionTrendsData = [
  { month: 'Jan', screenings: 120, highRisk: 28 },
  { month: 'Feb', screenings: 145, highRisk: 32 },
  { month: 'Mar', screenings: 168, highRisk: 35 },
  { month: 'Apr', screenings: 192, highRisk: 41 },
  { month: 'May', screenings: 215, highRisk: 38 },
  { month: 'Jun', screenings: 248, highRisk: 45 },
  { month: 'Jul', screenings: 275, highRisk: 42 },
  { month: 'Aug', screenings: 310, highRisk: 48 },
  { month: 'Sep', screenings: 340, highRisk: 52 },
  { month: 'Oct', screenings: 380, highRisk: 55 },
  { month: 'Nov', screenings: 410, highRisk: 49 },
  { month: 'Dec', screenings: 450, highRisk: 53 },
];

export const patientCategoryData = [
  { category: 'Male 40-50', count: 280, color: '#2563eb' },
  { category: 'Male 50-60', count: 350, color: '#1d4ed8' },
  { category: 'Male 60+', count: 420, color: '#1e40af' },
  { category: 'Female 40-50', count: 180, color: '#10b981' },
  { category: 'Female 50-60', count: 220, color: '#059669' },
  { category: 'Female 60+', count: 310, color: '#047857' },
];

export const dashboardStats: DashboardStats = {
  totalScreenings: 10450,
  highRiskCount: 2612,
  moderateRiskCount: 3449,
  lowRiskCount: 4389,
  averageRiskScore: 42,
};
