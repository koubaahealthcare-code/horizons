import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const DisciplineCard = ({ title, description, icon: Icon, path, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="group"
    >
      <Link to={path}>
        <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-8 h-full border-2 border-transparent hover:border-[#79ADAC]">
          <div className="w-16 h-16 bg-gradient-to-br from-[#314E82] to-[#79ADAC] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Icon className="w-8 h-8 text-white" />
          </div>
          
          <h3 className="text-2xl font-bold text-[#314E82] mb-4">{title}</h3>
          <p className="text-gray-600 leading-relaxed mb-6">{description}</p>
          
          <div className="flex items-center gap-2 text-[#79ADAC] font-medium group-hover:gap-4 transition-all">
            <span>En savoir plus</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default DisciplineCard;