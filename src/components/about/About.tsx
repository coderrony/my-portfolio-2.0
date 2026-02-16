import { FC } from 'react';
import { Eye } from 'lucide-react';
import Image from 'next/image';

import myImg2 from '@/assets/my-image/without-bg.png';
import { BorderBeam } from '@/components/magicui/border-beam';
import { ShineBorder } from '@/components/magicui/shine-border';
import Link from 'next/link';

interface AboutProps {
  className?: string;
}

const About: FC<AboutProps> = () => {
  return (
    <section
      id='about'
      className='md:py-8 bg-gradient-to-br from-slate-50 via-white to-blue-50/30'
    >
      <div className='container mx-auto grid grid-cols-1 lg:grid-cols-[35%_53%] gap-20 items-center'>
        {/* Image Section */}
        <div className='hidden lg:flex justify-center items-center'>
          <div className='relative rounded-2xl shadow-2xl overflow-hidden border-4 border-primary/60 hover:scale-105 hover:shadow-primary transition-all duration-300 max-h-[38rem]'>
            <Image
              src={myImg2}
              alt='Rony Das - DevOps & Full-Stack Developer'
              className='object-cover h-full w-full grayscale-0 hover:grayscale transition-all duration-300'
              priority
            />
            <div className='absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none' />
            <BorderBeam duration={10} size={150} />
          </div>
        </div>

        {/* Content Section */}
        <div className='space-y-8'>
          <h2 className='text-4xl font-extrabold text-primary text-center lg:text-left tracking-tight drop-shadow-lg'>
            About Me
          </h2>

          <div className='relative'>
            <p className='relative mt-4 bg-gradient-to-br from-white/95 via-slate-50/90 to-primary/5 border border-slate-200/80 rounded-xl shadow-lg p-6 lg:p-8 text-sm lg:text-base leading-relaxed text-gray-800 backdrop-blur-md transition-all duration-300 hover:shadow-primary/30'>
              <span className='block text-xl lg:text-2xl font-bold text-primary mb-2'>
                👋 Hi, I&apos;m{' '}
                <span className='text-primary font-extrabold'>Rony Das</span>
              </span>
              <span className='block mb-3 text-gray-600 italic'>
                DevOps & Full-Stack Developer based in Chittagong, Bangladesh.
              </span>
              <span className='block mb-3'>
                I&apos;m an aspiring <span className='font-semibold text-primary'>DevOps and System Engineer</span> with a strong foundation in Full-Stack development. Currently mastering advanced DevOps practices, including <span className='font-semibold text-blue-700'>AWS infrastructure management</span>, <span className='font-semibold text-blue-700'>CI/CD automation</span>, and <span className='font-semibold text-blue-700'>containerization</span>.
              </span>
              <span className='block mb-3'>
                I&apos;m passionate about building <span className='font-semibold text-primary'>scalable architectures</span>, optimizing cloud costs, and ensuring high system availability. My journey includes 350+ problems solved across LeetCode, Vjudge, Beecrowd, and Codeforces, plus hands-on experience with real-time P2P platforms, e-commerce, and infrastructure deployment on AWS.
              </span>
              <span className='block'>
                I thrive on challenging projects and am quick to adapt to any tech stack. <span className='font-semibold text-primary'>My goal is to make meaningful contributions to every team I join.</span>
              </span>
            </p>

            <ShineBorder shineColor={['#A07CFE', '#FE8FB5', '#FFBE7B']} />
          </div>

          <div className='flex justify-center lg:justify-start'>
            <Link
              href={process.env.MY_CV_URL!}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-lg shadow-lg hover:bg-primary/90 transition-all duration-200 text-lg'
            >
              My CV <Eye size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
