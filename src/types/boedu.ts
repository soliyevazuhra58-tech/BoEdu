export type Language = 'uz' | 'en' | 'ru';

export type UserRole = 'student' | 'admin';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

export type LessonType = 'text' | 'pdf' | 'resource' | 'exercise';

export type TestMode = 'practice' | 'exam' | 'daily' | 'mistake_review' | 'solution';

export type SubjectKey =
  | 'mathematics'
  | 'english'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'history'
  | 'informatics'
  | 'uzbek_literature';

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  role: UserRole;
  language: Language;
  interests?: string[];
  goal?: string;
  level?: Difficulty;
  onboardingCompleted: boolean;
  xp: number;
  streakDays: number;
  lastActiveDate?: string;
  totalStudyMinutes: number;
  createdAt: any;
  updatedAt: any;
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  xp: number;
  streakDays: number;
  levelNumber: number;
  updatedAt: any;
}

export interface CategoryItem {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  courseCount: number;
  questionCount: number;
}

export interface LessonQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty?: QuestionDifficulty;
  topic?: string;
}

export interface LessonItem {
  id: string;
  title: Record<Language, string>;
  type: LessonType;
  durationMinutes: number;
  summary: Record<Language, string>;
  content: Record<Language, string>;
  resourceUrl?: string;
  resourceLabel?: Record<Language, string>;
  exercisePrompt?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  quizQuestions?: LessonQuizQuestion[];
}

export interface CourseSection {
  id: string;
  title: Record<Language, string>;
  lessons: LessonItem[];
}

export interface CourseItem {
  id: string;
  slug: string;
  title: Record<Language, string>;
  shortDescription: Record<Language, string>;
  description: Record<Language, string>;
  category: string;
  difficulty: Difficulty;
  language: Language;
  durationHours: number;
  lessonCount: number;
  rating: number;
  enrolledCount: number;
  thumbnailUrl?: string;
  thumbnailTone: 'navy' | 'emerald' | 'slate' | 'teal';
  author: string;
  objectives: Record<Language, string[]>;
  prerequisites: Record<Language, string[]>;
  sections: CourseSection[];
  createdAtIso: string;
  isCustom?: boolean;
}

export interface EnrollmentRecord {
  id: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  progressPercent: number;
  completedLessonIds: string[];
  lastLessonId?: string;
  status: 'active' | 'completed';
  enrolledAt: any;
  updatedAt: any;
}

export interface StudyNote {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  title: string;
  content: string;
  createdAt: any;
  updatedAt: any;
}

export interface BookmarkRecord {
  id: string;
  userId: string;
  itemType: 'course' | 'lesson' | 'question';
  itemId: string;
  title: string;
  subject?: string;
  createdAt: any;
}

export interface TestQuestion {
  id: string;
  subject: SubjectKey;
  topic: string;
  difficulty: QuestionDifficulty;
  language: Language;
  questionType: 'single_choice' | 'multiple_choice' | 'true_false' | 'numeric';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
  attribution: string;
  tags: string[];
  isCustom?: boolean;
}

export interface TestAttemptRecord {
  id: string;
  userId: string;
  mode: 'practice' | 'exam' | 'daily' | 'mistake_review';
  subject: string;
  title: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  scorePercent: number;
  durationSeconds: number;
  createdAt: any;
}

export interface MistakeItem {
  id: string;
  userId: string;
  questionId: string;
  subject: string;
  topic: string;
  wrongAttempts: number;
  resolved: boolean;
  updatedAt: any;
}

export interface ExamTemplate {
  id: string;
  title: Record<Language, string>;
  subject: SubjectKey | 'mixed';
  durationMinutes: number;
  questionCount: number;
  difficulty: QuestionDifficulty | 'mixed';
  description: Record<Language, string>;
  passingScore: number;
}

export interface AssignmentItem {
  id: string;
  title: string;
  subject: string;
  description: string;
  deadline: string;
  createdAt?: any;
}

export interface SubmissionRecord {
  id: string;
  userId: string;
  studentName: string;
  assignmentId: string;
  assignmentTitle: string;
  answerText: string;
  attachmentUrl?: string;
  status: 'submitted' | 'reviewed' | 'needs_revision';
  feedback?: string;
  submittedAt: any;
  updatedAt: any;
}

export interface CertificateRecord {
  id: string;
  userId: string;
  studentName: string;
  title: string;
  certificateType: 'course_completion' | 'achievement';
  referenceId: string;
  issuedAt: any;
  issuer: string;
}

export interface DiscussionThread {
  id: string;
  authorId: string;
  authorName: string;
  category: string;
  title: string;
  body: string;
  replyCount: number;
  createdAt: any;
}

export interface DiscussionComment {
  id: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: any;
}

export interface CourseReview {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  rating: number;
  comment: string;
  createdAt: any;
}

export interface AchievementDef {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  xpReward: number;
  check: (stats: StudentStats) => boolean;
}

export interface StudentStats {
  enrolledCount: number;
  completedCourses: number;
  completedLessons: number;
  testAttempts: number;
  questionsAnswered: number;
  streakDays: number;
  certificatesCount: number;
  xp: number;
}
