import { useState, useEffect } from 'react';
import { Zap, TrendingDown, Award, Thermometer, CheckCircle, ChevronDown, ArrowRight, Phone, ClipboardList, Wrench, Power, Star } from 'lucide-react';
interface PacInstallPageProps {
  onNavigate: (page: string) => void;
}
const advantages = [{
  icon: TrendingDown,
  title: 'Économies massives',
  desc: 'Divisez vos dépenses de chauffage par 3 grâce au coefficient de performance (COP) de la pompe à chaleur.',
  color: 'bg-blue-50',
  iconColor: 'text-blue-600'
}, {
  icon: Award,
  title: 'Éligibilité MaPrimeRénov\'',
  desc: 'Financez votre projet avec les aides publiques. Notre statut RGE vous garantit l\'accès aux subventions.',
  color: 'bg-green-50',
  iconColor: 'text-green-600'
}, {
  icon: Thermometer,
  title: 'Confort constant',
  desc: 'Température stable et homogène grâce à la technologie Inverter. Chauffage doux et régulier.',
  color: 'bg-orange-50',
  iconColor: 'text-orange-600'
}] as any[];
const steps = [{
  icon: ClipboardList,
  title: 'Audit thermique',
  desc: 'Analyse complète de votre logement : isolation, surface, déperditions. Nous dimensionnons précisément votre installation.',
  number: '01'
}, {
  icon: CheckCircle,
  title: 'Devis détaillé',
  desc: 'Proposition tarifaire transparente avec aides déduites. Délai de réalisation et planning définis.',
  number: '02'
}, {
  icon: Wrench,
  title: 'Installation',
  desc: 'Pose des unités intérieure et extérieure, raccordements hydrauliques et électriques par nos techniciens certifiés.',
  number: '03'
}, {
  icon: Power,
  title: 'Mise en service',
  desc: 'Paramétrage des courbes de chauffe, formation à l\'utilisation. Validation des performances avant départ.',
  number: '04'
}] as any[];
const faqs = [{
  q: 'Quelle est la durée de vie d\'une pompe à chaleur ?',
  a: 'Une pompe à chaleur bien entretenue a une durée de vie de 15 à 20 ans. L\'entretien annuel obligatoire est essentiel pour préserver les performances et la longévité de votre équipement.'
}, {
  q: 'La PAC fonctionne-t-elle par grand froid en Haute-Savoie ?',
  a: 'Oui. Les modèles actuels fonctionnent jusqu\'à -20°C. S2cenergie sélectionne des modèles adaptés au climat montagnard de la Haute-Savoie, avec une résistance d\'appoint si nécessaire.'
}, {
  q: 'Quelles aides puis-je obtenir pour l\'installation d\'une PAC ?',
  a: 'MaPrimeRénov\' (jusqu\'à 5 000€), l\'Éco-PTZ (prêt à taux zéro), la TVA à 5,5% et les aides des fournisseurs d\'énergie (CEE). Nous vous accompagnons dans toutes les démarches.'
}, {
  q: 'Combien de temps dure une installation ?',
  a: 'L\'installation d\'une pompe à chaleur air-eau prend généralement 2 à 3 jours selon la configuration de votre logement. Nous limitons au maximum les perturbations.'
}, {
  q: 'La PAC peut-elle remplacer ma chaudière à gaz ?',
  a: 'Oui, la pompe à chaleur air-eau s\'intègre parfaitement sur un réseau de radiateurs existant. Nous évaluons la faisabilité lors de l\'audit thermique et adaptons la solution si nécessaire.'
}] as any[];
const pricing = [{
  name: 'PAC Air-Air',
  price: 'À partir de 3 500€',
  description: 'Idéale pour le chauffage d\'appoint ou d\'une pièce principale.',
  features: ['Unité intérieure + extérieure', 'Pose et raccordements inclus', 'Mise en service', 'Garantie 2 ans pièces'],
  highlight: false
}, {
  name: 'PAC Air-Eau',
  price: 'À partir de 8 000€',
  description: 'Remplacement complet de chaudière. Production eau chaude sanitaire intégrée.',
  features: ['Remplacement chaudière inclus', 'Eau chaude sanitaire', 'Raccordement radiateurs', 'Garantie 5 ans constructeur', 'Aide MaPrimeRénov\' déduite'],
  highlight: true
}, {
  name: 'PAC Géothermique',
  price: 'Sur devis',
  description: 'Performance maximale via capteurs enterrés. Solution haute efficacité énergétique.',
  features: ['Étude géologique incluse', 'COP optimal toute l\'année', 'Faible impact paysager', 'Longévité 25 ans+'],
  highlight: false
}] as any[];
export default function PacInstallPage({
  onNavigate
}: PacInstallPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="w-full">
      {/* HERO */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-blue-900 via-blue-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Zap size={14} />
              Installation PAC — Certifié RGE
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Installation de pompe à chaleur{' '}
              <span className="text-blue-300">haute performance</span>{' '}
              en Haute-Savoie
            </h1>
            <p className="text-lg text-blue-100/80 mb-8 leading-relaxed">
              La pompe à chaleur air-eau remplace avantageusement votre ancienne chaudière fioul ou gaz. S2cenergie dimensionne votre installation selon les déperditions réelles de votre logement pour un confort optimal et des économies durables.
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Avantages de la pompe à chaleur
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Une technologie éprouvée pour réduire votre empreinte carbone et vos factures d'énergie
            </p>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Une installation sur-mesure pour votre logement
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Nous analysons votre isolation avant toute préconisation technique. Un logement mal isolé ne permettra jamais à une PAC d'exprimer son plein potentiel.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Nos installateurs posent des unités extérieures silencieuses et robustes. Vous profitez d'une chaleur douce et d'une production d'eau chaude sanitaire intégrée, tout en réduisant vos factures de 60 à 70%.
              </p>
              <ul className="space-y-3">
                {['Dimensionnement selon les déperditions réelles du logement', 'Unités extérieures basse nuisance sonore', 'Production d\'eau chaude sanitaire intégrée', 'Pilotage connecté via application smartphone', 'Attestation RGE pour vos aides financières'].map(item => <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                    {item}
                  </li>)}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Économies réalisées</h3>
              <div className="space-y-4">
                {[{
                label: 'Chaudière fioul',
                value: '2 400€/an',
                reduction: null,
                color: 'bg-red-400'
              }, {
                label: 'Chaudière gaz',
                value: '1 800€/an',
                reduction: null,
                color: 'bg-orange-400'
              }, {
                label: 'Pompe à chaleur',
                value: '700€/an',
                reduction: '-70%',
                color: 'bg-green-400'
              }].map(row => <div key={row.label} className="flex items-center justify-between bg-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${row.color}`} />
                      <span className="text-sm font-medium">{row.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold">{row.value}</span>
                      {row.reduction && <span className="bg-green-500/20 text-green-300 text-xs font-bold px-2 py-1 rounded-full">
                          {row.reduction}
                        </span>}
                    </div>
                  </div>)}
              </div>
              <p className="text-xs text-blue-200 mt-4">
                * Estimations basées sur un logement de 100m² en Haute-Savoie
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos tarifs indicatifs</h2>
            <p className="text-gray-500">
              Aides de l'État non déduites — Devis personnalisé gratuit et sans engagement
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map(plan => <div key={plan.name} className={`relative rounded-2xl p-6 border-2 transition-shadow hover:shadow-xl ${plan.highlight ? 'border-blue-500 bg-blue-50 shadow-lg' : 'border-gray-100 bg-white'}`}>
                {plan.highlight && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> Plus populaire
                  </div>}
                <h3 className="font-bold text-gray-900 text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="text-2xl font-bold text-blue-600 mb-6">{plan.price}</div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map(f => <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                      {f}
                    </li>)}
                </ul>
                <button onClick={() => onNavigate('contact')} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${plan.highlight ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}>
                  Demander un devis
                </button>
              </div>)}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            Hors aides d'État — Après aides MaPrimeRénov', le reste à charge peut être réduit de 30 à 50%
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Les étapes de votre projet
            </h2>
            <p className="text-gray-500">Un processus clair et transparent de A à Z</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-6">
              {steps.map((step, idx) => <div key={step.number} className="relative flex items-start gap-6">
                  <div className="relative z-10 w-16 h-16 bg-white border-2 border-blue-500 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                    <step.icon size={24} className="text-blue-600" />
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded-full">
                        Étape {idx + 1}
                      </span>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Questions fréquentes
            </h2>
            <p className="text-gray-500">Tout ce que vous devez savoir sur la pompe à chaleur</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-blue-500' : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Passez à la pompe à chaleur dès aujourd'hui
          </h2>
          <p className="text-blue-200 mb-8">
            S2cenergie optimise votre installation de pompe à chaleur en Haute-Savoie. Devis gratuit sous 24h.
          </p>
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