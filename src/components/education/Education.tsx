'use client';

import { FC } from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  years: string;
  cgpa: string;
}

const educationData: EducationItem[] = [
  {
    degree: 'Diploma in Computer Science & Technology',
    institution: 'Chittagong',
    location: 'Chittagong',
    years: '2016–2020',
    cgpa: '3.10/4.00',
  },
  {
    degree: 'Higher Secondary Certificate (Commerce)',
    institution: 'Anowara Model High School',
    location: 'Chittagong',
    years: '2016',
    cgpa: '4.06/5.00',
  },
];

const Education: FC = () => {
  return (
    <section
      id='education'
      className='relative md:py-8 bg-gradient-to-br from-slate-50 via-white to-primary/5 overflow-hidden'
    >
      <div className='absolute -bottom-20 -right-20 w-72 h-72 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl pointer-events-none z-0' />
      <div className='container mx-auto px-4 py-12 relative z-10'>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='text-3xl sm:text-4xl font-extrabold text-primary text-center tracking-tight drop-shadow-lg mb-10'
        >
          Education
        </motion.h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto'>
          {educationData.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className='bg-white/90 backdrop-blur-sm border border-slate-200/80 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-primary/30'
            >
              <div className='flex items-start gap-4'>
                <div className='flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center'>
                  <GraduationCap className='w-6 h-6 text-primary' />
                </div>
                <div className='flex-1 min-w-0'>
                  <h3 className='text-lg font-bold text-gray-900 mb-1'>
                    {item.degree}
                  </h3>
                  <p className='text-gray-600 font-medium mb-1'>{item.institution}</p>
                  <div className='flex items-center gap-1 text-sm text-gray-500 mb-2'>
                    <MapPin className='w-4 h-4 flex-shrink-0' />
                    <span>{item.location}</span>
                  </div>
                  <div className='flex flex-wrap gap-3 text-sm'>
                    <span className='px-2 py-0.5 bg-primary/10 text-primary rounded-full font-semibold'>
                      {item.years}
                    </span>
                    <span className='px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full font-medium'>
                      CGPA: {item.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
