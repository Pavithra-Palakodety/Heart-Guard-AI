import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { predictionTrendsData } from '../utils/mockData';

const accuracyData = [
  { month: 'Jan', lr: 78, dt: 72, rf: 94 },
  { month: 'Feb', lr: 80, dt: 74, rf: 95 },
  { month: 'Mar', lr: 79, dt: 73, rf: 96 },
  { month: 'Apr', lr: 81, dt: 75, rf: 96 },
  { month: 'May', lr: 82, dt: 76, rf: 97 },
  { month: 'Jun', lr: 83, dt: 76, rf: 98 },
];

export default function DashboardChartsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Charts & Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Detailed visual analytics and trend analysis</p>
      </motion.div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Prediction Trends (12 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={predictionTrendsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip /><Legend />
              <Area type="monotone" dataKey="screenings" stroke="#2563eb" fill="#2563eb" fillOpacity={0.1} name="Total Screenings" />
              <Area type="monotone" dataKey="highRisk" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} name="High Risk Cases" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Model Accuracy Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" domain={[60, 100]} />
              <Tooltip /><Legend />
              <Line type="monotone" dataKey="lr" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} name="Logistic Regression" />
              <Line type="monotone" dataKey="dt" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} name="Decision Tree" />
              <Line type="monotone" dataKey="rf" stroke="#2563eb" strokeWidth={2} dot={{ r: 3 }} name="Random Forest" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Risk Score Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={[
              { range: '0-10', count: 120 }, { range: '11-20', count: 280 }, { range: '21-30', count: 350 },
              { range: '31-40', count: 420 }, { range: '41-50', count: 380 }, { range: '51-60', count: 310 },
              { range: '61-70', count: 250 }, { range: '71-80', count: 180 }, { range: '81-90', count: 120 },
              { range: '91-100', count: 60 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="range" tick={{ fontSize: 10 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip />
              <Area type="monotone" dataKey="count" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} name="Patients" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Age vs Average Risk Score</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={[
              { age: '20-30', avgRisk: 12 }, { age: '30-40', avgRisk: 22 }, { age: '40-50', avgRisk: 38 },
              { age: '50-60', avgRisk: 55 }, { age: '60-70', avgRisk: 68 }, { age: '70-80', avgRisk: 76 },
              { age: '80+', avgRisk: 82 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="age" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="avgRisk" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} name="Avg Risk %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
