"use client";

import { useState } from "react";
import {
  BiCopy,
  BiHighlight,
  BiTag,
  BiNote,
  BiBot,
  BiCheck,
} from "react-icons/bi";

interface TextSelectionToolBarProps {
  onCopy?: () => void;
  onHighlight?: () => void;
  onTag?: () => void;
  onNote?: () => void;
  onAskAI?: () => void;
}

export default function TextSelectionToolBar({
  onCopy,
  onHighlight,
  onTag,
  onNote,
  onAskAI,
}: TextSelectionToolBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    if (onCopy) onCopy();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel rounded-full inline-flex items-center gap-1 p-1 select-none">
      {/* Copy Button - Styled prominently like in image */}
      <button
        onClick={handleCopy}
        className="relative cursor-pointer group flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-all duration-300 text-gray-700 hover:text-primary active:scale-95"
        title="Copy"
      >
        {copied ? (
          <BiCheck size={20} className="text-green-500" />
        ) : (
          <BiCopy size={20} />
        )}
      </button>

      {/* Highlighter Button */}
      <button
        onClick={onHighlight}
       
        className="flex cursor-pointer items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100/50 hover:backdrop-blur-sm hover:shadow-sm transition-all duration-200 text-gray-700 hover:text-primary active:scale-95 border border-transparent hover:border-black/5"
        title="Highlight"
      >
        <BiHighlight size={20} />
      </button>

      {/* Tag Button */}
      <button
        onClick={onTag}
        
        className="flex cursor-pointer items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100/50 hover:backdrop-blur-sm hover:shadow-sm transition-all duration-200 text-gray-700 hover:text-primary active:scale-95 border border-transparent hover:border-black/5"
        title="Tag"
      >
        <BiTag size={20} />
      </button>

      {/* Note Button */}
      <button
        onClick={onNote}
     
        className="flex cursor-pointer items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100/50 hover:backdrop-blur-sm hover:shadow-sm transition-all duration-200 text-gray-700 hover:text-primary active:scale-95 border border-transparent hover:border-black/5"
        title="Add Note"
      >
        <BiNote size={20} />
      </button>

      {/* Divider */}
      <div className="w-px h-5 bg-black/10 mx-1.5" />

      {/* AI Button */}
      <button
        onClick={onAskAI}
       
        className="flex cursor-pointer items-center justify-center w-10 h-10 rounded-full hover:bg-violet-50/80 hover:backdrop-blur-sm hover:shadow-sm transition-all duration-200 text-gray-700 hover:text-violet-600 active:scale-95 group border border-transparent hover:border-violet-200/50"
        title="Ask AI"
      >
        <BiBot size={22} className="group-hover:animate-bounce" />
      </button>
    </div>
  );
}
