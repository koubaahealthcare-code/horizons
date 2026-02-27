import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react';
import { LoadingSpinner } from './LoadingSkeleton';

const InteractiveCalendar = ({ practitionerId, selectedDate, selectedTime, onDateSelect, onTimeSelect }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [availableTimes, setAvailableTimes] = useState([]);

  useEffect(() => {
    // Load availability slots from localStorage
    const loadSlots = () => {
      try {
        const data = JSON.parse(localStorage.getItem('availability_slots') || '[]');
        const filtered = practitionerId 
          ? data.filter(slot => slot.practitioner_id === practitionerId && slot.is_available)
          : data.filter(slot => slot.is_available);
        setAvailableSlots(filtered);
      } catch (error) {
        console.error('Error loading slots:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSlots();
  }, [practitionerId]);

  useEffect(() => {
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      const times = availableSlots
        .filter(slot => slot.date === dateStr)
        .map(slot => slot.time)
        .sort();
      setAvailableTimes([...new Set(times)]);
    } else {
      setAvailableTimes([]);
    }
  }, [selectedDate, availableSlots]);

  const daysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const isDateAvailable = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return availableSlots.some(slot => slot.date === dateStr);
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleDateClick = (day) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    if (date < new Date()) return; // Don't allow past dates
    if (!isDateAvailable(date)) return; // Don't allow unavailable dates
    onDateSelect(date);
  };

  const { daysInMonth: days, startingDayOfWeek } = daysInMonth(currentMonth);
  const monthName = currentMonth.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  const weekDays = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Calendar */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#314E82] flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            Choisissez une date
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-[#314E82]" />
            </button>
            <span className="text-lg font-semibold text-[#314E82] capitalize min-w-[180px] text-center">
              {monthName}
            </span>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-[#314E82]" />
            </button>
          </div>
        </div>

        {/* Week days */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {weekDays.map(day => (
            <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: startingDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: days }).map((_, i) => {
            const day = i + 1;
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
            const isToday = date.toDateString() === new Date().toDateString();
            const isPast = date < new Date() && !isToday;
            const isAvailable = isDateAvailable(date);
            const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();

            return (
              <motion.button
                key={day}
                onClick={() => handleDateClick(day)}
                disabled={isPast || !isAvailable}
                whileHover={!isPast && isAvailable ? { scale: 1.1 } : {}}
                whileTap={!isPast && isAvailable ? { scale: 0.95 } : {}}
                className={`aspect-square rounded-lg text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#314E82] to-[#79ADAC] text-white shadow-lg'
                    : isPast || !isAvailable
                    ? 'text-gray-300 cursor-not-allowed'
                    : isToday
                    ? 'bg-[#79ADAC]/20 text-[#314E82] hover:bg-[#79ADAC]/30'
                    : 'bg-gray-50 text-gray-900 hover:bg-[#314E82]/10 hover:text-[#314E82]'
                }`}
              >
                {day}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Time slots */}
      <AnimatePresence>
        {selectedDate && availableTimes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-[#314E82] mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Horaires disponibles
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {availableTimes.map((time) => {
                const isSelected = selectedTime === time;
                
                return (
                  <motion.button
                    key={time}
                    onClick={() => onTimeSelect(time)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`py-3 px-4 rounded-lg font-medium transition-all ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#314E82] to-[#79ADAC] text-white shadow-lg'
                        : 'bg-gray-50 text-gray-900 hover:bg-[#314E82]/10 hover:text-[#314E82]'
                    }`}
                  >
                    {time}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveCalendar;