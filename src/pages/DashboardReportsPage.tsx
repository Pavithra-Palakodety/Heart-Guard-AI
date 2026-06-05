import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, Download, Eye, Heart } from 'lucide-react';
import { usePrediction } from '../context/PredictionContext';

const recentReports = [
  { id: 1, patient: 'Rajesh Kumar', date: '2026-06-01', risk: 72, level: 'High' },
  { id: 2, patient: 'Priya Sharma', date: '2026-06-02', risk: 35, level: 'Moderate' },
  { id: 3, patient: 'Ahmed Khan', date: '2026-06-03', risk: 18, level: 'Low' },
  { id: 4, patient: 'Maria Das', date: '2026-06-04', risk: 65, level: 'High' },
  { id: 5, patient: 'Suresh Patel', date: '2026-06-05', risk: 42, level: 'Moderate' },
];

export default function DashboardReportsPage() {
  const { result } = usePrediction();

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Reports</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Patient risk assessment reports</p>
      </motion.div>
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-800/30 text-primary-600 flex items-center justify-center"><FileText className="w-5 h-5" /></div>
              <div><h3 className="font-semibold">Latest Report: {result.formData.personal.name}</h3><p className="text-sm text-slate-500 dark:text-slate-400">Risk Score: {result.riskScore}% | {new Date(result.timestamp).toLocaleDateString()}</p></div>
            </div>
            <Link to="/report" className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-primary-600 dark:text-primary-400 bg-white dark:bg-slate-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"><Eye className="w-4 h-4" />View</Link>
          </div>
        </motion.div>
      )}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold mb-4">Recent Reports</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 font-semibold text-slate-500 dark:text-slate-400">Patient</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-500 dark:text-slate-400">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-500 dark:text-slate-400">Risk Score</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-500 dark:text-slate-400">Level</th>
                <th className="text-right py-3 px-4 font-semibold text-slate-500 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.map(r => (
                <tr key={r.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-medium">{r.patient}</td>
                  <td className="py-3 px-4 text-slate-500 dark:text-slate-400">{r.date}</td>
                  <td className="py-3 px-4"><span className={`font-semibold ${r.level === 'High' ? 'text-danger-500' : r.level === 'Moderate' ? 'text-warning-500' : 'text-secondary-500'}`}>{r.risk}%</span></td>
                  <td className="py-3 px-4"><span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${r.level === 'High' ? 'bg-danger-100 dark:bg-danger-800 text-danger-700 dark:text-danger-300' : r.level === 'Moderate' ? 'bg-warning-100 dark:bg-warning-800 text-warning-700 dark:text-warning-300' : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300'}`}>{r.level}</span></td>
                  <td className="py-3 px-4 text-right">
                    <button className="p-1.5 rounded-lg text-slate-400 hover:text-primary-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><Eye className="w-4 h-4" /></button>
                    <button className="p-1.5 rounded-lg text-slate-400 hover:text-primary-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><Download className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {!result && (
        <div className="text-center py-12">
          <Heart className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <p className="text-slate-500 dark:text-slate-400">No prediction reports yet.</p>
          <Link to="/prediction" className="mt-3 inline-block text-primary-500 hover:text-primary-600 font-medium text-sm">Start a prediction to generate a report</Link>
        </div>
      )}
    </div>
  );
}
