import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldQuestion, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 px-4 py-24 text-center relative">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/5 blur-[100px]"></div>

      <div className="max-w-md glass rounded-3xl p-8 border border-slate-900 shadow-2xl space-y-6">
        <div className="inline-flex items-center justify-center rounded-2xl bg-rose-500/10 p-4 border border-rose-500/20 text-rose-400">
          <ShieldQuestion className="h-10 w-10 animate-float" />
        </div>

        <h2 className="font-heading text-3xl font-extrabold text-white">404 - Page Not Found</h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          The requested URL does not exist or has been moved. Verify the web address or return to the main dashboard.
        </p>

        <Link
          to="/"
          className="inline-flex w-full items-center justify-center space-x-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-semibold text-slate-950 shadow-md shadow-emerald-500/10 hover:bg-emerald-400 transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
