import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from 'lucide-react';
export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = 'Le nom est requis';
    if (!form.phone.trim()) newErrors.phone = 'Le téléphone est requis';
    if (!form.service) newErrors.service = 'Veuillez sélectionner un service';
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email invalide';
    return newErrors;
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };
  return <div className="w-full pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Demande de devis gratuit</h1>
          <p className="text-gray-300">
            Remplissez le formulaire ci-dessous. Un technicien S2cenergie vous rappelle sous 24h.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="font-bold text-gray-900 mb-4">Nos coordonnées</h2>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone size={18} className="text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900">Téléphone</div>
                      <a href="tel:+33XXXXXXXXX" className="text-gray-500 hover:text-orange-500">04 XX XX XX XX</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail size={18} className="text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900">Email</div>
                      <a href="mailto:contact@s2cenergie.fr" className="text-gray-500 hover:text-orange-500">contact@s2cenergie.fr</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={18} className="text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900">Zone d'intervention</div>
                      <div className="text-gray-500">Haute-Savoie (74)</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={18} className="text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900">Horaires</div>
                      <div className="text-gray-500">Lun–Ven : 08h–18h</div>
                      <div className="text-gray-500">Sam : 09h–12h</div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-orange-500 rounded-2xl p-6 text-white">
                <div className="font-bold text-lg mb-2">Urgence chauffage ?</div>
                <p className="text-sm text-orange-100 mb-4">Notre équipe est disponible 24h/24 pour les urgences.</p>
                <a href="tel:+33XXXXXXXXX" className="flex items-center gap-2 bg-white text-orange-600 font-semibold px-4 py-2.5 rounded-xl hover:bg-orange-50 transition-colors text-sm">
                  <Phone size={16} />
                  Appel d'urgence
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              {submitted ? <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} className="text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Demande envoyée !</h3>
                  <p className="text-gray-500 max-w-sm mx-auto">
                    Nous avons bien reçu votre demande. Un technicien S2cenergie vous contactera dans les 24 heures.
                  </p>
                </div> : <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Votre demande</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
                      <input type="text" value={form.name} onChange={e => setForm({
                    ...form,
                    name: e.target.value
                  })} placeholder="Jean Dupont" className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${errors.name ? 'border-red-400' : 'border-gray-200'}`} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
                      <input type="tel" value={form.phone} onChange={e => setForm({
                    ...form,
                    phone: e.target.value
                  })} placeholder="06 XX XX XX XX" className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${errors.phone ? 'border-red-400' : 'border-gray-200'}`} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({
                  ...form,
                  email: e.target.value
                })} placeholder="jean.dupont@email.com" className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${errors.email ? 'border-red-400' : 'border-gray-200'}`} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Service souhaité *</label>
                    <select value={form.service} onChange={e => setForm({
                  ...form,
                  service: e.target.value
                })} className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-white ${errors.service ? 'border-red-400' : 'border-gray-200'}`}>
                      <option value="">Sélectionnez un service...</option>
                      <optgroup label="Installation">
                        <option>Installation pompe à chaleur</option>
                        <option>Installation climatisation</option>
                        <option>Installation ballon thermodynamique</option>
                        <option>Installation chaudière gaz</option>
                      </optgroup>
                      <optgroup label="Dépannage">
                        <option>Dépannage pompe à chaleur</option>
                        <option>Dépannage climatisation</option>
                        <option>Dépannage chaudière gaz</option>
                      </optgroup>
                      <optgroup label="Entretien">
                        <option>Entretien pompe à chaleur</option>
                        <option>Entretien climatisation</option>
                        <option>Entretien chaudière gaz</option>
                      </optgroup>
                      <option>Désembouage</option>
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message (optionnel)</label>
                    <textarea value={form.message} onChange={e => setForm({
                  ...form,
                  message: e.target.value
                })} rows={4} placeholder="Décrivez votre situation (type de logement, superficie, équipement actuel...)" className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none" />
                  </div>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl transition-colors shadow-md">
                    <Send size={18} />
                    Envoyer ma demande de devis
                  </button>
                  <p className="text-xs text-gray-400 text-center">
                    Devis gratuit et sans engagement — Réponse sous 24h
                  </p>
                </form>}
            </div>
          </div>
        </div>
      </section>
    </div>;
}