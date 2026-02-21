import { useState } from 'react';
import { Shield, Zap, MapPin, Star, ChevronRight, Wrench, Settings, Thermometer, Droplets, CheckCircle, ArrowRight, Quote } from 'lucide-react';
interface HomePageProps {
  onNavigate: (page: string) => void;
}
const poles = [{
  id: 'pac-install',
  icon: Zap,
  title: 'Installation',
  color: 'bg-blue-500',
  lightColor: 'bg-blue-50',
  textColor: 'text-blue-600',
  borderColor: 'border-blue-200',
  description: 'Équipements haute performance pour neuf et rénovation.',
  items: ['Pompe à chaleur', 'Climatisation', 'Ballon thermodynamique', 'Chaudière gaz']
}, {
  id: 'pac-depannage',
  icon: Wrench,
  title: 'Dépannage',
  color: 'bg-red-500',
  lightColor: 'bg-red-50',
  textColor: 'text-red-600',
  borderColor: 'border-red-200',
  description: 'Intervention d\'urgence sur toutes marques de chauffage.',
  items: ['Pompe à chaleur', 'Climatisation', 'Chaudière gaz']
}, {
  id: 'pac-entretien',
  icon: Settings,
  title: 'Entretien',
  color: 'bg-green-500',
  lightColor: 'bg-green-50',
  textColor: 'text-green-600',
  borderColor: 'border-green-200',
  description: 'Maintenance préventive pour prolonger la vie des systèmes.',
  items: ['Pompe à chaleur', 'Climatisation', 'Chaudière gaz']
}, {
  id: 'desembouage',
  icon: Droplets,
  title: 'Optimisation',
  color: 'bg-orange-500',
  lightColor: 'bg-orange-50',
  textColor: 'text-orange-600',
  borderColor: 'border-orange-200',
  description: 'Désembouage complet pour restaurer l\'efficacité de vos réseaux.',
  items: ['Désembouage hydrodynamique', 'Inhibiteur de corrosion', 'Bilan réseau']
}] as any[];
const testimonials = [{
  name: 'Marie-Claire T.',
  city: 'Annecy',
  rating: 5,
  text: 'Installation rapide et propre de ma pompe à chaleur. Économies réelles dès la première facture. Je recommande vivement S2cenergie !'
}, {
  name: 'Jean-Pierre M.',
  city: 'Chambéry',
  rating: 5,
  text: 'Dépannage en urgence en plein hiver. Technicien compétent et ponctuel. Chauffage rétabli en moins de 2 heures. Excellent service.'
}, {
  name: 'Sophie L.',
  city: 'Thonon-les-Bains',
  rating: 5,
  text: 'Entretien annuel de ma chaudière gaz. Très professionnel, explications claires et tarif transparent. Un vrai partenaire de confiance.'
}] as any[];
const cities = ['Annecy', 'Thonon-les-Bains', 'Annemasse', 'Sallanches', 'Cluses', 'Bonneville', 'Saint-Julien-en-Genevois', 'Évian-les-Bains', 'Megève', 'Chamonix', 'Rumilly', 'La Roche-sur-Foron'];
export default function HomePage({
  onNavigate
}: HomePageProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    besoin: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return <div className="w-full">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        </div>
        {/* Orange accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                <Shield size={14} />
                Certifié RGE — Haute-Savoie
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Expert en confort thermique &{' '}
                <span className="text-orange-400">économies d'énergie</span>{' '}
                en Haute-Savoie
              </h1>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                S2cenergie installe vos équipements de chauffage et climatisation avec une précision technique absolue. Nos techniciens certifiés RGE garantissent des performances optimales pour votre habitat.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-orange-500/25 hover:-translate-y-0.5">
                  Devis gratuit en 24h
                  <ArrowRight size={18} />
                </button>
                <button onClick={() => onNavigate('pac-install')} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all duration-200">
                  Nos services
                  <ChevronRight size={18} />
                </button>
              </div>
              <div className="flex flex-wrap gap-6">
                {[{
                value: '10+',
                label: 'ans d\'expérience'
              }, {
                value: '500+',
                label: 'installations'
              }, {
                value: '98%',
                label: 'clients satisfaits'
              }].map(stat => <div key={stat.label}>
                    <div className="text-2xl font-bold text-orange-400">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>)}
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Demande de devis gratuit
              </h2>
              <p className="text-sm text-gray-500 mb-6">Réponse sous 24h garantie</p>

              {submitted ? <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Demande envoyée !</h3>
                  <p className="text-gray-500 text-sm">
                    Nous vous recontacterons dans les 24 heures.
                  </p>
                </div> : <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Votre nom *
                    </label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({
                  ...formData,
                  name: e.target.value
                })} placeholder="Jean Dupont" className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Téléphone *
                    </label>
                    <input type="tel" required value={formData.phone} onChange={e => setFormData({
                  ...formData,
                  phone: e.target.value
                })} placeholder="06 XX XX XX XX" className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Type de besoin *
                    </label>
                    <select required value={formData.besoin} onChange={e => setFormData({
                  ...formData,
                  besoin: e.target.value
                })} className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-white">
                      <option value="">Sélectionnez...</option>
                      <option>Installation pompe à chaleur</option>
                      <option>Installation climatisation</option>
                      <option>Installation chaudière gaz</option>
                      <option>Ballon thermodynamique</option>
                      <option>Dépannage urgent</option>
                      <option>Entretien annuel</option>
                      <option>Désembouage</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition-colors duration-200 shadow-md">
                    Demander mon devis gratuit
                  </button>
                  <p className="text-xs text-gray-400 text-center">
                    Sans engagement — Réponse sous 24h
                  </p>
                </form>}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-orange-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8">
            {[{
            label: 'Certifié RGE',
            icon: Shield
          }, {
            label: 'QualiPAC',
            icon: Thermometer
          }, {
            label: 'Qualibat',
            icon: CheckCircle
          }, {
            label: 'Devis gratuit en 24h',
            icon: CheckCircle
          }, {
            label: 'Intervention locale Haute-Savoie',
            icon: MapPin
          }].map(item => <div key={item.label} className="flex items-center gap-2 text-white">
                <item.icon size={16} className="text-white/80" />
                <span className="text-sm font-semibold">{item.label}</span>
              </div>)}
          </div>
        </div>
      </section>

      {/* 4 POLES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Nos pôles d'expertise
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Une expertise complète pour tous vos besoins en confort thermique
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {poles.map(pole => <div key={pole.id} className={`bg-white rounded-2xl p-6 border ${pole.borderColor} hover:shadow-xl transition-all duration-300 group cursor-pointer hover:-translate-y-1`} onClick={() => onNavigate(pole.id)}>
                <div className={`w-12 h-12 ${pole.lightColor} rounded-xl flex items-center justify-center mb-4`}>
                  <pole.icon size={24} className={pole.textColor} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{pole.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{pole.description}</p>
                <ul className="space-y-1.5">
                  {pole.items.map(item => <li key={item} className="flex items-center gap-2 text-xs text-gray-600">
                      <div className={`w-1.5 h-1.5 rounded-full ${pole.color}`} />
                      {item}
                    </li>)}
                </ul>
                <div className={`mt-4 flex items-center gap-1 text-sm font-semibold ${pole.textColor} group-hover:gap-2 transition-all`}>
                  En savoir plus <ChevronRight size={16} />
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                Pourquoi nous choisir ?
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                L'expertise technique au service de votre confort
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                S2cenergie déploie des solutions thermiques intelligentes en Haute-Savoie. Nous combinons rigueur technique et proximité humaine pour vous garantir le meilleur service.
              </p>
              <div className="space-y-4">
                {[{
                title: 'Certification RGE',
                desc: 'Accédez aux aides d\'État (MaPrimeRénov\') pour financer vos travaux.',
                icon: Shield
              }, {
                title: 'Réactivité locale',
                desc: 'Équipes basées en Haute-Savoie pour une intervention rapide.',
                icon: MapPin
              }, {
                title: 'Expertise technique',
                desc: 'Maîtrise complète des cycles thermodynamiques et hydrauliques.',
                icon: Thermometer
              }].map(item => <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon size={20} className="text-orange-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{item.title}</div>
                      <div className="text-sm text-gray-500 mt-0.5">{item.desc}</div>
                    </div>
                  </div>)}
              </div>
              <button onClick={() => onNavigate('about')} className="mt-8 inline-flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all">
                En savoir plus sur S2cenergie <ArrowRight size={18} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{
              value: '10+',
              label: 'ans d\'expérience',
              bg: 'bg-orange-500'
            }, {
              value: '500+',
              label: 'installations réalisées',
              bg: 'bg-gray-800'
            }, {
              value: '98%',
              label: 'clients satisfaits',
              bg: 'bg-gray-800'
            }, {
              value: '24h',
              label: 'délai de réponse',
              bg: 'bg-orange-500'
            }].map(stat => <div key={stat.label} className={`${stat.bg} rounded-2xl p-6 text-white`}>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm opacity-80">{stat.label}</div>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-lg text-gray-500">
              La satisfaction de nos clients est notre meilleure référence
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(t => <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <Quote size={24} className="text-orange-200 mb-3" />
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{t.text}</p>
                <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400 flex items-center gap-1">
                      <MapPin size={10} /> {t.city}
                    </div>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* ZONE D'INTERVENTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Zone d'intervention
            </h2>
            <p className="text-lg text-gray-500">
              Nous intervenons dans toute la Haute-Savoie (74)
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {cities.map(city => <span key={city} className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition-colors cursor-default">
                <MapPin size={12} className="text-orange-400" />
                {city}
              </span>)}
          </div>
          <p className="text-center text-sm text-gray-400 mt-6">
            Votre ville n'est pas listée ? Contactez-nous, nous étudions chaque demande.
          </p>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Prêt à réduire vos factures énergétiques ?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Obtenez votre devis gratuit en 24h — Sans engagement
          </p>
          <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200 shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5">
            Demander mon devis gratuit
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>;
}