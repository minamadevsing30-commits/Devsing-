import React from 'react';
import { ShieldCheckIcon, UsersIcon, TrendingUpIcon, CheckCircleIcon } from './Icons';
import { EarningsEstimator } from './EarningsEstimator';

export const HeroSection: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Main Value Prop */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl opacity-60"></div>
        
        <div className="relative z-10">
          <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-full">
            New Platform 2025
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
            Start your income journey <br />
            <span className="text-indigo-600">Mobile Se Asaan.</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mb-8 leading-relaxed">
            Simple sharing + team growth = consistent income. A transparent ecosystem designed for everyone. Zero technical knowledge required.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<ShieldCheckIcon className="w-6 h-6 text-emerald-500" />}
              title="Zero Risk"
              desc="Low activation, high support structure."
            />
            <FeatureCard 
              icon={<UsersIcon className="w-6 h-6 text-indigo-500" />}
              title="Team Rewards"
              desc="Unlock 7-level deep growth income."
            />
            <FeatureCard 
              icon={<TrendingUpIcon className="w-6 h-6 text-cyan-500" />}
              title="Instant Payouts"
              desc="Seamless UPI & Bank withdrawals."
            />
          </div>
        </div>
      </div>

      {/* Two Column Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Work System */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 h-full">
          <h3 className="text-xl font-bold text-slate-900 mb-6">How It Works</h3>
          <ul className="space-y-4">
            {[
              'Daily sharing on WhatsApp & Socials',
              'Use ready-made posts & videos',
              'Mentor-led Zoom trainings',
              'Automatic tracking & analytics'
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600 font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-sm text-slate-500 text-center">
              "Success is not about working hard, it's about working smart together."
            </p>
          </div>
        </div>

        {/* Calculator */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl p-8 shadow-lg text-white h-full">
          <h3 className="text-xl font-bold mb-2">Income Estimator</h3>
          <p className="text-indigo-200 text-sm mb-6">See potential monthly earnings based on team size.</p>
          <EarningsEstimator />
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow duration-300">
    <div className="mb-3 bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm">
      {icon}
    </div>
    <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
    <p className="text-sm text-slate-500 leading-snug">{desc}</p>
  </div>
);