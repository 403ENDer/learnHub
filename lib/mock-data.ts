export interface Course {
  id: string;
  title: string;
  domain: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  tags: string[];
  instructor: string;
  rating: number;
  students: number;
  image: string;
  syllabus: string[];
  materials: string[];
  youtubeUrl: string;
  pdfUrl: string;
}

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp",
    domain: "Web Development",
    description:
      "Learn HTML, CSS, JavaScript, React, Node.js and build full-stack applications from scratch.",
    duration: "12 weeks",
    level: "Beginner",
    tags: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    instructor: "Sarah Johnson",
    rating: 4.8,
    students: 15420,
    image: "/web.jpeg?height=200&width=300",
    syllabus: [
      "HTML & CSS Fundamentals",
      "JavaScript Basics",
      "React Framework",
      "Backend with Node.js",
      "Database Integration",
    ],
    materials: [
      "Video Lectures",
      "Coding Exercises",
      "Project Templates",
      "Resource Links",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    pdfUrl: "/course-materials/web-development-course.pdf",
  },
  {
    id: "2",
    title: "Data Science with Python",
    domain: "Data Science",
    description:
      "Master data analysis, visualization, and machine learning using Python and popular libraries.",
    duration: "10 weeks",
    level: "Intermediate",
    tags: ["Python", "Pandas", "NumPy", "Machine Learning", "Visualization"],
    instructor: "Dr. Michael Chen",
    rating: 4.9,
    students: 8750,
    image: "/ds.jpeg?height=200&width=300",
    syllabus: [
      "Python Fundamentals",
      "Data Manipulation with Pandas",
      "Data Visualization",
      "Statistical Analysis",
      "Machine Learning",
    ],
    materials: [
      "Jupyter Notebooks",
      "Datasets",
      "Code Examples",
      "Research Papers",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=8jLoIO9PSqU",
    pdfUrl: "/course-materials/data-science-course.pdf",
  },
  {
    id: "3",
    title: "UI/UX Design Masterclass",
    domain: "Design",
    description:
      "Create stunning user interfaces and experiences with modern design principles and tools.",
    duration: "8 weeks",
    level: "Beginner",
    tags: [
      "Figma",
      "Design Systems",
      "Prototyping",
      "User Research",
      "Wireframing",
    ],
    instructor: "Emma Rodriguez",
    rating: 4.7,
    students: 12300,
    image: "/ui_ux.webp?height=200&width=300",
    syllabus: [
      "Design Fundamentals",
      "User Research",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
    materials: [
      "Design Templates",
      "Figma Files",
      "Case Studies",
      "Design Resources",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=7Q17-rqjKjE",
    pdfUrl: "/course-materials/ui-ux-design-course.pdf",
  },
  {
    id: "4",
    title: "Digital Marketing Strategy",
    domain: "Marketing",
    description:
      "Build comprehensive digital marketing campaigns across multiple channels and platforms.",
    duration: "6 weeks",
    level: "Intermediate",
    tags: ["SEO", "Social Media", "Content Marketing", "Analytics", "PPC"],
    instructor: "David Kim",
    rating: 4.6,
    students: 9850,
    image: "/dm.webp?height=200&width=300",
    syllabus: [
      "Marketing Fundamentals",
      "SEO & Content",
      "Social Media Marketing",
      "Paid Advertising",
      "Analytics & Optimization",
    ],
    materials: [
      "Strategy Templates",
      "Case Studies",
      "Tool Access",
      "Campaign Examples",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=9bZkp7q19f0",
    pdfUrl: "/course-materials/digital-marketing-course.pdf",
  },
  {
    id: "5",
    title: "Mobile App Development with React Native",
    domain: "Mobile Development",
    description:
      "Build cross-platform mobile applications using React Native and modern development practices.",
    duration: "14 weeks",
    level: "Advanced",
    tags: [
      "React Native",
      "Mobile UI",
      "API Integration",
      "App Store",
      "Performance",
    ],
    instructor: "Alex Thompson",
    rating: 4.8,
    students: 6420,
    image: "/react-native.png?height=200&width=300",
    syllabus: [
      "React Native Basics",
      "Navigation & UI",
      "State Management",
      "API Integration",
      "App Deployment",
    ],
    materials: [
      "Starter Projects",
      "Component Library",
      "API Documentation",
      "Deployment Guides",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=0-S5a0eXPoc",
    pdfUrl: "/course-materials/react-native-course.pdf",
  },
  {
    id: "6",
    title: "Cloud Computing with AWS",
    domain: "Cloud Computing",
    description:
      "Master Amazon Web Services and learn to build scalable cloud infrastructure.",
    duration: "16 weeks",
    level: "Advanced",
    tags: ["AWS", "EC2", "S3", "Lambda", "DevOps"],
    instructor: "Jennifer Liu",
    rating: 4.9,
    students: 4200,
    image: "/cloud-computing.webp?height=200&width=300",
    syllabus: [
      "AWS Fundamentals",
      "Compute Services",
      "Storage & Databases",
      "Networking",
      "Security & Monitoring",
    ],
    materials: [
      "Lab Exercises",
      "Architecture Diagrams",
      "Best Practices Guide",
      "Certification Prep",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=IaTL0vqYLgQ",
    pdfUrl: "/course-materials/cloud-computing-course.pdf",
  },
];

export const domains = [
  "All",
  "Web Development",
  "Data Science",
  "Design",
  "Marketing",
  "Mobile Development",
  "Cloud Computing",
];

export const levels = ["All", "Beginner", "Intermediate", "Advanced"];
