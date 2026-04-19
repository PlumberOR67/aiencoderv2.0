import { COLOR_CATEGORIES, type Color, type Prediction, type TokenEmbedding } from '../types';

export function oneHotEncode<T extends string>(value: T, categories: readonly T[]): number[] {
  return categories.map((c) => (c === value ? 1 : 0));
}

export function tokenizeText(text: string): string[] {
  return text
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
}

export function generateFakeEmbedding(token: string, dim = 8): number[] {
  const lower = token.toLowerCase();
  const result: number[] = [];
  for (let i = 0; i < dim; i++) {
    let hash = i * 31 + 7;
    for (let j = 0; j < lower.length; j++) {
      hash = (hash * 131 + lower.charCodeAt(j) + i * 17) % 100003;
    }
    const value = ((hash / 100003) * 2 - 1);
    result.push(Math.round(value * 100) / 100);
  }
  return result;
}

export function averageVectors(vectors: number[][]): number[] {
  if (vectors.length === 0) return [];
  const dim = vectors[0].length;
  const sum = new Array(dim).fill(0);
  for (const v of vectors) {
    for (let i = 0; i < dim; i++) sum[i] += v[i];
  }
  return sum.map((s) => Math.round((s / vectors.length) * 100) / 100);
}

export function normalize(values: number[], ranges: Array<[number, number]>): number[] {
  return values.map((v, i) => {
    const [min, max] = ranges[i];
    if (max === min) return 0;
    const clamped = Math.max(min, Math.min(max, v));
    return Math.round(((clamped - min) / (max - min)) * 100) / 100;
  });
}

export function randomConfidence(min = 85, max = 95): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const COLOR_TO_CAR: Record<Color, string> = {
  'Красный': 'Спортивный автомобиль',
  'Синий': 'Семейный автомобиль',
  'Зелёный': 'Экологичный автомобиль',
};

export function classifyCategorical(color: Color): Prediction {
  return { label: COLOR_TO_CAR[color], confidence: randomConfidence() };
}

const PROFESSION_KEYWORDS: Record<string, string[]> = {
  'Frontend Developer': [
    'javascript', 'js', 'typescript', 'ts', 'react', 'vue', 'angular', 'svelte',
    'html', 'css', 'sass', 'scss', 'tailwind', 'bootstrap', 'webpack', 'vite',
    'next.js', 'nextjs', 'nuxt', 'redux', 'zustand', 'jquery', 'webgl', 'three.js',
  ],
  'Backend Developer': [
    'java', 'go', 'golang', 'c#', 'csharp', '.net', 'dotnet', 'node.js', 'nodejs',
    'express', 'nestjs', 'spring', 'spring boot', 'php', 'laravel', 'symfony',
    'ruby', 'rails', 'rest', 'graphql', 'microservices', 'grpc', 'kafka', 'rabbitmq',
  ],
  'Python Developer': [
    'python', 'django', 'flask', 'fastapi', 'celery', 'sqlalchemy',
  ],
  'Full-stack Developer': [
    'fullstack', 'full-stack', 'mern', 'mean', 'pern', 'jamstack',
  ],
  'Data Analyst': [
    'sql', 'excel', 'tableau', 'power bi', 'powerbi', 'looker', 'analytics',
    'reporting', 'bi', 'dax', 'google sheets', 'metabase', 'superset',
  ],
  'Data Scientist': [
    'pandas', 'numpy', 'scipy', 'jupyter', 'matplotlib', 'seaborn', 'r',
    'statistics', 'статистика', 'machine learning', 'data science', 'eda',
  ],
  'ML Engineer': [
    'tensorflow', 'pytorch', 'keras', 'scikit-learn', 'sklearn', 'mlops',
    'huggingface', 'transformers', 'llm', 'nlp', 'computer vision', 'cv',
    'deep learning', 'нейросети', 'ml', 'ai', 'opencv',
  ],
  'DevOps Engineer': [
    'docker', 'kubernetes', 'k8s', 'aws', 'gcp', 'azure', 'terraform', 'ansible',
    'jenkins', 'gitlab ci', 'github actions', 'ci/cd', 'helm', 'prometheus',
    'grafana', 'nginx', 'istio', 'vault',
  ],
  'iOS Developer': [
    'swift', 'swiftui', 'objective-c', 'ios', 'xcode', 'cocoa',
  ],
  'Android Developer': [
    'kotlin', 'android', 'jetpack', 'jetpack compose', 'android studio',
  ],
  'Cross-platform Mobile Developer': [
    'react native', 'react-native', 'flutter', 'dart', 'ionic', 'xamarin', 'expo',
  ],
  'Game Developer': [
    'unity', 'unreal', 'unreal engine', 'godot', 'c++', 'cpp', 'game design',
    'gamedev', 'game dev', 'blender', 'opengl', 'vulkan', 'directx', 'shader',
    'shaders', 'maya', '3d', 'геймдев',
  ],
  'QA Engineer': [
    'selenium', 'cypress', 'playwright', 'qa', 'testing', 'jest', 'junit',
    'postman', 'pytest', 'mocha', 'vitest', 'тестирование', 'autotests', 'testrail',
  ],
  'Cybersecurity Specialist': [
    'security', 'owasp', 'pentest', 'penetration testing', 'nmap', 'burp suite',
    'metasploit', 'кибербезопасность', 'wireshark', 'kali', 'soc', 'siem',
  ],
  'UX/UI Designer': [
    'figma', 'sketch', 'adobe xd', 'photoshop', 'illustrator', 'prototyping',
    'wireframe', 'design system', 'дизайн', 'ui', 'ux', 'invision', 'framer',
  ],
  'Project Manager': [
    'agile', 'scrum', 'kanban', 'jira', 'confluence', 'project management',
    'pmp', 'миро', 'miro', 'roadmap', 'okr',
  ],
  'System Administrator': [
    'bash', 'shell', 'linux', 'windows server', 'networking', 'dns', 'dhcp',
    'vpn', 'sysadmin', 'powershell', 'active directory', 'samba',
  ],
  'Database Administrator': [
    'postgresql', 'postgres', 'mysql', 'oracle', 'mongodb', 'redis', 'cassandra',
    'elasticsearch', 'dba', 'clickhouse', 'mssql',
  ],
  'Blockchain Developer': [
    'solidity', 'ethereum', 'web3', 'smart contracts', 'blockchain', 'defi',
    'nft', 'hardhat', 'truffle', 'rust', 'solana',
  ],
  'Embedded Engineer': [
    'embedded', 'firmware', 'arduino', 'esp32', 'stm32', 'rtos', 'микроконтроллеры',
    'verilog', 'fpga', 'i2c', 'spi', 'uart',
  ],
};

export function classifyText(tokens: string[], _avgVector: number[]): Prediction {
  if (tokens.length === 0) {
    return { label: 'Универсальный разработчик', confidence: randomConfidence(60, 75) };
  }

  const scores: Record<string, number> = {};
  const lowerTokens = tokens.map((t) => t.toLowerCase().trim());

  for (const [profession, keywords] of Object.entries(PROFESSION_KEYWORDS)) {
    let score = 0;
    for (const token of lowerTokens) {
      for (const kw of keywords) {
        if (token === kw || token.includes(kw) || kw.includes(token)) {
          score += token === kw ? 2 : 1;
          break;
        }
      }
    }
    if (score > 0) scores[profession] = score;
  }

  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  if (ranked.length === 0) {
    return { label: 'Универсальный разработчик', confidence: randomConfidence(60, 75) };
  }

  const [topLabel, topScore] = ranked[0];
  const baseConfidence = Math.min(96, 70 + topScore * 6);
  const jitter = Math.floor(Math.random() * 5) - 2;
  const confidence = Math.max(60, Math.min(98, baseConfidence + jitter));

  return { label: topLabel, confidence };
}

const LEVEL_LABELS = [
  'Junior — начинающий специалист',
  'Middle — специалист среднего уровня',
  'Senior — опытный специалист',
  'Lead — ведущий специалист',
];

const EXPECTED_INCOME_BY_LEVEL = [200_000, 500_000, 900_000, 1_500_000];

export function classifyNumeric(raw: number[]): Prediction {
  const [age, income, experience] = raw;

  let level: number;
  if (experience >= 12) level = 3;
  else if (experience >= 7) level = 2;
  else if (experience >= 3) level = 1;
  else level = 0;

  const expected = EXPECTED_INCOME_BY_LEVEL[level];
  if (income >= expected * 1.6 && level < 3) {
    level += 1;
  } else if (income > 0 && income < expected * 0.3 && experience < 5) {
    level = Math.max(0, level - 1);
  }

  if (age < 20 && level > 1) level = 1;

  const expectedFinal = EXPECTED_INCOME_BY_LEVEL[level];
  const incomeFits = income === 0 || (income >= expectedFinal * 0.5 && income <= expectedFinal * 2);
  const confidence = incomeFits ? randomConfidence(88, 96) : randomConfidence(70, 82);

  return { label: LEVEL_LABELS[level], confidence };
}

export { COLOR_CATEGORIES };
export type { Color, Prediction, TokenEmbedding };
