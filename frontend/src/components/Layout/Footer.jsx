import React from 'react';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-900 bg-slate-950/80 py-8 text-center text-slate-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-wide">
          Built for{' '}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-500 hover:text-emerald-400 transition-colors duration-200 underline decoration-emerald-500/30 underline-offset-4 hover:decoration-emerald-400"
          >
            Digital Heroes Training Task
          </a>
        </p>
        <p className="mt-2 text-xs text-slate-600">
          &copy; {new Date().getFullYear()} LeadDesk Mini. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
