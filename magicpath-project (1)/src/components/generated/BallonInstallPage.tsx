import { useState, useEffect } from 'react';
import { Droplets, TrendingDown, Award, Sun, CheckCircle, ChevronDown, ArrowRight, Phone, ClipboardList, Wrench, Power, Star, Zap } from 'lucide-react';
interface BallonInstallPageProps {
  onNavigate: (page: string) => void;
}
const advantages = [{
  icon: TrendingDown,
  title: 'Jusqu\'à 70% d\'économies',
  desc: 'Le ballon thermodynamique consomme 3 fois moins d\'électricité qu\'un chauffe-eau électrique classique.',
  color: 'bg-teal-50',
  iconColor: 'text-teal-600'
}, {
  icon: Sun,
  title: 'Énergie renouvelable',
  desc: 'Il capte les calories de l\'air ambiant pour chauffer votre eau. Une énergie propre et inépuisable.',
  color: 'bg-yellow-50',
  iconColor: 'text-yellow-600'
}, {
  icon: Award,
  title: 'Aides financières',
  desc: 'Éligible à MaPrimeRénov\' et à la TVA réduite à 5,5%. Notre statut RGE vous ouvre l\'accès aux subventions.',
  color: 'bg-green-50',
  iconColor: 'text-green-600'
}] as any[];
const steps = [{
  icon: ClipboardList,
  title: 'Étude de faisabilité',
  desc: 'Analyse de votre local technique (volume, ventilation, température ambiante) pour garantir les performances annoncées.',
  number: '01'
}, {
  icon: CheckCircle,
  title: 'Choix du modèle',
  desc: 'Sélection du volume adapté (150L à 300L) selon le nombre d\'occupants et vos habitudes de consommation.',
  number: '02'
}, {
  icon: Wrench,
  title: 'Installation',
  desc: 'Dépose de l\'ancien chauffe-eau, raccordements hydrauliques et électriques, mise en place des groupes de sécurité.',
  number: '03'
}, {
  icon: Power,
  title: 'Mise en service',
  desc: 'Paramétrage de la température cible, du mode de fonctionnement et vérification des performances avant départ.',
  number: '04'
}] as any[];
const faqs = [{
  q: 'Quelle est la différence entre un ballon thermodynamique et un chauffe-eau solaire ?',
  a: 'Le ballon thermodynamique capte les calories de l\'air ambiant via une pompe à chaleur intégrée, fonctionnant 24h/24 quelle que soit la météo. Le chauffe-eau solaire dépend du rayonnement solaire et nécessite des panneaux en toiture.'
}, {
  q: 'Dans quelle pièce installer un ballon thermodynamique ?',
  a: 'Il doit être installé dans un espace de minimum 20 m³ non chauffé ou peu chauffé (garage, buanderie, cave) pour capter les calories. Il peut fonctionner jusqu\'à -5°C extérieur si la pièce n\'est pas isolée.'
}, {
  q: 'Le ballon thermodynamique est-il bruyant ?',
  a: 'Les modèles récents émettent entre 35 et 45 dB(A), comparable à une conversation normale. Ils sont silencieux et ne génèrent pas de vibrations notables si correctement installés.'
}, {
  q: 'Quelles aides peut-on obtenir ?',
  a: 'MaPrimeRénov\' (jusqu\'à 1 200€ selon vos revenus), TVA à 5,5%, Éco-PTZ et prime CEE. S2cenergie vous accompagne dans toutes les démarches administratives.'
}, {
  q: 'Combien de temps dure l\'installation ?',
  a: 'L\'installation d\'un ballon thermodynamique prend en général une demi-journée à une journée complète, dépose de l\'ancien équipement incluse.'
}] as any[];
const pricing = [{
  name: '150 litres',
  price: 'À partir de 1 800€',
  description: 'Idéal pour 1 à 2 personnes. Compact et économique.',
  features: ['Ballon 150L inclus', 'Pose et raccordements', 'Dépose ancien équipement', 'Garantie 2 ans'],
  highlight: false
}, {
  name: '270 litres',
  price: 'À partir de 2 500€',
  description: 'Idéal pour 3 à 4 personnes. Le meilleur rapport confort/économies.',
  features: ['Ballon 270L inclus', 'Groupe de sécurité neuf', 'Raccordements complets', 'Dépose ancien matériel', 'Garantie 5 ans constructeur'],
  highlight: true
}, {
  name: '300 litres +',
  price: 'Sur devis',
  description: 'Pour les grandes familles ou maisons avec besoins importants en eau chaude.',
  features: ['Volume sur mesure', 'Étude personnalisée', 'Installation complète', 'Suivi performance', 'Garantie 5 ans'],
  highlight: false
}] as any[];
export default function BallonInstallPage({
  onNavigate
}: BallonInstallPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="w-full">
      {/* HERO */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-teal-900 via-teal-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-500/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 text-teal-300 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Droplets size={14} />
              Ballon Thermodynamique — Certifié RGE
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Installation de ballon thermodynamique{' '}
              <span className="text-teal-300">haute efficacité</span>{' '}
              en Haute-Savoie
            </h1>
            <p className="text-lg text-teal-100/80 mb-8 leading-relaxed">
              Remplacez votre vieux chauffe-eau électrique par un ballon thermodynamique et divisez votre consommation d'eau chaude par 3. S2cenergie installe des modèles de qualité avec accès aux aides MaPrimeRénov'.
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Avantages du ballon thermodynamique</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">La solution la plus économique pour produire de l'eau chaude sanitaire</p>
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

      {/* COMPARAISON */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                Pourquoi changer ?
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Un investissement rentabilisé en 3 à 5 ans</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Un chauffe-eau électrique classique représente 15 à 20% de votre facture électrique. Le ballon thermodynamique consomme 3 fois moins pour la même quantité d'eau chaude produite.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Pour une famille de 4 personnes, le surcoût initial est amorti en 3 à 5 ans. Ensuite, vous bénéficiez d'économies pures sur toute la durée de vie de l'équipement (15 à 20 ans).
              </p>
              <ul className="space-y-3">
                {['Coefficient de performance (COP) supérieur à 3', 'Compatible avec toutes les installations hydrauliques', 'Résistance d\'appoint pour les périodes très froides', 'Programmation et mode nocturne intégré', 'Production eau chaude même par temps froid'].map(item => <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                    {item}
                  </li>)}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Coût annuel comparé — famille 4 pers.</h3>
              <div className="space-y-4">
                {[{
                label: 'Chauffe-eau électrique',
                value: '480€/an',
                color: 'bg-red-400'
              }, {
                label: 'Chauffe-eau solaire',
                value: '200€/an',
                color: 'bg-yellow-400'
              }, {
                label: 'Ballon thermodynamique',
                value: '160€/an',
                reduction: '-67%',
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
              <p className="text-xs text-teal-200 mt-4">* Estimations basées sur le prix moyen de l'électricité en France</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos tarifs indicatifs</h2>
            <p className="text-gray-500">Aides de l'État non déduites — Devis personnalisé gratuit</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map(plan => <div key={plan.name} className={`relative rounded-2xl p-6 border-2 transition-shadow hover:shadow-xl ${plan.highlight ? 'border-teal-500 bg-teal-50 shadow-lg' : 'border-gray-100 bg-white'}`}>
                {plan.highlight && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-500 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> Plus populaire
                  </div>}
                <h3 className="font-bold text-gray-900 text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="text-2xl font-bold text-teal-600 mb-6">{plan.price}</div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map(f => <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                      {f}
                    </li>)}
                </ul>
                <button onClick={() => onNavigate('contact')} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${plan.highlight ? 'bg-teal-600 hover:bg-teal-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}>
                  Demander un devis
                </button>
              </div>)}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            Hors aides d'État — Après MaPrimeRénov', le reste à charge peut être réduit de 20 à 40%
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Les étapes de votre projet</h2>
            <p className="text-gray-500">Un processus simple et transparent</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-6">
              {steps.map((step, idx) => <div key={step.number} className="relative flex items-start gap-6">
                  <div className="relative z-10 w-16 h-16 bg-white border-2 border-teal-500 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                    <step.icon size={24} className="text-teal-600" />
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-teal-500 bg-teal-50 px-2 py-1 rounded-full">Étape {idx + 1}</span>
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
            <p className="text-gray-500">Tout ce que vous devez savoir sur le ballon thermodynamique</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-teal-500' : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gradient-to-r from-teal-900 to-teal-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Passez au ballon thermodynamique dès aujourd'hui</h2>
          <p className="text-teal-200 mb-8">S2cenergie installe votre nouveau chauffe-eau en Haute-Savoie. Devis gratuit sous 24h.</p>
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