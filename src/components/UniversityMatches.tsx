import React from 'react';
import { StudentProfile, University, Program, CurrentEducation } from '../types';
import { universities } from '../data';
import { CheckCircle2, AlertCircle, ArrowRight, MapPin, Compass } from 'lucide-react';

interface Props {
  profile: StudentProfile;
}

interface PathwayAdvice {
  title: string;
  description: string;
  steps: string[];
  suitableUniversities: string[];
}

const generatePathwayAdvice = (current: CurrentEducation, intended: string): PathwayAdvice[] => {
  const advice: PathwayAdvice[] = [];

  if (current === 'Vocational' && intended === 'Master') {
    advice.push({
      title: '中专直升硕士捷径 (TAFE + University Pathway)',
      description: '中专学历无法直接申请澳洲八大硕士，但可以通过TAFE的文凭课程作为跳板，最终获得名校硕士学位及移民资格。',
      steps: [
        '第一阶段：入读 TAFE SA 或其他公立专科院校的 Diploma 课程（1.5-2年）。',
        '第二阶段：凭借 Diploma 成绩，豁免学分进入阿德莱德大学等合作院校的本科最后一年或直接进入特定项目的硕士（视具体专业而定）。',
        '第三阶段：完成大学 Master 课程（1.5-2年），获得硕士学位及PSW毕业生工作签证。'
      ],
      suitableUniversities: ['TAFE SA', 'University of Adelaide', 'Flinders University']
    });
  }

  if (current === 'Associate' && intended === 'Master') {
    advice.push({
      title: '大专升硕项目 (Pre-Master to Master)',
      description: '澳洲多所名校提供专升硕（PMP）项目，大专生无需从本科重新读起，最快2-2.5年即可获得硕士学位。',
      steps: [
        '第一阶段：入读大学的 Pre-Master Program (硕士预科)，通常为 4-6 个月。',
        '第二阶段：成功完成预科后，直接升入 Master 课程的第二学期或第二年。',
        '第三阶段：完成剩余 Master 课程，顺利毕业并获得硕士学位。'
      ],
      suitableUniversities: ['University of Adelaide', 'University of Newcastle', 'Deakin University']
    });
  }

  if (current === 'High School' && intended === 'Bachelor') {
    advice.push({
      title: '高中生直申或预科/文凭捷径 (Foundation/Diploma to Bachelor)',
      description: '根据高考成绩可选择直申大一，或通过预科/国际大一课程过渡。',
      steps: [
        '方案A (成绩优异)：凭高考成绩直接申请澳洲大学大一 (Direct Entry)。',
        '方案B (成绩一般)：入读大一文凭课程 (Diploma, 8-12个月)，完成后直接升入大二。',
        '方案C (高二完成或基础薄弱)：入读大学预科 (Foundation, 1年)，完成后升入大一。'
      ],
      suitableUniversities: ['UNSW', 'Monash University', 'RMIT University']
    });
  }

  if ((current === 'High School' || current === 'Vocational') && intended === 'Diploma') {
     advice.push({
      title: '职业教育与技能培训 (VET/TAFE Pathway)',
      description: '适合希望快速掌握实用技能、低成本留学并寻求技术移民途径的学生。',
      steps: [
        '第一阶段：申请 Certificate III / IV 证书课程（半年到1年）。',
        '第二阶段：衔接 Diploma 或 Advanced Diploma 课程（1-2年）。',
        '第三阶段：毕业后通过职业评估，申请485工签并积累工作经验，走技术移民路线。'
      ],
      suitableUniversities: ['TAFE SA', 'RMIT University', 'Charles Darwin University (CDU)']
    });
  }

  if (current === 'Bachelor' && intended === 'Master') {
    advice.push({
      title: '本科直申硕士 (Direct Master Entry)',
      description: '拥有中国本科学历，可直接申请澳洲各大高校的硕士课程。',
      steps: [
        '第一阶段：根据本科GPA和专业背景，申请相关或跨专业的 Master 课程（1.5-2年）。',
        '第二阶段：毕业后申请PSW毕业生工作签证，满足条件后递交EOI申请移民。'
      ],
      suitableUniversities: ['University of Melbourne', 'UNSW', 'University of Sydney', 'Monash University']
    });
  }

  if (advice.length === 0) {
    advice.push({
      title: '常规升学路径 (Standard Pathway)',
      description: `从 ${current === 'High School' ? '高中' : current === 'Vocational' ? '中专' : current === 'Associate' ? '大专' : current === 'Bachelor' ? '本科' : current === 'Master' ? '硕士' : '博士'} 升读 ${intended} 的常规申请路径。`,
      steps: [
        `准备学术成绩单和语言成绩（雅思/PTE）。`,
        `向目标院校递交 ${intended} 课程申请。`,
        `获取录取通知书并办理学生签证。`
      ],
      suitableUniversities: ['澳洲各大高校']
    });
  }

  return advice;
};

export default function UniversityMatches({ profile }: Props) {
  const eligiblePrograms: { uni: University; prog: Program }[] = [];
  const reachPrograms: { uni: University; prog: Program; gap: string }[] = [];
  const pathwayAdvice = generatePathwayAdvice(profile.currentEducation, profile.intendedLevel);

  universities.forEach(uni => {
    uni.programs.forEach(prog => {
      // Filter by level and loosely by major if provided
      if (prog.level !== profile.intendedLevel) return;
      
      if (profile.intendedMajor) {
        const intended = profile.intendedMajor.toLowerCase();
        const progName = prog.name.toLowerCase();
        
        // Map common Chinese/English terms to program keywords
        const keywordMap: Record<string, string[]> = {
          // IT & CS
          'it': ['information technology', 'computer', 'data', 'software', 'computing', 'cyber', 'ai'],
          '计算机': ['information technology', 'computer', 'data', 'software', 'computing', 'cyber'],
          '软件': ['software', 'computer', 'information technology'],
          '数据': ['data', 'analytics'],
          '人工智能': ['ai', 'artificial intelligence', 'computer'],
          // Business & Commerce
          '商科': ['business', 'commerce', 'management', 'accounting', 'finance', 'marketing', 'economics'],
          '会计': ['accounting', 'commerce', 'business'],
          '金融': ['finance', 'commerce', 'business'],
          '管理': ['management', 'business', 'administration'],
          '经济': ['economics', 'commerce'],
          '市场': ['marketing', 'business'],
          // Engineering
          '工程': ['engineering'],
          '土木': ['civil', 'engineering'],
          '机械': ['mechanical', 'engineering'],
          '电气': ['electrical', 'engineering'],
          '电子': ['electronic', 'engineering'],
          '通信': ['telecommunication', 'engineering'],
          '材料': ['materials', 'engineering'],
          '化工': ['chemical', 'engineering'],
          '航空': ['aerospace', 'aeronautical', 'engineering'],
          '采矿': ['mining', 'engineering'],
          // Health & Medical
          '医学': ['medicine', 'medical', 'clinical', 'surgery'],
          '生物': ['biological', 'biology', 'biomedical', 'science'],
          '药学': ['pharmacy', 'pharmaceutical'],
          '检验': ['laboratory medicine', 'medical science'],
          '物理治疗': ['physiotherapy'],
          '职业治疗': ['occupational therapy'],
          '护理': ['nursing', 'health'],
          '护士': ['nursing'],
          // Education & Social Work
          '幼教': ['teaching', 'education', 'early childhood'],
          '教育': ['teaching', 'education'],
          '社工': ['social work', 'welfare'],
          '社会工作': ['social work'],
          // Arts, Design & Media
          '设计': ['design', 'architecture', 'art'],
          '建筑': ['architecture', 'built environment'],
          '传媒': ['media', 'communication', 'journalism'],
          '新闻': ['journalism', 'media'],
          // Science & Others
          '科学': ['science'],
          '物理': ['physics', 'science'],
          '化学': ['chemistry', 'science'],
          '数学': ['mathematics', 'math', 'science'],
          '法律': ['law', 'juris doctor', 'legal'],
          '农业': ['agriculture', 'agricultural', 'viticulture'],
          '环境': ['environment', 'environmental']
        };

        let isMatch = false;
        
        // 1. Direct substring match
        if (progName.includes(intended)) {
          isMatch = true;
        } else {
          // 2. Keyword mapping match
          for (const [key, mappedKeywords] of Object.entries(keywordMap)) {
            if (intended.includes(key)) {
              if (mappedKeywords.some(kw => progName.includes(kw))) {
                isMatch = true;
                break;
              }
            }
          }
        }

        if (!isMatch) return;
      }

      const reqEng = profile.englishTest === 'IELTS' ? prog.ielts : prog.pte;
      const hasEng = profile.englishScore >= reqEng;
      const hasGpa = profile.academicScore >= prog.gpa;

      if (hasEng && hasGpa) {
        eligiblePrograms.push({ uni, prog });
      } else if (hasGpa && !hasEng) {
        // Only English is lacking
        const gap = (reqEng - profile.englishScore).toFixed(1);
        reachPrograms.push({ uni, prog, gap: `${profile.englishTest} 差 ${gap} 分` });
      } else if (!hasGpa && hasEng) {
        // Only GPA is lacking
        const gap = (prog.gpa - profile.academicScore).toFixed(1);
        reachPrograms.push({ uni, prog, gap: `均分差 ${gap}%` });
      } else {
        // Both lacking
        reachPrograms.push({ uni, prog, gap: `语言及均分均未达标` });
      }
    });
  });

  return (
    <div className="space-y-8">
      {/* Pathway Advice Section */}
      {pathwayAdvice.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Compass className="w-5 h-5 text-indigo-500" />
            专属升学路径规划 (Personalized Study Pathway)
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {pathwayAdvice.map((advice, idx) => (
              <div key={idx} className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 shadow-sm">
                <h4 className="font-bold text-indigo-900 text-lg mb-2">{advice.title}</h4>
                <p className="text-sm text-indigo-800/80 mb-4 leading-relaxed">{advice.description}</p>
                <div className="space-y-3 mb-4">
                  {advice.steps.map((step, stepIdx) => (
                    <div key={stepIdx} className="flex items-start gap-2 text-sm text-indigo-900">
                      <div className="w-5 h-5 rounded-full bg-indigo-200 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold text-indigo-700">
                        {stepIdx + 1}
                      </div>
                      <span className="leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-indigo-200/50">
                  <div className="text-xs font-semibold text-indigo-800 mb-2">推荐院校思路：</div>
                  <div className="flex flex-wrap gap-2">
                    {advice.suitableUniversities.map((uni, uniIdx) => (
                      <span key={uniIdx} className="px-3 py-1 bg-white text-indigo-700 text-xs font-medium rounded-full border border-indigo-100 shadow-sm">
                        {uni}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          匹配院校 (符合直录要求)
        </h3>
        {eligiblePrograms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {eligiblePrograms.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <img src={item.uni.logo} alt={item.uni.name} className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                  <div>
                    <h4 className="font-semibold text-slate-800">{item.uni.name}</h4>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                      <MapPin className="w-3 h-3" />
                      {item.uni.location} {item.uni.isRegional && <span className="text-emerald-600 font-medium">(偏远地区)</span>}
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-50">
                  <div className="font-medium text-slate-800 text-sm mb-2">{item.prog.name}</div>
                  <div className="flex gap-4 text-xs text-slate-500">
                    <div>要求: {profile.englishTest} {profile.englishTest === 'IELTS' ? item.prog.ielts : item.prog.pte}</div>
                    <div>均分: {item.prog.gpa}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-sm text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100">
            暂无完全匹配的直录院校，请查看下方冲刺院校或考虑调整意向。
          </div>
        )}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-500" />
          冲刺/条件录取院校 (需提升成绩或配语言班)
        </h3>
        {reachPrograms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reachPrograms.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-amber-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-bl-lg">
                  {item.gap}
                </div>
                <div className="flex items-start gap-4">
                  <img src={item.uni.logo} alt={item.uni.name} className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                  <div>
                    <h4 className="font-semibold text-slate-800 pr-16">{item.uni.name}</h4>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                      <MapPin className="w-3 h-3" />
                      {item.uni.location}
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-50">
                  <div className="font-medium text-slate-800 text-sm mb-2">{item.prog.name}</div>
                  <div className="flex gap-4 text-xs text-slate-500">
                    <div>要求: {profile.englishTest} {profile.englishTest === 'IELTS' ? item.prog.ielts : item.prog.pte}</div>
                    <div>均分: {item.prog.gpa}%</div>
                  </div>
                  {item.gap.includes('语言') || item.gap.includes('差') ? (
                    <div className="mt-3 text-xs text-amber-600 flex items-center gap-1">
                      <ArrowRight className="w-3 h-3" />
                      建议方案：申请语言班 (ELICOS) 打包录取
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-sm text-slate-500">无冲刺院校数据。</div>
        )}
      </div>
    </div>
  );
}
