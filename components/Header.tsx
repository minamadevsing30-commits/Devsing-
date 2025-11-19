import React from 'react';
import { ZapIcon } from './Icons';

interface HeaderProps {
  isLoggedIn: boolean;
  onLoginClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLoginClick }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <ZapIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-cyan-500">
              X-Tag Growth
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={onLoginClick}
              className="hidden md:block px-5 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
            >
              {isLoggedIn ? 'Logout' : 'Login'}
            </button>
            <button className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-full transition-all shadow-lg shadow-slate-200">
              {isLoggedIn ? 'My Account' : 'Get Started'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};