import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import HomePage from './HomePage';
import PacInstallPage from './PacInstallPage';
import ClimInstallPage from './ClimInstallPage';
import BallonInstallPage from './BallonInstallPage';
import ChaudiereInstallPage from './ChaudiereInstallPage';
import DepannagePage from './DepannagePage';
import EntretienPage from './EntretienPage';
import DesembouagePage from './DesembouagePage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';
export default function S2cenergieWebsite() {
  const [currentPage, setCurrentPage] = useState('home');
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    window.scrollTo({
      top: 0
    });
  }, [currentPage]);
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;

      // Installation
      case 'pac-install':
        return <PacInstallPage onNavigate={handleNavigate} />;
      case 'clim-install':
        return <ClimInstallPage onNavigate={handleNavigate} />;
      case 'ballon-install':
        return <BallonInstallPage onNavigate={handleNavigate} />;
      case 'chaudiere-install':
        return <ChaudiereInstallPage onNavigate={handleNavigate} />;

      // Dépannage
      case 'pac-depannage':
        return <DepannagePage type="pac" onNavigate={handleNavigate} />;
      case 'clim-depannage':
        return <DepannagePage type="clim" onNavigate={handleNavigate} />;
      case 'chaudiere-depannage':
        return <DepannagePage type="chaudiere" onNavigate={handleNavigate} />;

      // Entretien
      case 'pac-entretien':
        return <EntretienPage type="pac" onNavigate={handleNavigate} />;
      case 'clim-entretien':
        return <EntretienPage type="clim" onNavigate={handleNavigate} />;
      case 'chaudiere-entretien':
        return <EntretienPage type="chaudiere" onNavigate={handleNavigate} />;

      // Optimisation
      case 'desembouage':
        return <DesembouagePage onNavigate={handleNavigate} />;

      // Autres
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };
  return <div className="min-h-screen flex flex-col bg-white">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>;
}