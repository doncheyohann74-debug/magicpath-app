import { useState, useEffect } from 'react';
import { Wind, TrendingDown, Award, Sun, CheckCircle, ChevronDown, ArrowRight, Phone, ClipboardList, Wrench, Power, Star, Snowflake, Thermometer } from 'lucide-react';
interface ClimInstallPageProps {
  onNavigate: (page: string) => void;
}
const advantages = [{
  icon: Snowflake,
  title: 'Rafraîchissement estival',
  desc: 'Profitez d\'une fraîcheur maîtrisée en été sans transpirer. Technologie Inverter pour une régulation précise.',
  color: 'bg-cyan-50',
  iconColor: 'text-cyan-600'
}, {
  icon: Thermometer,
  title: 'Chauffage d\'appoint',
  desc: 'La climatisation réversible chauffe aussi en hiver avec un COP supérieur à 3. Idéale en complément.',
  color: 'bg-orange-50',
  iconColor: 'text-orange-600'
}, {
  icon: Award,
  title: 'Qualité de l\'air',
  desc: 'Filtres HEPA, ionisation, déshumidification. Votre air intérieur est purifié en continu.',
  color: 'bg-green-50',
  iconColor: 'text-green-600'
}] as any[];
const steps = [{
  icon: ClipboardList,
  title: 'Étude des besoins',
  desc: 'Analyse de la pièce ou du local : superficie, exposition, isolation, nombre d\'occupants. Dimensionnement précis de la puissance.',
  number: '01'
}, {
  icon: CheckCircle,
  title: 'Devis détaillé',
  desc: 'Proposition transparente avec choix de marque et de modèle. Délais et conditions d\'installation définis.',
  number: '02'
}, {
  icon: Wrench,
  title: 'Installation propre',
  desc: 'Pose de l\'unité intérieure et extérieure, passage des liaisons frigorifiques, raccordement électrique par nos techniciens certifiés.',
  number: '03'
}, {
  icon: Power,
  title: 'Mise en service',
  desc: 'Tests d\'étanchéité, charge en fluide frigorigène, réglage des modes et formation à l\'utilisation de la télécommande.',
  number: '04'
}] as any[];
const faqs = [{
  q: 'Quelle puissance de climatisation choisir pour ma pièce ?',
  a: 'En règle générale, comptez 100W par m² pour une pièce bien isolée. Mais de nombreux facteurs entrent en jeu : exposition au soleil, hauteur sous plafond, qualité de l\'isolation. Nos techniciens réalisent un calcul précis lors de l\'audit.'
}, {
  q: 'La climatisation peut-elle chauffer en hiver en Haute-Savoie ?',
  a: 'Oui ! Les climatiseurs réversibles actuels fonctionnent jusqu\'à -15°C. Ils constituent un excellent chauffage d\'appoint ou principal pour des pièces de vie. S2cenergie sélectionne des modèles adaptés au climat alpin.'
}, {
  q: 'Combien coûte l\'entretien annuel d\'une climatisation ?',
  a: 'Un entretien annuel (nettoyage des filtres, vérification du circuit frigorifique, test des performances) coûte entre 80€ et 150€ selon le modèle. Il est fortement recommandé pour maintenir l\'efficacité et la garantie constructeur.'
}, {
  q: 'Quelle est la durée d\'une installation de climatisation ?',
  a: 'Pour un mono-split (une unité intérieure), l\'installation prend généralement une demi-journée. Pour un multi-split (plusieurs pièces), comptez 1 à 2 jours. Nous veillons à laisser votre logement propre et rangé.'
}, {
  q: 'Y a-t-il des aides pour l\'installation d\'une climatisation ?',
  a: 'La climatisation seule ne bénéficie pas d\'aides spécifiques. En revanche, une PAC air-air (climatisation réversible à haute performance) peut être éligible à MaPrimeRénov\' sous conditions. Nous vous renseignons lors du devis.'
}] as any[];
const pricing = [{
  name: 'Mono-split',
  price: 'À partir de 1 200€',
  description: 'Une unité intérieure pour une pièce. Solution idéale pour salon ou chambre.',
  features: ['Unité intérieure + extérieure', 'Pose et liaison frigorifique', 'Raccordement électrique', 'Mise en service et formation', 'Garantie 2 ans'],
  highlight: false
}, {
  name: 'Multi-split 2 pièces',
  price: 'À partir de 2 800€',
  description: 'Deux unités intérieures sur une seule unité extérieure. Confort multi-pièces.',
  features: ['2 unités intérieures au choix', 'Unité extérieure compacte', 'Installation complète', 'Pilotage indépendant par pièce', 'Garantie 3 ans constructeur'],
  highlight: true
}, {
  name: 'Multi-split complet',
  price: 'Sur devis',
  description: 'Solution jusqu\'à 5 pièces avec une seule unité extérieure. Confort maximal.',
  features: ['Jusqu\'à 5 unités intérieures', 'Gestion par zone', 'Connexion Wi-Fi incluse', 'Application smartphone', 'Garantie 5 ans'],
  highlight: false
}] as any[];
export default function ClimInstallPage({
  onNavigate
}: ClimInstallPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="w-full">
      {/* HERO */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-cyan-900 via-cyan-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-500/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Wind size={14} />
              Installation Climatisation — Certifié RGE
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Installation de climatisation{' '}
              <span className="text-cyan-300">réversible</span>{' '}
              en Haute-Savoie
            </h1>
            <p className="text-lg text-cyan-100/80 mb-8 leading-relaxed">
              Fraîcheur en été, chaleur d'appoint en hiver. S2cenergie installe vos systèmes de climatisation mono ou multi-split avec des marques de référence : Daikin, Mitsubishi, Atlantic.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:-translate-y-0.5">
                Demander un devis gratuit
                <ArrowRight size={18} />
              </button>
              <a href="tel:+33XXXXXXXXX" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all duration-200">
                <Phone size={18} />
                Appeler maintenant
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Avantages de la climatisation réversible</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Confort 4 saisons avec un seul équipement, silencieux et économique</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {advantages.map(adv => <div key={adv.title} className={`${adv.color} rounded-2xl p-6 border border-gray-100`}>
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-4">
                  <adv.icon size={24} className={adv.iconColor} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{adv.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{adv.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                Notre approche
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Un confort sur-mesure, pièce par pièce</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Chaque installation est précédée d'une analyse technique : superficie, orientation, isolation, usage. Nous sélectionnons la puissance exacte pour votre confort sans surconsommation.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Nos techniciens réalisent des passages de gaine soignés, invisibles dans les moulures. Le résultat est une installation propre, discrète et parfaitement fonctionnelle.
              </p>
              <ul className="space-y-3">
                {['Marques premium : Daikin, Mitsubishi Electric, Atlantic', 'Technologie Inverter — régulation précise et silencieuse', 'Filtration de l\'air intégré (PM2.5, allergènes)', 'Pilotage Wi-Fi depuis smartphone', 'Intervention propre et rapide (demi-journée)'].map(item => <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                    {item}
                  </li>)}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-cyan-600 to-cyan-800 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Comparatif consommation</h3>
              <div className="space-y-4">
                {[{
                label: 'Ventilateur seul',
                value: '70W',
                note: 'Inefficace > 28°C',
                color: 'bg-yellow-400'
              }, {
                label: 'Climatiseur standard',
                value: '1 200W',
                note: 'COP ~2.5',
                color: 'bg-orange-400'
              }, {
                label: 'Climatiseur Inverter',
                value: '900W',
                note: 'COP ~4.5',
                color: 'bg-green-400'
              }].map(row => <div key={row.label} className="flex items-center justify-between bg-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${row.color}`} />
                      <span className="text-sm font-medium">{row.label}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{row.value}</div>
                      <div className="text-xs text-cyan-200">{row.note}</div>
                    </div>
                  </div>)}
              </div>
              <div className="mt-6 bg-white/10 rounded-xl p-4">
                <div className="text-sm font-semibold text-cyan-200 mb-1">💡 Bon à savoir</div>
                <p className="text-sm text-white/80">
                  Un climatiseur Inverter bien dimensionné consomme 30% de moins qu'un modèle standard tout en offrant un meilleur confort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos tarifs indicatifs</h2>
            <p className="text-gray-500">Devis personnalisé gratuit et sans engagement</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map(plan => <div key={plan.name} className={`relative rounded-2xl p-6 border-2 transition-shadow hover:shadow-xl ${plan.highlight ? 'border-cyan-500 bg-cyan-50 shadow-lg' : 'border-gray-100 bg-white'}`}>
                {plan.highlight && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-500 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> Plus populaire
                  </div>}
                <h3 className="font-bold text-gray-900 text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="text-2xl font-bold text-cyan-600 mb-6">{plan.price}</div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map(f => <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                      {f}
                    </li>)}
                </ul>
                <button onClick={() => onNavigate('contact')} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${plan.highlight ? 'bg-cyan-600 hover:bg-cyan-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}>
                  Demander un devis
                </button>
              </div>)}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Les étapes de votre installation</h2>
            <p className="text-gray-500">Un processus clair et transparent de A à Z</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-6">
              {steps.map((step, idx) => <div key={step.number} className="relative flex items-start gap-6">
                  <div className="relative z-10 w-16 h-16 bg-white border-2 border-cyan-500 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                    <step.icon size={24} className="text-cyan-600" />
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-cyan-500 bg-cyan-50 px-2 py-1 rounded-full">Étape {idx + 1}</span>
                      <h3 className="font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Questions fréquentes</h2>
            <p className="text-gray-500">Tout ce que vous devez savoir sur la climatisation</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-cyan-500' : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gradient-to-r from-cyan-900 to-cyan-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Installez votre climatisation dès aujourd'hui</h2>
          <p className="text-cyan-200 mb-8">S2cenergie installe vos systèmes climatiques en Haute-Savoie. Devis gratuit sous 24h.</p>
          <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all shadow-xl hover:-translate-y-0.5">
            Demander mon devis gratuit
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* STICKY CTA */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${showSticky ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <button onClick={() => onNavigate('contact')} className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3.5 rounded-full shadow-2xl transition-all hover:-translate-y-0.5">
          <Phone size={16} />
          Devis gratuit
        </button>
      </div>
    </div>;
}