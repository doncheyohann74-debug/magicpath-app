import { useState, useEffect } from 'react';
import { Droplets, TrendingDown, Shield, Thermometer, CheckCircle, ChevronDown, ArrowRight, Phone, Star, AlertTriangle, Settings, Clock } from 'lucide-react';
interface DesembouagePageProps {
  onNavigate: (page: string) => void;
}
const symptoms = ['Radiateurs froids en bas mais chauds en haut', 'Bruit de gargouillement dans les tuyaux', 'Chaudière qui chauffe mais certains radiateurs restent froids', 'Consommation de gaz ou d\'électricité anormalement haute', 'Eau noire ou brunâtre lors d\'une purge', 'Chaudière qui tourne en permanence sans atteindre la température', 'Pression circuit qui chute régulièrement', 'Dépôts dans le filtre de la chaudière'];
const faqs = [{
  q: 'Qu\'est-ce que la boue dans un circuit de chauffage ?',
  a: 'La boue est un mélange de particules métalliques (rouille), d\'oxydes de fer, de bactéries et de dépôts calcaires. Elle se forme naturellement dans tout circuit de chauffage par corrosion des métaux au contact de l\'eau. Sans traitement, elle obstrue progressivement les radiateurs et les échangeurs de chaleur.'
}, {
  q: 'À quelle fréquence faut-il réaliser un désembouage ?',
  a: 'Un désembouage est conseillé tous les 5 à 10 ans pour une installation bien entretenue, ou plus fréquemment si vous observez des symptômes (radiateurs froids, bruits, surconsommation). Il est systématiquement recommandé lors de l\'installation d\'une nouvelle chaudière sur un réseau existant.'
}, {
  q: 'Le désembouage améliore-t-il vraiment les performances ?',
  a: 'Oui. Des études montrent qu\'un réseau encrassé peut perdre jusqu\'à 25% de son efficacité. Après désembouage, les clients constatent une amélioration immédiate : radiateurs plus chauds, consommation réduite, chaudière moins sollicitée.'
}, {
  q: 'Combien de temps dure une intervention de désembouage ?',
  a: 'Une intervention complète (désembouage hydrodynamique + inhibiteur + bilan réseau) dure entre 4 et 8 heures selon le nombre de radiateurs et la complexité de l\'installation.'
}, {
  q: 'Faut-il vidanger totalement le circuit ?',
  a: 'Notre méthode hydrodynamique ne nécessite pas de vidange complète. Elle fonctionne en circuit fermé avec circulation d\'eau à haute pression et ajout de produits désincrustants. C\'est plus efficace et moins invasif.'
}] as any[];
export default function DesembouagePage({
  onNavigate
}: DesembouagePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="w-full">
      {/* HERO */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-orange-900 via-orange-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-300 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Droplets size={14} />
              Désembouage & Optimisation réseau
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Désembouage de circuit de chauffage{' '}
              <span className="text-orange-300">en Haute-Savoie</span>
            </h1>
            <p className="text-lg text-orange-100/80 mb-8 leading-relaxed">
              Des radiateurs froids, une consommation qui grimpe, des bruits dans les tuyaux ? Votre circuit est encrassé. S2cenergie réalise un désembouage hydrodynamique complet pour restaurer les performances de votre installation.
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

      {/* SYMPTÔMES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Votre réseau a besoin d'un désembouage ?</h2>
            <p className="text-gray-500">Reconnaissez-vous l'un de ces symptômes ?</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {symptoms.map(symptom => <div key={symptom} className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle size={16} className="text-orange-500 shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700 font-medium">{symptom}</p>
              </div>)}
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-4">Vous reconnaissez plusieurs de ces symptômes ? Votre réseau est encrassé.</p>
            <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
              Demander un diagnostic gratuit
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* PROCESSUS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                Notre méthode
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Le désembouage hydrodynamique : la méthode la plus efficace</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Contrairement aux méthodes chimiques seules, le désembouage hydrodynamique utilise la puissance de l'eau à haute pression combinée à des produits désincrustants pour déloger et évacuer les boues les plus tenaces.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Notre équipement professionnel permet de traiter chaque radiateur individuellement, garantissant un nettoyage complet du réseau sans endommager les équipements.
              </p>
              <ul className="space-y-3">
                {['Analyse de l\'eau du circuit avant intervention', 'Injection de produit désincrustant biodégradable', 'Circulation haute pression dans tout le réseau', 'Purge et évacuation des boues extraites', 'Ajout d\'inhibiteur de corrosion longue durée', 'Bilan réseau et rapport final détaillé'].map(item => <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                    {item}
                  </li>)}
              </ul>
            </div>

            <div className="space-y-4">
              {/* Résultats */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingDown size={20} className="text-green-500" />
                  Résultats attendus après désembouage
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[{
                  value: '-25%',
                  label: 'Consommation d\'énergie'
                }, {
                  value: '+30%',
                  label: 'Efficacité de chauffe'
                }, {
                  value: '-40%',
                  label: 'Usure de la chaudière'
                }, {
                  value: '×2',
                  label: 'Durée de vie réseau'
                }].map(stat => <div key={stat.label} className="bg-green-50 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">{stat.value}</div>
                      <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                    </div>)}
                </div>
              </div>

              {/* Tarif */}
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-xl mb-2">Tarif indicatif</h3>
                <p className="text-orange-100 text-sm mb-4">Désembouage hydrodynamique complet</p>
                <div className="text-3xl font-bold mb-4">À partir de 450€ TTC</div>
                <p className="text-orange-100 text-xs mb-4">Selon le nombre de radiateurs et l'état du réseau — Devis gratuit sur place</p>
                <ul className="space-y-2 mb-4">
                  {['Inhibiteur de corrosion inclus', 'Rapport d\'analyse', 'Garantie résultat'].map(f => <li key={f} className="flex items-center gap-2 text-sm text-orange-100">
                      <CheckCircle size={16} className="text-white" />
                      {f}
                    </li>)}
                </ul>
                <button onClick={() => onNavigate('contact')} className="w-full py-3 bg-white hover:bg-orange-50 text-orange-600 font-semibold rounded-xl text-sm transition-all">
                  Demander mon devis gratuit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 ÉTAPES */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Le déroulement de l'intervention</h2>
            <p className="text-gray-500">Une intervention professionnelle et non invasive</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-6">
              {[{
              icon: Settings,
              title: 'Analyse du réseau',
              desc: 'Bilan initial : mesure du pH, teneur en oxygène dissous, état des boues. Nous évaluons le niveau d\'encrassement et définissons le protocole adapté.',
              step: 1
            }, {
              icon: Droplets,
              title: 'Désembouage actif',
              desc: 'Injection de produit désincrustant puis circulation hydrodynamique à haute vélocité dans tout le réseau. Les boues sont décollées et mise en suspension.',
              step: 2
            }, {
              icon: Shield,
              title: 'Protection et bilan',
              desc: 'Vidange des boues extraites, rinçage complet, ajout d\'inhibiteur de corrosion longue durée (5 ans). Rapport final et conseils.',
              step: 3
            }].map(item => {
              const StepIcon = item.icon;
              return <div key={item.step} className="relative flex items-start gap-6">
                    <div className="relative z-10 w-16 h-16 bg-white border-2 border-orange-500 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                      <StepIcon size={24} className="text-orange-600" />
                    </div>
                    <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-full">Étape {item.step}</span>
                        <h3 className="font-bold text-gray-900">{item.title}</h3>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>;
            })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Questions fréquentes</h2>
            <p className="text-gray-500">Tout ce que vous devez savoir sur le désembouage</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-orange-500' : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gradient-to-r from-orange-900 to-orange-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Retrouvez des radiateurs chauds et des économies immédiates</h2>
          <p className="text-orange-200 mb-8">S2cenergie désembouage votre réseau en Haute-Savoie. Devis gratuit sous 24h.</p>
          <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-white hover:bg-orange-50 text-orange-600 font-semibold px-8 py-4 rounded-xl text-lg transition-all shadow-xl hover:-translate-y-0.5">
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