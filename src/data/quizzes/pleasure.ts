/**
 * Pleasure 分类的每日速测题条（ADR-0002）。
 * 由 dailyQuiz.ts 聚合，请勿直接按文件顺序轮换——题库按文章 ID 索引。
 */

import type { QuizItem } from './types';

export const pleasureQuizzes: Record<string, QuizItem> = {
  'female-pleasure-clitoris': {
    articleId: 'female-pleasure-clitoris',
    question: '关于女性阴蒂的真实生理结构，以下哪项描述符合现代解剖学事实？',
    options: [
      '阴蒂只有表面露出的几毫米微小凸起',
      '绝大部分阴蒂（两支阴蒂脚与前庭球）埋在体内，长度可达 9~11 厘米',
      '女性性高潮主要完全依赖阴道内部深处神经',
    ],
    correctIndex: 1,
    explanation:
      '表面可见的阴蒂头仅占总体积的不到 10%。阴蒂是一座庞大的海绵体器官，日常绝大部分所谓的阴道高潮，本质都是间接刺激到了深部阴蒂脚。',
  },
  'pleasure-lubricant-guide': {
    articleId: 'pleasure-lubricant-guide',
    question: '使用天然乳胶避孕套时，为什么严禁搭配凡士林、婴儿油或椰子油等油基润滑剂？',
    options: [
      '单纯因为油基太滑容易导致脱落',
      '矿物油与植物油脂可在 60 秒内迅速溶解腐蚀乳胶，导致避孕套微孔破损',
      '油基润滑剂味道不好闻',
    ],
    correctIndex: 1,
    explanation:
      '天然乳胶是有机高分子聚合物，极易被油脂溶解破坏。搭配天然乳胶避孕套只能使用水基或硅基润滑剂。',
  },
  'pleasure-female-masturbation': {
    articleId: 'pleasure-female-masturbation',
    question: '关于女性自慰（自我愉悦探索），现代临床性医学的权威共识是什么？',
    options: [
      '自慰会导致肾虚、面色暗沉与内分泌失调',
      '自慰是人类一生中普遍正常的健康生理行为，不影响生育能力与身体机能',
      '经常自慰会造成不可逆的阴道松弛',
    ],
    correctIndex: 1,
    explanation:
      '现代医学早就证实，适度自慰是正常的生理行为，不影响生育机能与生理健康。自我探索有助于了解身体触感，高潮释放的催产素还可缓解痛经与压力。',
  },
  'pleasure-dyspareunia-pain': {
    articleId: 'pleasure-dyspareunia-pain',
    question: '同房时感到外阴剧烈刺痛或肌肉不受控制地紧紧闭合，正确的应对做法是？',
    options: [
      '“忍一忍就过去了”，咬牙用力强行进入',
      '立即停止插入尝试，排查器质性炎症，转向非插入式亲密与盆底物理脱敏训练',
      '大量饮用高度白酒麻痹神经再尝试',
    ],
    correctIndex: 1,
    explanation:
      '生殖器-骨盆疼痛与阴道痉挛是神经与肌肉的条件反射。强行插入不仅会造成黏膜撕裂损伤，更会强化大脑的恐惧反射使下一次痉挛更严重。必须停止强行尝试，寻求专业盆底物理康复与渐进式脱敏。',
  },
  'pleasure-arousal-time-physiology': {
    articleId: 'pleasure-arousal-time-physiology',
    question: '从性解剖生理学来看，为什么女性通常需要 20~40 分钟充分前戏才能进入良好状态？',
    options: [
      '单纯因为心理犹豫，生理上其实几秒钟就能准备好',
      '女性盆腔血管床庞大，需要时间让深部海绵体充血并触发子宫提升、阴道深部扩张的“帐篷效应”',
      '只有缺乏性经验的年轻女性才需要这么长时间',
    ],
    correctIndex: 1,
    explanation:
      '女性阴道在未唤起时是闭合的肌性裂隙。充分唤起需要副交感神经促使深部海绵体充分充血，子宫整体上提形成“帐篷效应”，阴道才能自然延长扩容并分泌润滑液，这是由客观生理血管解剖决定的。',
  },
  'pleasure-cat-technique-alignment': {
    articleId: 'pleasure-cat-technique-alignment',
    question: '临床性学界经典的 CAT 协调对位法（Coital Alignment Technique）的核心动作原理是什么？',
    options: [
      '大幅度加快抽插频率与力度',
      '身位向上错位、保持双方耻骨紧密咬合与小幅度滑磨，持续刺激阴蒂',
      '尽量拉开二人身体距离以增加视觉冲击',
    ],
    correctIndex: 1,
    explanation:
      'CAT 协调对位法放弃了传统大幅度拉开身体的进出抽拉，改为伴侣身体上移半个身位，让阴茎根部与耻骨对准女方阴蒂头，在恒定紧贴的微压下小幅度滑磨，使阴蒂获得不间断的物理刺激。',
  },
  'pleasure-responsive-desire-dual-control': {
    articleId: 'pleasure-responsive-desire-dual-control',
    question: '很多女性在长期关系中很少主动产生性冲动，现代性科学（双重控制模型）对此的解释是？',
    options: [
      '属于病理性的严重性冷淡，必须立即吃药治疗',
      '绝大多数女性属于健康的“响应性欲望”，且疲劳、焦虑等心理“刹车片”踩死时会优先阻止性唤起',
      '说明对伴侣已经完全没有感情了',
    ],
    correctIndex: 1,
    explanation:
      '金赛研究所的双重控制模型表明：女性更普遍具有“响应性欲望”（在安全、无压力的温和身体接触后才涌现情欲）。当工作压力、疲惫、身体自卑等“刹车片”被踩下时，大脑会本能优先切断情欲通道，这属于极为正常的自我保护机制，绝非性冷淡。',
  },
  'pleasure-woman-on-top-mechanics': {
    articleId: 'pleasure-woman-on-top-mechanics',
    question: '在女性主导的女上位（Woman-on-top）体位中，其预防深部性交痛的核心解剖学优势是什么？',
    options: [
      '阴道容积会自然扩大两倍以上',
      '女性可自主控制下潜深度、进入角度（Coital Angle）与运动节奏，避免宫颈猛烈受撞',
      '阴蒂可以完全脱离任何身体接触',
    ],
    correctIndex: 1,
    explanation:
      '女上位赋予女性完全的主动权，能自由调整骨盆倾斜角与下潜深度，主动规避阴茎轴线对准宫颈造成的剧烈顶撞，同时可通过身体前倾实现阴蒂与耻骨联合的紧密贴合。',
  },
  'pleasure-side-lying-spooning': {
    articleId: 'pleasure-side-lying-spooning',
    question: '在体能透支或腰酸疲惫时，侧卧匙羹式（Spooning）在力学与生理上的最大优势是？',
    options: [
      '进入速度与冲击力达到峰值',
      '完全消除双方体重压迫，骨盆微倾（15~20度）实现盆底肌群深度放松，且易于长程慢速亲密',
      '必须借助专业吊床悬挂才能完成',
    ],
    correctIndex: 1,
    explanation:
      '侧卧位（匙羹式）无需双腿或腰腹承担体重压迫，骨盆自然微倾，能极大降低盆底肌张力与交感神经过度兴奋，解放双手进行抚触，适合疲惫时进行长程放松的温和探索。',
  },
  'pleasure-rear-entry-angles': {
    articleId: 'pleasure-rear-entry-angles',
    question: '针对约 20% 子宫后位（Retroverted Uterus）的女性，在尝试后入位时容易引发下腹钝痛，最有效的力学避坑调整是？',
    options: [
      '加快冲击速度以越过痛点',
      '在腹部或骨盆下垫硬枕、改变脊柱与大腿迎角，避免阴茎轴线笔直冲撞后倾的宫颈与直肠陷凹',
      '必须严格禁止任何形式的亲密接触',
    ],
    correctIndex: 1,
    explanation:
      '子宫后位女性的宫颈朝向前上方，子宫体倒向后方直肠陷凹。后入位时阴茎轴线易直接顶撞后穹窿与子宫后壁。在下腹部下方垫枕可使骨盆前倾并抬高臀位，有效改变力学进入角度并提供生理限位缓冲，规避深部撞击痛。',
  },
  'pleasure-vaginismus-pelvic-floor-therapy': {
    articleId: 'pleasure-vaginismus-pelvic-floor-therapy',
    question: '关于阴道痉挛（生殖器-骨盆疼痛与插入障碍），以下哪项是现代医学与盆底康复的权威共识？',
    options: [
      '阴道痉挛是盆底肌肉的不自主保护性痉挛，循序渐进的扩张器脱敏与盆底放松治疗有效率极高',
      '纯粹是当事人心理过度矫情或抗拒，只要伴侣多用蛮力强行插入就能彻底解决',
      '阴道痉挛是完全无法改善的先天性生殖器官畸形，没有任何医学手段可以治疗',
    ],
    correctIndex: 0,
    explanation:
      '阴道痉挛是耻骨尾骨肌等骨盆肌肉不受意识控制的反射性痉挛，强行插入会造成物理创伤与恐惧加剧。通过盆底肌生物反馈、手法松解以及患者完全自主掌控的阶梯式扩张器脱敏训练，绝大多数均可治愈。',
  },
};
