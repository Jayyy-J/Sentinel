import React, { type ReactNode } from 'react';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  hasAlert?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, hasAlert }) => {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} hasAlert={hasAlert} />
      <main className="flex-1 overflow-auto">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-950/50 backdrop-blur-md sticky top-0 z-10">
          <h2 className="text-xl font-semibold capitalize">{activeTab.replace('-', ' ')}</h2>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-200 transition-colors relative">
              <span className="sr-only">Notifications</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg>
              {hasAlert && <div className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full" />}
            </button>
            <div className="h-8 w-px bg-slate-800 mx-2" />
            <span className="text-sm text-slate-400">Feb 7, 2026</span>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
