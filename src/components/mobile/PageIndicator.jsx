import React from "react";

const PageIndicator = ({ totalPages = 2, currentPage = 0 }) => {
  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      {Array.from({ length: totalPages }).map((_, i) => (
        <div
          key={i}
          className={`rounded-full transition-all duration-300 ${
            i === currentPage
              ? "w-2 h-2 bg-white"
              : "w-1.5 h-1.5 bg-white/40"
          }`}
        />
      ))}
    </div>
  );
};

export default PageIndicator;