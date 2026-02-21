import { Phone, Mail, MapPin, Clock, Flame, ExternalLink } from 'lucide-react';
interface FooterProps {
  onNavigate: (page: string) => void;
}
export default function Footer({
  onNavigate
}: FooterProps) {
  return <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1 - Coordonnées */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Flame size={18} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg">S2cenergie</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Expert en chauffage et climatisation en Haute-Savoie. Certifié RGE.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-orange-400 mt-0.5 shrink-0" />
                <span>Haute-Savoie, 74000 Annecy</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-orange-400 shrink-0" />
                <a href="tel:+33XXXXXXXXX" className="hover:text-orange-400 transition-colors">
                  04 XX XX XX XX
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-orange-400 shrink-0" />
                <a href="mailto:contact@s2cenergie.fr" className="hover:text-orange-400 transition-colors">
                  contact@s2cenergie.fr
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2 - Services */}
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Nos Services
            </h3>
            <div className="grid grid-cols-1 gap-1 text-sm">
              {[{
              label: 'Installation PAC',
              id: 'pac-install'
            }, {
              label: 'Installation Climatisation',
              id: 'clim-install'
            }, {
              label: 'Ballon thermodynamique',
              id: 'ballon-install'
            }, {
              label: 'Installation Chaudière',
              id: 'chaudiere-install'
            }, {
              label: 'Dépannage PAC',
              id: 'pac-depannage'
            }, {
              label: 'Dépannage Clim',
              id: 'clim-depannage'
            }, {
              label: 'Entretien Chaudière',
              id: 'chaudiere-entretien'
            }, {
              label: 'Désembouage',
              id: 'desembouage'
            }].map(item => <button key={item.id} onClick={() => onNavigate(item.id)} className="text-left text-gray-400 hover:text-orange-400 transition-colors py-0.5">
                  {item.label}
                </button>)}
            </div>
          </div>

          {/* Col 3 - Horaires */}
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Horaires d'ouverture
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Clock size={14} className="text-orange-400 shrink-0" />
                <div>
                  <div className="text-white font-medium">Lun – Ven</div>
                  <div className="text-gray-400">08h00 – 18h00</div>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={14} className="text-orange-400 shrink-0" />
                <div>
                  <div className="text-white font-medium">Samedi</div>
                  <div className="text-gray-400">09h00 – 12h00</div>
                </div>
              </li>
              <li className="mt-3 bg-orange-500/10 border border-orange-500/20 rounded-lg p-3">
                <div className="text-orange-400 font-semibold text-xs uppercase tracking-wide mb-1">
                  Urgences 24h/24
                </div>
                <a href="tel:+33XXXXXXXXX" className="text-white font-bold hover:text-orange-400 transition-colors">
                  04 XX XX XX XX
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 - Légal */}
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Informations légales
            </h3>
            <ul className="space-y-2 text-sm">
              {['Mentions légales', 'Politique de confidentialité', 'Conditions générales', 'Gestion des cookies'].map(item => <li key={item}>
                  <button className="flex items-center gap-1 text-gray-400 hover:text-orange-400 transition-colors">
                    <ExternalLink size={12} />
                    {item}
                  </button>
                </li>)}
            </ul>
            <div className="mt-6">
              <div className="text-xs text-gray-500 mb-2">Certifications</div>
              <div className="flex flex-wrap gap-2">
                {['RGE', 'QualiPAC', 'Qualibat'].map(cert => <span key={cert} className="px-2 py-1 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold rounded">
                    {cert}
                  </span>)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <span>© 2026 S2cenergie. Tous droits réservés.</span>
          <span>Expert CVC en Haute-Savoie — Chauffage & Climatisation</span>
        </div>
      </div>
    </footer>;
}