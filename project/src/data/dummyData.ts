import { Profile, Meeting } from '../types';

export const mentors: Profile[] = [
  {
    id: 'm1',
    name: 'Arjun Mehta',
    callingName: 'Arjun',
    age: 24,
    gender: 'Male',
    affiliation: 'IIT Delhi',
    rating: 4.8,
    description: 'Computer Science graduate passionate about helping students navigate academic challenges and career decisions.',
    qualifications: 'B.Tech CSE, IIT Delhi | Software Engineer at Google',
    price: '₹500/session',
    type: 'mentor',
    profilePicture: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43210',
    email: 'arjun.mehta@example.com'
  },
  {
    id: 'm2',
    name: 'Priya Sharma',
    callingName: 'Priya',
    age: 23,
    gender: 'Female',
    affiliation: 'BITS Pilani',
    rating: 4.9,
    description: 'Engineering student with expertise in time management and exam preparation strategies.',
    qualifications: 'B.E. Electronics, BITS Pilani | Product Manager at Microsoft',
    price: '₹450/session',
    type: 'mentor',
    profilePicture: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43211',
    email: 'priya.sharma@example.com'
  },
  {
    id: 'm3',
    name: 'Rahul Verma',
    callingName: 'Rahul',
    age: 25,
    gender: 'Male',
    affiliation: 'NIT Trichy',
    rating: 4.7,
    description: 'Experienced mentor specializing in career guidance and interview preparation for tech roles.',
    qualifications: 'M.Tech AI/ML, NIT Trichy | Data Scientist at Amazon',
    price: '₹600/session',
    type: 'mentor',
    profilePicture: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43212',
    email: 'rahul.verma@example.com'
  },
  {
    id: 'm4',
    name: 'Ananya Singh',
    callingName: 'Ananya',
    age: 24,
    gender: 'Female',
    affiliation: 'Delhi University',
    rating: 4.6,
    description: 'Literature graduate helping students with creative writing, communication skills, and personal development.',
    qualifications: 'MA English Literature, DU | Content Strategist at Netflix',
    price: '₹400/session',
    type: 'mentor',
    profilePicture: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43213',
    email: 'ananya.singh@example.com'
  },
  {
    id: 'm5',
    name: 'Vikram Patel',
    callingName: 'Vikram',
    age: 26,
    gender: 'Male',
    affiliation: 'IIM Bangalore',
    rating: 4.9,
    description: 'MBA graduate specializing in entrepreneurship, leadership skills, and business strategy.',
    qualifications: 'MBA, IIM Bangalore | Strategy Consultant at McKinsey',
    price: '₹800/session',
    type: 'mentor',
    profilePicture: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43214',
    email: 'vikram.patel@example.com'
  },
  {
    id: 'm6',
    name: 'Sneha Reddy',
    callingName: 'Sneha',
    age: 23,
    gender: 'Female',
    affiliation: 'AIIMS Delhi',
    rating: 4.8,
    description: 'Medical student offering guidance on competitive exam preparation and maintaining work-life balance.',
    qualifications: 'MBBS, AIIMS Delhi | Medical Intern',
    price: '₹550/session',
    type: 'mentor',
    profilePicture: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43215',
    email: 'sneha.reddy@example.com'
  },
  {
    id: 'm7',
    name: 'Karthik Iyer',
    callingName: 'Karthik',
    age: 25,
    gender: 'Male',
    affiliation: 'IIT Bombay',
    rating: 4.7,
    description: 'Research scholar helping students with academic projects, research methodologies, and higher studies planning.',
    qualifications: 'PhD Scholar, IIT Bombay | Former Research Assistant at MIT',
    price: '₹700/session',
    type: 'mentor',
    profilePicture: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43216',
    email: 'karthik.iyer@example.com'
  }
];

export const counsellors: Profile[] = [
  {
    id: 'c1',
    name: 'Dr. Meera Kapoor',
    callingName: 'Dr. Meera',
    age: 35,
    gender: 'Female',
    affiliation: 'Clinical Psychologist',
    rating: 4.9,
    description: 'Licensed clinical psychologist specializing in anxiety, depression, and stress management for students.',
    qualifications: 'PhD Clinical Psychology | RCI Registered | 10+ years experience',
    price: '₹1200/session',
    type: 'counsellor',
    profilePicture: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43220',
    email: 'dr.meera@example.com'
  },
  {
    id: 'c2',
    name: 'Dr. Rajesh Kumar',
    callingName: 'Dr. Rajesh',
    age: 42,
    gender: 'Male',
    affiliation: 'Counselling Psychologist',
    rating: 4.8,
    description: 'Experienced counsellor focusing on relationship issues, family conflicts, and emotional wellness.',
    qualifications: 'M.Phil Psychology | Licensed Counsellor | 15+ years experience',
    price: '₹1000/session',
    type: 'counsellor',
    profilePicture: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43221',
    email: 'dr.rajesh@example.com'
  },
  {
    id: 'c3',
    name: 'Dr. Nisha Agarwal',
    callingName: 'Dr. Nisha',
    age: 38,
    gender: 'Female',
    affiliation: 'Career Counsellor',
    rating: 4.9,
    description: 'Career and life coach helping students discover their passion, set goals, and overcome challenges.',
    qualifications: 'PhD Career Counselling | Certified Life Coach | 12+ years experience',
    price: '₹1100/session',
    type: 'counsellor',
    profilePicture: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    phone: '+91 98765 43222',
    email: 'dr.nisha@example.com'
  }
];

export const meetings: Meeting[] = [
  {
    id: 'mt1',
    profileId: 'm1',
    profileName: 'Arjun Mehta',
    time: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    mode: 'Video',
    attended: false,
    upcoming: true
  },
  {
    id: 'mt2',
    profileId: 'c1',
    profileName: 'Dr. Meera Kapoor',
    time: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    mode: 'Audio',
    attended: true,
    upcoming: false
  },
  {
    id: 'mt3',
    profileId: 'm2',
    profileName: 'Priya Sharma',
    time: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    mode: 'Video',
    attended: true,
    upcoming: false
  },
  {
    id: 'mt4',
    profileId: 'm5',
    profileName: 'Vikram Patel',
    time: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    mode: 'Chat',
    attended: false,
    upcoming: true
  },
  // Example of an unattended session (past, not attended)
  {
    id: 'mt5',
    profileId: 'm3',
    profileName: 'Rahul Verma',
    time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    mode: 'Chat',
    attended: false,
    upcoming: false
  },
  // Dummy chat session from 10:55 p.m. to 11:00 p.m. today
  {
    id: 'mt-dummy-chat',
    profileId: 'm1',
    profileName: 'Arjun Mehta',
    time: new Date(new Date().setHours(22, 55, 0, 0)), // 10:55 p.m. today
    mode: 'Chat',
    attended: false,
    upcoming: true
  }
];

export const quotes = [
  "Your mental health is a priority. Your happiness is essential. Your self-care is a necessity.",
  "It's okay not to be okay. Reach out, speak up, and let someone help you through.",
  "You are stronger than you think. Every step forward is progress.",
  "Taking care of yourself is productive. Your well-being matters.",
  "Growth begins at the end of your comfort zone. You've got this!",
  "Your journey is unique. Don't compare your chapter 1 to someone else's chapter 20."
];
