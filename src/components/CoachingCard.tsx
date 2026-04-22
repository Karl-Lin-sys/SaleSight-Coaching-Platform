import { CoachingCard as CoachingCardType } from '@/src/lib/gemini';
import { CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface CoachingCardProps {
  data: CoachingCardType;
}

export function CoachingCard({ data }: CoachingCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-emerald-50/50 rounded-3xl p-8 border border-emerald-100"
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-emerald-900 tracking-tight">Key Strengths</h3>
        </div>
        <ul className="space-y-4">
          {data.strengths.map((str, i) => (
            <li key={i} className="flex items-start space-x-3 text-emerald-800/80 leading-snug">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              <span>{str}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-rose-50/50 rounded-3xl p-8 border border-rose-100"
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-rose-100 rounded-xl text-rose-600">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-rose-900 tracking-tight">Opportunities</h3>
        </div>
        <ul className="space-y-4">
          {data.opportunities.map((opp, i) => (
            <li key={i} className="flex items-start space-x-3 text-rose-800/80 leading-snug">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
              <span>{opp}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
