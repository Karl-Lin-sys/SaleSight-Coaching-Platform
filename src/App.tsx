/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  BarChart3, 
  MessageSquareText, 
  RefreshCw, 
  Quote,
  Activity,
  History
} from 'lucide-react';
import { AudioUpload } from './components/AudioUpload';
import { IntensityChart } from './components/IntensityChart';
import { TranscriptView } from './components/Transcript';
import { CoachingCard } from './components/CoachingCard';
import { analyzeSalesCall, AnalysisResponse } from './lib/gemini';
import { cn } from './lib/utils';

export default function App() {
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeSalesCall(file);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze the audio. Please try again with a different file.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <header className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50 flex items-center justify-between px-8 lg:px-16">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">SaleSight <span className="text-blue-600">AI</span></h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Intelligence Engine</p>
          </div>
        </div>
        
        {analysis && (
          <button 
            onClick={reset}
            className="flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors group"
          >
            <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            <span>New Analysis</span>
          </button>
        )}
      </header>

      <main className="pt-32 pb-20 px-8 lg:px-16 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!analysis ? (
            <motion.div 
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12 py-20"
            >
              <div className="text-center max-w-3xl mx-auto space-y-6">
                <motion.h2 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-5xl lg:text-7xl font-bold tracking-tighter text-slate-900 leading-[0.9]"
                >
                  Turn Your Sales Calls Into <span className="text-blue-600 italic">Playbooks</span>.
                </motion.h2>
                <p className="text-xl text-slate-500 italic font-serif">
                  Pro-grade analysis for winning teams.
                </p>
              </div>
              <AudioUpload onFileSelect={handleFileUpload} isLoading={isLoading} />
              
              {error && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-center font-medium max-w-md mx-auto"
                >
                  {error}
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-10"
            >
              {/* Summary Hero */}
              <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex items-center space-x-2">
                    <Quote className="w-5 h-5 text-blue-600" />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Executive Summary</span>
                  </div>
                  <p className="text-3xl font-semibold text-slate-900 leading-tight">
                    {analysis.summary}
                  </p>
                </div>
                <div className="flex items-center space-x-12 px-8 py-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Average Engagement</p>
                    <p className="text-4xl font-bold text-blue-600">
                      {Math.round(analysis.sentimentGraph.reduce((acc, curr) => acc + curr.engagement, 0) / analysis.sentimentGraph.length)}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Duration</p>
                    <p className="text-4xl font-bold text-slate-800">{analysis.transcript[analysis.transcript.length -1].timestamp}</p>
                  </div>
                </div>
              </div>

              {/* Main content grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                {/* Left Column: Transcript */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                        <MessageSquareText className="w-5 h-5" />
                      </div>
                      <h2 className="text-2xl font-bold tracking-tight text-slate-900">Transcript</h2>
                    </div>
                  </div>
                  <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm min-h-[600px]">
                    <TranscriptView entries={analysis.transcript} />
                  </div>
                </div>

                {/* Right Column: Analytics & Coaching */}
                <div className="lg:col-span-5 space-y-10">
                  {/* Engagement Graph Card */}
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-slate-100 rounded-xl text-slate-600">
                        <BarChart3 className="w-5 h-5" />
                      </div>
                      <h2 className="text-2xl font-bold tracking-tight text-slate-900">Engagement Over Time</h2>
                    </div>
                    <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm">
                      <IntensityChart data={analysis.sentimentGraph} />
                    </div>
                  </div>

                  {/* Quick Stats Card */}
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-slate-100 rounded-xl text-slate-600">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <h2 className="text-2xl font-bold tracking-tight text-slate-900">Coaching Card</h2>
                    </div>
                    <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm">
                      <CoachingCard data={analysis.coachingCard} />
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 border-t border-slate-100 text-center">
        <p className="text-sm text-slate-400">© 2026 SaleSight AI Intelligence. Engineered by DeepMind.</p>
      </footer>
    </div>
  );
}

