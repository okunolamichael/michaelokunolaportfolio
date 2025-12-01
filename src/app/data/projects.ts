export type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "A Restaurant Web App",
    description: "A responsive restaurant website built with vanilla JavaScript and CSS.",
    tags: ["JavaScript", "CSS"],
    image: "/projects/welcome.png",
    liveUrl: "https://resturant-web-using-react.vercel.app/",
    // playStoreUrl: "https://play.google.com/store/apps/details?id=your.app",
    githubUrl: "https://github.com/okunolamichael/Resturant_Web_using_react"
  },
  {
    title: "Yorùbá AI Chat (Mobile)",
    description: "Next.js web app that lets users chat in Yorùbá with OpenAI integration.",
    tags: ["React Native", "Tailwind", "OpenAI API", "Appwrite"],
    liveUrl: "Still in development",
    githubUrl: "Still in development"
  },
  {
    title: "A Real Estate Mobile App",
    description: "A React Native app for browsing and searching real estate listings.",
    tags: ["React Native", "Tailwind", "Appwrite"],
    image: "/projects/japan.png",
    liveUrl: "Still in development",
    githubUrl: "Still in development"
  },
  {
    title: "An Ecommerce App with MongoDB",
    description: "Full-stack Ecommerce app with authentication and real-time sync.",
    tags: ["React Native", "Node.js", "MongoDB"],
    image: "/projects/ecm.jpg",
    githubUrl: "Still in development"
  },
];