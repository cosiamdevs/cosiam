"use client";
import React from "react";

const ScrollToTop = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 left-8 w-12 h-12 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-[90] scroll-to-top"
      aria-label="Scroll to top"
    >
      <span className="material-icons-round">expand_less</span>
    </button>
  );
};

export default ScrollToTop;
