import {
  BiFolder,
  BiMessageDetail,
  BiHighlight,
  BiLayer,
  BiBarChart,
} from "react-icons/bi";
import { HiSparkles } from "react-icons/hi";
import DashboardFeature from "@/components/feature-cards/DashboardFeature";
import DocumentViewerFeature from "@/components/feature-cards/DocumentViewerFeature";
import HighlightingFeature from "@/components/feature-cards/HighlightingFeature";
import QuizFeature from "@/components/feature-cards/QuizFeature";
import LMSFeature from "@/components/feature-cards/LMSFeature";
import UpdatesFeature from "@/components/feature-cards/UpdatesFeature";

export const features = [
  {
    icon: BiFolder,
    title: "Your Documents In One Place",
    description: [
      {
        highlight: false,
        text: "A powerful file system for your web workflow. We bring the ",
      },
      {
        highlight: true,
        text: '"file explorer"',
      },
      {
        highlight: false,
        text: " vibe to the web. Drag, drop, and organize your documents in a centralized library designed for speed and structure.",
      },
    ],
    gradient: "icon-gradient-1",
    component: DashboardFeature,
  },
  {
    icon: BiMessageDetail,
    title: "All In One",
    description: [
      {
        highlight: false,
        text: "Read. Analyze. Annotate. Experience the power of an AI-enhanced document viewer that lives right next to your notes. ",
      },
      {
        highlight: true,
        text: "No more jumping between tabs",
      },
      {
        highlight: false,
        text: "—just pure, uninterrupted focus.",
      },
    ],
    gradient: "icon-gradient-2",
    component: DocumentViewerFeature,
  },
  {
    icon: BiHighlight,
    title: "Advanced Highlighting",
    description: [
      {
        highlight: false,
        text: "Interact with every word. ",
      },
      {
        highlight: true,
        text: "Expand your highlighting capabilities.",
      },
      {
        highlight: false,
        text: " Instantly link selected text to your AI or notes without ever breaking your flow.",
      },
    ],
    gradient: "icon-gradient-3",
    component: HighlightingFeature,
  },
  {
    icon: BiLayer,
    title: "Quizzes & Flashcards",
    description: [
      {
        highlight: false,
        text: "Prove you know it. ",
      },
      {
        highlight: true,
        text: "Challenge your understanding with AI",
      },
      {
        highlight: false,
        text: "-generated quizzes and flashcards tailored specifically to your material.",
      },
    ],
    gradient: "icon-gradient-4",
    component: QuizFeature,
  },
  {
    icon: HiSparkles,
    title: "LMS Integrations",
    description: [
      {
        highlight: false,
        text: "Bring your courses to Vollio. ",
      },
      {
        highlight: true,
        text: "No more downloading and re-uploading files.",
      },
      {
        highlight: false,
        text: " We integrate seamlessly with the tools you use every day—like Google Classroom and Moodle—to keep your library automatically up to date.",
      },
    ],
    gradient: "icon-gradient-1",
    component: LMSFeature,
  },
  {
    icon: BiBarChart,
    title: "Continuous Updates & Support",
    description: [
      {
        highlight: true,
        text: "Always improving, always here.",
      },
      {
        highlight: false,
        text: " Enjoy lifetime updates and dedicated support. As Vollio evolves with new features and improvements, you’ll get them instantly—at no extra cost.",
      },
    ],
    gradient: "icon-gradient-2",
    component: UpdatesFeature,
  },
];
