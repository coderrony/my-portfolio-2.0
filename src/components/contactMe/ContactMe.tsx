import { FC } from 'react';
import { contactData, contactInfo } from './data';
import Link from 'next/link';

interface ContactMeProps {
  className?: string;
}

const ContactMe: FC<ContactMeProps> = ({ className = '' }) => {
  return (
    <section
      className={`py-15 md:py-25 bg-gradient-to-br from-slate-50 via-white to-primary/5 ${className}`}
      id="contact"
    >
      <div className="container mx-auto px-4 flex flex-col items-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-primary text-center tracking-tight drop-shadow-lg mb-4">
          Get In Touch
        </h2>
        <p className="mb-8 text-center text-gray-600 max-w-xl">
          Based in Chittagong, Bangladesh. Reach out via any platform below—I&apos;d love to connect!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 w-full max-w-4xl">
          {contactInfo.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg transition-all"
            >
              <item.icon className="text-primary text-xl flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                {item.label === 'Email' ? (
                  <Link
                    href={`mailto:${item.value}`}
                    className="text-primary font-semibold hover:underline break-all text-sm"
                  >
                    {item.value}
                  </Link>
                ) : item.label === 'Phone' ? (
                  <Link
                    href={`tel:${item.value.replace(/\s/g, '')}`}
                    className="text-gray-800 font-semibold hover:text-primary text-sm"
                  >
                    {item.value}
                  </Link>
                ) : (
                  <p className="text-gray-800 font-semibold text-sm">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-8 flex-wrap">
          {contactData.map((item) => (
            <Link
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-20 h-20 bg-primary text-white rounded-xl flex flex-col items-center justify-center border-2 border-transparent hover:bg-transparent hover:text-primary hover:border-primary transition-all duration-200 shadow-lg hover:shadow-xl"
              aria-label={item.name}
            >
              <item.icon className="text-3xl mb-1 transition-transform duration-200 group-hover:-translate-y-1" />
              <span className="text-xs font-semibold mt-1 opacity-80 group-hover:opacity-100">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactMe;
