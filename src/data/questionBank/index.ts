import type { SubjectKey, TestQuestion } from '../../types/boedu';
import {
  buildMathQuestions,
  buildPhysicsQuestions,
  buildChemistryQuestions,
  buildInformaticsQuestions,
} from './stemQuestions';
import {
  buildEnglishQuestions,
  buildBiologyQuestions,
  buildHistoryQuestions,
  buildUzbekLiteratureQuestions,
} from './humanitiesQuestions';
import {
  buildExpandedMathQuestions,
  buildExpandedEnglishQuestions,
  buildExpandedPhysicsQuestions,
  buildExpandedChemistryQuestions,
  buildExpandedBiologyQuestions,
  buildExpandedHistoryQuestions,
  buildExpandedInformaticsQuestions,
  buildExpandedUzbekLitQuestions,
} from './expandedQuestions';
import {
  buildMegaMathQuestions,
  buildMegaEnglishQuestions,
  buildMegaPhysicsQuestions,
  buildMegaChemistryQuestions,
  buildMegaBiologyQuestions,
  buildMegaHistoryQuestions,
  buildMegaInformaticsQuestions,
  buildMegaUzbekLitQuestions,
} from './megaQuestions';

export const CORE_QUESTION_BANK: TestQuestion[] = [
  ...buildMathQuestions(),
  ...buildExpandedMathQuestions(),
  ...buildMegaMathQuestions(),
  ...buildEnglishQuestions(),
  ...buildExpandedEnglishQuestions(),
  ...buildMegaEnglishQuestions(),
  ...buildPhysicsQuestions(),
  ...buildExpandedPhysicsQuestions(),
  ...buildMegaPhysicsQuestions(),
  ...buildChemistryQuestions(),
  ...buildExpandedChemistryQuestions(),
  ...buildMegaChemistryQuestions(),
  ...buildBiologyQuestions(),
  ...buildExpandedBiologyQuestions(),
  ...buildMegaBiologyQuestions(),
  ...buildHistoryQuestions(),
  ...buildExpandedHistoryQuestions(),
  ...buildMegaHistoryQuestions(),
  ...buildInformaticsQuestions(),
  ...buildExpandedInformaticsQuestions(),
  ...buildMegaInformaticsQuestions(),
  ...buildUzbekLiteratureQuestions(),
  ...buildExpandedUzbekLitQuestions(),
  ...buildMegaUzbekLitQuestions(),
];

export const SUBJECT_DISTRIBUTION: Array<{ subject: SubjectKey; target: number; count: number }> = [
  { subject: 'mathematics', target: 200, count: CORE_QUESTION_BANK.filter((q) => q.subject === 'mathematics').length },
  { subject: 'english', target: 190, count: CORE_QUESTION_BANK.filter((q) => q.subject === 'english').length },
  { subject: 'physics', target: 120, count: CORE_QUESTION_BANK.filter((q) => q.subject === 'physics').length },
  { subject: 'chemistry', target: 120, count: CORE_QUESTION_BANK.filter((q) => q.subject === 'chemistry').length },
  { subject: 'biology', target: 110, count: CORE_QUESTION_BANK.filter((q) => q.subject === 'biology').length },
  { subject: 'history', target: 110, count: CORE_QUESTION_BANK.filter((q) => q.subject === 'history').length },
  { subject: 'informatics', target: 105, count: CORE_QUESTION_BANK.filter((q) => q.subject === 'informatics').length },
  { subject: 'uzbek_literature', target: 105, count: CORE_QUESTION_BANK.filter((q) => q.subject === 'uzbek_literature').length },
];
