import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SimulationProvider } from './simulation/engine/simulationContext';
import { LoadingSequence } from './components/animations/LoadingSequence';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/navigation/Footer';
import { ToastContainer } from './components/events/ToastContainer';
import { LandingPage } from './pages/Landing/LandingPage';
import { ExperiencePage } from './pages/Experience/ExperiencePage';
import { LaboratoryPage } from './pages/Laboratory/LaboratoryPage';
import { ArchitecturePage } from './pages/Architecture/ArchitecturePage';
import { ValidationPage } from './pages/Validation/ValidationPage';
import { AboutPage } from './pages/About/AboutPage';

export function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <SimulationProvider>
      <BrowserRouter>
        <AnimatePresence>
          {!loaded && <LoadingSequence onComplete={() => setLoaded(true)} />}
        </AnimatePresence>

        <div className="flex min-h-screen flex-col bg-[#F5F5F2] text-[#202521]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/laboratory" element={<LaboratoryPage />} />
              <Route path="/architecture" element={<ArchitecturePage />} />
              <Route path="/validation" element={<ValidationPage />} />
              <Route path="/about" element={<AboutPage />} />
            </Routes>
          </main>
          <Footer />
        </div>

        <ToastContainer />
      </BrowserRouter>
    </SimulationProvider>
  );
}

export default App;
