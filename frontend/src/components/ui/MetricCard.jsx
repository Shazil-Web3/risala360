import React from 'react';
import { 
  Play, 
  Clock, 
  Sparkles, 
  Volume2, 
  Zap, 
  Share2, 
  TrendingUp 
} from 'lucide-react';
import Card from './Card';

const metricIconMap = {
  '3-Second Hook Rate': Play,
  'Average Watch Time': Clock,
  'Kinetic Captions': Sparkles,
  'Sound Design & Foley': Volume2,
  'Turnaround Predictability': Zap,
  'Multi-Platform ROI': Share2,
};

export default function MetricCard({ item }) {
  const Icon = metricIconMap[item.metric] || TrendingUp;

  return (
    <Card className="bg-white p-7 sm:p-8 border border-purple-100 hover:border-purple-300 transition-all shadow-xs hover:shadow-md flex flex-col justify-between group rounded-3xl">
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-fuchsia-600 group-hover:text-white transition-all shadow-2xs">
            <Icon className="w-6 h-6" />
          </div>
          <span className="text-xs font-extrabold text-purple-700 bg-purple-50 px-3 py-1 rounded-full uppercase tracking-wider border border-purple-100">
            {item.focus}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-purple-600 transition-colors">
          {item.metric}
        </h3>

        <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">
          {item.description}
        </p>
      </div>
    </Card>
  );
}
