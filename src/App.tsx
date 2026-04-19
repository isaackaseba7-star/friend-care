/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import TrustSection from './components/TrustSection';
import PatientResources from './components/PatientResources';
import ContactFooter from './components/ContactFooter';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-gray-50 selection:bg-primary/20 selection:text-primary-hover">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <TrustSection />
        <PatientResources />
      </main>
      <ContactFooter />
      <FloatingActions />
    </div>
  );
}
