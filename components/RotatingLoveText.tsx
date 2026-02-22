"use client";

import { useEffect, useState } from "react";

const lovers = ["teachers", "students", "researchers", "professionals"];

export default function RotatingLoveText() {
  const [currentLover, setCurrentLover] = useState(lovers[0]);
  const [isChange, setIsChange] = useState(false);

  useEffect(() => {
    let index = 0;
    const intervalId = setInterval(() => {
      setIsChange(true);

      setTimeout(() => {
        index = (index + 1) % lovers.length;
        setCurrentLover(lovers[index]);
        setIsChange(false);
      }, 500); // Faster match for transition
    }, 3000); // Transitions every 3 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <span className="relative inline-block min-w-[200px] text-left">
      <span
        className={`gradient-text-primary inline-block transition-all duration-500 ease-in-out ${
          isChange
            ? "-translate-y-4 opacity-0 blur-md"
            : "translate-y-0 opacity-100 blur-0"
        }`}
      >
        {currentLover}
      </span>
    </span>
  );
}
