import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Activity, FileText, Shield, Smartphone, BarChart3, Lock, Globe, Clock } from 'lucide-react';

const features = [
  { icon: Brain, title: 'AI-Powered Prediction', description: 'Advanced machine learning algorithms analyze clinical parameters to predict heart disease risk with 98% accuracy.', details: ['Random Forest Classifier', 'Logistic Regression', 'Decision Tree Analysis', 'Ensemble Methods'] },
  { icon: Activity, title: 'Real-Time Clinical Analysis', description: 'Instantly process blood pressure, cholesterol, ECG data, and other vital health indicators for comprehensive assessment.', details: ['Blood Pressure Analysis', 'Cholesterol Monitoring', 'ECG Interpretation', 'Heart Rate Assessment'] },
  { icon: FileText, title: 'Comprehensive Reports', description: 'Generate detailed medical reports with risk scores, recommendations, and clinical insights ready for doctor review.', details: ['PDF Export', 'Print-Ready Format', 'Clinical Notes', 'Risk Score Visualization'] },
  { icon: Shield, title: 'Preventive Healthcare', description: 'Early detection enables timely intervention, reducing the risk of severe cardiac events through preventive measures.', details: ['Early Warning System', 'Risk Trend Analysis', 'Preventive Protocols', 'Health Monitoring'] },
  { icon: Lock, title: 'Data Security & Privacy', description: 'HIPAA-compliant architecture ensures patient data remains secure with end-to-end encryption and access controls.', details: ['End-to-End Encryption', 'HIPAA Compliance', 'Access Control', 'Audit Logging'] },
  { icon: Smartphone, title: 'Rural Healthcare Support', description: 'Designed for underserved regions with mobile-first design, offline capability, and low bandwidth optimization.', details: ['Mobile-First Design', 'Offline Capability', 'Low Bandwidth Mode', 'Simple Interface'] },
  { icon: BarChart3, title: 'Analytics Dashboard', description: 'Comprehensive analytics with interactive charts, model performance metrics, and population health insights.', details: ['Risk Distribution Charts', 'Trend Analysis', 'Model Comparison', 'Population Insights'] },
  { icon: Globe, title: 'Accessible Anywhere', description: 'Cloud-based platform accessible from any device, ensuring healthcare professionals can screen patients anywhere.', details: ['Cross-Platform', 'Cloud-Based', 'Multi-Device Sync', 'Global Access'] },
  { icon: Clock, title: 'Instant Results', description: 'Get risk assessment results in seconds, not hours. AI models process clinical data and deliver insights immediately.', details: ['Real-Time Processing', 'Sub-Second Response', 'Instant Notifications', 'Quick Turnaround'] },
];

export default function FeaturesPage() {
  return (
    <div className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold">Platform <span className="text-primary-500">Features</span></h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Discover the comprehensive tools and capabilities that make HeartGuard AI the leading heart disease risk prediction platform.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-700 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">{f.description}</p>
              <ul className="space-y-1.5">
                {f.details.map(d => (
                  <li key={d} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />{d}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/prediction" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-base font-semibold text-white bg-primary-500 hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25">
            Try Prediction Now
          </Link>
        </div>
      </div>
    </div>
  );
}
