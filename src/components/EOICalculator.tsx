import React, { useState, useEffect, useMemo } from 'react';
import { StudentProfile } from '../types';
import { occupations } from '../data';
import { Calculator, Info, Target } from 'lucide-react';

interface Props {
  profile: StudentProfile;
}

export default function EOICalculator({ profile }: Props) {
  // Scenario state
  const [scenario, setScenario] = useState({
    ausStudyYears: 2,
    isRegional: true, // Default to true for example (e.g. Adelaide)
    isSpecialist: false, // STEM Master by research or PhD
    credentialledCommunityLanguage: false, // NAATI
    professionalYear: false, // PY
    stateNomination: '190' as 'None' | '190' | '491',
  });

  const [points, setPoints] = useState({
    age: 0,
    english: 0,
    ausStudy: 0,
    degree: 0,
    regional: 0,
    specialist: 0,
    partner: 0,
    naati: 0,
    py: 0,
    state: 0,
    total: 0
  });

  // Fuzzy match occupation based on intended major
  const matchedOccupation = useMemo(() => {
    const major = (profile.intendedMajor || '').toLowerCase();
    if (!major) return occupations[occupations.length - 1]; // Default to 'Other'

    for (const occ of occupations) {
      if (occ.keywords.some(kw => major.includes(kw))) {
        return occ;
      }
    }
    return occupations[occupations.length - 1]; // Default to 'Other'
  }, [profile.intendedMajor]);

  useEffect(() => {
    let p = { ...points, total: 0 };

    // Age
    if (profile.age >= 18 && profile.age <= 24) p.age = 25;
    else if (profile.age >= 25 && profile.age <= 32) p.age = 30;
    else if (profile.age >= 33 && profile.age <= 39) p.age = 25;
    else if (profile.age >= 40 && profile.age <= 44) p.age = 15;
    else p.age = 0;

    // English (Assuming IELTS equivalent for simplicity)
    let engEquivalent = 0;
    if (profile.englishTest === 'IELTS') {
      engEquivalent = profile.englishScore;
    } else {
      if (profile.englishScore >= 79) engEquivalent = 8;
      else if (profile.englishScore >= 65) engEquivalent = 7;
      else if (profile.englishScore >= 50) engEquivalent = 6;
    }

    if (engEquivalent >= 8) p.english = 20;
    else if (engEquivalent >= 7) p.english = 10;
    else p.english = 0;

    // Degree
    if (profile.intendedLevel === 'PhD') p.degree = 20;
    else if (profile.intendedLevel === 'Bachelor' || profile.intendedLevel === 'Master') p.degree = 15;
    else if (profile.intendedLevel === 'Diploma') p.degree = 10;
    else p.degree = 0;

    // Aus Study
    p.ausStudy = scenario.ausStudyYears >= 2 ? 5 : 0;

    // Regional
    p.regional = scenario.isRegional && scenario.ausStudyYears >= 2 ? 5 : 0;

    // Specialist
    p.specialist = scenario.isSpecialist ? 10 : 0;

    // Partner
    if (profile.maritalStatus === 'Single') p.partner = 10;
    else if (profile.maritalStatus === 'Married (Partner has Competent English & Skills)') p.partner = 10;
    else if (profile.maritalStatus === 'Married (Partner has Competent English only)') p.partner = 5;
    else p.partner = 0;

    // NAATI & PY
    p.naati = scenario.credentialledCommunityLanguage ? 5 : 0;
    p.py = scenario.professionalYear ? 5 : 0;

    // State Nomination
    if (scenario.stateNomination === '190') p.state = 5;
    else if (scenario.stateNomination === '491') p.state = 15;
    else p.state = 0;

    p.total = p.age + p.english + p.degree + p.ausStudy + p.regional + p.specialist + p.partner + p.naati + p.py + p.state;
    
    setPoints(p);
  }, [profile, scenario]);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">EOI 技术移民打分模拟器</h3>
          <p className="text-sm text-slate-500">基于学生当前情况与预期规划的裸分计算</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Readonly Profile Data */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="text-xs text-slate-500 mb-1">年龄得分 ({profile.age}岁)</div>
              <div className="text-lg font-semibold text-slate-800">+{points.age} 分</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="text-xs text-slate-500 mb-1">英语得分 ({profile.englishTest} {profile.englishScore})</div>
              <div className="text-lg font-semibold text-slate-800">+{points.english} 分</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="text-xs text-slate-500 mb-1">学历得分 ({profile.intendedLevel})</div>
              <div className="text-lg font-semibold text-slate-800">+{points.degree} 分</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="text-xs text-slate-500 mb-1">配偶加分 ({profile.maritalStatus.split('(')[0].trim()})</div>
              <div className="text-lg font-semibold text-slate-800">+{points.partner} 分</div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h4 className="font-medium text-slate-800 mb-4">规划假设 (可调整)</h4>
            <div className="space-y-4">
              <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                <input 
                  type="checkbox" 
                  checked={scenario.ausStudyYears >= 2}
                  onChange={(e) => setScenario({...scenario, ausStudyYears: e.target.checked ? 2 : 0})}
                  className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <span className="text-sm text-slate-700">满足两年澳洲学习 (Australian Study Requirement) <span className="text-indigo-600 font-medium ml-2">+5分</span></span>
              </label>

              <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                <input 
                  type="checkbox" 
                  checked={scenario.isRegional}
                  onChange={(e) => setScenario({...scenario, isRegional: e.target.checked})}
                  className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <span className="text-sm text-slate-700">在偏远地区学习 (如阿德莱德、珀斯等) <span className="text-indigo-600 font-medium ml-2">+5分</span></span>
              </label>

              <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                <input 
                  type="checkbox" 
                  checked={scenario.credentialledCommunityLanguage}
                  onChange={(e) => setScenario({...scenario, credentialledCommunityLanguage: e.target.checked})}
                  className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <span className="text-sm text-slate-700">考取 NAATI 社区语言证书 <span className="text-indigo-600 font-medium ml-2">+5分</span></span>
              </label>

              <div className="p-3 border border-slate-200 rounded-xl">
                <div className="text-sm text-slate-700 mb-2">州担保意向</div>
                <div className="flex gap-3">
                  {(['None', '190', '491'] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setScenario({...scenario, stateNomination: type})}
                      className={`px-4 py-2 text-xs font-medium rounded-lg border transition-colors ${
                        scenario.stateNomination === type 
                          ? 'bg-indigo-50 border-indigo-500 text-indigo-700' 
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {type === 'None' ? '189独立技术 (0分)' : type === '190' ? '190州担保 (+5分)' : '491偏远地区 (+15分)'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-bl-full blur-2xl -z-10"></div>
          
          <div className="text-slate-400 text-sm mb-2">预估 EOI 总分</div>
          <div className="text-6xl font-light tracking-tight mb-6">
            {points.total}<span className="text-2xl text-slate-500 ml-2">分</span>
          </div>

          <div className="mt-auto space-y-4">
            <div className="flex items-start gap-2 text-xs text-slate-300 bg-slate-800/80 border border-slate-700 p-3 rounded-lg">
              <Target className="w-4 h-4 shrink-0 mt-0.5 text-indigo-400" />
              <div>
                <span className="font-semibold text-white block mb-1">匹配职业方向: {matchedOccupation.category}</span>
                {matchedOccupation.description}
              </div>
            </div>
            
            <div className="space-y-2 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-3">最新邀请分数线预估</div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-slate-300">189 独立技术</span>
                <span className="font-semibold text-indigo-300">{matchedOccupation.cutoffs['189']} 分</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-slate-300">190 州担保</span>
                <span className="font-semibold text-indigo-300">{matchedOccupation.cutoffs['190']} 分</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-slate-300">491 偏远地区</span>
                <span className="font-semibold text-indigo-300">{matchedOccupation.cutoffs['491']} 分</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
