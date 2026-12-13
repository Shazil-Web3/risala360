import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, 
  Layout, 
  Server, 
  Cpu, 
  Video, 
  ShieldCheck, 
  ArrowRight, 
  Check 
} from 'lucide-react';
import Card from './Card';
import Badge from './Badge';

const iconMap = {
  Code2,
  Layout,
  Server,
  Cpu,
  Video,
  ShieldCheck,
};

export default function ServiceCard({ service }) {
  const IconComponent = iconMap[service.icon] || Code2;

  return (
    <Card className="flex flex-col h-full bg-white border border-slate-200 p-8 sm:p-9 hover:border-blue-300 transition-all duration-300 shadow-xs hover:shadow-xl hover:shadow-blue-600/5 group rounded-3xl">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-cyan-600 group-hover:text-white transition-all duration-300 shrink-0 shadow-xs">
          <IconComponent className="w-7 h-7 transition-transform group-hover:scale-105" />
        </div>
        <Badge variant="purple" size="md">
          {service.badge}
        </Badge>
      </div>

      {/* Title & Description */}
      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
        {service.title}
      </h3>
      
      <p className="text-base text-slate-600 mt-3 leading-relaxed">
        {service.shortDescription || service.description}
      </p>

      {/* Deliverables List */}
      <div className="mt-8 pt-6 border-t border-slate-100 space-y-3 flex-1">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Architecture Scope &amp; Deliverables:
        </p>
        <ul className="space-y-3">
          {(service.deliverables || service.features || []).slice(0, 3).map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-sm text-slate-700">
              <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <span className="text-xs text-slate-400 block font-medium">Starting from</span>
          <span className="text-lg sm:text-xl font-black text-slate-900">{service.pricingStarting || service.priceFrom}</span>
        </div>
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2.5 rounded-xl transition-colors group/link"
        >
          <span>Explore Spec</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </Card>
  );
}
