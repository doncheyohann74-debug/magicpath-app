import { useState, useEffect } from 'react';
import { Settings, Shield, TrendingDown, Clock, CheckCircle, ArrowRight, Phone, Star, Zap, Wind, Flame, ChevronDown } from 'lucide-react';
interface EntretienPageProps {
  type: 'pac' | 'clim' | 'chaudiere';
  onNavigate: (page: string) => void;
}
const config = {
  pac: {
    title: 'Entretien Pompe à Chaleur',
    icon: Zap,
    accentColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    heroBg: 'from-blue-900 via-blue-800 to-gray-900',
    heroBadge: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
    heroAccent: 'from-blue-500/10',
    heroTitle: 'pompe à chaleur',
    heroTitleAccent: 'text-blue-300',
    ctaBg: 'from-blue-900 to-blue-800',
    stepBorder: 'border-blue-500',
    stepIcon: 'text-blue-600',
    stepBadge: 'text-blue-500 bg-blue-50',
    faqAccent: 'text-blue-500',
    obligation: 'L\'entretien annuel de la pompe à chaleur est recommandé par les fabricants pour maintenir la garantie et les performances. Certains modèles l\'imposent contractuellement.',
    prestations: ['Contrôle du circuit frigorifique (pression, températures)', 'Vérification de la charge en fluide frigorigène', 'Nettoyage de l\'échangeur air/eau extérieur', 'Nettoyage des filtres et de l\'échangeur intérieur', 'Contrôle des résistances de chauffage électrique', 'Test des capteurs et sondes de température', 'Vérification des raccordements électriques', 'Contrôle du circuit hydraulique', 'Test des performances et COP réel', 'Rapport d\'entretien fourni'],
    faqs: [{
      q: 'À quelle fréquence entretenir ma pompe à chaleur ?',
      a: 'Un entretien annuel est recommandé, idéalement en fin d\'été avant la saison de chauffe. Certains contrats prévoient deux visites par an (printemps et automne) pour les équipements réversibles.'
    }, {
      q: 'L\'entretien de la PAC est-il obligatoire ?',
      a: 'Il n\'est pas légalement obligatoire comme pour la chaudière gaz, mais fortement recommandé pour maintenir la garantie constructeur et les performances. Un défaut d\'entretien peut entraîner des pannes coûteuses.'
    }, {
      q: 'Combien de temps dure l\'entretien ?',
      a: 'Une visite d\'entretien PAC dure entre 1h30 et 3h selon la complexité de l\'installation. Nous réalisons un contrôle complet et remettons un rapport d\'entretien.'
    }]
  },
  clim: {
    title: 'Entretien Climatisation',
    icon: Wind,
    accentColor: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    heroBg: 'from-cyan-900 via-cyan-800 to-gray-900',
    heroBadge: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-300',
    heroAccent: 'from-cyan-500/10',
    heroTitle: 'climatisation',
    heroTitleAccent: 'text-cyan-300',
    ctaBg: 'from-cyan-900 to-cyan-800',
    stepBorder: 'border-cyan-500',
    stepIcon: 'text-cyan-600',
    stepBadge: 'text-cyan-500 bg-cyan-50',
    faqAccent: 'text-cyan-500',
    obligation: 'L\'entretien annuel est obligatoire pour les équipements contenant plus de 2 kg de fluide frigorigène (réglementation EU 517/2014). Un contrôle d\'étanchéité est requis annuellement.',
    prestations: ['Nettoyage des filtres et de l\'unité intérieure', 'Nettoyage du serpentin de l\'évaporateur', 'Nettoyage de l\'unité extérieure', 'Contrôle de la charge en fluide frigorigène', 'Vérification des températures de soufflage', 'Contrôle de la condensation et de l\'évacuation', 'Test du débit d\'air et du ventilateur', 'Vérification des raccordements électriques', 'Test des modes froid et chaud', 'Attestation d\'entretien fournie'],
    faqs: [{
      q: 'Pourquoi faire entretenir sa climatisation ?',
      a: 'Un entretien régulier maintient les performances, réduit la consommation électrique et prolonge la durée de vie de l\'équipement. Des filtres encrassés peuvent augmenter la consommation de 15 à 25%.'
    }, {
      q: 'L\'entretien de la climatisation est-il obligatoire ?',
      a: 'Oui, pour les équipements contenant plus de 2 kg de fluide frigorigène, un contrôle annuel d\'étanchéité est légalement obligatoire (règlement F-Gas). S2cenergie remet une attestation officielle.'
    }, {
      q: 'Dois-je nettoyer les filtres moi-même entre les entretiens ?',
      a: 'Oui, le nettoyage des filtres de l\'unité intérieure est simple et peut être fait par l\'utilisateur toutes les 2 à 4 semaines en utilisation intensive. Nous vous montrons comment faire lors de l\'entretien.'
    }]
  },
  chaudiere: {
    title: 'Entretien Chaudière Gaz',
    icon: Flame,
    accentColor: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    heroBg: 'from-amber-900 via-amber-800 to-gray-900',
    heroBadge: 'bg-amber-500/10 border-amber-500/20 text-amber-300',
    heroAccent: 'from-amber-500/10',
    heroTitle: 'chaudière gaz',
    heroTitleAccent: 'text-amber-300',
    ctaBg: 'from-amber-900 to-amber-800',
    stepBorder: 'border-amber-500',
    stepIcon: 'text-amber-600',
    stepBadge: 'text-amber-500 bg-amber-50',
    faqAccent: 'text-amber-500',
    obligation: 'L\'entretien annuel de la chaudière gaz est OBLIGATOIRE en France (décret du 09/03/2009). Il doit être réalisé par un professionnel qualifié. À défaut, la garantie est annulée et vous êtes responsable en cas d\'accident.',
    prestations: ['Nettoyage complet du brûleur et de la chambre de combustion', 'Vérification et réglage de la combustion (CO, CO₂)', 'Contrôle du circuit hydraulique et de la pression', 'Vérification et purge du vase d\'expansion', 'Contrôle de la sécurité gaz et du disconnecteur', 'Nettoyage de l\'échangeur thermique', 'Vérification du conduit d\'évacuation des fumées', 'Contrôle des vannes et des raccordements', 'Test de fonctionnement complet chauffage + ECS', 'Remise de l\'attestation annuelle obligatoire'],
    faqs: [{
      q: 'L\'entretien annuel de la chaudière est-il vraiment obligatoire ?',
      a: 'Oui, c\'est une obligation légale en France (décret n°2009-649 du 09/03/2009). L\'entretien doit être réalisé par un professionnel qualifié. Le non-respect peut entraîner des sanctions et l\'annulation de votre assurance en cas de sinistre.'
    }, {
      q: 'Que comprend l\'attestation d\'entretien ?',
      a: 'L\'attestation indique la date d\'entretien, les opérations effectuées, les mesures de combustion et les éventuelles anomalies relevées. Ce document doit être conservé et présenté en cas de demande de l\'assurance.'
    }, {
      q: 'À quelle période faire l\'entretien de la chaudière ?',
      a: 'De préférence en été ou en début d\'automne, avant la saison de chauffe. Cela permet de détecter tout problème et d\'anticiper d\'éventuelles réparations sans se retrouver en urgence en plein hiver.'
    }]
  }
};
export default function EntretienPage({
  type,
  onNavigate
}: EntretienPageProps) {
  const cfg = config[type];
  const Icon = cfg.icon;
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="w-full">
      {/* HERO */}
      <section className={`relative pt-28 pb-20 bg-gradient-to-br ${cfg.heroBg} overflow-hidden`}>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        </div>
        <div className={`absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l ${cfg.heroAccent} to-transparent`} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className={`inline-flex items-center gap-2 ${cfg.heroBadge} border text-sm font-medium px-3 py-1.5 rounded-full mb-6`}>
              <Icon size={14} />
              Entretien {cfg.heroTitle} — Contrat annuel disponible
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Entretien annuel{' '}
              <span className={cfg.heroTitleAccent}>{cfg.heroTitle}</span>{' '}
              en Haute-Savoie
            </h1>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Préservez les performances et la longévité de votre équipement avec un entretien professionnel. S2cenergie vous remet une attestation officielle après chaque intervention.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:-translate-y-0.5">
                Prendre rendez-vous
                <ArrowRight size={18} />
              </button>
              <a href="tel:+33XXXXXXXXX" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all duration-200">
                <Phone size={18} />
                Nous appeler
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* OBLIGATION LÉGALE */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-start gap-4">
          <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
            <Shield size={18} className="text-amber-600" />
          </div>
          <p className="text-sm text-amber-900 leading-relaxed">
            <span className="font-bold">Obligation légale :</span> {cfg.obligation}
          </p>
        </div>
      </div>

      {/* POURQUOI */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pourquoi entretenir régulièrement ?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Un entretien régulier, c'est de l'argent économisé sur le long terme</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{
            icon: TrendingDown,
            title: 'Économies d\'énergie',
            desc: 'Un équipement entretenu consomme jusqu\'à 15% de moins qu\'un équipement encrassé.'
          }, {
            icon: Shield,
            title: 'Maintien de garantie',
            desc: 'L\'entretien annuel est souvent exigé pour maintenir la garantie constructeur.'
          }, {
            icon: Clock,
            title: 'Longévité maximale',
            desc: 'Un équipement bien entretenu dure 20% plus longtemps. Rentabilisez votre investissement.'
          }, {
            icon: Settings,
            title: 'Performances constantes',
            desc: 'Chaleur homogène, rendement optimal, confort préservé tout au long de l\'année.'
          }].map(item => {
            const ItemIcon = item.icon;
            return <div key={item.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-4">
                    <ItemIcon size={24} className="text-orange-500" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>;
          })}
          </div>
        </div>
      </section>

      {/* PRESTATIONS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                Ce que comprend la visite
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Nos prestations d'entretien</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Chaque visite d'entretien est réalisée par un technicien certifié. Nous contrôlons et nettoyons l'intégralité des composants accessibles selon les recommandations du fabricant.
              </p>
              <ul className="space-y-3">
                {cfg.prestations.map(item => <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                    {item}
                  </li>)}
              </ul>
            </div>

            {/* Tarifs */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border-2 border-gray-100 p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-gray-900 text-lg mb-1">Visite ponctuelle</h3>
                <p className="text-sm text-gray-500 mb-4">Sans engagement, sur rendez-vous</p>
                <div className="text-3xl font-bold text-gray-900 mb-6">À partir de 120€ TTC</div>
                <ul className="space-y-2 mb-6">
                  {['Entretien complet', 'Rapport d\'intervention', 'Attestation officielle', 'Conseils personnalisés'].map(f => <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-green-500 shrink-0" />
                      {f}
                    </li>)}
                </ul>
                <button onClick={() => onNavigate('contact')} className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl text-sm transition-all">
                  Prendre rendez-vous
                </button>
              </div>

              <div className="bg-orange-500 rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> Recommandé
                  </span>
                </div>
                <h3 className="font-bold text-xl mb-1">Contrat entretien annuel</h3>
                <p className="text-sm text-orange-100 mb-4">Priorité d'intervention et tarifs préférentiels</p>
                <div className="text-3xl font-bold mb-6">Sur devis</div>
                <ul className="space-y-2 mb-6">
                  {['Entretien annuel planifié', 'Rappel automatique', 'Priorité intervention urgente', 'Remise sur pièces détachées', 'Rapport annuel détaillé'].map(f => <li key={f} className="flex items-center gap-2 text-sm text-orange-100">
                      <CheckCircle size={16} className="text-white shrink-0" />
                      {f}
                    </li>)}
                </ul>
                <button onClick={() => onNavigate('contact')} className="w-full py-3 bg-white hover:bg-orange-50 text-orange-600 font-semibold rounded-xl text-sm transition-all">
                  Demander un contrat
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Questions fréquentes</h2>
          </div>
          <div className="space-y-3">
            {cfg.faqs.map((faq, idx) => <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === idx ? `rotate-180 ${cfg.faqAccent}` : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={`py-20 bg-gradient-to-r ${cfg.ctaBg}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Planifiez votre entretien dès maintenant</h2>
          <p className="text-white/70 mb-8">S2cenergie intervient dans toute la Haute-Savoie. Disponibilité rapide.</p>
          <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all shadow-xl hover:-translate-y-0.5">
            Prendre rendez-vous
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* STICKY CTA */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${showSticky ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <button onClick={() => onNavigate('contact')} className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3.5 rounded-full shadow-2xl transition-all hover:-translate-y-0.5">
          <Phone size={16} />
          Prendre RDV
        </button>
      </div>
    </div>;
}