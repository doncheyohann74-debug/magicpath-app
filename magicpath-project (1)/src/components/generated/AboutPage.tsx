import { useEffect } from 'react';
import { Shield, MapPin, Users, Award, CheckCircle, ArrowRight, Phone, Flame, Star, Zap, Wrench, Heart } from 'lucide-react';
interface AboutPageProps {
  onNavigate: (page: string) => void;
}
const values = [{
  icon: Shield,
  title: 'Rigueur technique',
  desc: 'Chaque installation respecte scrupuleusement les normes en vigueur. Nos techniciens sont certifiés et continuellement formés aux nouvelles technologies.',
  color: 'bg-blue-50',
  iconColor: 'text-blue-600'
}, {
  icon: Heart,
  title: 'Proximité humaine',
  desc: 'Nous sommes une entreprise locale, ancrée en Haute-Savoie. Nous connaissons les spécificités climatiques de la région et les besoins de nos clients.',
  color: 'bg-red-50',
  iconColor: 'text-red-600'
}, {
  icon: Zap,
  title: 'Innovation énergétique',
  desc: 'Nous recommandons toujours les solutions les plus performantes et économiques. Notre expertise en pompes à chaleur et énergies renouvelables est au cœur de notre métier.',
  color: 'bg-orange-50',
  iconColor: 'text-orange-600'
}, {
  icon: Star,
  title: 'Satisfaction client',
  desc: 'Notre objectif : chaque client satisfait à 100%. Nous ne repartons jamais sans vous avoir formé à l\'utilisation de votre équipement et répondu à toutes vos questions.',
  color: 'bg-yellow-50',
  iconColor: 'text-yellow-600'
}] as any[];
const team = [{
  name: 'Sylvain C.',
  role: 'Fondateur & Technicien CVC senior',
  exp: '15 ans',
  certif: ['RGE', 'QualiPAC', 'Habilitation gaz'],
  desc: 'Passionné de thermodynamique, Sylvain a fondé S2cenergie avec l\'ambition de proposer des installations de haute qualité technique à prix juste.'
}, {
  name: 'Clément M.',
  role: 'Technicien PAC & Climatisation',
  exp: '8 ans',
  certif: ['QualiPAC', 'F-Gas certifié'],
  desc: 'Spécialiste pompes à chaleur et climatisation, Clément maîtrise toutes les technologies du marché, des systèmes air-air aux géothermiques.'
}, {
  name: 'David R.',
  role: 'Technicien Chaudière & Hydraulique',
  exp: '12 ans',
  certif: ['PG1/PG2', 'Qualibat'],
  desc: 'Expert en hydraulique et combustion gaz, David garantit des installations et entretiens aux normes les plus strictes.'
}] as any[];
const certifications = [{
  name: 'RGE',
  desc: 'Reconnu Garant de l\'Environnement — Ouvre l\'accès aux aides MaPrimeRénov\' pour vos clients',
  icon: '🏅'
}, {
  name: 'QualiPAC',
  desc: 'Qualification spécifique pompes à chaleur — Garantie de compétences techniques',
  icon: '⚡'
}, {
  name: 'Qualibat',
  desc: 'Référence nationale dans le bâtiment — Gage de sérieux et de qualité',
  icon: '🏗️'
}, {
  name: 'F-Gas',
  desc: 'Habilitation manipulation des fluides frigorigènes — Obligatoire pour les systèmes frigorifiques',
  icon: '❄️'
}] as any[];
export default function AboutPage({
  onNavigate
}: AboutPageProps) {
  return <div className="w-full">
      {/* HERO */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Flame size={14} />
              À propos de S2cenergie
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Une entreprise locale au service du{' '}
              <span className="text-orange-400">confort thermique</span>{' '}
              en Haute-Savoie
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Fondée par des techniciens passionnés, S2cenergie accompagne les particuliers et professionnels de Haute-Savoie dans leurs projets de chauffage, climatisation et économies d'énergie depuis plus de 10 ans.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:-translate-y-0.5">
                Demander un devis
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

      {/* CHIFFRES CLÉS */}
      <section className="bg-orange-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
            value: '10+',
            label: 'ans d\'expérience'
          }, {
            value: '500+',
            label: 'installations réalisées'
          }, {
            value: '98%',
            label: 'clients satisfaits'
          }, {
            value: '3',
            label: 'techniciens certifiés'
          }].map(stat => <div key={stat.label} className="text-center text-white">
                <div className="text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-orange-100">{stat.label}</div>
              </div>)}
          </div>
        </div>
      </section>

      {/* HISTOIRE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                Notre histoire
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Née en Haute-Savoie, pour la Haute-Savoie</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                S2cenergie a été fondée avec une conviction simple : les habitants de Haute-Savoie méritent des professionnels du chauffage qui comprennent vraiment les contraintes locales — les hivers rigoureux de montagne, les maisons mal isolées des années 70-80, et les besoins spécifiques des zones de montagne.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                En 10 ans, nous avons installé plus de 500 équipements thermiques, formé nos techniciens aux dernières technologies et obtenu les certifications les plus exigeantes du secteur.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Aujourd'hui, notre équipe intervient dans toute la Haute-Savoie, d'Annecy à Chamonix, de Thonon-les-Bains à Cluses. Notre engagement : une qualité technique irréprochable et une relation de confiance avec chaque client.
              </p>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Haute-Savoie (74)</div>
                  <div className="text-sm text-gray-500">Intervention dans tout le département</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{
              year: '2014',
              event: 'Création de S2cenergie à Annecy',
              icon: '🚀'
            }, {
              year: '2016',
              event: 'Certification RGE & QualiPAC obtenues',
              icon: '🏅'
            }, {
              year: '2018',
              event: '100ème pompe à chaleur installée',
              icon: '⚡'
            }, {
              year: '2020',
              event: 'Extension à tout le département 74',
              icon: '🗺️'
            }, {
              year: '2022',
              event: '400ème installation réalisée',
              icon: '🎯'
            }, {
              year: '2024',
              event: '3 techniciens, 500+ clients satisfaits',
              icon: '⭐'
            }].map(item => <div key={item.year} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-sm font-bold text-orange-500">{item.year}</div>
                  <div className="text-sm text-gray-700 mt-1">{item.event}</div>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos valeurs</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Ce qui nous différencie au quotidien</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(val => <div key={val.title} className={`${val.color} rounded-2xl p-6 border border-gray-100`}>
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-4">
                  <val.icon size={24} className={val.iconColor} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{val.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{val.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ÉQUIPE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre équipe</h2>
            <p className="text-gray-500">Des techniciens certifiés, passionnés par leur métier</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map(member => <div key={member.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-4 text-2xl font-bold text-orange-600">
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                <p className="text-orange-600 text-sm font-medium mb-1">{member.role}</p>
                <p className="text-xs text-gray-400 mb-3">{member.exp} d'expérience</p>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{member.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {member.certif.map(c => <span key={c} className="bg-orange-50 text-orange-600 text-xs font-semibold px-2.5 py-1 rounded-full border border-orange-200">
                      {c}
                    </span>)}
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos certifications</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Ces qualifications vous garantissent un professionnel sérieux et vous permettent d'accéder aux aides financières de l'État
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map(cert => <div key={cert.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="font-bold text-gray-900 text-xl mb-3">{cert.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{cert.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ZONE INTERVENTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                Zone d'intervention
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Toute la Haute-Savoie (74)</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Nos équipes se déplacent dans l'ensemble du département de la Haute-Savoie, des grandes agglomérations aux communes de montagne. Délai d'intervention garanti.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Annecy', 'Thonon-les-Bains', 'Annemasse', 'Sallanches', 'Cluses', 'Bonneville', 'Saint-Julien-en-Genevois', 'Évian-les-Bains', 'Megève', 'Chamonix', 'Rumilly', 'La Roche-sur-Foron', 'Morzine', 'Les Gets'].map(city => <span key={city} className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-700 px-3 py-1.5 rounded-full text-xs hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition-colors">
                    <MapPin size={10} className="text-orange-400" />
                    {city}
                  </span>)}
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Pourquoi choisir S2cenergie ?</h3>
              <ul className="space-y-4">
                {[{
                icon: Shield,
                text: 'Certifié RGE — Accès aux aides MaPrimeRénov\''
              }, {
                icon: MapPin,
                text: 'Techniciens basés en Haute-Savoie'
              }, {
                icon: Wrench,
                text: 'Urgences 24h/24 — 7j/7'
              }, {
                icon: CheckCircle,
                text: 'Devis gratuit sous 24h, sans engagement'
              }, {
                icon: Star,
                text: '98% de clients satisfaits depuis 10 ans'
              }, {
                icon: Users,
                text: 'Suivi personnalisé de A à Z'
              }].map(item => {
                const ItemIcon = item.icon;
                return <li key={item.text} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center shrink-0">
                        <ItemIcon size={16} className="text-orange-400" />
                      </div>
                      {item.text}
                    </li>;
              })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Travaillons ensemble</h2>
          <p className="text-gray-300 mb-8">Contactez S2cenergie pour votre projet de chauffage ou climatisation en Haute-Savoie.</p>
          <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200 shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5">
            Demander un devis gratuit
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>;
}