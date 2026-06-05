import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Activity, Brain, Shield, ArrowRight, Stethoscope, Wifi, WifiOff, Smartphone, Zap, FileText } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-primary-50 dark:from-slate-950 dark:via-slate-900 dark:to-primary-950">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 dark:bg-primary-800/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary-200/30 dark:bg-secondary-800/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium mb-6">
              <Activity className="w-4 h-4" />
              AI-Powered Healthcare
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Early Detection <span className="text-primary-500">Saves Lives</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
              AI-powered Heart Disease Risk Prediction System for Preventive Healthcare and Rural Medical Support. Get instant risk assessment with clinical-grade accuracy.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/prediction" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-semibold text-white bg-primary-500 hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25">
                Predict Risk <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#features" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors shadow-sm">
                Learn More
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-secondary-500" /> HIPAA Compliant</div>
              <div className="flex items-center gap-2"><Brain className="w-4 h-4 text-primary-500" /> ML Powered</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-heartbeat"><Heart className="w-24 h-24 text-primary-500 fill-primary-500 drop-shadow-2xl" /></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border-2 border-primary-300/40 dark:border-primary-600/30 animate-ping" style={{ animationDuration: '3s' }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full border border-primary-200/30 dark:border-primary-700/20 animate-ping" style={{ animationDuration: '4s' }} />
              </div>
              <svg className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-64 h-16 overflow-visible" viewBox="0 0 200 40">
                <path d="M0,20 L40,20 L50,20 L55,5 L60,35 L65,10 L70,20 L80,20 L120,20 L130,20 L135,5 L140,35 L145,10 L150,20 L200,20" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="200">
                  <animate attributeName="stroke-dashoffset" from="200" to="0" dur="2s" repeatCount="indefinite" />
                </path>
              </svg>
              {[
                { className: 'top-2 left-8', delay: 0 },
                { className: 'top-8 right-4', delay: 1 },
                { className: 'bottom-12 left-4', delay: 2 },
              ].map((pos, i) => (
                <div key={i} className={`absolute ${pos.className} animate-float`} style={{ animationDelay: `${pos.delay}s` }}>
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center">
                    {[<Brain key="b" className="w-5 h-5 text-primary-500" />, <Activity key="a" className="w-5 h-5 text-secondary-500" />, <Stethoscope key="s" className="w-5 h-5 text-warning-500" />][i]}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count } = useCountUp(value, 2000);
  return (
    <div className="text-center p-6">
      <div className="text-4xl sm:text-5xl font-extrabold text-primary-500">{count.toLocaleString()}{suffix}</div>
      <div className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">{label}</div>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <StatItem value={98} suffix="%" label="Prediction Accuracy" />
          <StatItem value={10000} suffix="+" label="Patient Records" />
          <StatItem value={3} suffix="" label="Machine Learning Models" />
          <div className="text-center p-6">
            <div className="text-4xl sm:text-5xl font-extrabold text-secondary-500">24/7</div>
            <div className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">Risk Assessment</div>
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  { icon: Brain, title: 'Smart Prediction', desc: 'AI-driven disease risk assessment using advanced machine learning models', color: 'primary' },
  { icon: Activity, title: 'Clinical Analysis', desc: 'Analyze patient health indicators with comprehensive clinical data processing', color: 'secondary' },
  { icon: FileText, title: 'Instant Reports', desc: 'Generate professional medical reports immediately after risk assessment', color: 'warning' },
  { icon: Shield, title: 'Preventive Healthcare', desc: 'Early intervention support to prevent heart disease before it develops', color: 'primary' },
  { icon: Heart, title: 'Secure Data Handling', desc: 'Privacy-focused architecture with HIPAA-compliant data protection', color: 'danger' },
  { icon: Smartphone, title: 'Rural Healthcare Support', desc: 'Designed for underserved regions with low bandwidth and offline capability', color: 'secondary' },
] as const;

const colorMap: Record<string, string> = {
  primary: 'bg-primary-50 dark:bg-primary-900/20 text-primary-500',
  secondary: 'bg-secondary-50 dark:bg-secondary-900/20 text-secondary-500',
  warning: 'bg-warning-50 dark:bg-warning-900/20 text-warning-500',
  danger: 'bg-danger-50 dark:bg-danger-900/20 text-danger-500',
};

function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Powerful <span className="text-primary-500">Features</span></h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Comprehensive tools for heart disease risk prediction and preventive healthcare management.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg hover:border-primary-200 dark:hover:border-primary-700 transition-all duration-300">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorMap[f.color]} mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RuralSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-500 to-primary-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full border-2 border-white" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full border border-white" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Healthcare Access for Rural Communities</h2>
            <p className="text-primary-100 text-lg leading-relaxed mb-8">Bridging the healthcare gap with technology designed for underserved regions. Our platform ensures quality cardiac screening reaches every community.</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Smartphone, label: 'Mobile Friendly' },
                { icon: WifiOff, label: 'Offline Ready' },
                { icon: Wifi, label: 'Low Bandwidth' },
                { icon: Zap, label: 'Instant Screening' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative w-72 h-72">
              <div className="absolute inset-0 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <div className="text-center">
                  <Stethoscope className="w-20 h-20 mx-auto mb-4 opacity-90" />
                  <p className="text-lg font-semibold">Healthcare Worker</p>
                  <p className="text-sm text-primary-100 mt-1">Serving Rural India</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-xl bg-secondary-400/20 backdrop-blur-sm border border-secondary-300/30 flex items-center justify-center animate-float">
                <Heart className="w-8 h-8 text-secondary-300 fill-secondary-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <RuralSection />
    </>
  );
}
