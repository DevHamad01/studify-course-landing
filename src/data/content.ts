export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Course", href: "#courses" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resource", href: "#resource" },
];

// Placeholder partner names (swap in real partner logos you have rights to use)
export const partners = [
  { name: "SKILLHIVE.", className: "font-sans text-[21px] font-extrabold tracking-[0.04em]" },
  { name: "lingora", className: "font-display text-[30px] font-bold tracking-[-0.02em]" },
  { name: "coursely", className: "font-sans text-[29px] font-medium tracking-[-0.01em]" },
  { name: "ûdvana", className: "font-display text-[30px] font-semibold tracking-[-0.02em]" },
  { name: "learnly", className: "font-display text-[28px] font-bold" },
  { name: "Bright Path", className: "font-sans text-2xl font-semibold" },
];

export const whyCards = [
  { caption: "Build your foundation", title: "Courses", tiles: ["why-courses-1.jpg", "why-courses-2.jpg"] },
  { caption: "Apply what you learn", title: "Projects", tiles: ["why-projects-1.jpg", "why-projects-2.jpg"] },
  { caption: "See your improvement", title: "Progress", tiles: ["why-progress-1.jpg", "why-progress-2.jpg"] },
  { caption: "Grow without limits", title: "Outcomes", tiles: ["why-outcomes-1.jpg", "why-outcomes-2.jpg"] },
];

export type Course = {
  title: string;
  desc: string;
  rating: string;
  reviews: string;
  time: string;
  instructor: string;
  avatar: string;
  img: string;
  bg: string;
  featured?: boolean;
};

export const courses: Course[] = [
  {
    title: "Digital Marketing Essentials",
    desc: "Master SEO, social media, and content marketing strategies to grow brands and reach the right audience.",
    rating: "4.8", reviews: "850 reviews", time: "12h 30 m",
    instructor: "Jerome Bell", avatar: "avatar-4.jpg", img: "course-marketing.jpg",
    bg: "linear-gradient(135deg, #b8f1d6 0%, #dff8ec 55%, #f3fcf8 100%)",
  },
  {
    title: "AI & Automation Basics",
    desc: "We help brands evolve through innovation design meaningful collaboration",
    rating: "4.8", reviews: "1,467 review", time: "14h 45 m",
    instructor: "Bessie Cooper", avatar: "avatar-2.jpg", img: "course-ai.jpg",
    bg: "linear-gradient(135deg, #dcf6b8 0%, #ecfad6 55%, #f8fdef 100%)",
    featured: true,
  },
  {
    title: "Product Design Workshop",
    desc: "Learn end to end product design from ideation to prototyping through practical exercises and guided projects.",
    rating: "4.7", reviews: "1,654 reviews", time: "18h 55 m",
    instructor: "Floyd Miles", avatar: "avatar-3.jpg", img: "course-product.jpg",
    bg: "linear-gradient(135deg, #ffd4b8 0%, #ffe6d6 55%, #fff5ee 100%)",
  },
  {
    title: "UI/UX Design Essentials",
    desc: "We help brands evolve through innovation design meaningful collaboration",
    rating: "4.8", reviews: "1,687 review", time: "14h 46 m",
    instructor: "Jane Cooper", avatar: "avatar-1.jpg", img: "course-uiux.jpg",
    bg: "linear-gradient(135deg, #ffc3d8 0%, #ffdbe7 55%, #fff1f6 100%)",
  },
  {
    title: "Web Development",
    desc: "Build modern, responsive websites using HTML, CSS, and JavaScript with hands-on projects and real-world examples.",
    rating: "4.7", reviews: "1,654 reviews", time: "16h 56 m",
    instructor: "Leslie Alexander", avatar: "avatar-5.jpg", img: "course-web.jpg",
    bg: "linear-gradient(135deg, #d6d2ff 0%, #e4e6ff 55%, #f2f4ff 100%)",
  },
  {
    title: "Data Analytics for Beginners",
    desc: "Learn how to analyze data, create visual reports and uncover insights using practical tools and real datasets.",
    rating: "4.6", reviews: "850 reviews", time: "12h 30 m",
    instructor: "Courtney Henry", avatar: "avatar-6.jpg", img: "course-data.jpg",
    bg: "linear-gradient(135deg, #f6c6ee 0%, #e9dcff 55%, #f5f1ff 100%)",
  },
];

export const testimonials = [
  {
    quote: ["I finally", "feel confident applying", "what I learn."],
    body: "The courses are clear, practical, and easy to follow. I was able to apply what I learned immediately",
    name: "Jerome Bell", role: "UI/UX Design Student", avatar: "avatar-4.jpg",
    tilt: "-rotate-4 lg:translate-y-[30px]",
  },
  {
    quote: ["“Studify helped me build", "real skills, not just", "theory”"],
    body: "The courses are clear, practical, and easy to follow. I was able to apply what I learned immediately",
    name: "Jerome Bell", role: "UI/UX Design Student", avatar: "avatar-5.jpg",
    tilt: "rotate-2",
  },
  {
    quote: ["This platform changed", "how I learn online", "Genius!!"],
    body: "The courses are clear, practical, and easy to follow. I was able to apply that I learned immediately",
    name: "Jerome Bell", role: "UI/UX Design Student", avatar: "avatar-6.jpg",
    tilt: "-rotate-3 lg:translate-y-4",
  },
];

export const philosophy = [
  {
    title: "Learn by Doing",
    body: "Hands-on lessons and real world projects help you apply skills immediately.",
    img: "philo-yarn.jpg",
  },
  {
    title: "Progress That’s Clear",
    body: "Track your growth, build confidence, and move forward with purpose.",
    img: "philo-steps.jpg",
  },
];
