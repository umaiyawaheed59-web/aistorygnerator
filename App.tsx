
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import StoryForm from './components/StoryForm';
import StoryDisplay from './components/StoryDisplay';
import { AppState, StoryInput, StoryResult } from './types';
import { generateStory } from './geminiService';
import { GENRES, THEMES, SETTINGS, RANDOM_NAMES } from './constants';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.INPUT);
  const [currentInput, setCurrentInput] = useState<StoryInput | null>(null);
  const [story, setStory] = useState<StoryResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (input: StoryInput) => {
    setState(AppState.LOADING);
    setError(null);
    setCurrentInput(input);
    try {
      const result = await generateStory(input);
      setStory(result);
      setState(AppState.STORY);
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
      setState(AppState.ERROR);
    }
  }, []);

  const handleSurpriseMe = () => {
    const randomInput: StoryInput = {
      characterName: RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)],
      setting: SETTINGS[Math.floor(Math.random() * SETTINGS.length)],
      genre: GENRES[Math.floor(Math.random() * GENRES.length)],
      theme: THEMES[Math.floor(Math.random() * THEMES.length)],
    };
    handleGenerate(randomInput);
  };

  const handleRegenerate = () => {
    if (currentInput) {
      handleGenerate(currentInput);
    }
  };

  const resetToInput = () => {
    setState(AppState.INPUT);
    setStory(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      <Header />

      <main className="container mx-auto px-4">
        {state === AppState.INPUT && (
          <StoryForm onSubmit={handleGenerate} onSurpriseMe={handleSurpriseMe} />
        )}

        {state === AppState.LOADING && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="w-20 h-20 border-t-4 border-indigo-500 border-solid rounded-full animate-spin mb-6"></div>
            <p className="text-2xl text-slate-300 font-medium">Mixing ink and imagination...</p>
            <p className="text-slate-500 mt-2 italic text-center max-w-sm">
              One moment while we pull stars from the sky to light your narrative.
            </p>
          </div>
        )}

        {state === AppState.STORY && story && (
          <StoryDisplay 
            story={story} 
            onRegenerate={handleRegenerate} 
            onNewStory={resetToInput} 
          />
        )}

        {state === AppState.ERROR && (
          <div className="max-w-md mx-auto bg-red-900/20 border border-red-500/50 p-8 rounded-2xl text-center">
            <div className="text-4xl mb-4">🔮</div>
            <h2 className="text-xl font-bold text-red-200 mb-2">The Crystal Ball is Cloudy</h2>
            <p className="text-red-300/80 mb-6">{error}</p>
            <button
              onClick={resetToInput}
              className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors font-medium"
            >
              Try Again
            </button>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 py-4 bg-slate-950/80 backdrop-blur-md border-t border-slate-800/50 text-center text-slate-500 text-sm">
        Crafted with Gemini ✨
      </footer>
    </div>
  );
};

export default App;
