import React from 'react';
import { StudentProfile } from '../types';
import UniversityMatches from './UniversityMatches';
import VisaGuide from './VisaGuide';
import ImmigrationPathway from './ImmigrationPathway';
import EOICalculator from './EOICalculator';
import GoldenMajors from './GoldenMajors';
import { User, RefreshCcw } from 'lucide-react';

interface Props {
  profile: StudentProfile;
  onReset: () => void;
}

export default function Dashboard({ profile, onReset }: Props) {
  const showImmigration = profile.goal === 'Immigration' || profile.goal === 'Undecided';

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">专属留学移民方案</h2>
            <p className="text-sm text-slate-500">
              目标: {profile.goal === 'Immigration' ? '移民导向' : profile.goal === 'Study' ? '纯提升学历' : '犹豫不决'} | 
              意向: {profile.intendedLevel} in {profile.intendedMajor || '未指定'}
            </p>
          </div>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
        >
          <RefreshCcw className="w-4 h-4" />
          重新评估
        </button>
      </div>

      {showImmigration && (
        <section>
          <GoldenMajors />
        </section>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column: Universities */}
        <div className="xl:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">院校推荐</h2>
            <UniversityMatches profile={profile} />
          </section>

          {showImmigration && (
            <section>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">移民规划</h2>
              <div className="space-y-8">
                <ImmigrationPathway />
                <EOICalculator profile={profile} />
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Visa & Extra Info */}
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">签证指南</h2>
            <VisaGuide />
          </section>
          
          <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
            <h3 className="font-semibold text-indigo-900 mb-2">顾问提示</h3>
            <p className="text-sm text-indigo-800/80 leading-relaxed">
              澳洲移民政策变化较快，当前的EOI打分和邀请分数线仅供参考。建议学生在就读期间尽早考取PTE 8炸（相当于雅思4个8）以及NAATI证书，以确保在毕业时能拿到最高的基础分数。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
