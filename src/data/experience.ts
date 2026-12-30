export interface Experience {
  title: string;
  role: string;
  when: string;
  /** Without points, the entry is a plain row that does not fold. */
  points?: string[];
  link?: { href: string; label: string };
}

export const experience: Experience[] = [
  {
    title: 'Tri-Valley Kannada Sangha',
    role: 'Digital infrastructure',
    when: 'Now',
    points: ['Building the systems behind a 501(c)(3) non-profit’s content, membership, and website.'],
  },
  {
    title: 'University of California, San Diego',
    role: 'B.S. in Math-Computer Science, graduating in 2027',
    when: '2020–2027',
  },
  {
    title: 'Wedy',
    role: 'Software Engineer',
    when: '2019',
    points: [
      'Built a mobile payment workflow with the Stripe API and React Native.',
      'Added OAuth login through Firebase so sessions persist.',
    ],
    link: { href: 'https://www.wedyapp.com/', label: 'wedyapp.com' },
  },
  {
    title: 'Tri-Valley Youth Expo',
    role: 'President',
    when: '2017–2020',
    points: [
      'Led a team of 15+ students running an annual county-wide event with hackathons and art showcases for 300+ participants.',
      'Secured $10K+ in sponsorships and oversaw outreach, marketing, and logistics.',
    ],
  },
];
