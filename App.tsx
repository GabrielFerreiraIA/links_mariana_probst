import React from 'react';
import { LINKS_DATA } from './constants';
import LinkCard from './components/LinkCard';

const App: React.FC = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-5 font-serif text-stone-100 antialiased md:p-10 animate-fadeIn">
      {/* Container Principal com Borda Gradiente Mística */}
      <div className="w-full max-w-[450px] rounded-[20px] bg-gradient-to-br from-yellow-600/50 via-stone-950 to-yellow-800/50 p-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
        <main className="w-full rounded-[18px] bg-[rgba(10,10,10,0.75)] p-[30px]">
          <h1 className="mb-5 font-serif text-center text-3xl font-normal tracking-[2px] text-[#EAE0C8]">
            LINKS MARIANA
          </h1>
          <div className="flex flex-col gap-5">
            {LINKS_DATA.map((link) => (
              <LinkCard key={link.title} link={link} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;