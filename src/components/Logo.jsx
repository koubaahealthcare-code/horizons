import React from 'react';
import { motion } from 'framer-motion';

const Logo = ({ size = 'md', className = '', animate = false }) => {
  const logoUrl = 'https://horizons-cdn.hostinger.com/3512f80e-e061-4a26-bff1-b847869dd671/f835311c14a37260405c426b78491953.jpg';
  const altText = 'Koubaa Health Care Logo';

  let sizeClasses = '';
  switch (size) {
    case 'sm':
      sizeClasses = 'h-10 w-auto sm:h-12 md:h-14'; // Mobile, Tablet, Desktop (small)
      break;
    case 'md':
      sizeClasses = 'h-12 w-auto sm:h-14 md:h-16'; // Mobile, Tablet, Desktop (medium)
      break;
    case 'lg':
      sizeClasses = 'h-16 w-auto sm:h-20 md:h-24'; // Mobile, Tablet, Desktop (large)
      break;
    case 'hero':
      sizeClasses = 'h-24 w-auto sm:h-32 md:h-40 lg:h-48'; // Specific for hero section
      break;
    default:
      sizeClasses = 'h-12 w-auto';
  }

  const logoElement = (
    <img
      src={logoUrl}
      alt={altText}
      className={`${sizeClasses} ${className} object-contain`}
      aria-label={altText}
    />
  );

  return animate ? (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {logoElement}
    </motion.div>
  ) : (
    logoElement
  );
};

export default Logo;