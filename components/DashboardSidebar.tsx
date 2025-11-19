import React, { useState } from 'react';
import { TeamMember, SignupFormState, StatMetric } from '../types';
import { WalletIcon, TrendingUpIcon, UsersIcon, MessageSquareIcon, ChevronRightIcon } from './Icons';

interface DashboardSidebarProps {
  isLoggedIn: boolean;
  team: TeamMember[];
  onSignup: (data: SignupFormState) => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ isLoggedIn, team, onSignup }) => {
  if (isLoggedIn) {
    return <DashboardView team={team} />;
  }
  return <SignupForm onSignup={onSignup} />;
};

const SignupForm = ({ onSignup }: { onSignup: (data: SignupFormState) => void }) => {
  const [form, setForm] = useState<SignupFormState>({ name: '', phone: '', ref: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup(form);
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900">Join X-Tag Growth</h3>
        <p className="text-slate-500 text-sm mt-1">Activate your ID in 30 seconds.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Amit Sharma"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">Mobile Number</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">Referral Code <span className="text-slate-400 font-normal normal-case">(Optional)</span></label>
          <input
            name="ref"
            value={form.ref}
            onChange={handleChange}
            placeholder="TAG-12345"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-lg shadow-indigo-200 transition-all transform active:scale-95 mt-2 flex items-center justify-center gap-2"
        >
          Activate ID Now
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </form>
      
      <div className="mt-6 pt-6 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-400">
          By joining, you agree to our Terms of Service & Privacy Policy.
        </p>
      </div>
    </div>
  );
};

const DashboardView = ({ team }: { team: TeamMember[] }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6">
      
      {/* Wallet / Quick Stats */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">Quick Dashboard</h3>
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Live</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <StatCard 
            label="Today's Income" 
            value="₹420" 
            icon={<WalletIcon className="w-4 h-4 text-indigo-600"/>} 
            tooltip="Earnings generated today from direct and level bonuses."
          />
          <StatCard 
            label="Weekly Total" 
            value="₹2,900" 
            icon={<TrendingUpIcon className="w-4 h-4 text-emerald-600"/>} 
            tooltip="Total accumulated earnings for the current week."
          />
          <StatCard 
            label="Total Team" 
            value={team.length.toString()} 
            icon={<UsersIcon className="w-4 h-4 text-cyan-600"/>} 
            tooltip="Total members in your network across all levels."
          />
          <StatCard 
            label="Current Level" 
            value="Silver" 
            icon={<TrendingUpIcon className="w-4 h-4 text-amber-600"/>} 
            tooltip="Your current rank based on team performance."
          />
        </div>
      </div>

      {/* Team List */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wide">Recent Team Activity</h4>
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
          {team.map((member) => (
            <div key={member.id} className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-indigo-50/50 transition-colors group">
              <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
              <div className="ml-3 flex-grow">
                <div className="flex items-center justify-between">
                   <h5 className="text-sm font-semibold text-slate-900">{member.name}</h5>
                   <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${member.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                     {member.status}
                   </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">Level {member.level} Member</p>
              </div>
              <button className="ml-2 p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-all opacity-0 group-hover:opacity-100">
                <MessageSquareIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 border border-indigo-100 hover:border-indigo-200 rounded-xl transition-colors">
          View Full Team Report
        </button>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, tooltip }: { label: string, value: string, icon: React.ReactNode, tooltip?: string }) => (
  <div className="group relative p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between min-h-[100px] hover:border-indigo-200 hover:shadow-md transition-all">
    {tooltip && (
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-40 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20 text-center shadow-xl">
        {tooltip}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-800"></div>
      </div>
    )}
    <div className="flex items-start justify-between">
      <span className="p-1.5 bg-white rounded-lg shadow-sm">{icon}</span>
    </div>
    <div>
      <div className="text-xl font-bold text-slate-900">{value}</div>
      <div className="text-xs font-medium text-slate-500 mt-0.5">{label}</div>
    </div>
  </div>
);
