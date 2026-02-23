
export enum Difficulty {
  Beginner = '初级',
  Intermediate = '中级',
  Advanced = '高级'
}

export enum GrammarCategory {
  RelativeClause = '定语从句',
  AdverbialClause = '状语从句',
  NonFiniteVerb = '非谓语动词',
  Conjunction = '连词',
  Tense = '时态',
  Preposition = '介词',
  AbsoluteConstruction = '独立主格'
}

export interface Question {
  id: string;
  sentence: string; // Use "____" for blanks
  options: string[];
  correctAnswer: string;
  explanation: {
    rule: string;
    example: string;
    commonError: string;
  };
  difficulty: Difficulty;
  category: GrammarCategory;
}

export interface UserAnswer {
  questionId: string;
  selectedOption: string;
  isCorrect: boolean;
}
