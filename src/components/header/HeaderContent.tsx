'use client';
import { motion } from 'motion/react';
import { FC } from 'react';

interface HeaderContentProps {
  className?: string;
}

const HeaderContent: FC<HeaderContentProps> = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <div className='flex h-full absolute inset-25 sm:inset-40 flex-col items-center justify-center transition-all duration-300 ease-in-out'>
      <motion.h1
        className='text-3xl md:text-4xl md:mt-20 font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg mb-2 text-center'
        variants={fadeInUp}
        initial='hidden'
        whileInView='visible'
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
      >
        RONY DAS
      </motion.h1>
      <motion.p
        className='text-lg md:text-xl font-semibold text-gray-300 mb-1'
        variants={fadeInUp}
        initial='hidden'
        whileInView='visible'
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      >
        DevOps & Full-Stack Developer
      </motion.p>
      <motion.p
        className='w-[35rem] text-sm sm:text-base text-center my-2 max-w-full text-gray-200 font-medium drop-shadow-md leading-relaxed'
        variants={fadeInUp}
        initial='hidden'
        whileInView='visible'
        transition={{ duration: 1, delay: 0.4 }}
        viewport={{ once: true }}
      >
        Aspiring DevOps and System Engineer with a strong foundation in Full-Stack development. Currently mastering advanced DevOps practices, including AWS infrastructure management, CI/CD automation, and containerization. Passionate about building scalable architectures, optimizing cloud costs, and ensuring high system availability.
      </motion.p>

      <motion.div
        className='flex items-center gap-5 mb-4'
        variants={fadeInUp}
        initial='hidden'
        whileInView='visible'
        transition={{ duration: 1, delay: 0.6 }}
        viewport={{ once: true }}
      >
        <a
          href='#contact'
          className='btn text-xs sm:text-base text-white font-bold shadow-lg hover:scale-103 hover:from-blue-500 hover:to-pink-500 transition-all duration-200'
        >
          Let&#39;s Talk
        </a>
        <a href='#myWork' className='btn text-xs sm:text-base bg-gray-200 text-black'>
          My Work
        </a>
      </motion.div>
    </div>
  );
};

export default HeaderContent;
