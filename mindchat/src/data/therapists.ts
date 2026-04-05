export interface Therapist {
  id: string;
  name: string;
  photo: string;
  city: string;
  languages: string[];
  specialties: string[];
  bio: string;
  credentials: string;
  yearsExperience: number;
  availability: string;
  rating: number;
  reviewCount: number;
}

export const therapists: Therapist[] = [
  {
    id: "1",
    name: "李婉清",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    city: "纽约",
    languages: ["普通话", "英语"],
    specialties: ["焦虑", "抑郁", "职场压力", "跨文化适应"],
    bio: "纽约大学心理学硕士，拥有10年临床经验。专注于帮助海外华人应对文化适应压力、职场挑战和情绪管理。",
    credentials: "美国纽约州注册心理咨询师 (LMHC) | 哲学博士 (Ph.D.)",
    yearsExperience: 10,
    availability: "周一至周五 9:00-18:00 EST",
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: "2",
    name: "张明辉",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    city: "伦敦",
    languages: ["普通话", "粤语", "英语"],
    specialties: ["亲密关系", "家庭问题", "个人成长", "创伤疗愈"],
    bio: "伦敦大学学院(UCL)心理咨询与治疗方向硕士。擅长家庭关系咨询，帮助华人家庭解决代际沟通和跨文化婚姻问题。",
    credentials: "英国心理学会会员 (BPS) | 心理咨询与治疗协会注册成员",
    yearsExperience: 8,
    availability: "周二至周六 10:00-19:00 GMT",
    rating: 4.8,
    reviewCount: 96,
  },
  {
    id: "3",
    name: "王思雨",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    city: "悉尼",
    languages: ["普通话", "英语"],
    specialties: ["青少年心理", "学业压力", "亲子关系", "自我认同"],
    bio: "悉尼大学心理学荣誉学士，专注于青少年和大学生心理健康。帮助许多留学生度过学业压力和文化适应期。",
    credentials: "澳大利亚心理学协会会员 (APS) | 注册心理咨询师",
    yearsExperience: 6,
    availability: "周一至周五 9:00-17:00 AEST",
    rating: 4.9,
    reviewCount: 87,
  },
  {
    id: "4",
    name: "陈志强",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    city: "多伦多",
    languages: ["普通话", "粤语", "英语"],
    specialties: ["情绪管理", "焦虑抑郁", "正念疗法", "睡眠问题"],
    bio: "多伦多大学精神健康方向硕士。融合正念认知疗法和传统心理咨询，帮助来访者找到内心的平静。",
    credentials: "加拿大心理学会会员 (CPA) | 安大略省注册心理治疗师",
    yearsExperience: 12,
    availability: "周一至周六 10:00-20:00 EST",
    rating: 4.7,
    reviewCount: 156,
  },
  {
    id: "5",
    name: "林雅琪",
    photo: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=face",
    city: "旧金山",
    languages: ["普通话", "英语"],
    specialties: ["职业发展", "职场人际", "职业转型", "工作与生活平衡"],
    bio: "斯坦福大学职业心理硕士，深耕科技行业心理咨询。帮助众多硅谷华人工程师解决职业倦怠和职场人际困扰。",
    credentials: "美国加州注册婚姻家庭治疗师 (LMFT) | 国家认证心理咨询师",
    yearsExperience: 9,
    availability: "周三至周日 11:00-19:00 PST",
    rating: 4.8,
    reviewCount: 112,
  },
  {
    id: "6",
    name: "周雨桐",
    photo: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=face",
    city: "温哥华",
    languages: ["普通话", "粤语", "英语"],
    specialties: ["情感问题", "分手疗愈", "自我价值", "社交焦虑"],
    bio: "英属哥伦比亚大学心理咨询硕士。擅长情感创伤疗愈，帮助来访者重建自信，找到健康的亲密关系模式。",
    credentials: "加拿大心理咨询师协会会员 (CCPA) | 不列颠哥伦比亚省注册心理咨询师",
    yearsExperience: 7,
    availability: "周二至周六 10:00-18:00 PST",
    rating: 4.9,
    reviewCount: 73,
  },
];

export const cities = ["全部", "纽约", "伦敦", "悉尼", "多伦多", "旧金山", "温哥华"];

export const specialties = [
  "全部",
  "焦虑",
  "抑郁",
  "职场压力",
  "亲密关系",
  "家庭问题",
  "青少年心理",
  "创伤疗愈",
  "正念疗法",
  "情感问题",
];

export const calcomBookingUrl = "https://cal.com";
