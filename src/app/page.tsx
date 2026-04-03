'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function ActivewearCapsulePage() {
  const [formData, setFormData] = useState({
    primaryActivities: '',
    fitnessLevel: '',
    bodyType: '',
    stylePreference: '',
    budget: '',
    climate: '',
  });
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');

    const prompt = `You are a professional athletic wear stylist and fitness wardrobe consultant. Generate a comprehensive AI Activewear & Athleisure Capsule Wardrobe Plan based on:

- Primary Activities: ${formData.primaryActivities}
- Fitness Level: ${formData.fitnessLevel}
- Body Type: ${formData.bodyType}
- Style Preference: ${formData.stylePreference}
- Budget Range: ${formData.budget}
- Climate / Region: ${formData.climate}

Generate a detailed, markdown-formatted report including:
1. Capsule Activewear Essentials (12-15 key pieces by category)
2. Activity-Specific Outfit Formulas
3. Athleisure-to-Street Style Transition Guide
4. Fabric & Material Guide for Performance
5. Color-Coordinated Capsule Palette
6. Footwear Recommendations by Activity
7. Care & Longevity Tips for Activewear
8. Budget Allocation Breakdown
9. Brands to Shop by Tier (Budget / Mid-Range / Premium)

Use markdown formatting including headers, bullet points, tables, and styled sections. Be specific, practical, and motivating.`;

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setOutput(data.result || 'No response generated.');
    } catch {
      setOutput('Error generating activewear plan. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-emerald-400 text-sm font-medium">✨ AI-Powered</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">AI Activewear & Athleisure Capsule</h1>
          <p className="text-slate-400 text-lg">Curate a high-performance wardrobe for workouts and beyond</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <h2 className="text-xl font-semibold mb-6 text-emerald-300">Your Active Lifestyle Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Primary Activities</label>
                <input type="text" name="primaryActivities" value={formData.primaryActivities} onChange={handleChange} placeholder="e.g., Running, Yoga, Weightlifting, Hiking, Cycling" required className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Fitness Level</label>
                <select name="fitnessLevel" value={formData.fitnessLevel} onChange={handleChange} required className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                  <option value="">Select...</option>
                  <option>Beginner (1-2 workouts/week)</option>
                  <option>Intermediate (3-4 workouts/week)</option>
                  <option>Advanced (5-6 workouts/week)</option>
                  <option>Elite / Athlete (Daily + specialty training)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Body Type</label>
                <select name="bodyType" value={formData.bodyType} onChange={handleChange} required className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                  <option value="">Select...</option>
                  <option>Hourglass</option>
                  <option>Pear / Triangle</option>
                  <option>Apple / Round</option>
                  <option>Rectangle / Straight</option>
                  <option>Inverted Triangle</option>
                  <option>Petite</option>
                  <option>Tall</option>
                  <option>Plus Size</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Style Preference</label>
                <select name="stylePreference" value={formData.stylePreference} onChange={handleChange} required className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                  <option value="">Select...</option>
                  <option>Sleek / Minimalist</option>
                  <option>Bold Color-Blocked</option>
                  <option>Retro / 90s Vibes</option>
                  <option>Nature-Inspired / Earth Tones</option>
                  <option>High-Contrast / Dark Aesthetic</option>
                  <option>Soft / Pastel</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Budget Range</label>
                <select name="budget" value={formData.budget} onChange={handleChange} required className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                  <option value="">Select...</option>
                  <option>Budget ($200–$500)</option>
                  <option>Mid-Range ($500–$1,200)</option>
                  <option>Premium ($1,200–$3,000)</option>
                  <option>Luxury ($3,000+)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Climate / Region</label>
                <select name="climate" value={formData.climate} onChange={handleChange} required className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none">
                  <option value="">Select...</option>
                  <option>Cold / Winter</option>
                  <option>Temperate / All Seasons</option>
                  <option>Hot / Summer</option>
                  <option>Humid / Tropical</option>
                  <option>Desert / Dry Heat</option>
                </select>
              </div>

              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-400 hover:to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-2">
                {loading ? 'Generating Capsule...' : '✨ Generate My Activewear Capsule'}
              </button>
            </form>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <h2 className="text-xl font-semibold mb-4 text-emerald-300">Your Activewear Report</h2>
            <div className="prose prose-invert prose-emerald max-w-none h-[600px] overflow-y-auto">
              {loading && (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                  <div className="animate-spin w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full mb-3"></div>
                  <p>Building your activewear capsule...</p>
                </div>
              )}
              {!loading && !output && (
                <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                  <span className="text-4xl mb-3">🏃‍♀️</span>
                  <p className="text-center">Fill out the form and click<br />&ldquo;Generate My Activewear Capsule&rdquo;<br />to get your personalized report.</p>
                </div>
              )}
              {!loading && output && (
                <div className="bg-slate-800/50 rounded-xl p-4 text-sm leading-relaxed">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
