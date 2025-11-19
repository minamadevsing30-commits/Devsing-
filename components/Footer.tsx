import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-500 text-sm mb-2">
          © {new Date().getFullYear()} X-Tag Growth. All rights reserved.
        </p>
        <p className="text-slate-400 text-xs">
          Made with simple, smart, scalable technology.
        </p>
      </div>
    </footer>
  );
};