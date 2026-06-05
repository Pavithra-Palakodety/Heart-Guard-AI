import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Heart, Brain } from 'lucide-react';
import { toast } from 'react-toastify';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const onSubmit = () => {
    toast.success('Message sent successfully! We will get back to you soon.');
    reset();
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold">Get in <span className="text-primary-500">Touch</span></h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Have questions? We'd love to hear from you.</p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
                  <input {...register('name')} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm" placeholder="John Doe" />
                  {errors.name && <p className="mt-1 text-xs text-danger-500">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
                  <input {...register('email')} type="email" className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm" placeholder="john@example.com" />
                  {errors.email && <p className="mt-1 text-xs text-danger-500">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Message</label>
                  <textarea {...register('message')} rows={4} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm resize-none" placeholder="How can we help you?" />
                  {errors.message && <p className="mt-1 text-xs text-danger-500">{errors.message.message}</p>}
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-primary-500 hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25">
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-6">
            <div className="relative p-8 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white overflow-hidden">
              <div className="absolute top-4 right-4 opacity-20"><Heart className="w-24 h-24" /></div>
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <Brain className="w-8 h-8" />
                  <div><h3 className="text-lg font-bold">HeartGuard AI</h3><p className="text-primary-100 text-sm">AI Healthcare Assistant</p></div>
                </div>
                <p className="text-primary-100 text-sm leading-relaxed mb-6">Our AI-powered system is ready to assist you with heart disease risk assessment and preventive healthcare guidance.</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'contact@heartguard.ai' },
                { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
                { icon: MapPin, label: 'Address', value: 'Healthcare Innovation Hub, San Francisco, CA' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-500 flex items-center justify-center flex-shrink-0"><Icon className="w-5 h-5" /></div>
                  <div><h4 className="text-sm font-semibold">{label}</h4><p className="text-sm text-slate-500 dark:text-slate-400">{value}</p></div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
