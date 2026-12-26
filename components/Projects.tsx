interface ProjectItem {
  id: string;
  name: string;
  intro: string;
  demo: string;
  liveUrl: string;
  githubUrl: string;
  isInternal?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "app1",
    demo: "/projects/demo0",
    name: "Video Query",
    intro: "Search transcripts and ask questions about videos, audio and PDFs.",
    liveUrl: "https://video-query.vercel.app/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/video-query",
  },
  {
    id: "app2",
    demo: "/projects/demo1",
    name: "BharatSetu",
    intro: "Track citizen complaints from the first report to resolution.",
    liveUrl: "https://p-crm-platform.vercel.app/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/P-CRM-Platform",
  },
  {
    id: "app3",
    demo: "/projects/demo2",
    name: "WebMeet",
    intro: "Start a video call and chat with your team using one link.",
    liveUrl: "https://web-meet-liart.vercel.app/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/WebMeet",
  },
  {
    id: "app4",
    demo: "/projects/demo3",
    name: "Weather Dashboard",
    intro: "Check local air quality and a three-day forecast for any city.",
    liveUrl: "https://harsh-upadhyay005.github.io/Weather-App/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/Weather-App",
  },
  {
    id: "app5",
    demo: "/projects/demo4",
    name: "Simon Says Matrix",
    intro: "Repeat the colors from memory as the sequence grows.",
    liveUrl: "https://harsh-upadhyay005.github.io/SimonSays_/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/SimonSays_",
  },
];
