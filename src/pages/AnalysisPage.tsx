import { motion } from 'framer-motion';
import { Heart, Brain, Activity, Cpu } from 'lucide-react';
import { usePrediction } from '../context/PredictionContext';

const stages = [
  { icon: Activity, text: 'Collecting Health Data...', delay: 0 },
  { icon: Brain, text: 'Analyzing Clinical Parameters...', delay: 1 },
  { icon: Cpu, text: 'Running Random Forest Model...', delay: 2 },
  { icon: Heart, text: 'Generating Risk Assessment...', delay: 3 },
];

export default function AnalysisPage() {
  const { isAnalyzing } = usePrediction();
  if (!isAnalyzing) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 dark:bg-slate-950 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-primary-500/30 animate-ping" style={{ animationDuration: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-primary-500/20 animate-ping" style={{ animationDuration: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] rounded-full border border-primary-500/10 animate-ping" style={{ animationDuration: '4s' }} />
      </div>
      <div className="relative text-center z-10">
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }} className="mb-8">
          <Heart className="w-24 h-24 text-primary-400 fill-primary-400 mx-auto" />
        </motion.div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">AI Analysis in Progress</h2>
        <p className="text-slate-400 mb-10">Processing your health data with machine learning</p>
        <div className="space-y-4 max-w-sm mx-auto">
          {stages.map((s) => (
            <motion.div key={s.text} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: s.delay }} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: s.delay }}>
                <s.icon className="w-5 h-5 text-primary-400" />
              </motion.div>
              <span className="text-sm text-slate-200">{s.text}</span>
              <motion.div className="ml-auto w-2 h-2 rounded-full bg-primary-400" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: s.delay + 0.5 }} />
            </motion.div>
          ))}
        </div>
        <motion.div className="mt-10 max-w-xs mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-primary-500 to-secondary-400 rounded-full" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 4, ease: 'easeInOut' }} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
