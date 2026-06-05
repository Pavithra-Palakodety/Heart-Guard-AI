import { Link } from 'react-router-dom';
import { Heart, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const links = [
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Service', to: '#' },
    { label: 'Documentation', to: '#' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-6 h-6 text-primary-400 fill-primary-400" />
              <span className="text-lg font-bold text-white">HeartGuard <span className="text-primary-400">AI</span></span>
            </div>
            <p className="text-sm leading-relaxed">
              AI-powered Heart Disease Risk Prediction System for Preventive Healthcare and Rural Medical Support.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {links.map(link => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm hover:text-primary-400 transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: Github, label: 'GitHub' },
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Twitter, label: 'Twitter' },
              ].map(({ icon: Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="p-2 rounded-lg bg-slate-800 hover:bg-primary-500/20 hover:text-primary-400 transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-slate-800 text-center">
          <p className="text-sm">&copy; 2026 HeartGuard AI. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
