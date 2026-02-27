import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, MessageSquare, Heart, Calendar } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DisciplineCard from '../components/DisciplineCard';
import HeroVideoBackground from '../components/HeroVideoBackground';
import { initializeSampleData } from '../data/sampleData';
import { Button } from '../components/ui/button';
// Removed Logo import

const HomePage = () => {
  useEffect(() => {
    // Initialize sample data on first load
    initializeSampleData();
  }, []);

  const disciplines = [
    {
      title: 'Psychomotricité',
      description: 'Accompagnement thérapeutique pour les troubles psychomoteurs, le développement de la coordination et l\'harmonie corporelle.',
      icon: Brain,
      path: '/psychomotricite'
    },
    {
      title: 'Orthophonie',
      description: 'Traitement des troubles du langage, de la parole, de la voix et de la communication orale et écrite.',
      icon: MessageSquare,
      path: '/orthophonie'
    },
    {
      title: 'Psychologie',
      description: 'Soutien psychologique et thérapie pour enfants, adolescents et adultes dans un cadre confidentiel et bienveillant.',
      icon: Heart,
      path: '/psychologie'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Koubaa Health Care - Centre de Soins Spécialisés</title>
        <meta name="description" content="Centre de soins de santé spécialisé en psychomotricité, orthophonie et psychologie. Prenez rendez-vous avec nos praticiens qualifiés." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#314E82]">
          {/* Background Video */}
          <HeroVideoBackground />

          {/* Content */}
          <div className="relative z-10 container mx-auto px-4 text-center pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl mx-auto"
            >
              {/* Logo in Hero Section - Removed */}
              {/* <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, type: 'spring', stiffness: 100 }}
                className="mb-6 flex justify-center"
              >
                <Logo size="hero" />
              </motion.div> */}

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-md"
              >
                Koubaa Health Care
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-lg md:text-xl text-white/95 mb-10 leading-relaxed max-w-3xl mx-auto drop-shadow"
              >
                Votre bien-être est notre priorité. Des soins professionnels en psychomotricité, orthophonie et psychologie pour toute la famille.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link to="/booking">
                  <Button
                    size="lg"
                    className="bg-white text-[#314E82] hover:bg-white/90 px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all group"
                  >
                    <Calendar className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Prendre rendez-vous
                  </Button>
                </Link>
                <Link to="/practitioners">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#314E82] px-8 py-6 text-lg font-semibold transition-all backdrop-blur-sm"
                  >
                    Nos praticiens
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/70 rounded-full flex items-start justify-center p-2"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 bg-white/70 rounded-full"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Disciplines Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#314E82] mb-4">
                Nos Disciplines
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Des services spécialisés adaptés à vos besoins
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {disciplines.map((discipline, index) => (
                <DisciplineCard
                  key={discipline.title}
                  {...discipline}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-[#314E82] to-[#79ADAC]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Prêt à commencer votre parcours de soins?
              </h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Prenez rendez-vous dès aujourd'hui avec l'un de nos praticiens qualifiés
              </p>
              <Link to="/booking">
                <Button
                  size="lg"
                  className="bg-white text-[#314E82] hover:bg-white/90 px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Réserver maintenant
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;