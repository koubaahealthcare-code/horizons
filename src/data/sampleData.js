export const samplePractitioners = [
  {
    id: '1',
    name: 'Dr. Sarah Ben Ahmed',
    specialty: 'Psychomotricité',
    bio: 'Spécialisée en psychomotricité pour enfants et adultes avec plus de 10 ans d\'expérience.',
    credentials: 'Diplôme d\'État de Psychomotricien',
    availability: 'Lundi - Vendredi',
    image_url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2'
  },
  {
    id: '2',
    name: 'Dr. Karim Jebali',
    specialty: 'Psychomotricité',
    bio: 'Expert en rééducation psychomotrice et troubles du développement chez l\'enfant.',
    credentials: 'Master en Psychomotricité',
    availability: 'Mardi - Samedi',
    image_url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d'
  },
  {
    id: '3',
    name: 'Dr. Amira Trabelsi',
    specialty: 'Orthophonie',
    bio: 'Orthophoniste spécialisée dans les troubles du langage et de la communication.',
    credentials: 'Certificat de Capacité d\'Orthophoniste',
    availability: 'Lundi - Jeudi',
    image_url: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f'
  },
  {
    id: '4',
    name: 'Dr. Mohamed Gharbi',
    specialty: 'Orthophonie',
    bio: 'Expérience approfondie dans la rééducation des troubles de la parole et du langage.',
    credentials: 'Diplôme d\'Orthophoniste',
    availability: 'Mercredi - Dimanche',
    image_url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d'
  },
  {
    id: '5',
    name: 'Dr. Leila Hamdi',
    specialty: 'Psychologie',
    bio: 'Psychologue clinicienne spécialisée en thérapie cognitive et comportementale.',
    credentials: 'Doctorat en Psychologie Clinique',
    availability: 'Lundi - Vendredi',
    image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2'
  },
  {
    id: '6',
    name: 'Dr. Yassine Khaldi',
    specialty: 'Psychologie',
    bio: 'Psychologue pour enfants et adolescents, spécialisé en troubles anxieux.',
    credentials: 'Master en Psychologie de l\'Enfant',
    availability: 'Mardi - Samedi',
    image_url: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7'
  }
];

// Generate availability slots for next 30 days
export const generateAvailabilitySlots = () => {
  const slots = [];
  const today = new Date();
  const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  
  for (let i = 1; i <= 30; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    // Skip Sundays
    if (date.getDay() === 0) continue;
    
    samplePractitioners.forEach(practitioner => {
      timeSlots.forEach(time => {
        // Randomly make some slots unavailable
        const isAvailable = Math.random() > 0.3;
        slots.push({
          id: `${practitioner.id}-${date.toISOString().split('T')[0]}-${time}`,
          practitioner_id: practitioner.id,
          date: date.toISOString().split('T')[0],
          time: time,
          is_available: isAvailable
        });
      });
    });
  }
  
  return slots;
};

export const initializeSampleData = () => {
  if (!localStorage.getItem('practitioners')) {
    localStorage.setItem('practitioners', JSON.stringify(samplePractitioners));
  }
  
  if (!localStorage.getItem('availability_slots')) {
    localStorage.setItem('availability_slots', JSON.stringify(generateAvailabilitySlots()));
  }
  
  if (!localStorage.getItem('appointments')) {
    localStorage.setItem('appointments', JSON.stringify([]));
  }
  
  if (!localStorage.getItem('contact_messages')) {
    localStorage.setItem('contact_messages', JSON.stringify([]));
  }
};