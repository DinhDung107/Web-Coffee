"use client";

import React from "react";

export const CoffeeLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative w-16 h-20 mb-4">
        {/* Phin Coffee Body */}
        <div className="absolute top-0 w-16 h-12 border-4 border-saigon-dark rounded-b-xl border-t-0 flex justify-center">
          <div className="absolute top-0 w-20 h-1 bg-saigon-dark -translate-y-1 rounded-full"></div>
        </div>
        
        {/* Coffee Drop Animation */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-2 h-2 bg-saigon-dark rounded-full animate-bounce [animation-duration:1.5s]" style={{ animationTimingFunction: 'cubic-bezier(0.28, 0.84, 0.42, 1)' }}></div>
        
        {/* Glass Base */}
        <div className="absolute bottom-0 w-12 h-6 border-4 border-gray-300 rounded-b-lg left-1/2 -translate-x-1/2 border-t-0 overflow-hidden">
           <div className="absolute bottom-0 w-full bg-saigon-dark animate-pulse h-4"></div>
        </div>
      </div>
      <p className="text-saigon-dark font-hand font-bold text-lg animate-pulse">Sài Gòn đang pha...</p>
    </div>
  );
};