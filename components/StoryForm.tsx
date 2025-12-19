
import React, { useState } from 'react';
import { StoryInput } from '../types';
import { GENRES, THEMES, SETTINGS, RANDOM_NAMES } from '../constants';

interface StoryFormProps {
  onSubmit: (input: StoryInput) => void;
  onSurpriseMe: () => void;
}

const StoryForm: React.FC<StoryFormProps> = ({ onSubmit, onSurpriseMe }) => {
  const [formData, setFormData] = useState<StoryInput>({
    characterName: '',
    setting: '',
    genre: '',
    theme: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = formData.characterName && formData.setting && formData.genre && formData.theme;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onSubmit(formData);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-3xl shadow-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Character Name</label>
          <input
            type="text"
            name="characterName"
            value={formData.characterName}
            onChange={handleChange}
            placeholder="e.g. Captain Sparkles"
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-white"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Setting</label>
          <select
            name="setting"
            value={formData.setting}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-white"
            required
          >
            <option value="" disabled>Choose a setting...</option>
            {SETTINGS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Genre</label>
            <select
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-white"
              required
            >
              <option value="" disabled>Genre...</option>
              {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Theme</label>
            <select
              name="theme"
              value={formData.theme}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-white"
              required
            >
              <option value="" disabled>Theme...</option>
              {THEMES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
          >
            Weave My Story
          </button>
          
          <button
            type="button"
            onClick={onSurpriseMe}
            className="w-full py-3 px-6 bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>✨</span> Surprise Me
          </button>
        </div>
      </form>
    </div>
  );
};

export default StoryForm;
