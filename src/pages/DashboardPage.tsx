import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from 'recharts';
import { TrendingUp, Users, AlertTriangle, Heart } from 'lucide-react';
import { dashboardStats, riskDistributionData, predictionTrendsData, patientCategoryData } from '../utils/mockData';

const statCards = [
  { label: 'Total Screenings', value: dashboardStats.totalScreenings, icon: Users, color: 'primary', change: '+12%' },
  { label: 'High Risk', value: dashboardStats.highRiskCount, icon: AlertTriangle, color: 'danger', change: '+3%' },
  { label: 'Low Risk', value: dashboardStats.lowRiskCount, icon: Heart, color: 'secondary', change: '+8%' },
  { label: 'Avg Risk Score', value: dashboardStats.averageRiskScore, icon: TrendingUp, color: 'warning', change: '-2%' },
];

const colorStyles: Record<string, { bg: string; text: string; iconBg: string }> = {
  primary: { bg: 'bg-primary-50 dark:bg-primary-900/20', text: 'text-primary-600 dark:text-primary-400', iconBg: 'bg-primary-100 dark:bg-primary-800/30 text-primary-600 dark:text-primary-400' },
  danger: { bg: 'bg-danger-50 dark:bg-danger-900/20', text: 'text-danger-600 dark:text-danger-400', iconBg: 'bg-danger-100 dark:bg-danger-800/30 text-danger-600 dark:text-danger-400' },
  secondary: { bg: 'bg-secondary-50 dark:bg-secondary-900/20', text: 'text-secondary-600 dark:text-secondary-400', iconBg: 'bg-secondary-100 dark:bg-secondary-800/30 text-secondary-600 dark:text-secondary-400' },
  warning: { bg: 'bg-warning-50 dark:bg-warning-900/20', text: 'text-warning-600 dark:text-warning-400', iconBg: 'bg-warning-100 dark:bg-warning-800/30 text-warning-600 dark:text-warning-400' },
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Heart disease screening analytics and insights</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => {
          const styles = colorStyles[card.color];
          return (
            <motion.div key={card.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className={`p-5 rounded-2xl ${styles.bg} border border-slate-200 dark:border-slate-800`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${styles.iconBg}`}><card.icon className="w-5 h-5" /></div>
                <span className="text-xs font-medium text-secondary-500">{card.change}</span>
              </div>
              <div className={`text-2xl font-bold ${styles.text}`}>{card.value.toLocaleString()}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{card.label}</div>
            </motion.div>
          );
        })}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={riskDistributionData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                {riskDistributionData.map((entry, i) => (<Cell key={i} fill={entry.fill} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Prediction Trends</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={predictionTrendsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="screenings" stroke="#2563eb" strokeWidth={2} dot={false} name="Screenings" />
              <Line type="monotone" dataKey="highRisk" stroke="#ef4444" strokeWidth={2} dot={false} name="High Risk" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Patient Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={patientCategoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="category" tick={{ fontSize: 10 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="count" name="Patients">
                {patientCategoryData.map((entry, i) => (<Cell key={i} fill={entry.color} />))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Monthly Screening Statistics</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={[
              { month: 'Jan', count: 120 }, { month: 'Feb', count: 145 }, { month: 'Mar', count: 168 },
              { month: 'Apr', count: 192 }, { month: 'May', count: 215 }, { month: 'Jun', count: 248 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" name="Screenings" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
