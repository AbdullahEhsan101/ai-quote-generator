'use client';

import { useState } from 'react';
import { Loader2, Quote, Sparkles, Wand2, RefreshCw } from 'lucide-react';

export default function Home() {
  const [quote, setQuote] = useState('');
  const [tone, setTone] = useState('Motivational');
  const [loading, setLoading] = useState(false);

  const generateQuote = async () => {
    setLoading(true);
    setQuote('');
    try {
      const response = await fetch('/api/generateQuote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tone }),
      });
      const data = await response.json();
      if (data.quote) {
        setQuote(data.quote);
      } else {
        setQuote(data.error || 'Oops! Something went wrong. Please check your API key.');
      }
    } catch (error) {
      console.error('Error:', error);
      setQuote('Error connecting to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-indigo-600/10 rounded-full blur-[100px] animate-float"></div>

      <div className="relative z-10 w-full max-w-2xl px-6">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-blue-400/80">AI Powered Wisdom</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-linear-to-b from-white to-white/40 tracking-tight">
            AI Quote Generator
          </h1>
         
        </div>

        <div className="glass-panel rounded-[2.5rem] p-8 md:p-12 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border border-white/5 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="space-y-3">
              <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500 ml-1">
                Select Tone
              </label>
              <div className="relative group">
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full h-14 glass-input rounded-2xl px-5 text-white focus:outline-none appearance-none cursor-pointer group-hover:bg-white/10"
                  disabled={loading}
                >
                  <option value="Motivational" className="bg-[#111]">Motivational</option>
                  <option value="Funny" className="bg-[#111]">Funny</option>
                  <option value="Inspirational" className="bg-[#111]">Inspirational</option>
                  <option value="Philosophical" className="bg-[#111]">Philosophical</option>
                  <option value="Sarcastic" className="bg-[#111]">Sarcastic</option>
                  <option value="Minimalist" className="bg-[#111]">Minimalist</option>
                </select>
                <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-white/30 group-hover:text-white/60 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex items-end">
              <button
                onClick={generateQuote}
                disabled={loading}
                className="w-full h-14 group relative overflow-hidden rounded-2xl bg-white text-black font-bold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-3 shadow-[0_20px_40px_-10px_rgba(255,255,255,0.2)]"
              >
                <div className="absolute inset-0 bg-linear-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                {loading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <Wand2 className="w-5 h-5" />
                )}
                <span>{loading ? 'Generating...' : 'Generate Quote'}</span>
              </button>
            </div>
          </div>

          <div className="relative min-h-[240px] rounded-3xl bg-black/40 border border-white/5 p-10 flex flex-col items-center justify-center group/quote overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>

            {loading ? (
              <div className="space-y-6 text-center animate-pulse">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full border-t-2 border-blue-500 animate-spin"></div>
                </div>
                <p className="text-blue-400/60 font-medium tracking-widest text-xs uppercase">Synthesizing Wisdom</p>
              </div>
            ) : quote ? (
              <div className="relative z-10 animate-in fade-in duration-700 slide-in-from-bottom-4">
                <Quote className="absolute -top-6 -left-8 w-14 h-14 text-white/5" />
                <p className="text-2xl md:text-3xl font-medium text-white text-center leading-[1.6] italic">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="mt-8 flex justify-center opacity-40">
                  <div className="h-px w-12 bg-linear-to-r from-transparent via-white to-transparent"></div>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4 opacity-30 hover:opacity-50 transition-opacity duration-500">
                <Sparkles className="w-12 h-12 text-white mx-auto" />
                <p className="text-lg font-light italic text-white">Your moment of clarity is one click away.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center text-[10px] text-gray-600 uppercase tracking-[0.3em] font-medium">
          Driven by Advanced GPT Models &bull; Precision Crafted AI
        </div>
      </div>
    </div>
  );
}
