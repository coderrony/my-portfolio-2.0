'use client';

import { FC } from 'react';
import { Code2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

const platformData = [
  { name: 'Vjudge', count: '146+',url:'https://vjudge.net/user/coderrony' },
  { name: 'Beecrowd', count: '104+',url:'https://judge.beecrowd.com/en/profile/492297'  },
  { name: 'LeetCode', count: '43+',url:'https://leetcode.com/u/coderronydas' },
  { name: 'GeeksforGeeks', count: '20+',url:'https://www.geeksforgeeks.org/profile/ronyda6uv5' },
  { name: 'Codeforces', count: '15+' ,url:'https://codeforces.com/profile/coderronydas'},
];

const ProblemSolving: FC = () => {
  return (
    <section
      id='problemSolving'
      className='relative md:py-8 bg-white/80 overflow-hidden'
    >
      <div className='absolute -top-32 -left-32 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-pink-400/20 rounded-full blur-3xl pointer-events-none z-0' />
      <div className='container mx-auto px-4 py-12 relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='text-center mb-10'
        >
          <h2 className='text-3xl sm:text-4xl font-extrabold text-primary tracking-tight drop-shadow-lg mb-3'>
            Problem Solving
          </h2>
          <p className='text-gray-600 max-w-xl mx-auto'>
            350+ problems solved across various online judges
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className='flex flex-col items-center max-w-2xl mx-auto'
        >
          <div className='flex items-center justify-center gap-3 mb-8 px-6 py-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl border border-primary/20'>
            <Code2 className='w-8 h-8 text-primary' />
            <span className='text-2xl font-bold text-primary'>350+</span>
            <span className='text-gray-600 font-medium'>Total Problems Solved</span>
          </div>
          <div className='flex flex-wrap justify-center gap-4'>
            {platformData.map((platform, idx) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target='_blank'
                rel='noopener noreferrer'
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className='flex items-center gap-2 px-4 py-3 bg-white rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-primary/30 transition-all duration-300 no-underline'
              >
                <TrendingUp className='w-5 h-5 text-primary' />
                <span className='font-semibold text-gray-800'>{platform.name}</span>
                <span className='text-primary font-bold'>{platform.count}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSolving;
