import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Properties as PropertiesPage } from './pages/Properties';
import { PropertyDetails } from './pages/PropertyDetails';
import { Contact } from './pages/Contact';
import { PROPERTIES } from './data/properties';

export function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('1');

  const handleSelectProperty = (id: string) => {
    setSelectedPropertyId(id);
    setCurrentPage('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedProperty = PROPERTIES.find(p => p.id === selectedPropertyId) || PROPERTIES[0];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-gray-800">
      <Navbar currentPage={currentPage} setCurrentPage={handleNavigate} />

      <main className="grow">
        {currentPage === 'home' && (
          <Home 
            onSelectProperty={handleSelectProperty} 
            onViewAllProperties={() => handleNavigate('properties')} 
            onNavigateContact={() => handleNavigate('contact')}
          />
        )}
        {currentPage === 'about' && (
          <About onNavigateContact={() => handleNavigate('contact')} />
        )}
        {currentPage === 'properties' && (
          <PropertiesPage onSelectProperty={handleSelectProperty} />
        )}
        {currentPage === 'details' && (
          <PropertyDetails 
            property={selectedProperty} 
            onBack={() => handleNavigate('properties')} 
          />
        )}
        {currentPage === 'contact' && (
          <Contact />
        )}
      </main>

      <Footer setCurrentPage={handleNavigate} />
    </div>
  );
}

export default App;