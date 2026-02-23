import { Difficulty, GrammarCategory, Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: '1',
    sentence: '______ tired, she still finished the report.',
    options: ['Although', 'Because', 'Unless', 'Since'],
    correctAnswer: 'Although',
    explanation: {
      rule: 'Although 引导让步状语从句，表示“尽管”。句意为：尽管很累，她还是完成了报告。',
      example: 'Although it was raining, we went out for a walk.',
      commonError: '容易误用 Because (因为)，但句中 she still finished 表明前后是转折/让步关系。'
    },
    difficulty: Difficulty.Intermediate,
    category: GrammarCategory.AdverbialClause
  },
  {
    id: '2',
    sentence: 'The boy ______ is wearing a red hat is my brother.',
    options: ['who', 'which', 'whose', 'whom'],
    correctAnswer: 'who',
    explanation: {
      rule: 'who 引导定语从句，先行词是人 (The boy)，且在从句中作主语。',
      example: 'The girl who lives next door is a teacher.',
      commonError: '误用 which (先行词是物) 或 whose (表示所属关系)。'
    },
    difficulty: Difficulty.Beginner,
    category: GrammarCategory.RelativeClause
  },
  {
    id: '3',
    sentence: '______ the homework, the student went out to play.',
    options: ['Finished', 'Finishing', 'To finish', 'Having finished'],
    correctAnswer: 'Having finished',
    explanation: {
      rule: 'Having finished 是现在分词的完成式，表示动作发生在主句动作 (went out) 之前。',
      example: 'Having seen the film, I don\'t want to see it again.',
      commonError: '误用 Finished (过去分词通常表示被动) 或 Finishing (表示同时发生)。'
    },
    difficulty: Difficulty.Advanced,
    category: GrammarCategory.NonFiniteVerb
  },
  {
    id: '4',
    sentence: 'I will go to the park ______ it rains tomorrow.',
    options: ['unless', 'if', 'when', 'because'],
    correctAnswer: 'unless',
    explanation: {
      rule: 'unless 相当于 if...not，意为“除非”。句意：除非明天下午，否则我会去公园。',
      example: 'I won\'t go unless you come with me.',
      commonError: '误用 if，导致逻辑相反。'
    },
    difficulty: Difficulty.Beginner,
    category: GrammarCategory.AdverbialClause
  },
  {
    id: '5',
    sentence: 'This is the city ______ I was born.',
    options: ['where', 'which', 'that', 'when'],
    correctAnswer: 'where',
    explanation: {
      rule: 'where 引导定语从句，先行词是地点 (the city)，且在从句中作地点状语。',
      example: 'The house where I live is very old.',
      commonError: '误用 which，which 在从句中需作主语或宾语。'
    },
    difficulty: Difficulty.Intermediate,
    category: GrammarCategory.RelativeClause
  },
  {
    id: '6',
    sentence: 'Weather ______, we will go for a picnic.',
    options: ['permitting', 'permitted', 'to permit', 'permits'],
    correctAnswer: 'permitting',
    explanation: {
      rule: '这是独立主格结构。Weather 与 permit 是主动关系，故使用现在分词 permitting。',
      example: 'Time permitting, we will visit the Great Wall.',
      commonError: '误用 permits (这会变成两个句子，缺少连词)。'
    },
    difficulty: Difficulty.Advanced,
    category: GrammarCategory.AbsoluteConstruction
  },
  {
    id: '7',
    sentence: 'He spoke so fast ______ I couldn\'t follow him.',
    options: ['that', 'which', 'as', 'than'],
    correctAnswer: 'that',
    explanation: {
      rule: 'so...that... 引导结果状语从句，意为“如此...以至于...”。',
      example: 'It was so cold that the river froze.',
      commonError: '误用 which 引导定语从句。'
    },
    difficulty: Difficulty.Beginner,
    category: GrammarCategory.AdverbialClause
  },
  {
    id: '8',
    sentence: 'The book ______ you lent me is very interesting.',
    options: ['that', 'who', 'whose', 'where'],
    correctAnswer: 'that',
    explanation: {
      rule: 'that 引导定语从句，先行词是物 (The book)，在从句中作宾语。',
      example: 'The cake that I made is delicious.',
      commonError: '误用 who (先行词是人)。'
    },
    difficulty: Difficulty.Beginner,
    category: GrammarCategory.RelativeClause
  },
  {
    id: '9',
    sentence: 'I don\'t know ______ he will come or not.',
    options: ['whether', 'if', 'that', 'when'],
    correctAnswer: 'whether',
    explanation: {
      rule: 'whether...or not 是固定搭配，表示“是否”。',
      example: 'I wonder whether it will rain or not.',
      commonError: '虽然 if 也可以表示“是否”，但在 or not 紧跟在后面时通常用 whether。'
    },
    difficulty: Difficulty.Intermediate,
    category: GrammarCategory.Conjunction
  },
  {
    id: '10',
    sentence: '______ by the noise, the baby started to cry.',
    options: ['Woken', 'Waking', 'To wake', 'Wake'],
    correctAnswer: 'Woken',
    explanation: {
      rule: '过去分词 Woken 作状语，表示被动和完成。婴儿是被吵醒的。',
      example: 'Deeply moved by the story, she cried.',
      commonError: '误用 Waking (主动关系)。'
    },
    difficulty: Difficulty.Intermediate,
    category: GrammarCategory.NonFiniteVerb
  }
];

export const ENCOURAGEMENT_MESSAGES = {
  perfect: ['太棒了！你是语法大师！', '完美！继续保持！', '无可挑剔的表现！'],
  good: ['做得不错！再接再厉！', '很棒的尝试，离完美很近了！', '你的进步显而易见！'],
  keepTrying: ['别灰心，语法需要多加练习！', '加油，看解析能学到更多哦！', '下一次一定会更好！']
};
