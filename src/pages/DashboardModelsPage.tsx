import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { modelPerformanceData } from '../utils/mockData';
import { Brain, Cpu, TreePine } from 'lucide-react';

const radarData = [
  { metric: 'Accuracy', lr: 82, dt: 76, rf: 98 },
  { metric: 'Precision', lr: 79, dt: 74, rf: 96 },
  { metric: 'Recall', lr: 81, dt: 78, rf: 97 },
  { metric: 'F1 Score', lr: 80, dt: 76, rf: 97 },
  { metric: 'AUC-ROC', lr: 85, dt: 78, rf: 99 },
];

const modelDetails = [
  { icon: Brain, name: 'Logistic Regression', description: 'Statistical model using logistic function to estimate probability of heart disease.', accuracy: 82, strengths: ['Interpretable results', 'Fast training', 'Low overfitting risk'], weaknesses: ['Linear decision boundary', 'Feature engineering needed'] },
  { icon: TreePine, name: 'Decision Tree', description: 'Tree-structured model that splits data based on feature thresholds for classification.', accuracy: 76, strengths: ['Easy to visualize', 'No feature scaling needed', 'Handles non-linearity'], weaknesses: ['Prone to overfitting', 'Unstable with small changes'] },
  { icon: Cpu, name: 'Random Forest', description: 'Ensemble of decision trees using bagging and random feature selection for robust predictions.', accuracy: 98, strengths: ['High accuracy', 'Robust to noise', 'Feature importance ranking'], weaknesses: ['Less interpretable', 'Slower inference'] },
];

export default function DashboardModelsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Model Performance</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Machine learning model comparison and analysis</p>
      </motion.div>
      <div className="grid lg:grid-cols-3 gap-4">
        {modelDetails.map((model, i) => (
          <motion.div key={model.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-500 flex items-center justify-center"><model.icon className="w-5 h-5" /></div>
              <div><h3 className="font-semibold">{model.name}</h3><p className="text-xs text-slate-500 dark:text-slate-400">{model.accuracy}% accuracy</p></div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{model.description}</p>
            <div className="space-y-2">
              <div><h4 className="text-xs font-semibold text-secondary-600 dark:text-secondary-400 mb-1">Strengths</h4>{model.strengths.map(s => (<p key={s} className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-secondary-400" />{s}</p>))}</div>
              <div><h4 className="text-xs font-semibold text-danger-600 dark:text-danger-400 mb-1">Limitations</h4>{model.weaknesses.map(w => (<p key={w} className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-danger-400" />{w}</p>))}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Performance Metrics Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={modelPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" domain={[60, 100]} />
              <Tooltip /><Legend />
              <Bar dataKey="accuracy" fill="#2563eb" name="Accuracy" radius={[2, 2, 0, 0]} />
              <Bar dataKey="precision" fill="#10b981" name="Precision" radius={[2, 2, 0, 0]} />
              <Bar dataKey="recall" fill="#f59e0b" name="Recall" radius={[2, 2, 0, 0]} />
              <Bar dataKey="f1Score" fill="#ef4444" name="F1 Score" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Model Radar Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <PolarRadiusAxis angle={30} domain={[60, 100]} tick={{ fontSize: 10 }} stroke="#94a3b8" />
              <Radar name="Logistic Regression" dataKey="lr" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} />
              <Radar name="Decision Tree" dataKey="dt" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} />
              <Radar name="Random Forest" dataKey="rf" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
