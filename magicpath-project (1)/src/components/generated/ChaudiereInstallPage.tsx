import { useState, useEffect } from 'react';
import { Flame, TrendingDown, Shield, Thermometer, CheckCircle, ChevronDown, ArrowRight, Phone, ClipboardList, Wrench, Power, Star, Settings } from 'lucide-react';
interface ChaudiereInstallPageProps {
  onNavigate: (page: string) => void;
}
const advantages = [{
  icon: TrendingDown,
  title: 'Économies garanties',
  desc: 'Les chaudières gaz à condensation atteignent 109% de rendement. Réduisez jusqu\'à 30% votre facture de gaz.',
  color: 'bg-amber-50',
  iconColor: 'text-amber-600'
}, {
  icon: Thermometer,
  title: 'Confort optimal',
  desc: 'Chaleur homogène, montée en température rapide et production d\'eau chaude sanitaire intégrée. Confort absolu.',
  color: 'bg-orange-50',
  iconColor: 'text-orange-600'
}, {
  icon: Shield,
  title: 'Fiabilité prouvée',
  desc: 'La chaudière gaz à condensation est une technologie mature, fiable et bien maîtrisée. Durée de vie 15 à 20 ans.',
  color: 'bg-blue-50',
  iconColor: 'text-blue-600'
}] as any[];
const steps = [{
  icon: ClipboardList,
  title: 'Diagnostic thermique',
  desc: 'Analyse de votre installation existante, du réseau de radiateurs et de vos besoins en chauffage et eau chaude sanitaire.',
  number: '01'
}, {
  icon: CheckCircle,
  title: 'Devis transparent',
  desc: 'Proposition détaillée avec choix de la puissance, de la marque et des options. Délais garantis.',
  number: '02'
}, {
  icon: Wrench,
  title: 'Remplacement ou installation',
  desc: 'Dépose de l\'ancienne chaudière, adaptation du circuit hydraulique, raccordements gaz et électrique par technicien habilité.',
  number: '03'
}, {
  icon: Power,
  title: 'Mise en service et équilibrage',
  desc: 'Réglage des courbes de chauffe, équilibrage du réseau de radiateurs, test de combustion et formation à l\'utilisation.',
  number: '04'
}] as any[];
const faqs = [{
  q: 'Quelle est la différence entre une chaudière standard et à condensation ?',
  a: 'La chaudière à condensation récupère la chaleur contenue dans les fumées de combustion, atteignant un rendement de 105 à 109%. Elle consomme 15 à 25% de gaz en moins qu\'une chaudière standard. C\'est la seule technologie recommandée à l\'installation aujourd\'hui.'
}, {
  q: 'Est-il obligatoire de remplacer ma vieille chaudière ?',
  a: 'Non, mais c\'est fortement conseillé si elle a plus de 15 ans. Une vieille chaudière consomme beaucoup plus. De plus, des aides financières sont disponibles pour le remplacement, rendant l\'investissement très intéressant.'
}, {
  q: 'Peut-on remplacer une chaudière fioul par une chaudière gaz ?',
  a: 'Oui, techniquement possible sous réserve d\'avoir un raccordement au réseau de gaz. Cependant, dans le cadre de la transition énergétique, une pompe à chaleur serait plus adaptée si vous souhaitez changer de combustible.'
}, {
  q: 'Combien de temps prend le remplacement d\'une chaudière ?',
  a: 'Le remplacement d\'une chaudière gaz prend en général une journée. Dépose de l\'ancienne, pose et raccordements de la nouvelle, mise en service et équilibrage du réseau.'
}, {
  q: 'Y a-t-il des aides pour l\'installation d\'une chaudière gaz ?',
  a: 'La chaudière gaz à condensation n\'est plus éligible à MaPrimeRénov\'. En revanche, la TVA à 5,5% s\'applique sur la fourniture et la pose. Nous vous conseillons sur les alternatives éligibles aux aides (PAC, ballon thermodynamique).'
}] as any[];
const pricing = [{
  name: 'Chaudière murale',
  price: 'À partir de 2 500€',
  description: 'Chaudière murale à condensation. Solution idéale pour appartement ou maison jusqu\'à 100m².',
  features: ['Chaudière condensation incluse', 'Pose et raccordements', 'Évacuation des condensats', 'Mise en service complète', 'Garantie 2 ans'],
  highlight: false
}, {
  name: 'Chaudière avec ECS',
  price: 'À partir de 3 500€',
  description: 'Chaudière à condensation avec production d\'eau chaude sanitaire instantanée.',
  features: ['Chaudière combi condensation', 'ECS instantanée incluse', 'Disconnecteur hydraulique', 'Remplacement ancien équipement', 'Garantie 5 ans constructeur'],
  highlight: true
}, {
  name: 'Chaudière sol haute puissance',
  price: 'Sur devis',
  description: 'Pour grandes maisons ou bâtiments tertiaires. Puissances de 30 à 100 kW.',
  features: ['Chaudière sol condensation', 'Cascade possible', 'Régulation intelligente', 'Mise en service et équilibrage', 'Contrat entretien recommandé'],
  highlight: false
}] as any[];
export default function ChaudiereInstallPage({
  onNavigate
}: ChaudiereInstallPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="w-full">
      {/* HERO */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-amber-900 via-amber-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Flame size={14} />
              Installation Chaudière Gaz — Technicien Habilité
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Installation de chaudière gaz{' '}
              <span className="text-amber-300">à condensation</span>{' '}
              en Haute-Savoie
            </h1>
            <p className="text-lg text-amber-100/80 mb-8 leading-relaxed">
              Remplacement d'ancienne chaudière ou nouvelle installation : S2cenergie intervient dans toute la Haute-Savoie. Techniciens habilités gaz, installation soignée et mise en service complète.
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

      {/* ALERTE PAC */}
      <div className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
              <span className="text-base">💡</span>
            </div>
            <p className="text-sm text-blue-800">
              <span className="font-semibold">Vous souhaitez bénéficier des aides MaPrimeRénov' ?</span>{' '}
              Optez pour une pompe à chaleur plutôt qu'une chaudière gaz. S2cenergie vous accompagne.
            </p>
          </div>
          <button onClick={() => onNavigate('pac-install')} className="shrink-0 text-sm font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-2">
            Voir la PAC →
          </button>
        </div>
      </div>

      {/* ADVANTAGES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Avantages de la chaudière gaz à condensation</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">La technologie la plus aboutie pour le chauffage au gaz</p>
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

      {/* APPROCHE */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                Notre approche
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Une installation aux normes, durable et performante</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Nos techniciens sont habilités gaz et respectent scrupuleusement les normes NF en vigueur. Chaque installation fait l'objet d'un test d'étanchéité et d'une analyse de combustion.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                L'équilibrage du réseau de radiateurs est systématiquement réalisé pour garantir un confort homogène dans toutes les pièces et optimiser les performances énergétiques.
              </p>
              <ul className="space-y-3">
                {['Techniciens habilités gaz (PG1/PG2)', 'Respect des normes NF DTU 61.1 et NF P 45-204', 'Test d\'étanchéité et analyse de combustion', 'Équilibrage du réseau de radiateurs inclus', 'Marques de référence : Viessmann, De Dietrich, Vaillant'].map(item => <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                    {item}
                  </li>)}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Rendement comparé des technologies</h3>
              <div className="space-y-4">
                {[{
                label: 'Chaudière standard (vieille)',
                value: '82%',
                color: 'bg-red-400'
              }, {
                label: 'Chaudière basse température',
                value: '95%',
                color: 'bg-yellow-400'
              }, {
                label: 'Chaudière à condensation',
                value: '109%',
                reduction: '+33%',
                color: 'bg-green-400'
              }].map(row => <div key={row.label} className="flex items-center justify-between bg-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${row.color}`} />
                      <span className="text-sm font-medium">{row.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold">{row.value}</span>
                      {'reduction' in row && row.reduction && <span className="bg-green-500/20 text-green-300 text-xs font-bold px-2 py-1 rounded-full">
                          {row.reduction}
                        </span>}
                    </div>
                  </div>)}
              </div>
              <p className="text-xs text-amber-200 mt-4">* Rendement PCI (Pouvoir Calorifique Inférieur)</p>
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
            {pricing.map(plan => <div key={plan.name} className={`relative rounded-2xl p-6 border-2 transition-shadow hover:shadow-xl ${plan.highlight ? 'border-amber-500 bg-amber-50 shadow-lg' : 'border-gray-100 bg-white'}`}>
                {plan.highlight && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> Plus populaire
                  </div>}
                <h3 className="font-bold text-gray-900 text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="text-2xl font-bold text-amber-600 mb-6">{plan.price}</div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map(f => <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                      {f}
                    </li>)}
                </ul>
                <button onClick={() => onNavigate('contact')} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${plan.highlight ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}>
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
            <p className="text-gray-500">Un processus rigoureux et certifié</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-6">
              {steps.map((step, idx) => <div key={step.number} className="relative flex items-start gap-6">
                  <div className="relative z-10 w-16 h-16 bg-white border-2 border-amber-500 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                    <step.icon size={24} className="text-amber-600" />
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-amber-500 bg-amber-50 px-2 py-1 rounded-full">Étape {idx + 1}</span>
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
            <p className="text-gray-500">Tout ce que vous devez savoir sur la chaudière gaz</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-amber-500' : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gradient-to-r from-amber-900 to-amber-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Remplacez votre chaudière dès aujourd'hui</h2>
          <p className="text-amber-200 mb-8">S2cenergie intervient partout en Haute-Savoie. Devis gratuit sous 24h.</p>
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