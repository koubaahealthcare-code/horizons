import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DisciplineSelector from '../components/DisciplineSelector';
import PractitionerSelector from '../components/PractitionerSelector';
import InteractiveCalendar from '../components/InteractiveCalendar';
import BookingForm from '../components/BookingForm';
import { Button } from '../components/ui/button';

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [selectedDiscipline, setSelectedDiscipline] = useState('');
  const [selectedPractitioner, setSelectedPractitioner] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [confirmedAppointment, setConfirmedAppointment] = useState(null);

  const handleDisciplineSelect = (discipline) => {
    setSelectedDiscipline(discipline);
    setSelectedPractitioner(null);
    setSelectedDate(null);
    setSelectedTime('');
    setStep(2);
  };

  const handlePractitionerSelect = (practitioner) => {
    setSelectedPractitioner(practitioner);
    setSelectedDate(null);
    setSelectedTime('');
    setStep(3);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedTime('');
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setStep(4);
  };

  const handleBookingSuccess = (appointment) => {
    setConfirmedAppointment(appointment);
    setStep(5);
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedDiscipline('');
    setSelectedPractitioner(null);
    setSelectedDate(null);
    setSelectedTime('');
    setConfirmedAppointment(null);
  };

  return (
    <>
      <Helmet>
        <title>Réserver un rendez-vous - Koubaa Health Care</title>
        <meta name="description" content="Prenez rendez-vous en ligne avec nos praticiens spécialisés en psychomotricité, orthophonie et psychologie." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="mb-8">
              <Link to="/" className="inline-flex items-center gap-2 text-[#314E82] hover:text-[#79ADAC] transition-colors mb-4">
                <ArrowLeft className="w-5 h-5" />
                <span>Retour à l'accueil</span>
              </Link>
              <h1 className="text-4xl md:text-5xl font-bold text-[#314E82] mb-4">
                Réserver un rendez-vous
              </h1>
              <p className="text-xl text-gray-600">
                Suivez les étapes pour prendre rendez-vous avec l'un de nos praticiens
              </p>
            </div>

            {/* Progress Steps */}
            {step < 5 && (
              <div className="mb-12">
                <div className="flex items-center justify-between max-w-3xl mx-auto">
                  {[
                    { num: 1, label: 'Discipline' },
                    { num: 2, label: 'Praticien' },
                    { num: 3, label: 'Date & Heure' },
                    { num: 4, label: 'Confirmation' }
                  ].map((s, i) => (
                    <React.Fragment key={s.num}>
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                            step >= s.num
                              ? 'bg-gradient-to-br from-[#314E82] to-[#79ADAC] text-white shadow-lg'
                              : 'bg-gray-200 text-gray-400'
                          }`}
                        >
                          {s.num}
                        </div>
                        <span className="text-xs mt-2 text-gray-600 hidden sm:block">{s.label}</span>
                      </div>
                      {i < 3 && (
                        <div className={`flex-1 h-1 mx-2 transition-all ${
                          step > s.num ? 'bg-gradient-to-r from-[#314E82] to-[#79ADAC]' : 'bg-gray-200'
                        }`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* Content */}
            <div className="max-w-5xl mx-auto">
              <AnimatePresence mode="wait">
                {/* Step 1: Discipline Selection */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <DisciplineSelector
                      selected={selectedDiscipline}
                      onSelect={handleDisciplineSelect}
                    />
                  </motion.div>
                )}

                {/* Step 2: Practitioner Selection */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <PractitionerSelector
                      specialty={selectedDiscipline}
                      selected={selectedPractitioner?.id}
                      onSelect={handlePractitionerSelect}
                    />
                    <div className="mt-6">
                      <Button
                        variant="outline"
                        onClick={() => setStep(1)}
                        className="border-[#314E82] text-[#314E82] hover:bg-[#314E82]/10"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Retour
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Calendar */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <InteractiveCalendar
                      practitionerId={selectedPractitioner?.id}
                      selectedDate={selectedDate}
                      selectedTime={selectedTime}
                      onDateSelect={handleDateSelect}
                      onTimeSelect={handleTimeSelect}
                    />
                    <div className="mt-6">
                      <Button
                        variant="outline"
                        onClick={() => setStep(2)}
                        className="border-[#314E82] text-[#314E82] hover:bg-[#314E82]/10"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Retour
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Booking Form */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <BookingForm
                      practitioner={selectedPractitioner}
                      specialty={selectedDiscipline}
                      date={selectedDate}
                      time={selectedTime}
                      onSuccess={handleBookingSuccess}
                    />
                    <div className="mt-6">
                      <Button
                        variant="outline"
                        onClick={() => setStep(3)}
                        className="border-[#314E82] text-[#314E82] hover:bg-[#314E82]/10"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Retour
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Confirmation */}
                {step === 5 && confirmedAppointment && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <div className="bg-white rounded-xl shadow-lg p-12 max-w-2xl mx-auto">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <CheckCircle className="w-12 h-12 text-green-600" />
                      </motion.div>

                      <h2 className="text-3xl font-bold text-[#314E82] mb-4">
                        Rendez-vous confirmé!
                      </h2>
                      <p className="text-gray-600 mb-8">
                        Votre rendez-vous a été enregistré avec succès. Un email de confirmation vous a été envoyé.
                      </p>

                      <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left space-y-3">
                        <div className="flex justify-between">
                          <span className="font-semibold text-gray-700">Praticien:</span>
                          <span className="text-gray-900">{confirmedAppointment.practitioner_name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-gray-700">Discipline:</span>
                          <span className="text-gray-900">{confirmedAppointment.specialty}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-gray-700">Date:</span>
                          <span className="text-gray-900">
                            {new Date(confirmedAppointment.date).toLocaleDateString('fr-FR', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-gray-700">Heure:</span>
                          <span className="text-gray-900">{confirmedAppointment.time}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/">
                          <Button className="bg-gradient-to-r from-[#314E82] to-[#79ADAC] hover:from-[#314E82]/90 hover:to-[#79ADAC]/90">
                            Retour à l'accueil
                          </Button>
                        </Link>
                        <Button variant="outline" onClick={resetBooking} className="border-[#314E82] text-[#314E82]">
                          Nouveau rendez-vous
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BookingPage;