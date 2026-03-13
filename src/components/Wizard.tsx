import React, { useState } from 'react';
import { StudentProfile, Goal, MaritalStatus, EnglishTest, DegreeLevel, CurrentEducation } from '../types';
import { ChevronRight, User, GraduationCap, Globe2, Target } from 'lucide-react';

interface WizardProps {
  onComplete: (profile: StudentProfile) => void;
}

export default function Wizard({ onComplete }: WizardProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<StudentProfile>>({
    currentEducation: 'Bachelor',
    goal: 'Undecided',
    maritalStatus: 'Single',
    englishTest: 'IELTS',
    intendedLevel: 'Master',
    englishScore: 6.0,
    academicScore: 75,
    age: 22,
  });

  const updateProfile = (updates: Partial<StudentProfile>) => {
    setProfile({ ...profile, ...updates });
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else onComplete(profile as StudentProfile);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-slate-50 px-8 py-6 border-b border-gray-100 flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-800">学生资料收集</h2>
        <div className="text-sm font-medium text-slate-500">步骤 {step} / 4</div>
      </div>

      <div className="p-8">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 text-lg font-medium text-slate-800 mb-6">
              <User className="w-5 h-5 text-indigo-500" />
              基本信息与目标
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">当前中国最高学历</label>
                <select 
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white"
                  value={profile.currentEducation}
                  onChange={(e) => updateProfile({ currentEducation: e.target.value as CurrentEducation })}
                >
                  <option value="High School">普通高中 (High School)</option>
                  <option value="Vocational">中专/职高 (Vocational School)</option>
                  <option value="Associate">大专 (Associate Degree)</option>
                  <option value="Bachelor">本科 (Bachelor Degree)</option>
                  <option value="Master">硕士研究生 (Master Degree)</option>
                  <option value="PhD">博士 (PhD)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">年龄</label>
                  <input 
                    type="number" 
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={profile.age || ''}
                    onChange={(e) => updateProfile({ age: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">婚姻状态</label>
                  <select 
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white"
                    value={profile.maritalStatus}
                    onChange={(e) => updateProfile({ maritalStatus: e.target.value as MaritalStatus })}
                  >
                    <option value="Single">单身</option>
                    <option value="Married (Partner has Competent English & Skills)">已婚 (配偶有职业评估和雅思4个6)</option>
                    <option value="Married (Partner has Competent English only)">已婚 (配偶仅有雅思4个6)</option>
                    <option value="Married (Partner not skilled/no English)">已婚 (配偶无职业评估/无英语)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">留学主要目的</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['Immigration', 'Study', 'Undecided'] as Goal[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => updateProfile({ goal: g })}
                      className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                        profile.goal === g 
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                          : 'border-gray-200 text-slate-600 hover:border-indigo-200 hover:bg-slate-50'
                      }`}
                    >
                      {g === 'Immigration' ? '移民导向' : g === 'Study' ? '纯提升学历' : '犹豫不决'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 text-lg font-medium text-slate-800 mb-6">
              <GraduationCap className="w-5 h-5 text-indigo-500" />
              学术背景与意向
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">当前/过往学术均分 (百分制)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={profile.academicScore || ''}
                  onChange={(e) => updateProfile({ academicScore: parseFloat(e.target.value) })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">意向就读学历</label>
                <select 
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white"
                  value={profile.intendedLevel}
                  onChange={(e) => updateProfile({ intendedLevel: e.target.value as DegreeLevel })}
                >
                  <option value="Bachelor">本科 (Bachelor)</option>
                  <option value="Master">硕士 (Master)</option>
                  <option value="PhD">博士 (PhD)</option>
                  <option value="Diploma">文凭课程 (Diploma)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">意向专业大类</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="例如：Information Technology, Accounting, Engineering"
                  value={profile.intendedMajor || ''}
                  onChange={(e) => updateProfile({ intendedMajor: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 text-lg font-medium text-slate-800 mb-6">
              <Globe2 className="w-5 h-5 text-indigo-500" />
              语言成绩
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">考试类型</label>
                <div className="flex gap-4">
                  {(['IELTS', 'PTE'] as EnglishTest[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => updateProfile({ englishTest: t, englishScore: t === 'IELTS' ? 6.0 : 50 })}
                      className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                        profile.englishTest === t 
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                          : 'border-gray-200 text-slate-600 hover:border-indigo-200 hover:bg-slate-50'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  总分 ({profile.englishTest})
                </label>
                <input 
                  type="number" 
                  step={profile.englishTest === 'IELTS' ? "0.5" : "1"}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={profile.englishScore || ''}
                  onChange={(e) => updateProfile({ englishScore: parseFloat(e.target.value) })}
                />
                <p className="text-xs text-slate-500 mt-2">
                  提示：雅思通常为 5.5 - 8.0，PTE通常为 42 - 79+
                </p>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 text-lg font-medium text-slate-800 mb-6">
              <Target className="w-5 h-5 text-indigo-500" />
              确认信息
            </div>
            
            <div className="bg-slate-50 rounded-xl p-6 space-y-4 border border-slate-100">
              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="text-slate-500">当前学历</div>
                <div className="font-medium text-slate-800">
                  {profile.currentEducation === 'High School' ? '普通高中' :
                   profile.currentEducation === 'Vocational' ? '中专/职高' :
                   profile.currentEducation === 'Associate' ? '大专' :
                   profile.currentEducation === 'Bachelor' ? '本科' :
                   profile.currentEducation === 'Master' ? '硕士' : '博士'}
                </div>
                
                <div className="text-slate-500">年龄 / 婚姻</div>
                <div className="font-medium text-slate-800">{profile.age}岁 / {profile.maritalStatus === 'Single' ? '单身' : '已婚'}</div>
                
                <div className="text-slate-500">留学目标</div>
                <div className="font-medium text-slate-800">
                  {profile.goal === 'Immigration' ? '移民导向' : profile.goal === 'Study' ? '纯提升学历' : '犹豫不决'}
                </div>
                
                <div className="text-slate-500">意向课程</div>
                <div className="font-medium text-slate-800">{profile.intendedLevel} in {profile.intendedMajor || '未指定'}</div>
                
                <div className="text-slate-500">学术均分</div>
                <div className="font-medium text-slate-800">{profile.academicScore}%</div>
                
                <div className="text-slate-500">语言成绩</div>
                <div className="font-medium text-slate-800">{profile.englishTest} {profile.englishScore}</div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between">
          {step > 1 ? (
            <button 
              onClick={() => setStep(step - 1)}
              className="px-6 py-2.5 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
            >
              返回
            </button>
          ) : <div></div>}
          
          <button 
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 4 ? '生成方案' : '下一步'}
            {step < 4 && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
