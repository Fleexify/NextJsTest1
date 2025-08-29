"use client";

import { useState } from "react";

export default function ServiceTab() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`dropdown inline-block relative z-20 ${isOpen ? "open" : ""}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className="dropdown-toggle inline-flex items-center whitespace-nowrap ml-[14px] px-[14px] py-[6px] text-white text-[14px] font-medium rounded-[15px] border border-dashed border-white transition-colors duration-300 hover:bg-white hover:text-amber-400"
      >
        خدمات ما
        <span
          className={`dropdown-icon ml-[6px] transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          ▼
        </span>
      </button>

      <div  className="dropdown-content absolute right-0 top-full min-w-[240px] bg-white rounded-[8px] shadow-[0_8px_16px_rgba(0,0,0,0.2)] z-30">
        <a href="#">کوتاهی مو</a>
        <a href="#">رنگ و مش</a>
        <a href="#">کراتینه و احیای مو</a>
        <a href="#">میکاپ عروس</a>
        <a href="#">طراحی ناخن</a>
      </div>
    </div>
  );
}
