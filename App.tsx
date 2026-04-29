
import React from 'react';
import CalendarGenerator from './components/CalendarGenerator';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col items-center p-4 sm:p-8 text-slate-800">
      <header className="w-full max-w-7xl mb-6 md:mb-10 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900">
          Генератор графика дежурств
        </h1>
        <p className="text-slate-600 mt-2 text-md md:text-lg">
          Выберите год и месяц для создания HTML-кода календаря.
        </p>
      </header>
      <main className="w-full max-w-7xl bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
        <CalendarGenerator />
      </main>
      <footer className="w-full max-w-7xl mt-8 text-center text-slate-500 text-sm">
        <p>Created by a world-class senior frontend React engineer.</p>
      </footer>
    </div>
  );
};

export default App;
