import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, ArrowLeft, Calendar, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';

const PsychomotricityPage = () => {
  const benefits = [
    'Amélioration de la coordination motrice',
    'Développement de la conscience corporelle',
    'Gestion des troubles du tonus musculaire',
    'Renforcement de l\'équilibre et de la posture',
    'Stimulation des capacités sensorielles',
    'Accompagnement des troubles du développement'
  ];

  const targetPopulations = [
    'Enfants en bas âge',
    'Enfants d\'âge scolaire',
    'Adolescents',
    'Adultes',
    'Personnes âgées'
  ];

  return (
    <>
      <Helmet>
        <title>Psychomotricité - Koubaa Health Care</title>
        <meta name="description" content="Services de psychomotricité pour tous les âges. Accompagnement thérapeutique pour les troubles psychomoteurs et le développement de la coordination." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="pt-24">
          {/* Hero Section */}
          <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1694011224702-4f9c680378c5"
                alt="Psychomotricité"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#314E82]/90 to-[#79ADAC]/80"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Brain className="w-12 h-12 text-white" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  Psychomotricité
                </h1>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                  Accompagnement thérapeutique pour l'harmonie corps-esprit
                </p>
              </motion.div>
            </div>
          </section>

          {/* Content */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <Link to="/" className="inline-flex items-center gap-2 text-[#314E82] hover:text-[#79ADAC] transition-colors mb-8">
                <ArrowLeft className="w-5 h-5" />
                <span>Retour à l'accueil</span>
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-bold text-[#314E82]">
                    Qu'est-ce que la psychomotricité?
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    La psychomotricité est une approche thérapeutique globale qui considère la personne dans son unité corps-esprit. Elle vise à améliorer l'harmonie entre les fonctions motrices, psychiques et affectives.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Nos psychomotriciens utilisent des techniques adaptées pour favoriser le développement psychomoteur, prévenir et traiter les troubles du mouvement et de l'expression corporelle.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    La thérapie psychomotrice s'appuie sur des activités ludiques et créatives, adaptées à chaque âge et chaque besoin spécifique.
                  </p>
                </motion.div>

                {/* Benefits */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-xl shadow-lg p-8"
                >
                  <h3 className="text-2xl font-bold text-[#314E82] mb-6">
                    Bénéfices de la thérapie
                  </h3>
                  <ul className="space-y-4">
                    {benefits.map((benefit, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle className="w-5 h-5 text-[#79ADAC] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Target Populations */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-[#314E82] to-[#79ADAC] rounded-xl shadow-lg p-12 text-white mb-16"
              >
                <h3 className="text-3xl font-bold mb-8 text-center">
                  Pour qui?
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {targetPopulations.map((population, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center"
                    >
                      <p className="font-semibold">{population}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center bg-white rounded-xl shadow-lg p-12"
              >
                <h3 className="text-3xl font-bold text-[#314E82] mb-4">
                  Prêt à commencer?
                </h3>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                  Prenez rendez-vous avec l'un de nos psychomotriciens qualifiés pour une évaluation personnalisée.
                </p>
                <Link to="/booking">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#314E82] to-[#79ADAC] hover:from-[#314E82]/90 hover:to-[#79ADAC]/90 text-white px-8 py-6 text-lg font-semibold shadow-xl"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Réserver un rendez-vous
                  </Button>
                </Link>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PsychomotricityPage;