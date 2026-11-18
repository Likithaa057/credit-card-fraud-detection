import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { DetectionView } from './components/DetectionView';
import { ModelInfoView } from './components/ModelInfoView';
import type { AppView } from './types/fraud';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('dashboard');

  const navigateTo = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar activeView={activeView} onNavigate={navigateTo} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeView === 'dashboard' && (
          <DashboardView
            onCheckTransaction={() => navigateTo('detect')}
            onViewModelInfo={() => navigateTo('model')}
          />
        )}

        {activeView === 'detect' && (
          <DetectionView onBackToDashboard={() => navigateTo('dashboard')} />
        )}

        {activeView === 'model' && (
          <ModelInfoView onGoToDetect={() => navigateTo('detect')} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Credit Card Fraud Detection System · Machine Learning Mini Project
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="hover:text-navy-900 transition-colors cursor-pointer"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigateTo('detect')}
              className="hover:text-navy-900 transition-colors cursor-pointer"
            >
              Check Transaction
            </button>
            <button
              type="button"
              onClick={() => navigateTo('model')}
              className="hover:text-navy-900 transition-colors cursor-pointer"
            >
              Model &amp; API
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
