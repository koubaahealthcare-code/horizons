import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from './ui/use-toast';

const BookingForm = ({ practitioner, specialty, date, time, onSuccess }) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Le nom est requis';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.patientEmail.trim()) {
      newErrors.patientEmail = 'L\'email est requis';
    } else if (!emailRegex.test(formData.patientEmail)) {
      newErrors.patientEmail = 'Email invalide';
    }
    
    const phoneRegex = /^[\d\s\+\-\(\)]+$/;
    if (!formData.patientPhone.trim()) {
      newErrors.patientPhone = 'Le téléphone est requis';
    } else if (!phoneRegex.test(formData.patientPhone) || formData.patientPhone.replace(/\D/g, '').length < 8) {
      newErrors.patientPhone = 'Numéro de téléphone invalide';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: 'Erreur de validation',
        description: 'Veuillez corriger les erreurs dans le formulaire',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);

    try {
      // Create appointment object
      const appointment = {
        id: Date.now().toString(),
        practitioner_id: practitioner.id,
        practitioner_name: practitioner.name,
        patient_name: formData.patientName,
        patient_email: formData.patientEmail,
        patient_phone: formData.patientPhone,
        date: date.toISOString().split('T')[0],
        time: time,
        specialty: specialty,
        notes: formData.notes,
        status: 'pending',
        created_at: new Date().toISOString()
      };

      // Save to localStorage (will be replaced with Supabase later)
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      appointments.push(appointment);
      localStorage.setItem('appointments', JSON.stringify(appointments));

      // Mark the time slot as unavailable
      const slots = JSON.parse(localStorage.getItem('availability_slots') || '[]');
      const updatedSlots = slots.map(slot => {
        if (
          slot.practitioner_id === practitioner.id &&
          slot.date === appointment.date &&
          slot.time === appointment.time
        ) {
          return { ...slot, is_available: false };
        }
        return slot;
      });
      localStorage.setItem('availability_slots', JSON.stringify(updatedSlots));

      toast({
        title: 'Rendez-vous confirmé! 🎉',
        description: `Votre rendez-vous avec ${practitioner.name} est confirmé pour le ${date.toLocaleDateString('fr-FR')} à ${time}. Un email de confirmation a été envoyé.`
      });

      if (onSuccess) {
        onSuccess(appointment);
      }
    } catch (error) {
      console.error('Error creating appointment:', error);
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la réservation. Veuillez réessayer.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-8 space-y-6"
    >
      <h2 className="text-2xl font-bold text-[#314E82]">Informations du patient</h2>

      {/* Summary */}
      <div className="bg-gradient-to-br from-[#314E82]/10 to-[#79ADAC]/10 rounded-lg p-4 space-y-2">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Praticien:</span> {practitioner.name}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Discipline:</span> {specialty}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Date:</span> {date.toLocaleDateString('fr-FR', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Heure:</span> {time}
        </p>
      </div>

      {/* Name */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Nom complet *
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#314E82] transition-all text-gray-900 ${
              errors.patientName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Votre nom complet"
          />
        </div>
        {errors.patientName && (
          <p className="text-sm text-red-500">{errors.patientName}</p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Email *
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            name="patientEmail"
            value={formData.patientEmail}
            onChange={handleChange}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#314E82] transition-all text-gray-900 ${
              errors.patientEmail ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="votre.email@example.com"
          />
        </div>
        {errors.patientEmail && (
          <p className="text-sm text-red-500">{errors.patientEmail}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Téléphone *
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="tel"
            name="patientPhone"
            value={formData.patientPhone}
            onChange={handleChange}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#314E82] transition-all text-gray-900 ${
              errors.patientPhone ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="+216 XX XXX XXX"
          />
        </div>
        {errors.patientPhone && (
          <p className="text-sm text-red-500">{errors.patientPhone}</p>
        )}
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Notes (optionnel)
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#314E82] transition-all resize-none text-gray-900"
            placeholder="Informations supplémentaires ou questions..."
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-[#314E82] to-[#79ADAC] hover:from-[#314E82]/90 hover:to-[#79ADAC]/90 text-white py-6 text-lg font-semibold"
      >
        {loading ? 'Réservation en cours...' : 'Confirmer le rendez-vous'}
      </Button>
    </motion.form>
  );
};

export default BookingForm;