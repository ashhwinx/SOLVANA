export const heroCards = [
  {
    id: 1,
    src: '/images/hero-1.jpg',
    alt: 'Woman stretching calmly in soft daylight',
    angle: -20,
    yOffset: 76,
    scale: 0.92,
  },
  {
    id: 2,
    src: '/images/hero-2.jpg',
    alt: 'Smiling woman in blue sports bra holding a healthy drink',
    angle: -10,
    yOffset: 24,
    scale: 0.96,
  },
  {
    id: 3,
    src: '/images/hero-3.jpg',
    alt: 'Woman in light blue jacket and cap smiling outdoors',
    angle: 0,
    yOffset: 0,
    scale: 1,
  },
  {
    id: 4,
    src: '/images/hero-4.jpg',
    alt: 'Woman in grey activewear laughing outdoors',
    angle: 10,
    yOffset: 24,
    scale: 0.96,
  },
  {
    id: 5,
    src: '/images/hero-5.jpg',
    alt: 'Woman in white top relaxing on sunlit grass',
    angle: 20,
    yOffset: 76,
    scale: 0.92,
  },
];

export const journeySteps = [
  {
    number: '01',
    label: 'Listen',
    title: 'A conversation that\nstarts with you.',
    description:
      'Connect with a wellness professional who takes the time to understand your goals, challenges, and everyday routine.',
    image: '/images/step-stretch.jpg',
    imageAlt: 'Athletic woman in lime-green activewear stretching outdoors',
    bullets: [
      { icon: 'message', text: "Talk through what you're experiencing" },
      { icon: 'target', text: 'Identify areas worth focusing on' },
      { icon: 'route', text: 'Create realistic next steps' },
    ],
    cta: 'Book a Consultation',
  },
  {
    number: '02',
    label: 'Assess',
    title: 'Clarity on what\nactually matters.',
    description:
      'We look at sleep, nutrition, stress, and daily movement together so you can stop guessing and focus on the habits with the biggest impact.',
    image: '/images/hero-2.jpg',
    imageAlt: 'Woman outdoors in morning sunlight with a healthy drink',
    bullets: [
      { icon: 'message', text: 'Holistic baseline lifestyle assessment' },
      { icon: 'target', text: 'Spot hidden energy and sleep patterns' },
      { icon: 'route', text: 'Prioritize two or three key levers' },
    ],
    cta: 'Start Assessment',
  },
  {
    number: '03',
    label: 'Plan',
    title: 'A simple roadmap\nbuilt around your life.',
    description:
      'No rigid 6-step morning rituals or impossible rules. Just practical adjustments designed to blend naturally into your schedule.',
    image: '/images/hero-3.jpg',
    imageAlt: 'Smiling woman in blue activewear under clear sky',
    bullets: [
      { icon: 'message', text: 'Personalized weekly habit structure' },
      { icon: 'target', text: 'Flexible nutrition and movement guides' },
      { icon: 'route', text: 'Realistic milestones you can keep' },
    ],
    cta: 'See Sample Plan',
  },
  {
    number: '04',
    label: 'Thrive',
    title: 'Steady support as\nyour rhythm evolves.',
    description:
      'Life shifts and routines change. Regular check-ins help you adapt smoothly, celebrate progress, and sustain lasting momentum.',
    image: '/images/hero-4.jpg',
    imageAlt: 'Woman laughing outdoors while stretching',
    bullets: [
      { icon: 'message', text: 'Ongoing check-ins with your guide' },
      { icon: 'target', text: 'Refine habits as your goals mature' },
      { icon: 'route', text: 'Build confidence that sticks long term' },
    ],
    cta: 'Explore Membership',
  },
];

export const weightChartData = [
  { day: 'M', kg: 72.4 },
  { day: 'T', kg: 73.1 },
  { day: 'W', kg: 73.0 },
  { day: 'T2', kg: 73.8 },
  { day: 'F', kg: 74.2 },
  { day: 'S', kg: 74.0 },
  { day: 'S2', kg: 74.6 },
];

export const activityChartData = [
  { day: 'Mon', steps: 4200, active: false },
  { day: 'Tue', steps: 5100, active: false },
  { day: 'Wed', steps: 4600, active: false },
  { day: 'Thu', steps: 5800, active: false },
  { day: 'Fri', steps: 10800, active: true },
  { day: 'Sat', steps: 9600, active: true },
  { day: 'Sun', steps: 7900, active: true },
];

export const pricingPlans = [
  {
    id: 'start-simple',
    badge: 'ESSENTIAL',
    popular: false,
    icon: 'badge',
    name: 'Start Simple',
    description:
      'For anyone ready to understand their wellbeing and take the first few steps.',
    featuresLabel: "WHAT'S INCLUDED:",
    features: [
      '1 wellness consultation',
      'Personal wellness assessment',
      'Goal setting session',
      'Starter recommendations',
    ],
    price: '$149',
    priceNote: 'includes any program',
    ctaText: 'Read More',
  },
  {
    id: 'build-better',
    badge: 'MOST POPULAR',
    popular: true,
    icon: 'gem',
    name: 'Build Better',
    description:
      'For those who want a more structured approach to creating lasting lifestyle changes.',
    featuresLabel: "WHAT'S INCLUDED:",
    features: [
      'Everything in Start Simple',
      'Personalized wellness roadmap',
      '2 follow-up sessions',
      'Habit building guidance',
      'Progress review',
      'Priority scheduling',
      'Continuous email support',
    ],
    price: '$299',
    priceNote: 'Complete Wellness Plan',
    ctaText: 'Choose Build Better',
  },
  {
    id: 'stay-supported',
    badge: 'ONGOING SUPPORT',
    popular: false,
    icon: 'crown',
    name: 'Stay Supported',
    description:
      'For people who want continuing guidance, accountability, and room to adapt.',
    featuresLabel: "WHAT'S INCLUDED:",
    features: [
      'Personalized wellness strategy',
      'Monthly consultations',
      'Progress tracking',
      'Lifestyle recommendations',
      'Ongoing professional support',
      'Priority scheduling',
      'Continuous email support',
    ],
    price: '$499',
    priceNote: 'Complete Wellness Plan',
    ctaText: 'Start Ongoing Support',
  },
];

export const journalArticles = [
  {
    id: 'evening-routine',
    category: 'SLEEP',
    title: 'Why your evening routine matters more than you think',
    image: '/images/blog-sleep.jpg',
    aspectClass: 'aspect-[4/3.1]',
    readTime: '4 min read',
    excerpt:
      'Better mornings rarely start when the alarm rings. Creating a calm 30-minute wind-down helps your nervous system transition smoothly into deep, restorative rest.',
  },
  {
    id: 'better-system',
    category: 'MINDSET',
    title: "You don't need more motivation. You need a better system.",
    image: '/images/blog-mindset.jpg',
    aspectClass: 'aspect-[16/10]',
    readTime: '5 min read',
    excerpt:
      'Willpower fluctuates from day to day. Designing frictionless environments and realistic daily defaults makes healthy choices feel effortless instead of exhausting.',
  },
  {
    id: 'relationship-exercise',
    category: 'MOVEMENT',
    title: 'A healthier relationship with exercise',
    image: '/images/blog-movement.jpg',
    aspectClass: 'aspect-[4/3.1]',
    readTime: '6 min read',
    excerpt:
      'Movement works best when it supports your energy rather than draining it. Learn how to balance strength, walking, and recovery without guilt or burnout.',
  },
];

export const faqItems = [
  {
    question: 'Who is Solvana for?',
    answer:
      'Solvana is designed for anyone looking to feel better day-to-day—whether you want deeper sleep, steadier energy, healthier movement habits, or calm, practical support without overwhelming routines.',
  },
  {
    question: 'How personalized is the wellness program?',
    answer:
      'Your experience is shaped around your individual goals, lifestyle, routines, and priorities. We focus on practical recommendations that can naturally fit into the way you live.',
  },
  {
    question: 'Do I need a specific wellness goal?',
    answer:
      'Not at all. Many members start simply wanting to feel less fatigued or more grounded. Your initial consultation helps uncover the areas that will make the biggest difference for you.',
  },
  {
    question: 'Can I change my plan later?',
    answer:
      'Yes. You can upgrade, pause, or switch to ongoing monthly support at any time as your schedule and priorities evolve.',
  },
  {
    question: 'Can I speak with a wellness professional first?',
    answer:
      'Of course. Every plan begins with a 1-on-1 conversation, and you can also book a quick introductory consultation before committing to a full program.',
  },
];

export const footerColumns = [
  {
    title: 'EXPLORE',
    links: [
      { label: 'Our Approach', href: '#approach' },
      { label: 'Wellness Plans', href: '#pricing' },
      { label: 'Wellness Topics', href: '#wellbeing' },
      { label: 'Journal', href: '#journal' },
    ],
  },
  {
    title: 'SUPPORT',
    links: [
      { label: 'Get Started', href: '#begin' },
      { label: 'Consultations', href: '#begin' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#footer' },
    ],
  },
  {
    title: 'TOPICS',
    links: [
      { label: 'Sleep', href: '#wellbeing' },
      { label: 'Nutrition', href: '#wellbeing' },
      { label: 'Movement', href: '#wellbeing' },
      { label: 'Mental Wellbeing', href: '#wellbeing' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'About', href: '#approach' },
      { label: 'Careers', href: '#footer' },
      { label: 'Privacy', href: '#footer' },
      { label: 'Terms', href: '#footer' },
    ],
  },
  {
    title: 'SOCIAL MEDIA',
    links: [
      { label: 'Youtube', href: '#footer' },
      { label: 'Facebook', href: '#footer' },
      { label: 'LinkedIn', href: '#footer' },
      { label: 'Instagram', href: '#footer' },
    ],
  },
];
