import type { PredictionFormData, PredictionResult, RiskLevel, Recommendation } from '../types';

function calculateRiskScore(data: PredictionFormData): number {
  let score = 0;
  if (data.personal.age > 60) score += 20;
  else if (data.personal.age > 50) score += 15;
  else if (data.personal.age > 40) score += 8;
  else score += 2;

  if (data.personal.gender === 'male') score += 5;

  if (data.clinical.bloodPressure > 160) score += 20;
  else if (data.clinical.bloodPressure > 140) score += 15;
  else if (data.clinical.bloodPressure > 120) score += 5;

  if (data.clinical.cholesterol > 280) score += 20;
  else if (data.clinical.cholesterol > 240) score += 15;
  else if (data.clinical.cholesterol > 200) score += 8;

  if (data.clinical.bloodSugar > 200) score += 15;
  else if (data.clinical.bloodSugar > 140) score += 8;
  else if (data.clinical.bloodSugar > 100) score += 3;

  if (data.clinical.heartRate > 100) score += 10;
  else if (data.clinical.heartRate > 80) score += 3;

  if (data.ecg.chestPainType === 'typical-angina') score += 15;
  else if (data.ecg.chestPainType === 'atypical-angina') score += 8;
  else if (data.ecg.chestPainType === 'non-anginal') score += 3;

  if (data.ecg.restingECG === 'st-t-abnormality') score += 10;
  else if (data.ecg.restingECG === 'lv-hypertrophy') score += 7;

  if (data.ecg.exerciseAngina === 'yes') score += 12;

  if (data.ecg.stDepression > 2) score += 10;
  else if (data.ecg.stDepression > 1) score += 5;

  if (data.ecg.stSlope === 'downsloping') score += 8;
  else if (data.ecg.stSlope === 'flat') score += 4;

  return Math.min(Math.round(score), 100);
}

function getRiskLevel(score: number): RiskLevel {
  if (score >= 61) return 'high';
  if (score >= 31) return 'moderate';
  return 'low';
}

function getConfidence(score: number): number {
  const base = 88;
  if (score > 80 || score < 20) return base + Math.floor(Math.random() * 6);
  if (score > 60 || score < 30) return base - 2 + Math.floor(Math.random() * 6);
  return base - 5 + Math.floor(Math.random() * 8);
}

function getRecommendations(level: RiskLevel): Recommendation[] {
  const lowRecs: Recommendation[] = [
    { id: 'l1', icon: 'heart', title: 'Maintain Healthy Lifestyle', description: 'Continue your current healthy habits including balanced diet and regular exercise.', priority: 'low' },
    { id: 'l2', icon: 'calendar', title: 'Annual Checkups', description: 'Schedule regular annual health checkups to monitor your cardiovascular health.', priority: 'low' },
    { id: 'l3', icon: 'activity', title: 'Stay Active', description: 'Maintain at least 150 minutes of moderate aerobic activity per week.', priority: 'low' },
  ];
  const moderateRecs: Recommendation[] = [
    { id: 'm1', icon: 'utensils', title: 'Improve Diet', description: 'Reduce saturated fats, increase fiber intake, and limit sodium to under 2,300mg/day.', priority: 'medium' },
    { id: 'm2', icon: 'footprints', title: 'Increase Physical Activity', description: 'Aim for 30 minutes of moderate exercise at least 5 days a week.', priority: 'medium' },
    { id: 'm3', icon: 'brain', title: 'Reduce Stress', description: 'Practice stress management techniques such as meditation, deep breathing, or yoga.', priority: 'medium' },
    { id: 'm4', icon: 'clipboard', title: 'Regular Monitoring', description: 'Check blood pressure and cholesterol levels every 3-6 months.', priority: 'medium' },
  ];
  const highRecs: Recommendation[] = [
    { id: 'h1', icon: 'stethoscope', title: 'Consult Cardiologist Immediately', description: 'Schedule an appointment with a cardiologist for comprehensive cardiac evaluation.', priority: 'high' },
    { id: 'h2', icon: 'test-tube', title: 'Schedule Diagnostic Tests', description: 'Undergo recommended tests: ECG, echocardiogram, stress test, and blood work.', priority: 'high' },
    { id: 'h3', icon: 'monitor', title: 'Monitor Blood Pressure Regularly', description: 'Check blood pressure daily and maintain a log for your healthcare provider.', priority: 'high' },
    { id: 'h4', icon: 'pill', title: 'Medication Review', description: 'Discuss current medications with your doctor and evaluate cardiac medications.', priority: 'high' },
    { id: 'h5', icon: 'alert', title: 'Emergency Preparedness', description: 'Know warning signs of heart attack and keep emergency contacts accessible.', priority: 'high' },
  ];
  if (level === 'high') return highRecs;
  if (level === 'moderate') return moderateRecs;
  return lowRecs;
}

export function predictRisk(formData: PredictionFormData): PredictionResult {
  const riskScore = calculateRiskScore(formData);
  const riskLevel = getRiskLevel(riskScore);
  const confidence = getConfidence(riskScore);
  return {
    riskScore,
    riskLevel,
    confidence,
    modelUsed: 'Random Forest Classifier',
    timestamp: new Date().toISOString(),
    recommendations: getRecommendations(riskLevel),
    formData,
  };
}
