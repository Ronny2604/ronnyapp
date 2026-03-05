import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="bg-surface-light/30 border-b border-white/5 p-4 animate-pulse">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-4 w-32 bg-white/10 rounded" />
            <div className="h-3 w-12 bg-white/5 rounded" />
          </div>
          
          <div className="flex items-baseline gap-2">
            <div className="h-3 w-16 bg-brand/20 rounded" />
            <div className="h-3 w-20 bg-white/10 rounded" />
            <div className="h-3 w-8 bg-white/5 rounded" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-8 h-8 bg-white/5 rounded" />
          <div className="w-8 h-8 bg-white/5 rounded" />
          <div className="w-16 h-10 bg-white/5 rounded" />
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-3 w-20 bg-brand/10 rounded" />
          <div className="h-3 w-24 bg-white/5 rounded" />
        </div>
        <div className="h-4 w-4 bg-white/5 rounded" />
      </div>
    </div>
  );
};
