import { MessageCircle, PhoneCall, MapPin, Mail } from 'lucide-react';

export const contactData = [
  { name: 'Messenger', icon: MessageCircle, url: `${process.env.MY_MESSENGER}` },
  { name: 'WhatsApp', icon: PhoneCall, url: `https://wa.me/+88${process.env.MY_MOBILE}` },
];

export const contactInfo = [
  {
    label: 'Location',
    value: 'Chittagong, Bangladesh',
    icon: MapPin,
  },
  {
    label: 'Phone',
    value: '+880 1853988282',
    icon: PhoneCall,
  },
  {
    label: 'Email',
    value: process.env.MY_EMAIL || 'ronydas7090@gmail.com',
    icon: Mail,
  },
];
