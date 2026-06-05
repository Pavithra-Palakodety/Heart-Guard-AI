import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Stethoscope, Activity, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { usePrediction } from '../context/PredictionContext';
import { predictRisk } from '../utils/predictionEngine';
import type { PredictionFormData } from '../types';

const personalSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number({ message: 'Age is required' }).min(1, 'Enter a valid age').max(120, 'Enter a valid age'),
  gender: z.enum(['male', 'female', 'other'], { message: 'Select gender' }),
});

const clinicalSchema = z.object({
  bloodPressure: z.number({ message: 'Required' }).min(60, 'Too low').max(250, 'Too high'),
  cholesterol: z.number({ message: 'Required' }).min(50, 'Too low').max(600, 'Too high'),
  bloodSugar: z.number({ message: 'Required' }).min(30, 'Too low').max(500, 'Too high'),
  heartRate: z.number({ message: 'Required' }).min(30, 'Too low').max(220, 'Too high'),
});

const ecgSchema = z.object({
  chestPainType: z.enum(['typical-angina', 'atypical-angina', 'non-anginal', 'asymptomatic'], { message: 'Required' }),
  restingECG: z.enum(['normal', 'st-t-abnormality', 'lv-hypertrophy'], { message: 'Required' }),
  exerciseAngina: z.enum(['yes', 'no'], { message: 'Required' }),
  stDepression: z.number({ message: 'Required' }).min(0, 'Must be >= 0').max(10, 'Too high'),
  stSlope: z.enum(['upsloping', 'flat', 'downsloping'], { message: 'Required' }),
});

const fullSchema = personalSchema.merge(clinicalSchema).merge(ecgSchema);
type FullFormData = z.infer<typeof fullSchema>;

const steps = [
  { title: 'Personal Information', icon: User },
  { title: 'Clinical Data', icon: Stethoscope },
  { title: 'ECG Information', icon: Activity },
];

function InputField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      {children}
      {error && <p className="flex items-center gap-1 text-xs text-danger-500"><AlertCircle className="w-3 h-3" />{error}</p>}
    </div>
  );
}

const inputClass = 'w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm';
const selectClass = inputClass;

export default function PredictionPage() {
  const [step, setStep] = useState(0);
  const { setResult, setIsAnalyzing } = usePrediction();
  const navigate = useNavigate();

  const form = useForm<FullFormData>({
    resolver: zodResolver(fullSchema),
    defaultValues: { name: '', stDepression: 0 },
    mode: 'onBlur',
  });

  const { register, handleSubmit, formState: { errors }, trigger } = form;

  const stepFields = [
    ['name', 'age', 'gender'] as const,
    ['bloodPressure', 'cholesterol', 'bloodSugar', 'heartRate'] as const,
    ['chestPainType', 'restingECG', 'exerciseAngina', 'stDepression', 'stSlope'] as const,
  ];

  const onNext = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep(s => Math.min(s + 1, 2));
  };

  const onPrev = () => setStep(s => Math.max(s - 1, 0));

  const onSubmit = (data: FullFormData) => {
    const formData: PredictionFormData = {
      personal: { name: data.name, age: data.age, gender: data.gender },
      clinical: { bloodPressure: data.bloodPressure, cholesterol: data.cholesterol, bloodSugar: data.bloodSugar, heartRate: data.heartRate },
      ecg: { chestPainType: data.chestPainType, restingECG: data.restingECG, exerciseAngina: data.exerciseAngina, stDepression: data.stDepression, stSlope: data.stSlope },
    };
    setIsAnalyzing(true);
    navigate('/analysis');
    setTimeout(() => {
      const result = predictRisk(formData);
      setResult(result);
      setIsAnalyzing(false);
      navigate('/results');
    }, 4500);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold">Heart Disease <span className="text-primary-500">Risk Prediction</span></h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Enter patient data for AI-powered risk assessment</p>
        </motion.div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            {steps.map((s, i) => (
              <div key={s.title} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${i <= step ? 'bg-primary-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'}`}>{i + 1}</div>
                <span className={`hidden sm:block text-sm font-medium ${i <= step ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400'}`}>{s.title}</span>
              </div>
            ))}
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div className="h-full bg-primary-500 rounded-full" animate={{ width: `${((step + 1) / 3) * 100}%` }} transition={{ duration: 0.3 }} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-500 flex items-center justify-center"><User className="w-5 h-5" /></div>
                    <h2 className="text-lg font-semibold">Personal Information</h2>
                  </div>
                  <InputField label="Full Name" error={errors.name?.message}>
                    <input {...register('name')} className={inputClass} placeholder="John Doe" />
                  </InputField>
                  <InputField label="Age" error={errors.age?.message}>
                    <input {...register('age', { valueAsNumber: true })} type="number" className={inputClass} placeholder="45" />
                  </InputField>
                  <InputField label="Gender" error={errors.gender?.message}>
                    <select {...register('gender')} className={selectClass}>
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </InputField>
                </motion.div>
              )}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-secondary-50 dark:bg-secondary-900/20 text-secondary-500 flex items-center justify-center"><Stethoscope className="w-5 h-5" /></div>
                    <h2 className="text-lg font-semibold">Clinical Data</h2>
                  </div>
                  <InputField label="Blood Pressure (mmHg)" error={errors.bloodPressure?.message}>
                    <input {...register('bloodPressure', { valueAsNumber: true })} type="number" className={inputClass} placeholder="120" />
                  </InputField>
                  <InputField label="Cholesterol (mg/dL)" error={errors.cholesterol?.message}>
                    <input {...register('cholesterol', { valueAsNumber: true })} type="number" className={inputClass} placeholder="200" />
                  </InputField>
                  <InputField label="Blood Sugar (mg/dL)" error={errors.bloodSugar?.message}>
                    <input {...register('bloodSugar', { valueAsNumber: true })} type="number" className={inputClass} placeholder="100" />
                  </InputField>
                  <InputField label="Heart Rate (bpm)" error={errors.heartRate?.message}>
                    <input {...register('heartRate', { valueAsNumber: true })} type="number" className={inputClass} placeholder="72" />
                  </InputField>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-warning-50 dark:bg-warning-900/20 text-warning-500 flex items-center justify-center"><Activity className="w-5 h-5" /></div>
                    <h2 className="text-lg font-semibold">ECG Information</h2>
                  </div>
                  <InputField label="Chest Pain Type" error={errors.chestPainType?.message}>
                    <select {...register('chestPainType')} className={selectClass}>
                      <option value="">Select type</option>
                      <option value="typical-angina">Typical Angina</option>
                      <option value="atypical-angina">Atypical Angina</option>
                      <option value="non-anginal">Non-Anginal Pain</option>
                      <option value="asymptomatic">Asymptomatic</option>
                    </select>
                  </InputField>
                  <InputField label="Resting ECG" error={errors.restingECG?.message}>
                    <select {...register('restingECG')} className={selectClass}>
                      <option value="">Select result</option>
                      <option value="normal">Normal</option>
                      <option value="st-t-abnormality">ST-T Wave Abnormality</option>
                      <option value="lv-hypertrophy">Left Ventricular Hypertrophy</option>
                    </select>
                  </InputField>
                  <InputField label="Exercise-Induced Angina" error={errors.exerciseAngina?.message}>
                    <select {...register('exerciseAngina')} className={selectClass}>
                      <option value="">Select</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </InputField>
                  <InputField label="ST Depression (oldpeak)" error={errors.stDepression?.message}>
                    <input {...register('stDepression', { valueAsNumber: true })} type="number" step="0.1" className={inputClass} placeholder="0.0" />
                  </InputField>
                  <InputField label="ST Slope" error={errors.stSlope?.message}>
                    <select {...register('stSlope')} className={selectClass}>
                      <option value="">Select slope</option>
                      <option value="upsloping">Upsloping</option>
                      <option value="flat">Flat</option>
                      <option value="downsloping">Downsloping</option>
                    </select>
                  </InputField>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
              {step > 0 ? (
                <button type="button" onClick={onPrev} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              ) : <div />}
              {step < 2 ? (
                <button type="button" onClick={onNext} className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-500 hover:bg-primary-600 transition-colors">
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button type="submit" className="flex items-center gap-2 px-8 py-3 rounded-xl text-base font-semibold text-white bg-primary-500 hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25">
                  Analyze Risk <Activity className="w-5 h-5" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
