import { University, OccupationInfo } from './types';

export const occupations: OccupationInfo[] = [
  {
    category: '护理 (Nursing)',
    keywords: ['nursing', 'nurse', '护理', '护士', 'rn', 'registered nurse'],
    cutoffs: { '189': '65', '190': '65', '491': '65' },
    description: '移民三宝之首，配额充足，分数底线极低，通常只要通过职业评估（需雅思4个7或OET 4个B）即可获邀。'
  },
  {
    category: '幼教 (Early Childhood Education)',
    keywords: ['early childhood', 'teaching', 'education', '幼教', '幼师', '教育', '教师', 'ect'],
    cutoffs: { '189': '65', '190': '65', '491': '65' },
    description: '移民三宝之一，极度紧缺。职业评估需雅思7788（读写7，听说8）或在英语国家完成4年高等教育豁免语言。'
  },
  {
    category: '社工 (Social Work)',
    keywords: ['social work', 'social worker', '社工', '社会工作', '福利'],
    cutoffs: { '189': '65-70', '190': '65-70', '491': '65' },
    description: '移民三宝之一，文科生移民首选。职业评估需雅思4个7（A类），部分学校接受拼分。'
  },
  {
    category: '医疗与健康 (Medical & Allied Health)',
    keywords: ['medicine', 'medical', 'doctor', 'physiotherapy', 'occupational therapy', 'laboratory', '医学', '医生', '理疗', '药学', '检验', '临床'],
    cutoffs: { '189': '65-75', '190': '65-75', '491': '65' },
    description: '极度紧缺领域（如物理治疗、医学检验等），获邀分数极低，但入学门槛和职业评估（尤其是语言和实习）要求极高。'
  },
  {
    category: '计算机/IT (Information Technology)',
    keywords: ['it', 'computer', 'software', 'developer', 'data', 'cyber', '网络', '软件', '计算机', '数据', '信息', '程序员', '前端', '后端', 'ai', '人工智能'],
    cutoffs: { '189': '90-100', '190': '85-95', '491': '75-85' },
    description: '热门专业，竞争激烈。189独立技术移民分数极高，建议走偏远地区州担保或雇主担保。'
  },
  {
    category: '工程 (Engineering)',
    keywords: ['engineering', 'civil', 'mechanical', 'electrical', 'materials', 'chemical', '工程', '土木', '机械', '电气', '电子', '通信', '材料', '化工', '航空'],
    cutoffs: { '189': '85-95', '190': '80-90', '491': '70-80' },
    description: '中等偏上难度，土木、电气、材料、化工等方向相对较好获邀，需通过EA职业评估（通常需写CDR或认证课程）。'
  },
  {
    category: '会计/金融 (Accounting & Finance)',
    keywords: ['accounting', 'finance', 'auditor', '会计', '财务', '审计', '金融', '商科', 'business', 'commerce', 'economics', '经济'],
    cutoffs: { '189': '100+', '190': '95-100', '491': '85-95' },
    description: '传统热门专业，目前移民难度极大（地狱模式），建议转向偏远地区或尽早积累相关工作经验。'
  },
  {
    category: '建筑与设计 (Architecture & Design)',
    keywords: ['architecture', 'design', 'landscape', '建筑', '设计', '景观'],
    cutoffs: { '189': '85-95', '190': '80-90', '491': '70-80' },
    description: '建筑师、景观设计师等属于中长期紧缺列表，需通过AACA或VETASSESS评估，州担保机会较多。'
  },
  {
    category: '科学与环境 (Science & Environment)',
    keywords: ['science', 'biology', 'chemistry', 'physics', 'environment', 'agriculture', '生物', '化学', '物理', '环境', '农业', '科学'],
    cutoffs: { '189': '80-90', '190': '75-85', '491': '65-75' },
    description: '农业科学家、环境科学家等在部分偏远地区（如南澳、塔州）非常受欢迎，竞争相对IT和商科较小。'
  },
  {
    category: '法律 (Law)',
    keywords: ['law', 'legal', 'juris doctor', '法律', '律师', '法学'],
    cutoffs: { '189': '85-95', '190': '80-90', '491': '70-80' },
    description: '事务律师(Solicitor)在紧缺列表上，但需完成JD或LLB学位并完成PLT实习，语言要求极高。'
  },
  {
    category: '其他专业 (Other)',
    keywords: [],
    cutoffs: { '189': '85+', '190': '80+', '491': '70+' },
    description: '非紧缺专业，建议详细咨询顾问，规划偏远地区州担保或雇主担保路径。'
  }
];

export const universities: University[] = [
  {
    id: 'u1',
    name: 'The University of Adelaide',
    location: 'Adelaide, SA',
    isRegional: true,
    logo: 'https://picsum.photos/seed/adelaide/100/100',
    programs: [
      { name: 'Master of Information Technology', level: 'Master', ielts: 6.5, pte: 58, gpa: 70 },
      { name: 'Master of Accounting', level: 'Master', ielts: 6.5, pte: 58, gpa: 65 },
      { name: 'Bachelor of Nursing', level: 'Bachelor', ielts: 7.0, pte: 65, gpa: 75, isGolden: true },
      { name: 'Master of Engineering', level: 'Master', ielts: 6.5, pte: 58, gpa: 70 },
      { name: 'Bachelor of Medical Science', level: 'Bachelor', ielts: 6.5, pte: 58, gpa: 75 },
      { name: 'Master of Viticulture and Oenology', level: 'Master', ielts: 6.5, pte: 58, gpa: 70 },
      { name: 'Pre-Master Program (专升硕预科)', level: 'Master', ielts: 5.5, pte: 42, gpa: 60 },
    ]
  },
  {
    id: 'u2',
    name: 'The University of Melbourne',
    location: 'Melbourne, VIC',
    isRegional: false,
    logo: 'https://picsum.photos/seed/melbourne/100/100',
    programs: [
      { name: 'Master of Information Technology', level: 'Master', ielts: 7.0, pte: 65, gpa: 80 },
      { name: 'Master of Management', level: 'Master', ielts: 7.0, pte: 65, gpa: 80 },
      { name: 'Bachelor of Commerce', level: 'Bachelor', ielts: 6.5, pte: 58, gpa: 85 },
      { name: 'Master of Social Work', level: 'Master', ielts: 7.0, pte: 65, gpa: 75, isGolden: true },
      { name: 'Master of Chemical Engineering', level: 'Master', ielts: 6.5, pte: 58, gpa: 75 },
      { name: 'Master of Biomedical Science', level: 'Master', ielts: 6.5, pte: 58, gpa: 75 },
      { name: 'Master of Architecture', level: 'Master', ielts: 6.5, pte: 58, gpa: 75 },
    ]
  },
  {
    id: 'u3',
    name: 'UNSW Sydney',
    location: 'Sydney, NSW',
    isRegional: false,
    logo: 'https://picsum.photos/seed/unsw/100/100',
    programs: [
      { name: 'Master of Engineering', level: 'Master', ielts: 6.5, pte: 58, gpa: 75 },
      { name: 'Master of Commerce', level: 'Master', ielts: 7.0, pte: 65, gpa: 75 },
      { name: 'Master of Information Technology', level: 'Master', ielts: 7.0, pte: 65, gpa: 75 },
      { name: 'Master of Materials Technology', level: 'Master', ielts: 6.5, pte: 58, gpa: 75 },
      { name: 'Juris Doctor', level: 'Master', ielts: 7.0, pte: 65, gpa: 75 },
    ]
  },
  {
    id: 'u4',
    name: 'University of Tasmania (UTAS)',
    location: 'Hobart, TAS',
    isRegional: true,
    logo: 'https://picsum.photos/seed/utas/100/100',
    programs: [
      { name: 'Master of Information Technology', level: 'Master', ielts: 6.0, pte: 50, gpa: 65 },
      { name: 'Bachelor of Nursing', level: 'Bachelor', ielts: 7.0, pte: 65, gpa: 65, isGolden: true },
      { name: 'Master of Social Work (Qualifying)', level: 'Master', ielts: 7.0, pte: 65, gpa: 65, isGolden: true },
      { name: 'Master of Laboratory Medicine', level: 'Master', ielts: 6.5, pte: 58, gpa: 65 },
      { name: 'Master of Professional Accounting', level: 'Master', ielts: 6.0, pte: 50, gpa: 65 },
    ]
  },
  {
    id: 'u5',
    name: 'Monash University',
    location: 'Melbourne, VIC',
    isRegional: false,
    logo: 'https://picsum.photos/seed/monash/100/100',
    programs: [
      { name: 'Master of Data Science', level: 'Master', ielts: 6.5, pte: 58, gpa: 75 },
      { name: 'Bachelor of Computer Science', level: 'Bachelor', ielts: 6.5, pte: 58, gpa: 80 },
      { name: 'Master of Teaching (Early Childhood)', level: 'Master', ielts: 7.0, pte: 65, gpa: 70, isGolden: true },
      { name: 'Master of Advanced Engineering (Materials)', level: 'Master', ielts: 6.5, pte: 58, gpa: 70 },
      { name: 'Master of Communications and Media Studies', level: 'Master', ielts: 6.5, pte: 58, gpa: 70 },
    ]
  },
  {
    id: 'u6',
    name: 'Charles Darwin University (CDU)',
    location: 'Darwin, NT',
    isRegional: true,
    logo: 'https://picsum.photos/seed/cdu/100/100',
    programs: [
      { name: 'Master of Teaching (Early Childhood)', level: 'Master', ielts: 6.5, pte: 58, gpa: 60, isGolden: true },
      { name: 'Master of Social Work (Qualifying)', level: 'Master', ielts: 7.0, pte: 65, gpa: 60, isGolden: true },
      { name: 'Bachelor of Nursing', level: 'Bachelor', ielts: 7.0, pte: 65, gpa: 60, isGolden: true },
      { name: 'Master of Environmental Management', level: 'Master', ielts: 6.5, pte: 58, gpa: 60 },
      { name: 'Diploma of Early Childhood Education and Care', level: 'Diploma', ielts: 5.5, pte: 42, gpa: 50, isGolden: true },
    ]
  },
  {
    id: 'u7',
    name: 'Southern Cross University (SCU)',
    location: 'Gold Coast/Lismore, QLD/NSW',
    isRegional: true,
    logo: 'https://picsum.photos/seed/scu/100/100',
    programs: [
      { name: 'Master of Social Work (Professional Qualifying)', level: 'Master', ielts: 7.0, pte: 65, gpa: 60, isGolden: true },
      { name: 'Bachelor of Nursing', level: 'Bachelor', ielts: 7.0, pte: 65, gpa: 60, isGolden: true },
      { name: 'Master of Teaching (Early Childhood)', level: 'Master', ielts: 7.0, pte: 65, gpa: 60, isGolden: true },
      { name: 'Diploma of Business', level: 'Diploma', ielts: 5.5, pte: 42, gpa: 50 },
    ]
  },
  {
    id: 'u8',
    name: 'Flinders University',
    location: 'Adelaide, SA',
    isRegional: true,
    logo: 'https://picsum.photos/seed/flinders/100/100',
    programs: [
      { name: 'Master of Social Work (Graduate Entry)', level: 'Master', ielts: 7.0, pte: 65, gpa: 65, isGolden: true },
      { name: 'Bachelor of Nursing (Pre-registration)', level: 'Bachelor', ielts: 7.0, pte: 65, gpa: 65, isGolden: true },
      { name: 'Doctor of Medicine', level: 'Master', ielts: 7.0, pte: 65, gpa: 80 },
      { name: 'Diploma of Health', level: 'Diploma', ielts: 6.0, pte: 50, gpa: 60 },
    ]
  },
  {
    id: 'u9',
    name: 'Edith Cowan University (ECU)',
    location: 'Perth, WA',
    isRegional: true,
    logo: 'https://picsum.photos/seed/ecu/100/100',
    programs: [
      { name: 'Master of Nursing (Graduate Entry)', level: 'Master', ielts: 7.0, pte: 65, gpa: 65, isGolden: true },
      { name: 'Master of Teaching (Early Childhood)', level: 'Master', ielts: 7.0, pte: 65, gpa: 60, isGolden: true },
      { name: 'Master of Engineering (Chemical)', level: 'Master', ielts: 6.5, pte: 58, gpa: 65 },
      { name: 'Diploma of Early Childhood Education and Care', level: 'Diploma', ielts: 6.0, pte: 50, gpa: 55, isGolden: true },
    ]
  },
  {
    id: 'u10',
    name: 'University of Western Australia',
    location: 'Perth, WA',
    isRegional: true,
    logo: 'https://picsum.photos/seed/uwa/100/100',
    programs: [
      { name: 'Master of Data Science', level: 'Master', ielts: 6.5, pte: 58, gpa: 70 },
      { name: 'Master of Professional Engineering (Chemical)', level: 'Master', ielts: 6.5, pte: 58, gpa: 70 },
      { name: 'Master of Professional Engineering (Mechanical)', level: 'Master', ielts: 6.5, pte: 58, gpa: 70 },
    ]
  },
  {
    id: 'u11',
    name: 'RMIT University',
    location: 'Melbourne, VIC',
    isRegional: false,
    logo: 'https://picsum.photos/seed/rmit/100/100',
    programs: [
      { name: 'Diploma of Early Childhood Education and Care', level: 'Diploma', ielts: 5.5, pte: 42, gpa: 50, isGolden: true },
      { name: 'Diploma of Information Technology', level: 'Diploma', ielts: 5.5, pte: 42, gpa: 50 },
      { name: 'Bachelor of Nursing', level: 'Bachelor', ielts: 7.0, pte: 65, gpa: 70, isGolden: true }
    ]
  },
  {
    id: 'u12',
    name: 'TAFE SA',
    location: 'Adelaide, SA',
    isRegional: true,
    logo: 'https://picsum.photos/seed/tafesa/100/100',
    programs: [
      { name: 'Diploma of Early Childhood Education and Care', level: 'Diploma', ielts: 5.5, pte: 42, gpa: 50, isGolden: true },
      { name: 'Diploma of Nursing', level: 'Diploma', ielts: 7.0, pte: 65, gpa: 50, isGolden: true },
      { name: 'Diploma of Business', level: 'Diploma', ielts: 5.5, pte: 42, gpa: 50 }
    ]
  },
  {
    id: 'u13',
    name: 'University of Newcastle',
    location: 'Newcastle, NSW',
    isRegional: true,
    logo: 'https://picsum.photos/seed/newcastle/100/100',
    programs: [
      { name: 'Master of Information Technology', level: 'Master', ielts: 6.5, pte: 58, gpa: 65 },
      { name: 'Master of Professional Accounting', level: 'Master', ielts: 6.5, pte: 58, gpa: 65 },
      { name: 'Pre-Master Program (专升硕预科)', level: 'Master', ielts: 6.0, pte: 50, gpa: 60 },
    ]
  }
];

export const visaSteps = [
  { title: '1. 准备材料', description: '护照、出生公证、学历证明、语言成绩单、OSHC海外学生健康保险证明、GTE/GS真实学生声明。' },
  { title: '2. 获取COE', description: '接受大学Offer并缴纳学费押金后，学校会发放COE (Confirmation of Enrolment)。' },
  { title: '3. 递交签证申请', description: '在ImmiAccount上在线填写申请表，上传所有材料，并支付签证费。' },
  { title: '4. 体检与指纹', description: '根据移民局要求，前往指定医院进行体检，并可能需要录入生物识别信息（指纹）。' },
  { title: '5. 等待下签', description: '保持电话畅通，可能会有电话调查。获批后将收到签证准签信。' }
];

export const immigrationPathways = [
  {
    id: 'step1',
    title: '第一步：完成学业',
    front: '在澳洲完成至少2年的CRICOS注册课程',
    back: '必须满足Australian Study Requirement (ASR)，即课程注册时间不少于92周，且实际在澳洲学习时间不少于16个月。'
  },
  {
    id: 'step2',
    title: '第二步：申请485毕业生工签',
    front: '毕业后半年内申请485签证，积累工作经验',
    back: '需要雅思总分6.5（单项不低于5.5）或同等成绩。根据学历不同，可获得2-3年不等的全职工作权利。'
  },
  {
    id: 'step3',
    title: '第三步：职业评估',
    front: '通过相关职业评估机构的认证',
    back: '不同专业要求不同。例如IT专业(ACS)通常需要完成PY(职业年)或1年相关工作经验；工程(EA)通常需要写CDR或直接认证。'
  },
  {
    id: 'step4',
    title: '第四步：凑分与递交EOI',
    front: '提高英语、考NAATI、积累工作经验等，递交EOI',
    back: 'EOI (Expression of Interest) 是技术移民的打分系统。分数越高，获邀几率越大。可同时申请189独立技术移民、190州担保、491偏远地区州担保。'
  }
];
