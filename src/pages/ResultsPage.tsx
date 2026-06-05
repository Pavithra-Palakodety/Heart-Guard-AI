import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, AlertTriangle, Shield, Activity, Clock, Brain, Download, Calendar, Stethoscope, Monitor, Pill, Utensils, Footprints, Clipboard } from 'lucide-react';
import { usePrediction } from '../context/PredictionContext';

const iconMap: Record<string, React.ElementType> = {
  heart: Heart, calendar: Calendar, activity: Activity, utensils: Utensils, footprints: Footprints,
  brain: Brain, clipboard: Clipboard, stethoscope: Stethoscope, 'test-tube': Activity,
  monitor: Monitor, pill: Pill, alert: AlertTriangle,
};

const priorityColors = {
  low: 'bg-secondary-50 dark:bg-secondary-900/20 border-secondary-200 dark:border-secondary-800',
  medium: 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-800',
  high: 'bg-danger-50 dark:bg-danger-900/20 border-danger-200 dark:border-danger-800',
};

const priorityBadge = {
  low: 'bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300',
  medium: 'bg-warning-100 dark:bg-warning-800 text-warning-700 dark:text-warning-300',
  high: 'bg-danger-100 dark:bg-danger-800 text-danger-700 dark:text-danger-300',
};

const riskColors = {
  low: { text: 'text-secondary-500', bg: 'bg-secondary-50 dark:bg-secondary-900/20', ring: 'stroke-secondary-500' },
  moderate: { text: 'text-warning-500', bg: 'bg-warning-50 dark:bg-warning-900/20', ring: 'stroke-warning-500' },
  high: { text: 'text-danger-500', bg: 'bg-danger-50 dark:bg-danger-900/20', ring: 'stroke-danger-500' },
};

function RiskGauge({ score, level }: { score: number; level: string }) {
  const colors = riskColors[level as keyof typeof riskColors];
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-48 h-48 -rotate-90" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="70" fill="none" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="12" />
        <motion.circle cx="80" cy="80" r="70" fill="none" className={colors.ring} strokeWidth="12" strokeLinecap="round" strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: offset }} transition={{ duration: 1.5, ease: 'easeOut' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-4xl font-extrabold ${colors.text}`}>{score}%</span>
        <span className="text-sm text-slate-500 dark:text-slate-400 mt-1">Risk Score</span>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const { result } = usePrediction();
  if (!result) return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="text-center">
        <Heart className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-slate-600 dark:text-slate-300">No prediction results yet</h2>
        <Link to="/prediction" className="mt-4 inline-block text-primary-500 hover:text-primary-600 font-medium">Start a prediction</Link>
      </div>
    </div>
  );

  const colors = riskColors[result.riskLevel];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold">Prediction Results</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-300">AI-powered heart disease risk assessment</p>
          </div>

          <div className={`p-8 rounded-2xl ${colors.bg} border border-slate-200 dark:border-slate-800 mb-8`}>
            <RiskGauge score={result.riskScore} level={result.riskLevel} />
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                {result.riskLevel === 'high' && <AlertTriangle className="w-5 h-5 text-danger-500" />}
                {result.riskLevel === 'moderate' && <Shield className="w-5 h-5 text-warning-500" />}
                {result.riskLevel === 'low' && <Heart className="w-5 h-5 text-secondary-500" />}
                <span className={`text-lg font-bold ${colors.text}`}>
                  {result.riskLevel === 'high' ? 'High Risk' : result.riskLevel === 'moderate' ? 'Moderate Risk' : 'Low Risk'} of Heart Disease
                </span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Model Used', value: result.modelUsed, icon: Brain },
              { label: 'Confidence', value: `${result.confidence}%`, icon: Activity },
              { label: 'Analysis Time', value: new Date(result.timestamp).toLocaleString(), icon: Clock },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm mb-1"><Icon className="w-4 h-4" />{label}</div>
                <div className="font-semibold text-sm">{value}</div>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Recommendations</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {result.recommendations.map((rec) => {
                const Icon = iconMap[rec.icon] || Heart;
                return (
                  <motion.div key={rec.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-4 rounded-xl border ${priorityColors[rec.priority]}`}>
                    <div className="flex items-start gap-3">
                      <Icon className="w-5 h-5 mt-0.5 text-slate-600 dark:text-slate-300 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-sm font-semibold">{rec.title}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityBadge[rec.priority]}`}>{rec.priority}</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{rec.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-8">
            <h2 className="text-lg font-bold mb-4">Patient Information</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div><span className="text-slate-500 dark:text-slate-400">Name:</span> <span className="font-medium ml-2">{result.formData.personal.name}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Age:</span> <span className="font-medium ml-2">{result.formData.personal.age}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Gender:</span> <span className="font-medium ml-2 capitalize">{result.formData.personal.gender}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Blood Pressure:</span> <span className="font-medium ml-2">{result.formData.clinical.bloodPressure} mmHg</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Cholesterol:</span> <span className="font-medium ml-2">{result.formData.clinical.cholesterol} mg/dL</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Blood Sugar:</span> <span className="font-medium ml-2">{result.formData.clinical.bloodSugar} mg/dL</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Heart Rate:</span> <span className="font-medium ml-2">{result.formData.clinical.heartRate} bpm</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Chest Pain:</span> <span className="font-medium ml-2 capitalize">{result.formData.ecg.chestPainType.replace('-', ' ')}</span></div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/report" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-primary-500 hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25">
              <Download className="w-4 h-4" /> View Report
            </Link>
            <Link to="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors">
              <Activity className="w-4 h-4" /> Analytics Dashboard
            </Link>
            <Link to="/prediction" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors">
              New Prediction
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
