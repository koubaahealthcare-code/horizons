import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Filter } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { LoadingSpinner } from '../components/LoadingSkeleton';

const PractitionersPage = () => {
  const [practitioners, setPractitioners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  useEffect(() => {
    // Load practitioners from localStorage
    const loadPractitioners = () => {
      try {
        const data = JSON.parse(localStorage.getItem('practitioners') || '[]');
        setPractitioners(data);
      } catch (error) {
        console.error('Error loading practitioners:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPractitioners();
  }, []);

  const specialties = ['all', 'Psychomotricité', 'Orthophonie', 'Psychologie'];

  const filteredPractitioners = selectedSpecialty === 'all'
    ? practitioners
    : practitioners.filter(p => p.specialty === selectedSpecialty);

  return (
    <>
      <Helmet>
        <title>Nos Praticiens - Koubaa Health Care</title>
        <meta name="description" content="Découvrez notre équipe de praticiens qualifiés en psychomotricité, orthophonie et psychologie." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <Link to="/" className="inline-flex items-center gap-2 text-[#314E82] hover:text-[#79ADAC] transition-colors mb-8">
              <ArrowLeft className="w-5 h-5" />
              <span>Retour à l'accueil</span>
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-[#314E82] mb-4">
                Nos Praticiens
              </h1>
              <p className="text-xl text-gray-600">
                Une équipe de professionnels qualifiés à votre service
              </p>
            </motion.div>

            {/* Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <Filter className="w-5 h-5 text-[#314E82]" />
                <span className="font-semibold text-[#314E82]">Filtrer par discipline:</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {specialties.map((specialty) => (
                  <button
                    key={specialty}
                    onClick={() => setSelectedSpecialty(specialty)}
                    className={`px-6 py-2 rounded-lg font-medium transition-all ${
                      selectedSpecialty === specialty
                        ? 'bg-gradient-to-r from-[#314E82] to-[#79ADAC] text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
                    }`}
                  >
                    {specialty === 'all' ? 'Tous' : specialty}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Practitioners Grid */}
            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPractitioners.map((practitioner, index) => (
                  <motion.div
                    key={practitioner.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden group"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={practitioner.image_url}
                        alt={practitioner.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute bottom-4 left-4">
                        <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-[#314E82]">
                          {practitioner.specialty}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-[#314E82] mb-2">
                        {practitioner.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {practitioner.credentials}
                      </p>
                      <p className="text-gray-700 mb-4 line-clamp-3">
                        {practitioner.bio}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                          {practitioner.availability}
                        </span>
                        <Link
                          to="/booking"
                          className="text-[#79ADAC] hover:text-[#314E82] font-semibold transition-colors"
                        >
                          Prendre RDV →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {filteredPractitioners.length === 0 && !loading && (
              <div className="text-center py-12">
                <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Aucun praticien trouvé pour cette discipline.</p>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PractitionersPage;