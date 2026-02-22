import {
  BiFolder,
  BiMessageDetail,
  BiHighlight,
  BiSupport,
  BiCloudUpload,
  BiLayer,
  BiBulb,
} from "react-icons/bi";
import { TbCards, TbSchool } from "react-icons/tb";
import { HiSparkles } from "react-icons/hi";
import DashboardFeature from "@/components/feature-cards/DashboardFeature";
import DocumentViewerFeature from "@/components/feature-cards/DocumentViewerFeature";
import HighlightingFeature from "@/components/feature-cards/HighlightingFeature";
import QuizFeature from "@/components/feature-cards/QuizFeature";
import LMSFeature from "@/components/feature-cards/LMSFeature";
import UpdatesFeature from "@/components/feature-cards/UpdatesFeature";
import UploadStep from "@/components/step-cards/UploadStep";
import HighlightStep from "@/components/step-cards/HighlightStep";
import SummarizeStep from "@/components/step-cards/SummarizeStep";
import RecallStep from "@/components/step-cards/RecallStep";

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
        text: "Read. Analyze. Annotate. Experience an AI that knows your document better than anyone, living right next to your notes.",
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
        highlight: true,
        text: "Go beyond normal highlights.",
      },
      {
        highlight: false,
        text: " Vollio transforms static markers into active intelligence. ",
      },
      {
        highlight: true,
        text: "Don't just color your text—interact with it.",
      },
      {
        highlight: false,
        text: " Select any concept to instantly cross-reference, summarize, or deep-link it to your library without ever losing your train of thought.",
      },
    ],
    gradient: "icon-gradient-3",
    component: HighlightingFeature,
  },
  {
    icon: TbCards,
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
    icon: TbSchool,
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
    icon: BiSupport,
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

export const steps = [
  {
    id: "upload-import",
    step: "01",
    icon: BiCloudUpload,
    navTitle: "Upload || Import",
    title: "Upload Your Document",
    description:
      "Drag and drop files from your machine, or let Vollio auto-sync directly from your LMS—Google Classroom, Moodle, Canvas—so your library is always up to date without lifting a finger.",
    color: "text-indigo-600",
    bg: "bg-gray-50",
    border: "border-indigo-600",
    shadow: "shadow-gray-200",
    component: UploadStep,
  },
  {
    id: "highlight",
    step: "02",
    icon: BiHighlight,
    navTitle: "Highlight",
    title: "Highlight & Interact",
    description:
      "Select any text and a smart toolbar appears instantly. Highlight key passages, tag important concepts, send text directly to your AI assistant for instant explanations, or jot down notes—all without leaving the page.",
    color: "text-indigo-600",
    bg: "bg-gray-50",
    border: "border-indigo-600",
    shadow: "shadow-gray-200",
    component: HighlightStep,
  },
  {
    id: "summarize",
    step: "03",
    icon: BiLayer,
    navTitle: "Summarize",
    title: "AI-Powered Summaries",
    description:
      "Transform dense 50-page chapters into structured, digestible summaries with a single click. Vollio's AI extracts core arguments, key formulas, and important definitions—saving you hours of manual note-taking.",
    color: "text-indigo-600",
    bg: "bg-gray-50",
    border: "border-indigo-600",
    shadow: "shadow-gray-200",
    component: SummarizeStep,
  },
  {
    id: "test-recall",
    step: "04",
    icon: BiBulb,
    navTitle: "Test & Recall",
    title: "Active Recall & Mastery",
    description:
      "Lock in what you've learned. Vollio auto-generates quizzes and flashcards tailored to your material, uses spaced repetition to strengthen weak areas, and tracks your mastery progress over time.",
    color: "text-indigo-600",
    bg: "bg-gray-50",
    border: "border-indigo-600",
    shadow: "shadow-gray-200",
    component: RecallStep,
  },
];
export const faqs = [
  {
    question: "What types of documents does Vollio support?",
    answer:
      "Vollio currently exclusively supports PDF documents. This ensures the highest quality parsing and AI interaction for your study materials.",
  },
  {
    question: "How accurate is the AI explanation feature?",
    answer:
      "Our AI is powered by state-of-the-art language models and provides highly accurate, contextual explanations. It analyzes your entire document to provide context-aware answers that are specifically tailored to your study material.",
  },
  {
    question: "Can I use Vollio offline?",
    answer:
      "Currently, Vollio does not support offline use. An active internet connection is required to access your documents and use the AI study tools.",
  },
  {
    question: "How does the flashcard generation work?",
    answer:
      "Vollio's AI identifies key concepts, definitions, and essential facts within your document. It then automatically creates high-quality Q&A pairs which you can export or study directly within the app.",
  },
  {
    question: "What is the note-taking experience like?",
    answer:
      "We've built a powerful, Notion-inspired note-taking system. It offers a clean, modular interface that lives right next to your document, allowing for a seamless study-and-capture workflow.",
  },
  {
    question: "What are LMS integrations?",
    answer:
      "LMS (Learning Management System) integrations allow Vollio to connect directly with platforms like Google Classroom, Moodle, and Canvas. This enables your course documents to sync automatically to your library without manual uploads.",
  },
  {
    question: "How is Vollio different from Google NotebookLM?",
    answer:
      "Vollio allows you to interact visually with your document, let you highlight and save study sessions. While other tools focus mainly on chat, Vollio is built to enhance your actual reading process with a persistent workspace and deep document interaction.",
  },
];

export const testimonials = [
  {
    name: "Khaled Zaabat",
    role: "AI Student, University of ENSIA",
    avatar: "KZ",
    rating: 5,
    text: "Vollio completely changed how I study for exams. The AI explanations save me hours of Googling concepts, and the auto-generated flashcards are incredibly accurate.",
    gradient: "from-primary to-pink-600",
  },
  {
    name: "Akhrem Akouch",
    role: "AI Student, University of ENSIA",
    avatar: "AA",
    rating: 5,
    text: "Quiz generation took longer than expected, but the results were accurate and the app performed well overall.",
    gradient: "from-secondary to-purple-600",
  },
  {
    name: "",
    role: "",
    avatar: "ER",
    rating: 5,
    text: "",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    name: "",
    role: "",
    avatar: "DK",
    rating: 5,
    text: "",
    gradient: "from-purple-500 to-indigo-600",
  },
  {
    name: "",
    role: "",
    avatar: "AP",
    rating: 5,
    text: "",
    gradient: "from-primary to-cyan-400",
  },
  {
    name: "",
    role: "",
    avatar: "JW",
    rating: 5,
    text: "",
    gradient: "from-secondary to-pink-500",
  },
];
