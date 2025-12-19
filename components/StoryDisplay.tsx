
import React from 'react';
import { StoryResult } from '../types';

interface StoryDisplayProps {
  story: StoryResult;
  onRegenerate: () => void;
  onNewStory: () => void;
}

const StoryDisplay: React.FC<StoryDisplayProps> = ({ story, onRegenerate, onNewStory }) => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-slate-800/80 backdrop-blur-md border border-slate-700 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden mb-8">
        {/* Decorative corner element */}
        <div className="absolute top-0 right-0 p-8 text-slate-700 opacity-20 pointer-events-none">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="currentColor">
             <path d="M0,0 L120,0 L120,120 C120,120 120,0 0,0 Z" />
          </svg>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-indigo-300 mb-8 serif-text leading-tight text-center">
          {story.title}
        </h2>

        <div className="serif-text text-lg md:text-xl text-slate-300 leading-relaxed space-y-6">
          {story.content.split('\n').filter(p => p.trim()).map((paragraph, idx) => (
            <p key={idx} className="indent-8 text-justify">
              {paragraph.trim()}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pb-12">
        <button
          onClick={onRegenerate}
          className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
          Tell a Different Version
        </button>
        <button
          onClick={onNewStory}
          className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-full transition-all"
        >
          Start New Story
        </button>
      </div>
    </div>
  );
};

export default StoryDisplay;
