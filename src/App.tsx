import React, { useState } from 'react';
import Wizard from './components/Wizard';
import Dashboard from './components/Dashboard';
import { StudentProfile } from './types';
import { Compass } from 'lucide-react';

export default function App() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-slate-900">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
            <Compass className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">AussiePath <span className="text-slate-400 font-normal text-sm ml-2">留学移民规划系统</span></h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {!profile ? (
          <Wizard onComplete={setProfile} />
        ) : (
          <Dashboard profile={profile} onReset={() => setProfile(null)} />
        )}
      </main>
    </div>
  );
}
