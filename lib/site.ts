export const site = {
  name: "InstaHelp",
  slogan: "ONE TAP. REAL HELP. ANYTIME. ANYWHERE.",
  phone: "060 123 4567",
  email: "info@instahelp.co.za",
  website: "www.instahelp.co.za",
  websiteUrl: "https://www.instahelp.co.za",
  playStoreUrl: "#",
  appStoreUrl: "#",
  social: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
] as const;

export const features = [
  {
    title: "Instant Emergency Alert",
    description: "One tap sends your location and alerts for help.",
    icon: "alert",
  },
  {
    title: "Live Location Sharing",
    description:
      "Share your real-time location with our control centre and your loved ones.",
    icon: "location",
  },
  {
    title: "Call For Help",
    description: "Talk to our control centre immediately.",
    icon: "call",
  },
  {
    title: "Emergency Contacts",
    description: "We notify your chosen contacts instantly.",
    icon: "contacts",
  },
  {
    title: "Verified Response Partners",
    description:
      "We work with trusted partners — security, medical, towing, and more — to respond fast.",
    icon: "shield",
  },
] as const;

export const services = [
  { title: "Crime & Safety Threats", icon: "safety" },
  { title: "Medical Emergencies", icon: "medical" },
  { title: "Accidents & Breakdowns", icon: "accident" },
  { title: "Towing Assistance", icon: "towing" },
  { title: "Home Emergencies", icon: "home" },
  { title: "And More", icon: "more" },
] as const;

export const audiences = [
  {
    title: "Students",
    description: "Walking at night? We've got your back.",
  },
  {
    title: "Women",
    description: "Your safety. Our priority.",
  },
  {
    title: "Drivers",
    description: "Breakdown? Help is just one tap away.",
  },
  {
    title: "Families",
    description: "Protect the ones who matter most.",
  },
] as const;

export const trustPoints = [
  {
    title: "Your safety is our mission",
    description: "Built for real emergencies when every second counts.",
    icon: "mission",
  },
  {
    title: "Accurate location sharing",
    description: "Responders and loved ones see where you are in real time.",
    icon: "location",
  },
  {
    title: "24/7 Control Centre",
    description: "Local support ready around the clock.",
    icon: "support",
  },
  {
    title: "Fast response partners",
    description: "Security, medical, towing, and home help networks.",
    icon: "partners",
  },
  {
    title: "POPIA Compliant",
    description: "Your data is protected with South African privacy standards.",
    icon: "privacy",
  },
] as const;

export const howItWorksSteps = [
  {
    step: 1,
    title: "Tap the Emergency Button",
    description: "One tap on the big red button starts your help request.",
  },
  {
    step: 2,
    title: "We receive your location instantly",
    description: "Your live location is shared with InstaHelp immediately.",
  },
  {
    step: 3,
    title: "Our team connects and assesses",
    description: "The control centre connects and assesses the situation.",
  },
  {
    step: 4,
    title: "Your contacts are alerted",
    description: "Chosen emergency contacts get notified right away.",
  },
  {
    step: 5,
    title: "Help is dispatched to you",
    description: "Trusted response partners are sent to your location.",
  },
] as const;

export const plans = [
  {
    id: "basic",
    name: "Basic",
    price: 99,
    users: "1 – 2 Users",
    accent: "basic" as const,
    cta: "Get Started",
    bestFor: "Best for individuals",
    included: [
      "Panic Button",
      "Live Location Sharing",
      "Emergency Contacts Alerts",
    ],
    excluded: ["No call centre support", "Standard response time"],
  },
  {
    id: "standard",
    name: "Standard",
    price: 149,
    users: "Up to 4 Users (Family)",
    accent: "standard" as const,
    popular: true,
    cta: "Choose Standard",
    bestFor: "Best for families & daily commuters",
    included: [
      "Panic Button",
      "Live Tracking",
      "Call Support (InstaHelp team)",
      "Priority Response",
    ],
    excluded: [],
  },
  {
    id: "premium",
    name: "Premium",
    price: 199,
    users: "Up to 6 Users",
    accent: "premium" as const,
    cta: "Go Premium",
    bestFor: "Best for full protection & peace of mind",
    included: [
      "All Features Included",
      "Faster Emergency Routing",
      "Partner Priority (Security, towing, medical)",
      "Premium Support",
    ],
    excluded: [],
  },
] as const;

export const addOns = [
  {
    title: "Roadside Assistance",
    price: 49,
    description: "Extra cover when you break down on the road.",
  },
  {
    title: "Priority Emergency Boost",
    price: 29,
    description: "Faster routing when every minute matters.",
  },
] as const;
