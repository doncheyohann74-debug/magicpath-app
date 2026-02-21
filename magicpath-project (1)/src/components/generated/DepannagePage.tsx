import { useEffect } from 'react';
import { Wrench, Clock, Shield, Phone, CheckCircle, ArrowRight, Zap, Wind, Flame, AlertTriangle, Star, MapPin } from 'lucide-react';
interface DepannagePageProps {
  type: 'pac' | 'clim' | 'chaudiere';
  onNavigate: (page: string) => void;
}
const config = {
  pac: {
    title: 'Dépannage Pompe à Chaleur',
    subtitle: 'Pompe à chaleur en panne ? Intervention rapide en Haute-Savoie.',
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
    symptoms: ['La PAC ne démarre plus', 'Dégivrage permanent ou défaillant', 'Pression trop haute ou trop basse', 'Fuites de fluide frigorigène', 'Compresseur bruyant ou bloqué', 'Erreur sur le régulateur / affichage', 'Rendement fortement dégradé', 'Gel de l\'échangeur extérieur'],
    brands: ['Daikin', 'Atlantic', 'Mitsubishi', 'Hitachi', 'Viessmann', 'Panasonic', 'Samsung', 'LG']
  },
  clim: {
    title: 'Dépannage Climatisation',
    subtitle: 'Climatisation en panne ? Nos techniciens interviennent rapidement partout en Haute-Savoie.',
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
    symptoms: ['L\'unité ne refroidit plus', 'Fuite d\'eau de l\'unité intérieure', 'Fuite de fluide frigorigène', 'Odeur désagréable à la mise en route', 'Télécommande ou Wi-Fi inactif', 'Unité extérieure bruyante', 'Ventilateur intérieur bloqué', 'Code erreur affiché'],
    brands: ['Daikin', 'Mitsubishi Electric', 'Atlantic', 'LG', 'Samsung', 'Toshiba', 'Fujitsu', 'Panasonic']
  },
  chaudiere: {
    title: 'Dépannage Chaudière Gaz',
    subtitle: 'Chaudière en panne ? Intervention urgente 24h/24 en Haute-Savoie.',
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
    symptoms: ['Pas de chauffage ni d\'eau chaude', 'Allumage impossible ou instable', 'Pression circuit trop basse ou trop haute', 'Fuite sur le circuit hydraulique', 'Brûleur qui s\'éteint en cours de route', 'Code erreur sur le tableau de bord', 'Radiateurs froids malgré chaudière allumée', 'Bruit de claquement ou sifflement'],
    brands: ['Viessmann', 'De Dietrich', 'Vaillant', 'Bosch', 'Chaffoteaux', 'Saunier Duval', 'Elm Leblanc', 'Remeha']
  }
};
export default function DepannagePage({
  type,
  onNavigate
}: DepannagePageProps) {
  const cfg = config[type];
  const Icon = cfg.icon;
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className={`inline-flex items-center gap-2 ${cfg.heroBadge} border text-sm font-medium px-3 py-1.5 rounded-full mb-6`}>
                <Icon size={14} />
                Dépannage — Intervention Urgente
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
                Dépannage{' '}
                <span className={cfg.heroTitleAccent}>{cfg.heroTitle}</span>{' '}
                en Haute-Savoie
              </h1>
              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                {cfg.subtitle} Nos techniciens certifiés diagnostiquent et réparent votre équipement toutes marques.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="tel:+33XXXXXXXXX" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:-translate-y-0.5">
                  <Phone size={18} />
                  Appel d'urgence 24h/24
                </a>
                <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all duration-200">
                  Demander une intervention
                  <ArrowRight size={18} />
                </button>
              </div>
              <div className="flex flex-wrap gap-6 mt-8">
                {[{
                value: '24h/24',
                label: 'Disponible'
              }, {
                value: '< 4h',
                label: 'Intervention urgente'
              }, {
                value: 'Toutes',
                label: 'marques'
              }].map(stat => <div key={stat.label}>
                    <div className="text-2xl font-bold text-orange-400">{stat.value}</div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </div>)}
              </div>
            </div>

            {/* Urgence card */}
            <div className="bg-white rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <AlertTriangle size={20} className="text-red-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Urgence chauffage ?</div>
                  <div className="text-xs text-gray-500">Disponible 24h/24 — 7j/7</div>
                </div>
              </div>
              <a href="tel:+33XXXXXXXXX" className="flex items-center justify-center gap-2 w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-xl text-lg transition-colors mb-4 shadow-md">
                <Phone size={20} />
                04 XX XX XX XX
              </a>
              <div className="space-y-3 text-sm">
                {['Diagnostic rapide sur place', 'Devis avant intervention', 'Toutes marques réparées', 'Pièces détachées en stock'].map(item => <div key={item} className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={16} className="text-green-500 shrink-0" />
                    {item}
                  </div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SYMPTÔMES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pannes les plus fréquentes</h2>
            <p className="text-gray-500">Vous reconnaissez l'un de ces symptômes ? Contactez-nous immédiatement.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cfg.symptoms.map(symptom => <div key={symptom} className={`${cfg.bgColor} border ${cfg.borderColor} rounded-xl p-4 flex items-start gap-3`}>
                <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                <p className="text-sm text-gray-700 font-medium">{symptom}</p>
              </div>)}
          </div>
          <p className="text-center text-sm text-gray-400 mt-6">
            Un autre symptôme ? Décrivez votre problème par téléphone, nous vous guidons.
          </p>
        </div>
      </section>

      {/* PROCESSUS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comment se déroule une intervention ?</h2>
            <p className="text-gray-500">Transparence et efficacité à chaque étape</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-6">
              {[{
              icon: Phone,
              title: 'Appel ou demande en ligne',
              desc: 'Décrivez votre panne. Nous évaluons le niveau d\'urgence et planifions l\'intervention selon vos disponibilités.',
              step: 1
            }, {
              icon: MapPin,
              title: 'Déplacement du technicien',
              desc: 'Un technicien qualifié se déplace chez vous avec les outils de diagnostic et les pièces les plus courantes en stock.',
              step: 2
            }, {
              icon: Wrench,
              title: 'Diagnostic et devis',
              desc: 'Analyse complète de la panne. Devis transparent avant toute réparation. Vous acceptez ou non en toute liberté.',
              step: 3
            }, {
              icon: CheckCircle,
              title: 'Réparation et test',
              desc: 'Réparation effectuée, tests de fonctionnement complets. Votre équipement repart en parfait état, avec conseils d\'utilisation.',
              step: 4
            }].map(item => {
              const StepIcon = item.icon;
              return <div key={item.step} className="relative flex items-start gap-6">
                    <div className={`relative z-10 w-16 h-16 bg-white border-2 ${cfg.stepBorder} rounded-2xl flex items-center justify-center shrink-0 shadow-md`}>
                      <StepIcon size={24} className={cfg.stepIcon} />
                    </div>
                    <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-xs font-bold ${cfg.stepBadge} px-2 py-1 rounded-full`}>Étape {item.step}</span>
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

      {/* MARQUES */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Toutes marques réparées</h2>
            <p className="text-gray-500 text-sm">Nos techniciens maîtrisent l'ensemble des équipements du marché</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {cfg.brands.map(brand => <span key={brand} className="bg-gray-50 border border-gray-200 text-gray-700 px-5 py-2.5 rounded-full text-sm font-semibold hover:border-orange-300 hover:text-orange-600 transition-colors">
                {brand}
              </span>)}
          </div>
        </div>
      </section>

      {/* GARANTIES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Nos engagements</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{
            icon: Clock,
            title: 'Rapidité',
            desc: 'Intervention en moins de 4h pour les urgences chauffage.'
          }, {
            icon: Shield,
            title: 'Transparence',
            desc: 'Devis écrit avant toute réparation. Pas de surprise sur la facture.'
          }, {
            icon: Star,
            title: 'Qualité',
            desc: 'Pièces d\'origine ou équivalentes. Réparation garantie 6 mois.'
          }, {
            icon: CheckCircle,
            title: 'Expertise',
            desc: 'Techniciens certifiés et formés aux dernières technologies.'
          }].map(item => {
            const ItemIcon = item.icon;
            return <div key={item.title} className="bg-white rounded-2xl p-6 border border-gray-100 text-center hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <ItemIcon size={24} className="text-orange-500" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>;
          })}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={`py-20 bg-gradient-to-r ${cfg.ctaBg}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Votre équipement en panne ?</h2>
          <p className="text-white/70 mb-8">Ne restez pas sans chauffage. S2cenergie intervient en Haute-Savoie sous 4h.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:+33XXXXXXXXX" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all shadow-xl hover:-translate-y-0.5">
              <Phone size={20} />
              Appel urgence 24h/24
            </a>
            <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all shadow-xl hover:-translate-y-0.5">
              Demander une intervention
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* STICKY CTA */}
      <div className="fixed bottom-6 right-6 z-50">
        <a href="tel:+33XXXXXXXXX" className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-3.5 rounded-full shadow-2xl transition-all hover:-translate-y-0.5">
          <Phone size={16} />
          Urgence 24h/24
        </a>
      </div>
    </div>;
}