
import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-200 min-h-screen font-sans">
      <div className="w-full h-full bg-grid-slate-700/[0.2]">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Dashboard />
        </main>
        <footer className="text-center py-4 text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} SALTY Security Inc. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
