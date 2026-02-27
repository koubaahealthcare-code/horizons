import React from 'react';
import { motion } from 'framer-motion';
import { Brain, MessageSquare, Heart } from 'lucide-react';

const DisciplineSelector = ({ selected, onSelect }) => {
  const disciplines = [
    {
      id: 'Psychomotricité',
      name: 'Psychomotricité',
      icon: Brain,
      description: 'Rééducation psychomotrice'
    },
    {
      id: 'Orthophonie',
      name: 'Orthophonie',
      icon: MessageSquare,
      description: 'Troubles du langage'
    },
    {
      id: 'Psychologie',
      name: 'Psychologie',
      icon: Heart,
      description: 'Thérapie et soutien'
    }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-[#314E82]">Choisissez une discipline</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {disciplines.map((discipline, index) => {
          const Icon = discipline.icon;
          const isSelected = selected === discipline.id;
          
          return (
            <motion.button
              key={discipline.id}
              onClick={() => onSelect(discipline.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-6 rounded-xl border-2 transition-all text-left ${
                isSelected
                  ? 'bg-gradient-to-br from-[#314E82] to-[#79ADAC] text-white border-transparent shadow-xl'
                  : 'bg-white text-gray-900 border-gray-200 hover:border-[#79ADAC] shadow-lg'
              }`}
            >
              <Icon className={`w-8 h-8 mb-3 ${isSelected ? 'text-white' : 'text-[#314E82]'}`} />
              <h3 className="text-lg font-bold mb-1">{discipline.name}</h3>
              <p className={`text-sm ${isSelected ? 'text-white/80' : 'text-gray-600'}`}>
                {discipline.description}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default DisciplineSelector;