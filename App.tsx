import React from 'react';
import { Hero } from './components/Hero';
import { WhatIsNew } from './components/WhatIsNew';
import { CourseDetails } from './components/CourseDetails';
import { Footer } from './components/Footer';
import { BackgroundEffects } from './components/BackgroundEffects';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-brand-neon selection:text-brand-dark">
      <BackgroundEffects />
      
      <main className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <WhatIsNew />
        <CourseDetails />
        <Footer />
      </main>
    </div>
  );
};

export default App;