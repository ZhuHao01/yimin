import React from 'react';
import { universities } from '../data';
import { HeartPulse, Baby, Users, ShieldCheck, MapPin, GraduationCap } from 'lucide-react';

export default function GoldenMajors() {
  // Find golden programs across universities
  const goldenPrograms = universities.flatMap(uni => 
    uni.programs
      .filter(p => p.isGolden)
      .map(p => ({ uni, prog: p }))
  );

  const nursing = goldenPrograms.filter(p => p.prog.name.toLowerCase().includes('nursing'));
  const teaching = goldenPrograms.filter(p => p.prog.name.toLowerCase().includes('teaching') || p.prog.name.toLowerCase().includes('education'));
  const socialWork = goldenPrograms.filter(p => p.prog.name.toLowerCase().includes('social work'));

  const categories = [
    {
      title: '护理 (Nursing)',
      icon: <HeartPulse className="w-6 h-6 text-rose-500" />,
      color: 'bg-rose-50 border-rose-100',
      textColor: 'text-rose-700',
      desc: '配额极多，分数底线极低 (65分即大概率获邀)。毕业后需考取雅思4个7或OET 4个B完成职业评估。',
      programs: nursing
    },
    {
      title: '幼教 (Early Childhood)',
      icon: <Baby className="w-6 h-6 text-amber-500" />,
      color: 'bg-amber-50 border-amber-100',
      textColor: 'text-amber-700',
      desc: '极度紧缺职业，州担保和189都非常青睐。职业评估需雅思7788，但若在澳洲读满4年本科可豁免语言。',
      programs: teaching
    },
    {
      title: '社工 (Social Work)',
      icon: <Users className="w-6 h-6 text-teal-500" />,
      color: 'bg-teal-50 border-teal-100',
      textColor: 'text-teal-700',
      desc: '文科生移民首选，无背景要求(部分学校)。职业评估需雅思4个7(A类)，部分学校接受拼分。',
      programs: socialWork
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-200 to-rose-200 opacity-20 rounded-bl-full -z-10"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center text-white shadow-sm">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">移民“三宝”专业推荐</h3>
          <p className="text-sm text-slate-500">分数线最低、获邀最稳的黄金移民专业，包含高性价比院校</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <div key={idx} className={`rounded-2xl border ${cat.color} p-5 flex flex-col`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-white p-2 rounded-xl shadow-sm">
                {cat.icon}
              </div>
              <h4 className={`font-bold ${cat.textColor}`}>{cat.title}</h4>
            </div>
            <p className="text-xs text-slate-600 mb-5 leading-relaxed">
              {cat.desc}
            </p>
            
            <div className="mt-auto space-y-3">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">推荐院校 (含偏远地区)</div>
              {cat.programs.slice(0, 4).map((item, i) => (
                <div key={i} className="bg-white/60 p-3 rounded-xl border border-white/40 text-sm">
                  <div className="font-semibold text-slate-800 flex items-start justify-between gap-2">
                    <span className="truncate">{item.uni.name}</span>
                    {item.uni.isRegional && <span className="shrink-0 text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium">偏远</span>}
                  </div>
                  <div className="text-xs text-slate-500 mt-1 flex items-center gap-1 truncate">
                    <GraduationCap className="w-3 h-3 shrink-0" />
                    <span className="truncate">{item.prog.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
