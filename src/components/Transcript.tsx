import { TranscriptEntry } from '@/src/lib/gemini';
import { cn } from '@/src/lib/utils';
import { Smile, Frown, Minus } from 'lucide-react';

interface TranscriptViewProps {
  entries: TranscriptEntry[];
}

export function TranscriptView({ entries }: TranscriptViewProps) {
  return (
    <div className="flex flex-col space-y-6 max-h-[500px] overflow-y-auto pr-4 scroll-smooth">
      {entries.map((entry, idx) => (
        <div key={idx} className={cn(
          "flex flex-col space-y-2 max-w-[85%]",
          entry.speaker.toLowerCase().includes('sales') ? "self-start" : "self-end items-end"
        )}>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {entry.speaker}
            </span>
            <span className="text-[10px] text-slate-300 font-mono">
              {entry.timestamp}
            </span>
            <SentimentBadge sentiment={entry.sentiment} />
          </div>
          <div className={cn(
            "p-5 rounded-2xl text-[15px] leading-relaxed",
            entry.speaker.toLowerCase().includes('sales') 
              ? "bg-slate-100 text-slate-800 rounded-tl-none border-l-4 border-blue-500" 
              : "bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-100"
          )}>
            {entry.text}
          </div>
        </div>
      ))}
    </div>
  );
}

function SentimentBadge({ sentiment }: { sentiment: TranscriptEntry['sentiment'] }) {
  const config = {
    positive: { icon: Smile, color: "text-emerald-500", bg: "bg-emerald-50" },
    negative: { icon: Frown, color: "text-rose-500", bg: "bg-rose-50" },
    neutral: { icon: Minus, color: "text-slate-400", bg: "bg-slate-50" }
  };

  const { icon: Icon, color, bg } = config[sentiment];

  return (
    <div className={cn("p-1 rounded-full", bg)}>
      <Icon className={cn("w-3 h-3", color)} />
    </div>
  );
}
