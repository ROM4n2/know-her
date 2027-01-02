/**
 * Intimacy 分类的每日速测题条（ADR-0002）。
 * 由 dailyQuiz.ts 聚合，请勿直接按文件顺序轮换——题库按文章 ID 索引。
 */

import type { QuizItem } from './types';

export const intimacyQuizzes: Record<string, QuizItem> = {
  'intimacy-fries-consent': {
    articleId: 'intimacy-fries-consent',
    question: '亲密关系知情同意 FRIES 法则中，字母“R（Reversible，可撤回的）”代表什么？',
    options: [
      '一旦同意就不能再反悔',
      '同意是随时可撤回的，任何阶段只要一方喊停必须立即得到无条件尊重',
      '同意必须录音或留下书面协议',
    ],
    correctIndex: 1,
    explanation:
      '可撤回性（Reversible）是知情同意的基石。同意仅针对当下的具体动作，哪怕进行到任何一步，只要有任何一方感到犹豫或不适，都可以立即喊停。',
  },
  'intimacy-sti-prevention': {
    articleId: 'intimacy-sti-prevention',
    question: '性伴侣的外生殖器看起来完全干爽正常、没有任何红肿溃疡，是否意味着肯定没有性传播感染？',
    options: [
      '是的，健康肉眼一看便知',
      '不能，超过 70% 的衣原体、HPV 等性传播感染呈‘无症状隐匿状态’，没有症状不等于没有病原体',
      '只要洗个热水澡就能完全消除风险',
    ],
    correctIndex: 1,
    explanation:
      '性传播感染（STIs）极具隐蔽性，绝大多数感染者（尤其是衣原体、淋病、HPV 早期）没有任何自觉不适和肉眼可见皮损，但同样具有完全的传染性。全程正确使用安全套是阻断隐匿传播最有效的双重屏障。',
  },
  'intimacy-healthy-boundaries': {
    articleId: 'intimacy-healthy-boundaries',
    question: '伴侣每天严格翻查手机聊天记录、强迫你删掉所有异性朋友并切断闺蜜社交，这属于？',
    options: [
      '“因为太爱我、在乎我”，是爱意深沉的表现',
      '典型的亲密关系控制与精神情感虐待（心理控制红线）',
      '情侣之间的正常情趣互动',
    ],
    correctIndex: 1,
    explanation:
      '世界卫生组织（WHO）将隔离社交圈、剥夺独立自主权与侵犯隐私明确界定为亲密伴侣暴力中的“控制与情感虐待”行为。健康的关系建立在相互尊重信任和平等边界之上，控制绝不是爱。',
  },
  'intimacy-sexual-boundary-saying-no': {
    articleId: 'intimacy-sexual-boundary-saying-no',
    question: '根据国际公认的积极知情同意（FRIES）黄金法则，关于在亲密过程中表达拒绝与撤回同意，以下说法正确的是？',
    options: [
      '只要最开始答应了亲吻或前戏，中途就绝对没有权利喊停',
      '同意具有随时可撤回性（Reversible），在亲密行为的任何阶段任何一方说“停”都必须被无条件立即尊重',
      '沉默或不反抗就等于双方达成了充分的知情同意',
    ],
    correctIndex: 1,
    explanation:
      'FRIES 原则强调同意是自愿的、可撤回的（Reversible）、知情的、热情的且具体的。亲密过程中的同意不是一次签署终身有效的契约，任何一方在任何时候感到不适都可以喊停，且这一界限必须得到伴侣的绝对尊重。',
  },
  'intimacy-digital-boundaries': {
    articleId: 'intimacy-digital-boundaries',
    question: '伴侣同意借手机查一笔订单，这次同意还包括什么？',
    options: [
      '也同意查看聊天记录，只要不截图',
      '也同意保留解锁密码，方便下次使用',
      '只包括查订单，其他用途需要另问',
    ],
    correctIndex: 2,
    explanation: '一次同意有具体用途。借手机查订单，不等于同意翻看私信或保留密码；用途变了，就需要重新确认。',
  },
  'intimacy-gender': {
    articleId: 'intimacy-gender',
    question: '按照世界卫生组织的定义，“社会性别（gender）”与“生理性别（sex）”是什么关系？',
    options: [
      '两者是同一个概念的不同叫法，可以互换使用',
      '性别是社会建构的角色、行为与期望，它与生理性别相互作用，但并不相同',
      '性别完全由染色体决定，终其一生不会改变',
    ],
    correctIndex: 1,
    explanation:
      'WHO 指出：性别指一个社会认为适合男性、女性及非二元身份者的角色、行为、属性与机会，随时间与地点变化，并在人与人的关系中反映权力分配；它与生物性别相互作用，但与之不同。偏离既定性别规范的人常遭遇污名与社会排斥，进而影响健康。',
  },
};
