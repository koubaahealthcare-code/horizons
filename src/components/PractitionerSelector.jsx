import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { LoadingSpinner } from './LoadingSkeleton';

const PractitionerSelector = ({ specialty, selected, onSelect }) => {
  const [practitioners, setPractitioners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load practitioners from localStorage
    const loadPractitioners = () => {
      try {
        const data = JSON.parse(localStorage.getItem('practitioners') || '[]');
        const filtered = data.filter(p => p.specialty === specialty);
        setPractitioners(filtered);
      } catch (error) {
        console.error('Error loading practitioners:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPractitioners();
  }, [specialty]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (practitioners.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Aucun praticien disponible pour cette discipline.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-[#314E82]">Choisissez un praticien</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {practitioners.map((practitioner, index) => {
          const isSelected = selected === practitioner.id;
          
          return (
            <motion.button
              key={practitioner.id}
              onClick={() => onSelect(practitioner)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-6 rounded-xl border-2 transition-all text-left ${
                isSelected
                  ? 'bg-[#314E82] text-white border-transparent shadow-xl'
                  : 'bg-white text-gray-900 border-gray-200 hover:border-[#79ADAC] shadow-lg'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isSelected ? 'bg-white/20' : 'bg-[#314E82]/10'
                }`}>
                  <User className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-[#314E82]'}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1">{practitioner.name}</h3>
                  <p className={`text-sm mb-2 ${isSelected ? 'text-white/80' : 'text-gray-600'}`}>
                    {practitioner.credentials}
                  </p>
                  <p className={`text-sm ${isSelected ? 'text-white/70' : 'text-gray-500'}`}>
                    {practitioner.availability}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default PractitionerSelector;