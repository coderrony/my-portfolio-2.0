import { StaticImageData } from 'next/image';

// icons
import frontendIcon from '@/assets/icon/front-end.png';
import backendIcon from '@/assets/icon/server_1383395.png';
import fullStackIcon from '@/assets/icon/fullstack.png';

// full-stack images
import fullstackTechBDT from '@/assets//full-stack/TechBdt.jpg';
import whatsappCloneImg from '@/assets//full-stack/whatsapp-clone.png';
import ecomHubImg from '@/assets//full-stack/ecomHub.png';
import multiVendorImg from '@/assets//full-stack/multi-vendor.png';

// backend images
import mvcPattern from '@/assets/backend/node-Bookstore.png';

// frontend images
import supportMeImg from "@/assets/frontend/supportme.png"
import movieDBImg from "@/assets/frontend/movieDB.png"
import blogifyImg from "@/assets/frontend/blogify.png"


export type ProjectType = {
  id: number;
  category: string;
  icon: StaticImageData;
  image: string[] | StaticImageData[];
  title: string;
  slug: string;
  desc: string;
  video?: string;
  live?: string;
  github?: string;
  content?: string;
};

const data: ProjectType[] = [
  {
    id: 1,
    category: 'fullstack',
    icon: fullStackIcon,
    image: [ecomHubImg],
    title: 'Booki11 Platform',
    slug: 'booki11-platform',
    desc: `Full-stack P2P cricket betting platform with real-time live scores and match updates. Built with TypeScript, Next.js 15, Express.js, PostgreSQL, Redis, Socket.IO, and AWS. Achieved 85% cost reduction through optimized background jobs.`,
    live: 'https://booki11.com',
    github: 'https://github.com/coderrony',
    content: `
**Technologies:** TypeScript, Next.js 15, Express.js, PostgreSQL, Redis, Socket.IO, AWS

**Project Overview:**
- Full-stack P2P cricket betting platform with real-time live scores and match updates
- Automated bet settlement system with background jobs and Redis caching
- P2P betting, wallet management, and coin trading with escrow protection
- Admin dashboard for user management, manual settlement, and commission tracking
- AWS deployment: EC2 (PM2), RDS PostgreSQL, ElastiCache Redis, Application Load Balancer
- Achieved 85% cost reduction through optimized background jobs

**Links:** [Booki11.com](https://booki11.com) • [Booki11 Partners](https://booki11partners.com)
    `,
  },
  {
    id: 2,
    category: 'fullstack',
    icon: fullStackIcon,
    image: [fullstackTechBDT],
    title: 'TechBDT.com',
    slug: 'techbdtcom-fullstack',
    desc: `Modern e-commerce application based on dropshipping. Built with TypeScript, Next.js, MongoDB, and headless UI. Features OTP verification and role-based authorization.`,
    live: 'https://www.techbdt.com/',
    content: `
**Technologies:** TypeScript, Next.js, MongoDB, headless UI

**Project Overview:**
- E-commerce application based on dropshipping
- OTP verification for user account validation
- Role-based authorization
- Product filtering, search, and category-based browsing
- Smooth shopping experience with cart, checkout, and order tracking
- Fully responsive and optimized for all devices
    `,
  },
  {
    id: 3,
    category: 'fullstack',
    icon: fullStackIcon,
    image: [supportMeImg],
    title: 'Quiz Exam',
    slug: 'quiz-exam-fullstack',
    desc: `Application for managing and conducting quizzes. Assign tests to candidates by name and email, auto-generate or manually assign login credentials, answer questions and submit within a time limit, with auto-submission when time ends.`,
    github: 'https://github.com/coderrony',
    content: `
**Technologies:** Next.js, Prisma, PostgreSQL, Next-Auth, Zod, React Hook Form

**Key Features:**
- Assign tests to candidates by name and email
- Auto-generate or manually assign login credentials
- Answer questions and submit within a time limit
- Auto-submission when time ends
    `,
  },
  {
    id: 4,
    category: 'devops',
    icon: backendIcon,
    image: [mvcPattern],
    title: 'DevOps & Infrastructure Deployment',
    slug: 'devops-infrastructure-deployment',
    desc: `Course and personal projects: Deployed Django app on AWS EC2 with Gunicorn and Nginx; configured VPC, subnets, and Security Groups; implemented Application Load Balancer for traffic management.`,
    github: 'https://github.com/coderrony',
    content: `
**DevOps & Infrastructure Projects:**

1. **Django App Deployment**
   - Deployed a Django application on AWS EC2 using Gunicorn and Nginx as a reverse proxy

2. **AWS Networking & Security**
   - Configured VPC, Public/Private subnets, and Security Groups for secure application hosting

3. **Load Balancing**
   - Implemented Application Load Balancer (ALB) to manage traffic
    `,
  },
  {
    id: 5,
    category: 'fullstack',
    icon: fullStackIcon,
    image: [multiVendorImg],
    title: 'Multi-Vendor E-commerce – Django',
    slug: 'multi-vendor-e-commerce-django',
    desc: `Scalable multi-vendor e-commerce application. Multiple sellers can register, list products, and manage orders independently. Customers browse and purchase from various vendors seamlessly.`,
    live: 'https://elearningproject.pythonanywhere.com',
    github: 'https://github.com/coderrony/Multi_Vendor_Ecommerce',
    content: `
**Key Features:**
- Vendor-specific product & order management
- Secure authentication and role-based access
- Full shopping cart & checkout system
- Order tracking and inventory control
- Admin dashboard for platform oversight
    `,
  },
  {
    id: 6,
    category: 'fullstack',
    icon: fullStackIcon,
    image: [ecomHubImg],
    title: 'EcomHUB – LWS Final Assignment',
    slug: 'ecomhub-fullstack',
    desc: `E-commerce project with OTP verification, dynamic homepage, search & filters, checkout with PDF invoice, stock management, and SEO with Bangla/English localization.`,
    live: 'https://ecom-hub-nine.vercel.app/en',
    github: 'https://github.com/coderrony/EcomHUB',
    content: `
**Key Features:**
- User Authentication & OTP verification
- Dynamic homepage (categories, trending, new arrivals)
- Search and filter functionality
- Order checkout & PDF invoice generation
- Stock management with real-time control
- SEO & Internationalization (Bangla/English)
    `,
  },
  {
    id: 7,
    category: 'fullstack',
    icon: fullStackIcon,
    image: [whatsappCloneImg],
    title: 'WhatsApp Clone (Full-Stack)',
    slug: 'whatsapp-clone-fullstack',
    desc: `Real-time messaging and peer-to-peer video calling using MERN stack and Socket.IO. WebRTC for video, JWT for authentication.`,
    github: 'https://github.com/coderrony/whatsapp-clone',
    content: `
**Tech Stack:**
- WebRTC for peer-to-peer video calling
- JWT for secure authentication
- MERN stack (MongoDB, Express, React, Node.js)
- Socket.IO for real-time messaging
    `,
  },
  {
    id: 8,
    category: 'backend',
    icon: backendIcon,
    image: [mvcPattern],
    title: 'Node.js MVC Pattern (Backend)',
    slug: 'nodejs-mvc-pattern-backend',
    desc: 'Bookstore application demonstrating MVC pattern. Role-based access (admin/guest), add/delete/update books, cart, wishlist.',
    video: 'https://youtu.be/N4_nFQ81ZyU?si=g-DGPiLvfUa8i09u',
    github: 'https://github.com/coderrony/Node_Bookstore',
    content: `
**Tech Stack:** Node, Express, EJS, TailwindCSS

**Features:**
- Add to Cart, Wishlist
- Authentication, Role-based Authorization
    `,
  },
  {
    id: 9,
    category: 'frontend',
    icon: frontendIcon,
    image: [supportMeImg],
    title: 'Shadcn UI & Zod (Frontend)',
    slug: 'shadcn-ui-zod-frontend',
    desc: `Complex UI design with calendar integration, form validation (Zod, react-hook-form), graph charts, and dashboard design.`,
    live: 'https://shadcn-ui-collection.vercel.app',
    github: 'https://github.com/coderrony/Shadcn-UI-Collection',
  },
  {
    id: 10,
    category: 'frontend',
    icon: frontendIcon,
    image: [movieDBImg],
    title: 'MovieDB (Frontend)',
    slug: 'moviedb-frontend',
    desc: `Fully functional UI showcasing best practices in scalable frontend development with Next.js.`,
    live: 'https://nextjs-movie-db-eight.vercel.app/en',
    github: 'https://github.com/coderrony/Nextjs_movie_DB',
  },
  {
    id: 11,
    category: 'frontend',
    icon: frontendIcon,
    image: [blogifyImg],
    title: 'Blogify (Frontend)',
    slug: 'blogify-frontend',
    desc: `Full-featured blog application with infinite scroll, authentication, create/edit/delete blogs, like/favorite/comment, and search.`,
    live: 'https://662cb448cd933ba38b0a3de8--cosmic-profiterole-c1eaa5.netlify.app',
    github: 'https://github.com/coderrony/React_Blogify',
    content: `
**Key Features:**
- Infinite scroll, Authentication
- Create, edit, delete blogs with author-only access
- Like, favorite, comment functionality
- Dynamic author profiles, Search modal
    `,
  },
];
export default data;
