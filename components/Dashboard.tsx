import React from 'react';
import { ReportAnalysis } from '../types';
import { ChartsSection } from './ChartsSection';
import { 
  TrendingUp, TrendingDown, Minus, AlertTriangle, Lightbulb, Target, 
  ShieldCheck, ShieldAlert, BadgeCheck, Banknote, Briefcase, Landmark, Info
} from 'lucide-react';

interface DashboardProps {
  data: ReportAnalysis;
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in space-y-8">
      
      {/* 1. Header & Bottom Line */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-slate-900">{data.companyName}</h1>
        <p className="text-slate-500 text-lg">Annual Report Analysis • FY {data.fiscalYear}</p>
        
        {/* Bottom Line Box */}
        <div className="max-w-4xl mx-auto mt-6 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="p-3 bg-white/20 rounded-full shrink-0">
               <Info className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
               <h3 className="text-lg font-bold mb-1 opacity-90">The Bottom Line</h3>
               <p className="text-white/90 leading-relaxed text-lg">{data.bottomLine}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Honesty & Confidence Badge */}
      <div className="flex justify-center">
        <div className={`inline-flex items-center gap-4 px-6 py-3 rounded-full border shadow-sm ${
           data.honestyBadge.score >= 7 ? 'bg-emerald-50 border-emerald-200' : 
           data.honestyBadge.score >= 4 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'
        }`}>
           {data.honestyBadge.score >= 7 ? <ShieldCheck className="w-6 h-6 text-emerald-600"/> : 
            data.honestyBadge.score >= 4 ? <ShieldAlert className="w-6 h-6 text-amber-600"/> : 
            <AlertTriangle className="w-6 h-6 text-red-600"/>}
           
           <div>
              <div className="flex items-center gap-2">
                 <span className="font-bold text-slate-800">Honesty Score: {data.honestyBadge.score}/10</span>
                 <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                    data.honestyBadge.score >= 7 ? 'bg-emerald-200 text-emerald-800' : 'bg-amber-200 text-amber-800'
                 }`}>{data.honestyBadge.label}</span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">{data.honestyBadge.explanation}</p>
           </div>
        </div>
      </div>

      {/* 3. Cash Reality Check (Crucial) */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
         <div className="bg-slate-50 border-b border-slate-100 p-4 flex items-center gap-2">
            <Banknote className="w-5 h-5 text-slate-600" />
            <h2 className="font-bold text-slate-800">Cash Reality Check</h2>
         </div>
         <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
               <p className="text-sm font-medium text-slate-500 uppercase">Cash Status</p>
               <p className="text-lg font-semibold text-slate-900">{data.cashReality.status}</p>
            </div>
            <div className="space-y-1">
               <p className="text-sm font-medium text-slate-500 uppercase">Source of Cash</p>
               <p className="text-lg font-semibold text-slate-900">{data.cashReality.source}</p>
            </div>
            <div className="space-y-1">
               <p className="text-sm font-medium text-slate-500 uppercase">Fragility</p>
               <p className={`text-lg font-semibold ${data.cashReality.sturdiness.toLowerCase().includes('fragile') ? 'text-red-600' : 'text-emerald-600'}`}>
                 {data.cashReality.sturdiness}
               </p>
            </div>
         </div>
      </div>

      {/* 4. Good News vs Warning Signs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6">
            <h3 className="flex items-center gap-2 font-bold text-emerald-800 mb-4">
               <TrendingUp className="w-5 h-5" /> Good News
            </h3>
            <ul className="space-y-3">
               {data.sideBySide.goodNews.map((item, idx) => (
                 <li key={idx} className="flex gap-3 text-emerald-900/80 text-sm">
                    <span className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500"/>
                    {item}
                 </li>
               ))}
            </ul>
         </div>
         <div className="bg-red-50/50 border border-red-100 rounded-2xl p-6">
            <h3 className="flex items-center gap-2 font-bold text-red-800 mb-4">
               <AlertTriangle className="w-5 h-5" /> Warning Signs
            </h3>
            <ul className="space-y-3">
               {data.sideBySide.warningSigns.map((item, idx) => (
                 <li key={idx} className="flex gap-3 text-red-900/80 text-sm">
                    <span className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full bg-red-500"/>
                    {item}
                 </li>
               ))}
            </ul>
         </div>
      </div>

      {/* 5. Stakeholder Analysis (Traders & Lenders) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Trader's Corner */}
         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
               <Briefcase className="w-5 h-5 text-blue-600" />
               <h3 className="font-bold text-slate-800">For Traders</h3>
            </div>
            
            <div className="mb-6">
               <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Key Ratios</h4>
               <div className="grid grid-cols-2 gap-3">
                  {data.traderAnalysis.ratios.map((ratio, idx) => (
                     <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <div className="flex justify-between items-start mb-1">
                           <span className="text-sm font-semibold text-slate-700">{ratio.name}</span>
                           <span className="text-xs text-slate-400">{ratio.interpretation}</span>
                        </div>
                        <div className="text-lg font-bold text-blue-600">{ratio.value}</div>
                     </div>
                  ))}
               </div>
            </div>
            
            <div>
               <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Strategic Decisions</h4>
               <ul className="space-y-2">
                  {data.traderAnalysis.keyDecisions.map((d, i) => (
                     <li key={i} className="text-sm text-slate-600 flex gap-2">
                        <span className="text-blue-400">•</span> {d}
                     </li>
                  ))}
               </ul>
            </div>
         </div>

         {/* Lender & Public View */}
         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
               <Landmark className="w-5 h-5 text-indigo-600" />
               <h3 className="font-bold text-slate-800">For Lenders & Public</h3>
            </div>
            
            <ul className="space-y-4">
               {data.lenderAnalysis.insights.map((insight, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-600 text-sm bg-indigo-50/50 p-3 rounded-lg">
                     <BadgeCheck className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                     {insight}
                  </li>
               ))}
            </ul>
         </div>
      </div>

      {/* 6. Management's Bets */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
         <h3 className="font-bold text-slate-800 mb-6">Management's Bets (Translated)</h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
               <p className="text-sm font-bold text-emerald-600 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4"/> Investing In
               </p>
               <ul className="space-y-2">
                  {data.managementBets.investingIn.map((item, i) => (
                     <li key={i} className="text-sm text-slate-600 border-l-2 border-emerald-100 pl-3">{item}</li>
                  ))}
               </ul>
            </div>
            <div>
               <p className="text-sm font-bold text-amber-600 mb-3 flex items-center gap-2">
                  <Minus className="w-4 h-4"/> Cutting Back
               </p>
               <ul className="space-y-2">
                  {data.managementBets.cuttingBack.map((item, i) => (
                     <li key={i} className="text-sm text-slate-600 border-l-2 border-amber-100 pl-3">{item}</li>
                  ))}
               </ul>
            </div>
            <div>
               <p className="text-sm font-bold text-slate-600 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4"/> Admitted Risks
               </p>
               <ul className="space-y-2">
                  {data.managementBets.admittedRisks.map((item, i) => (
                     <li key={i} className="text-sm text-slate-600 border-l-2 border-slate-100 pl-3">{item}</li>
                  ))}
               </ul>
            </div>
         </div>
      </div>

      {/* 7. Surprises */}
      <div className="bg-indigo-900 rounded-2xl p-6 text-indigo-100 relative overflow-hidden">
         <div className="relative z-10">
            <h3 className="font-bold text-white mb-2 flex items-center gap-2">
               <Lightbulb className="w-5 h-5 text-yellow-400" /> What Surprised Us
            </h3>
            <p className="leading-relaxed opacity-90">{data.surprises}</p>
         </div>
         <div className="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
      </div>

      {/* 8. Standard Charts */}
      <ChartsSection data={data.charts} />

      {/* 9. Key Metrics & Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.keyMetrics.map((metric, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">{metric.label}</p>
            <div className="flex items-end justify-between mb-2">
              <h4 className="text-xl font-bold text-slate-900">{metric.value}</h4>
              {metric.trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-500 mb-1" />}
              {metric.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500 mb-1" />}
              {metric.trend === 'neutral' && <Minus className="w-4 h-4 text-slate-400 mb-1" />}
            </div>
            <p className="text-xs text-slate-500 leading-tight">{metric.description}</p>
          </div>
        ))}
      </div>
      
      {/* 10. Glossary */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
         <h3 className="font-bold text-slate-800 mb-4">Plain-English Glossary</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.glossary.map((item, idx) => (
               <div key={idx}>
                  <span className="font-semibold text-slate-700 text-sm block">{item.term}</span>
                  <span className="text-slate-500 text-xs">{item.definition}</span>
               </div>
            ))}
         </div>
      </div>

    </div>
  );
};
