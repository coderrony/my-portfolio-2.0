'use client';

import { FC } from 'react';
import { Languages as LanguagesIcon } from 'lucide-react';
import { motion } from 'motion/react';

const languagesData = [
  { name: 'Bangla', level: 'Native' },
  { name: 'English', level: 'Comfortable' },
  { name: 'Hindi', level: 'Comfortable' },
];

const Languages: FC = () => {
  return (
    <section
      id='languages'
      className='relative md:py-8 bg-gradient-to-br from-slate-50 via-white to-primary/5 overflow-hidden'
    >
      <div className='container mx-auto px-4 py-12 relative z-10'>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='text-3xl sm:text-4xl font-extrabold text-primary text-center tracking-tight drop-shadow-lg mb-10'
        >
          Languages
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='flex flex-wrap justify-center gap-4 max-w-2xl mx-auto'
        >
          {languagesData.map((lang, idx) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className='flex items-center gap-3 px-6 py-4 bg-white rounded-xl shadow-lg border border-slate-200/80 hover:shadow-xl hover:border-primary/30 transition-all duration-300'
            >
              <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center'>
                <LanguagesIcon className='w-5 h-5 text-primary' />
              </div>
              <div>
                <p className='font-bold text-gray-900'>{lang.name}</p>
                <p className='text-sm text-gray-600'>{lang.level}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Languages;
