"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IoChevronDown, IoHelpCircle } from "react-icons/io5";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "What types of documents does Vollio support?",
    answer:
      "Vollio supports PDFs, Word documents (.docx), text files, and we're adding more formats regularly. You can also import directly from Google Classroom, Google Drive, and Dropbox.",
  },
  {
    question: "How accurate is the AI explanation feature?",
    answer:
      "Our AI is powered by state-of-the-art language models and provides highly accurate, contextual explanations. It reads your entire document to provide context-aware answers, making explanations relevant to your specific material.",
  },
  {
    question: "Can I use Vollio offline?",
    answer:
      "Currently, AI features require an internet connection. However, you can access your saved highlights, notes, and flashcards offline. We're working on enhanced offline capabilities for future updates.",
  },
  {
    question: "How does the flashcard generation work?",
    answer:
      "Our AI analyzes your document and automatically identifies key concepts, definitions, and important facts. It then generates high-quality question-answer pairs that you can review using spaced repetition for optimal retention.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use enterprise-grade encryption for all data in transit and at rest. Your documents are stored securely, and we never share your content with third parties. You can also delete your data at any time.",
  },
  {
    question: "Can I share notes with classmates?",
    answer:
      "Yes! With the Team plan, you can create shared document libraries, collaborate on notes in real-time, and run group study sessions. Individual users can also export and share their notes as needed.",
  },
  {
    question: "What's the difference between Free and Pro?",
    answer:
      "Free includes 5 document uploads with basic AI features. Pro unlocks unlimited documents, advanced AI explanations, unlimited flashcards/quizzes, Google Classroom integration, and study analytics.",
  },
  {
    question: "How do I cancel my subscription?",
    answer:
      "You can cancel anytime from your account settings. Your Pro features will remain active until the end of your billing period. No questions asked, no hidden fees.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const faqsRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // FAQs animation
      gsap.fromTo(
        ".faq-item",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: faqsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-transparent" />
      <div className="absolute inset-0 grid-pattern opacity-100 mix-blend-soft-light" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="section-header">
          <span className="section-label">
            <IoHelpCircle size={16} />
            FAQ
          </span>
          <h2 className="section-title">
            Frequently asked{" "}
            <span className="gradient-text-primary">questions</span>
          </h2>
          <p className="section-subtitle">
            Everything you need to know about Vollio. Can&apos;t find an answer?
            Contact our support team.
          </p>
        </div>

        {/* FAQ List */}
        <div ref={faqsRef} className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === index
                  ? "bg-white border-primary shadow-lg"
                  : "bg-white/60 border-gray-200 hover:bg-white hover:border-gray-300"
              }`}
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span
                  className={`font-bold text-lg transition-colors ${
                    openIndex === index ? "text-primary" : "text-gray-800"
                  }`}
                >
                  {faq.question}
                </span>
                <IoChevronDown
                  size={20}
                  className={`shrink-0 ml-4 transition-transform duration-300 ${
                    openIndex === index
                      ? "rotate-180 text-primary"
                      : "text-gray-400"
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-gray-600 leading-relaxed font-medium">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
