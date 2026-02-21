import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, Flame } from 'lucide-react';
const services = {
  Installation: [{
    label: 'Pompe à chaleur',
    id: 'pac-install'
  }, {
    label: 'Climatisation',
    id: 'clim-install'
  }, {
    label: 'Ballon thermodynamique',
    id: 'ballon-install'
  }, {
    label: 'Chaudière gaz',
    id: 'chaudiere-install'
  }],
  Dépannage: [{
    label: 'Pompe à chaleur',
    id: 'pac-depannage'
  }, {
    label: 'Climatisation',
    id: 'clim-depannage'
  }, {
    label: 'Chaudière gaz',
    id: 'chaudiere-depannage'
  }],
  Entretien: [{
    label: 'Pompe à chaleur',
    id: 'pac-entretien'
  }, {
    label: 'Climatisation',
    id: 'clim-entretien'
  }, {
    label: 'Chaudière gaz',
    id: 'chaudiere-entretien'
  }],
  Optimisation: [{
    label: 'Désembouage',
    id: 'desembouage'
  }]
};
interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}
export default function Navbar({
  onNavigate,
  currentPage
}: NavbarProps) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'}`}>
      {/* Top bar */}
      <div className="bg-orange-500 text-white text-sm py-1.5 px-4 flex justify-center items-center gap-2">
        <Phone size={14} />
        <span>Urgence chauffage 24h/24 — Appelez le</span>
        <a href="tel:+33XXXXXXXXX" className="font-bold hover:underline">
          04 XX XX XX XX
        </a>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center group-hover:bg-orange-600 transition-colors">
              <Flame size={20} className="text-white" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900 text-lg leading-tight">
                S2cenergie
              </div>
              <div className="text-xs text-gray-500 leading-tight">
                Haute-Savoie
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            <button onClick={() => onNavigate('home')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${currentPage === 'home' ? 'text-orange-600 bg-orange-50' : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'}`}>
              Accueil
            </button>

            {/* Mega Menu */}
            <div ref={megaRef} className="relative">
              <button onClick={() => setMegaOpen(!megaOpen)} className={`flex items-center gap-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${megaOpen ? 'text-orange-600 bg-orange-50' : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'}`}>
                Nos Services
                <ChevronDown size={16} className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
              </button>

              {megaOpen && <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] bg-white rounded-xl shadow-2xl border border-gray-100 p-6">
                  <div className="grid grid-cols-4 gap-6">
                    {Object.entries(services).map(([category, items]) => <div key={category}>
                        <div className="text-xs font-semibold text-orange-500 uppercase tracking-wider mb-3">
                          {category}
                        </div>
                        <ul className="space-y-2">
                          {items.map(item => <li key={item.id}>
                              <button onClick={() => {
                        onNavigate(item.id);
                        setMegaOpen(false);
                      }} className="text-sm text-gray-600 hover:text-orange-600 hover:translate-x-1 transition-all duration-150 text-left">
                                {item.label}
                              </button>
                            </li>)}
                        </ul>
                      </div>)}
                  </div>
                </div>}
            </div>

            <button onClick={() => onNavigate('about')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${currentPage === 'about' ? 'text-orange-600 bg-orange-50' : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'}`}>
              Qui sommes-nous ?
            </button>
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('contact')} className="hidden sm:inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-200 shadow-sm">
              Devis gratuit
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-2">
          <button onClick={() => {
        onNavigate('home');
        setMobileOpen(false);
      }} className="block w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md">
            Accueil
          </button>
          <button onClick={() => setMobileServiceOpen(!mobileServiceOpen)} className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md">
            Nos Services
            <ChevronDown size={16} className={`transition-transform ${mobileServiceOpen ? 'rotate-180' : ''}`} />
          </button>
          {mobileServiceOpen && <div className="pl-4 space-y-1">
              {Object.entries(services).map(([category, items]) => <div key={category}>
                  <div className="text-xs font-semibold text-orange-500 uppercase tracking-wider px-3 py-1">
                    {category}
                  </div>
                  {items.map(item => <button key={item.id} onClick={() => {
            onNavigate(item.id);
            setMobileOpen(false);
          }} className="block w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-600 rounded-md">
                      {item.label}
                    </button>)}
                </div>)}
            </div>}
          <button onClick={() => {
        onNavigate('about');
        setMobileOpen(false);
      }} className="block w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md">
            Qui sommes-nous ?
          </button>
          <button onClick={() => {
        onNavigate('contact');
        setMobileOpen(false);
      }} className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg mt-2">
            Devis gratuit
          </button>
        </div>}
    </header>;
}