// Navigation links used across Navbar and Footer
export const NAV_LINKS = [
  { label: 'Home',         path: '/' },
  { label: 'About',        path: '/about' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Features',     path: '/features' },
  { label: 'Community',    path: '/community' },
  { label: 'Contact',      path: '/contact' },
]

// Hero stats — mock data shown on homepage
export const STATS = [
  { value: '50K+',  label: 'Travelers Waiting',   icon: '✈️' },
  { value: '120+',  label: 'Countries Covered',    icon: '🌍' },
  { value: '98%',   label: 'Match Satisfaction',   icon: '⭐' },
  { value: '10K+',  label: 'Trips Planned',        icon: '🗺️' },
]

// Sample testimonials
export const TESTIMONIALS = [
  {
    name: 'Aanya Sharma',
    role: 'Backpacker & Travel Blogger',
    avatar: 'AS',
    color: 'from-pink-400 to-rose-500',
    text: 'TravelBuddy changed my solo travel experience entirely. I found the most amazing hiking companion for my Nepal trek. We shared the same budget and love for adventure — it was a perfect match!',
    rating: 5,
    trip: 'Nepal Himalayan Trek',
  },
  {
    name: 'Marcus Chen',
    role: 'Digital Nomad',
    avatar: 'MC',
    color: 'from-blue-400 to-indigo-500',
    text: 'As a solo traveler, safety was always a concern. TravelBuddy\'s verification system gave me confidence to meet and travel with new people. My Europe trip became unforgettable thanks to my travel buddy!',
    rating: 5,
    trip: 'Europe Road Trip',
  },
  {
    name: 'Priya Patel',
    role: 'Startup Founder',
    avatar: 'PP',
    color: 'from-teal-400 to-emerald-500',
    text: 'I love how the platform matches you on travel style, not just destination. My TravelBuddy and I both prefer slow travel, local cuisine, and off-beat places. We\'re planning our 3rd trip together!',
    rating: 5,
    trip: 'Southeast Asia',
  },
  {
    name: 'Jordan Williams',
    role: 'Photographer',
    avatar: 'JW',
    color: 'from-amber-400 to-orange-500',
    text: 'Found a fellow photography enthusiast for my Iceland trip. We planned our shoots around the northern lights together. The AI matching is incredibly accurate — felt like it read my mind!',
    rating: 5,
    trip: 'Iceland Photography Tour',
  },
]

// FAQ items for homepage
export const FAQS = [
  {
    q: 'Is TravelBuddy free to use?',
    a: 'TravelBuddy will offer a free basic tier with essential matching features. Premium features like advanced filters, unlimited connections, and verified badges will be available through an affordable subscription.',
  },
  {
    q: 'How does the matching algorithm work?',
    a: 'Our smart algorithm considers your destination, travel dates, budget range, travel style, interests, age preference, and safety requirements to find your most compatible travel companions.',
  },
  {
    q: 'Is it safe to travel with a stranger from TravelBuddy?',
    a: 'Safety is our top priority. We have multi-layer verification including government ID, selfie liveness checks, and optional social profile linking. You also build a trust score through community ratings.',
  },
  {
    q: 'What if my travel plans change?',
    a: 'No problem! You can update your travel dates, destination, or preferences anytime. Our system will re-match you automatically and notify compatible travelers of your updated plans.',
  },
  {
    q: 'Can I join as a group?',
    a: 'Absolutely! TravelBuddy supports group formation. You can create a group, set preferences like women-only or verified-only, and let others join. Group admins manage approvals.',
  },
  {
    q: 'When is TravelBuddy launching?',
    a: 'We\'re currently in beta and plan to launch publicly in Q3 2025. Join our waitlist to get early access, exclusive perks, and be among the first to experience TravelBuddy.',
  },
]

// Features data
export const FEATURES = [
  {
    icon: '🧠',
    title: 'Smart AI Matching',
    description: 'Our proprietary algorithm analyzes 40+ compatibility factors including travel style, budget, interests, and personality to find your perfect travel companion.',
    badge: 'Core Feature',
    color: 'from-primary-500 to-indigo-500',
  },
  {
    icon: '🗺️',
    title: 'Destination Discovery',
    description: 'Explore travelers heading to the same destinations. Filter by country, city, region, or type of travel — beach, mountain, city, or adventure.',
    badge: 'Core Feature',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: '💰',
    title: 'Budget Compatibility',
    description: 'Set your travel budget range and find companions who share similar spending habits. From budget backpackers to luxury travelers, everyone finds their tribe.',
    badge: 'Core Feature',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: '🛡️',
    title: 'Safety & Verification',
    description: 'Multi-layer trust system with government ID verification, selfie liveness checks, and behavioral trust scores built through community ratings.',
    badge: 'Trust & Safety',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: '🏘️',
    title: 'Community Driven',
    description: 'Join a thriving community of like-minded travelers. Share stories, reviews, tips, and form lasting friendships beyond individual trips.',
    badge: 'Community',
    color: 'from-violet-500 to-purple-500',
  },
  {
    icon: '✨',
    title: 'AI Recommendations',
    description: 'Get personalized destination suggestions, itinerary ideas, and packing tips powered by AI that learns your preferences over time.',
    badge: 'Coming Soon',
    color: 'from-cyan-500 to-sky-500',
  },
  {
    icon: '👥',
    title: 'Group Travel',
    description: 'Form or join travel groups with flexible admin controls. Set women-only mode, badge requirements, or open groups for spontaneous adventures.',
    badge: 'Core Feature',
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: '💬',
    title: 'Real-time Chat',
    description: 'Secure, in-app messaging with AI content moderation. Plan trips, share itineraries, and coordinate logistics — all in one place.',
    badge: 'Core Feature',
    color: 'from-blue-500 to-primary-500',
  },
]

// How it works steps
export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Create Your Travel Profile',
    description: 'Sign up and build your travel profile. Share your interests, travel style, preferred destinations, budget range, and past travel experiences.',
    icon: '👤',
    color: 'from-primary-500 to-sky-400',
    tips: ['Upload travel photos', 'Connect social profiles', 'Get verified badge'],
  },
  {
    step: '02',
    title: 'Add Your Travel Plans',
    description: 'Post your upcoming trips with dates, destination, budget, and what kind of companion you\'re looking for. The more detail, the better the match.',
    icon: '✈️',
    color: 'from-indigo-500 to-violet-400',
    tips: ['Set travel dates', 'Choose travel style', 'Define preferences'],
  },
  {
    step: '03',
    title: 'Discover Compatible Travelers',
    description: 'Browse AI-curated matches or let TravelBuddy automatically surface the most compatible travel companions for your trip.',
    icon: '🔍',
    color: 'from-teal-500 to-emerald-400',
    tips: ['Swipe to connect', 'Filter by interests', 'See compatibility score'],
  },
  {
    step: '04',
    title: 'Connect & Plan Together',
    description: 'Chat, share itineraries, split costs, and coordinate logistics with your travel buddy. Build trust before you meet and explore the world together.',
    icon: '🤝',
    color: 'from-coral-500 to-amber-400',
    tips: ['In-app messaging', 'Shared itinerary', 'Trip coordination'],
  },
]

// Community comments — mock data
export const INITIAL_COMMENTS = [
  {
    id: 1,
    name: 'Sneha Kapoor',
    avatar: 'SK',
    color: 'from-pink-400 to-rose-500',
    type: 'Feature Request',
    text: 'Would love to see a real-time trip board where travelers can post spontaneous plans like "heading to Goa this weekend, anyone joining?" — something like a travel feed!',
    time: '2 hours ago',
    likes: 47,
    liked: false,
    hearts: 12,
  },
  {
    id: 2,
    name: 'Rahul Verma',
    avatar: 'RV',
    color: 'from-blue-400 to-indigo-500',
    type: 'Travel Story',
    text: 'Just returned from Ladakh with my TravelBuddy matched companion! We were complete strangers 3 months ago and now we\'re planning our next adventure. This platform is going to be a game changer!',
    time: '5 hours ago',
    likes: 93,
    liked: false,
    hearts: 31,
  },
  {
    id: 3,
    name: 'Isabella Torres',
    avatar: 'IT',
    color: 'from-teal-400 to-emerald-500',
    type: 'Suggestion',
    text: 'Please add language preference matching! I\'d love to travel with someone who speaks Spanish or is learning it. Cultural and language compatibility makes trips so much richer.',
    time: '1 day ago',
    likes: 29,
    liked: false,
    hearts: 8,
  },
  {
    id: 4,
    name: 'Alex Morgan',
    avatar: 'AM',
    color: 'from-amber-400 to-orange-500',
    type: 'Feedback',
    text: 'The concept is brilliant. As a solo female traveler, safety is my #1 concern. The multi-layer verification you\'ve described gives me real confidence. Can\'t wait for the launch!',
    time: '2 days ago',
    likes: 118,
    liked: false,
    hearts: 44,
  },
  {
    id: 5,
    name: 'David Kim',
    avatar: 'DK',
    color: 'from-violet-400 to-purple-500',
    type: 'Feature Request',
    text: 'Integration with travel apps like Google Trips, Booking.com, or Airbnb would be amazing. Shared itinerary planning with real booking links would make coordination seamless.',
    time: '3 days ago',
    likes: 62,
    liked: false,
    hearts: 19,
  },
]
