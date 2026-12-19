import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  increment,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType, safeId } from './client';
import type {
  AssignmentItem,
  BookmarkRecord,
  CertificateRecord,
  CourseItem,
  CourseReview,
  DiscussionComment,
  DiscussionThread,
  EnrollmentRecord,
  LeaderboardEntry,
  MistakeItem,
  StudyNote,
  SubmissionRecord,
  TestAttemptRecord,
  TestQuestion,
} from '../../types/boedu';
import { SEED_COURSES } from '../../data/categoriesAndCourses';
import { CORE_QUESTION_BANK } from '../../data/questionBank';
import { DEFAULT_ASSIGNMENTS } from '../../data/examsAndAssignments';

// --- Courses ---
export async function fetchAllCourses(): Promise<CourseItem[]> {
  try {
    const q = query(collection(db, 'courses'), limit(50));
    const snap = await getDocs(q);
    const custom: CourseItem[] = snap.docs
      .map((d) => {
        const data = d.data() as any;
        if (!data.published) return null;
        return {
          id: data.id || d.id,
          slug: data.slug || d.id,
          title: { uz: data.title, en: data.title, ru: data.title },
          shortDescription: { uz: data.description.slice(0, 140), en: data.description.slice(0, 140), ru: data.description.slice(0, 140) },
          description: { uz: data.description, en: data.description, ru: data.description },
          category: data.category,
          difficulty: data.difficulty,
          language: data.language,
          durationHours: Number(data.durationHours) || 1,
          lessonCount: Number(data.lessonCount) || 1,
          rating: 5.0,
          enrolledCount: 0,
          thumbnailUrl: data.thumbnailUrl || '',
          thumbnailTone: 'navy',
          author: data.author || 'BoEdu Admin',
          objectives: {
            uz: [data.description.slice(0, 100)],
            en: [data.description.slice(0, 100)],
            ru: [data.description.slice(0, 100)],
          },
          prerequisites: { uz: ['Asosiy bilimlar'], en: ['Basic foundation'], ru: ['Базовые знания'] },
          sections: [
            {
              id: `sec-${d.id}`,
              title: { uz: 'Asosiy bo‘lim', en: 'Core Module', ru: 'Основной модуль' },
              lessons: [
                {
                  id: `lesson-${d.id}-1`,
                  title: { uz: data.title, en: data.title, ru: data.title },
                  type: 'text',
                  durationMinutes: 20,
                  summary: { uz: data.description.slice(0, 140), en: data.description.slice(0, 140), ru: data.description.slice(0, 140) },
                  content: { uz: data.description, en: data.description, ru: data.description },
                },
              ],
            },
          ],
          createdAtIso: '2026-12-18',
          isCustom: true,
        } as CourseItem;
      })
      .filter(Boolean) as CourseItem[];
    return [...custom, ...SEED_COURSES];
  } catch (error) {
    console.warn('Could not load custom Firestore courses, falling back to core catalog:', error);
    return SEED_COURSES;
  }
}

export async function createAdminCourse(input: {
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  language: 'uz' | 'en' | 'ru';
  durationHours: number;
  lessonCount: number;
  thumbnailUrl?: string;
  author: string;
}): Promise<string> {
  const id = safeId(`${input.title}-${Date.now().toString(36)}`);
  const payload: Record<string, any> = {
    id,
    slug: id,
    title: input.title.trim().slice(0, 140),
    description: input.description.trim().slice(0, 2000),
    category: input.category.slice(0, 64),
    difficulty: input.difficulty,
    language: input.language,
    durationHours: Math.max(0, Math.min(500, Number(input.durationHours) || 1)),
    lessonCount: Math.max(1, Math.min(500, Number(input.lessonCount) || 1)),
    author: input.author.trim().slice(0, 100) || 'BoEdu Admin',
    published: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (input.thumbnailUrl?.trim()) {
    payload.thumbnailUrl = input.thumbnailUrl.trim().slice(0, 500);
  }
  try {
    await setDoc(doc(db, 'courses', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `courses/${id}`);
  }
}

// --- Course Reviews ---
export async function fetchCourseReviews(courseId: string): Promise<CourseReview[]> {
  try {
    const q = query(collection(db, 'courses', courseId, 'reviews'), orderBy('createdAt', 'desc'), limit(25));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CourseReview, 'id'>) }));
  } catch (error) {
    console.warn('Reviews fetch skipped:', error);
    return [];
  }
}

export async function addCourseReview(courseId: string, rating: number, comment: string, userName: string) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required');
  const reviewId = safeId(`${uid}-${Date.now().toString(36)}`);
  try {
    await setDoc(doc(db, 'courses', courseId, 'reviews', reviewId), {
      userId: uid,
      userName: userName.slice(0, 100),
      courseId,
      rating: Math.min(5, Math.max(1, Math.round(rating))),
      comment: comment.trim().slice(0, 1200),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `courses/${courseId}/reviews/${reviewId}`);
  }
}

// --- Enrollments ---
export async function fetchUserEnrollments(uid: string): Promise<EnrollmentRecord[]> {
  try {
    const q = query(collection(db, 'enrollments'), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EnrollmentRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'enrollments');
  }
}

export async function enrollInCourse(course: CourseItem, firstLessonId?: string): Promise<EnrollmentRecord> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const enrollmentId = safeId(`${uid}_${course.id}`);
  const payload = {
    userId: uid,
    courseId: course.id,
    courseTitle: course.title.uz.slice(0, 140),
    progressPercent: 0,
    completedLessonIds: [] as string[],
    lastLessonId: firstLessonId || '',
    status: 'active' as const,
    enrolledAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  try {
    const ref = doc(db, 'enrollments', enrollmentId);
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      await setDoc(ref, payload);
    }
    return { id: enrollmentId, ...payload, enrolledAt: new Date(), updatedAt: new Date() };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `enrollments/${enrollmentId}`);
  }
}

export async function updateLessonProgress(
  courseId: string,
  lessonId: string,
  totalLessons: number,
  markDone: boolean
): Promise<{ progressPercent: number; completedLessonIds: string[]; status: 'active' | 'completed' }> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const enrollmentId = safeId(`${uid}_${courseId}`);
  const ref = doc(db, 'enrollments', enrollmentId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      throw new Error('Enrollment not found');
    }
    const data = snap.data() as EnrollmentRecord;
    const setIds = new Set<string>(data.completedLessonIds || []);
    if (markDone) setIds.add(lessonId);
    const completedLessonIds = Array.from(setIds).slice(0, 200);
    const progressPercent = Math.min(100, Math.round((completedLessonIds.length / Math.max(1, totalLessons)) * 100));
    const status: 'active' | 'completed' = progressPercent >= 100 ? 'completed' : 'active';
    await updateDoc(ref, {
      completedLessonIds,
      progressPercent,
      lastLessonId: lessonId,
      status,
      updatedAt: serverTimestamp(),
    });
    return { progressPercent, completedLessonIds, status };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `enrollments/${enrollmentId}`);
  }
}

// --- Notes ---
export async function fetchUserNotes(uid: string): Promise<StudyNote[]> {
  try {
    const q = query(collection(db, 'user_notes'), where('userId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyNote, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'user_notes');
  }
}

export async function saveUserNote(courseId: string, lessonId: string, title: string, content: string): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Auth required');
  const noteId = safeId(`${uid}_${courseId}_${lessonId}`);
  const ref = doc(db, 'user_notes', noteId);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        title: title.trim().slice(0, 140),
        content: content.trim().slice(0, 5000),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: uid,
        courseId: courseId.slice(0, 128),
        lessonId: lessonId.slice(0, 128),
        title: title.trim().slice(0, 140),
        content: content.trim().slice(0, 5000),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return noteId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `user_notes/${noteId}`);
  }
}

export async function deleteUserNote(noteId: string) {
  try {
    await deleteDoc(doc(db, 'user_notes', noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `user_notes/${noteId}`);
  }
}

// --- Bookmarks ---
export async function fetchUserBookmarks(uid: string): Promise<BookmarkRecord[]> {
  try {
    const q = query(collection(db, 'bookmarks'), where('userId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BookmarkRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'bookmarks');
  }
}

export async function toggleBookmark(itemType: 'course' | 'lesson' | 'question', itemId: string, title: string, subject?: string): Promise<boolean> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Auth required');
  const bookmarkId = safeId(`${uid}_${itemType}_${itemId}`);
  const ref = doc(db, 'bookmarks', bookmarkId);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await deleteDoc(ref);
      return false;
    }
    const payload: Record<string, any> = {
      userId: uid,
      itemType,
      itemId: itemId.slice(0, 128),
      title: title.trim().slice(0, 200),
      createdAt: serverTimestamp(),
    };
    if (subject) payload.subject = subject.slice(0, 80);
    await setDoc(ref, payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `bookmarks/${bookmarkId}`);
  }
}

// --- Test Bank ---
export async function fetchAllQuestions(): Promise<TestQuestion[]> {
  try {
    const q = query(collection(db, 'test_questions'), limit(150));
    const snap = await getDocs(q);
    const custom: TestQuestion[] = snap.docs.map((d) => {
      const data = d.data() as any;
      return {
        id: data.id || d.id,
        subject: data.subject,
        topic: data.topic,
        difficulty: data.difficulty,
        language: data.language,
        questionType: data.questionType || 'single_choice',
        prompt: data.prompt,
        options: data.options || [],
        correctIndex: Number(data.correctIndex) || 0,
        explanation: data.explanation || '',
        source: data.source || 'BoEdu Admin',
        attribution: 'BoEdu Admin',
        tags: [data.subject],
        isCustom: true,
      };
    });
    return [...custom, ...CORE_QUESTION_BANK];
  } catch {
    return CORE_QUESTION_BANK;
  }
}

export async function createAdminQuestion(q: {
  subject: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  language: 'uz' | 'en' | 'ru';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Auth required');
  const id = safeId(`custom-${q.subject}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`);
  try {
    await setDoc(doc(db, 'test_questions', id), {
      id,
      subject: q.subject.slice(0, 80),
      topic: q.topic.slice(0, 120),
      difficulty: q.difficulty,
      language: q.language,
      questionType: 'single_choice',
      prompt: q.prompt.trim().slice(0, 2000),
      options: q.options.slice(0, 6).map((o) => o.trim()),
      correctIndex: Math.min(Math.max(0, q.correctIndex), q.options.length - 1),
      explanation: q.explanation.trim().slice(0, 2000),
      source: q.source.trim().slice(0, 200) || 'BoEdu Original',
      createdBy: uid,
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `test_questions/${id}`);
  }
}

// --- Test Attempts & Mistakes ---
export async function recordTestAttempt(attempt: Omit<TestAttemptRecord, 'id' | 'userId' | 'createdAt'>): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Auth required');
  const id = safeId(`att-${uid.slice(0, 8)}-${Date.now().toString(36)}`);
  try {
    await setDoc(doc(db, 'test_attempts', id), {
      userId: uid,
      mode: attempt.mode,
      subject: attempt.subject.slice(0, 80),
      title: attempt.title.slice(0, 160),
      totalQuestions: Math.max(1, attempt.totalQuestions),
      correctCount: Math.max(0, attempt.correctCount),
      incorrectCount: Math.max(0, attempt.incorrectCount),
      unansweredCount: Math.max(0, attempt.unansweredCount),
      scorePercent: Math.min(100, Math.max(0, Math.round(attempt.scorePercent))),
      durationSeconds: Math.max(0, Math.round(attempt.durationSeconds)),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `test_attempts/${id}`);
  }
}

export async function fetchUserAttempts(uid: string): Promise<TestAttemptRecord[]> {
  try {
    const q = query(collection(db, 'test_attempts'), where('userId', '==', uid), limit(60));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestAttemptRecord, 'id'>) }));
    return items.sort((a, b) => {
      const ta = a.createdAt?.toMillis?.() || 0;
      const tb = b.createdAt?.toMillis?.() || 0;
      return tb - ta;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'test_attempts');
  }
}

export async function upsertMistake(question: TestQuestion, resolved: boolean) {
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  const id = safeId(`${uid}_${question.id}`);
  const ref = doc(db, 'mistakes', id);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const curr = snap.data() as MistakeItem;
      await updateDoc(ref, {
        wrongAttempts: resolved ? curr.wrongAttempts : Math.min(1000, curr.wrongAttempts + 1),
        resolved,
        updatedAt: serverTimestamp(),
      });
    } else if (!resolved) {
      await setDoc(ref, {
        userId: uid,
        questionId: question.id.slice(0, 128),
        subject: question.subject.slice(0, 80),
        topic: question.topic.slice(0, 120),
        wrongAttempts: 1,
        resolved: false,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    console.warn('Mistake sync warning:', error);
  }
}

export async function fetchUserMistakes(uid: string): Promise<MistakeItem[]> {
  try {
    const q = query(collection(db, 'mistakes'), where('userId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MistakeItem, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'mistakes');
  }
}

// --- Assignments & Submissions ---
export async function fetchAssignments(): Promise<AssignmentItem[]> {
  try {
    const snap = await getDocs(query(collection(db, 'assignments'), limit(40)));
    const custom = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AssignmentItem, 'id'>) }));
    return [...custom, ...DEFAULT_ASSIGNMENTS];
  } catch {
    return DEFAULT_ASSIGNMENTS;
  }
}

export async function createAdminAssignment(input: { title: string; subject: string; description: string; deadline: string }) {
  const id = safeId(`assign-${Date.now().toString(36)}`);
  try {
    await setDoc(doc(db, 'assignments', id), {
      id,
      title: input.title.trim().slice(0, 160),
      subject: input.subject.trim().slice(0, 80),
      description: input.description.trim().slice(0, 2500),
      deadline: input.deadline.trim().slice(0, 40),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `assignments/${id}`);
  }
}

export async function submitAssignment(
  assignment: AssignmentItem,
  studentName: string,
  answerText: string,
  attachmentUrl?: string
) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Auth required');
  const id = safeId(`${uid}_${assignment.id}`);
  const ref = doc(db, 'submissions', id);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const patch: Record<string, any> = {
        answerText: answerText.trim().slice(0, 5000),
        updatedAt: serverTimestamp(),
      };
      if (attachmentUrl?.trim()) patch.attachmentUrl = attachmentUrl.trim().slice(0, 500);
      await updateDoc(ref, patch);
    } else {
      const payload: Record<string, any> = {
        userId: uid,
        studentName: studentName.trim().slice(0, 100),
        assignmentId: assignment.id.slice(0, 128),
        assignmentTitle: assignment.title.slice(0, 160),
        answerText: answerText.trim().slice(0, 5000),
        status: 'submitted',
        submittedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (attachmentUrl?.trim()) payload.attachmentUrl = attachmentUrl.trim().slice(0, 500);
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `submissions/${id}`);
  }
}

export async function fetchUserSubmissions(uid: string): Promise<SubmissionRecord[]> {
  try {
    const q = query(collection(db, 'submissions'), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SubmissionRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'submissions');
  }
}

// --- Certificates ---
export async function issueCertificate(input: {
  studentName: string;
  title: string;
  certificateType: 'course_completion' | 'achievement';
  referenceId: string;
}): Promise<CertificateRecord> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Auth required');
  const id = safeId(`BOEDU-${input.referenceId.slice(0, 8)}-${uid.slice(0, 6)}`).toUpperCase();
  const ref = doc(db, 'certificates', id);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) return { id: snap.id, ...(snap.data() as Omit<CertificateRecord, 'id'>) };
    const payload = {
      id,
      userId: uid,
      studentName: input.studentName.trim().slice(0, 100),
      title: input.title.trim().slice(0, 160),
      certificateType: input.certificateType,
      referenceId: input.referenceId.slice(0, 128),
      issuedAt: serverTimestamp(),
      issuer: 'BoEdu Platform',
    };
    await setDoc(ref, payload);
    return { ...payload, issuedAt: new Date() };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `certificates/${id}`);
  }
}

export async function fetchUserCertificates(uid: string): Promise<CertificateRecord[]> {
  try {
    const q = query(collection(db, 'certificates'), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CertificateRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'certificates');
  }
}

export async function verifyCertificateById(certId: string): Promise<CertificateRecord | null> {
  const cleanId = certId.trim();
  if (!cleanId || !/^[a-zA-Z0-9_\-]+$/.test(cleanId)) return null;
  try {
    const snap = await getDoc(doc(db, 'certificates', cleanId));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<CertificateRecord, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `certificates/${cleanId}`);
  }
}

// --- Leaderboard ---
export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const q = query(collection(db, 'leaderboard'), orderBy('xp', 'desc'), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as LeaderboardEntry);
  } catch {
    return [];
  }
}

// --- Community Discussions ---
export async function fetchDiscussions(): Promise<DiscussionThread[]> {
  try {
    const q = query(collection(db, 'discussions'), orderBy('createdAt', 'desc'), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DiscussionThread, 'id'>) }));
  } catch {
    return [];
  }
}

export async function createDiscussion(authorName: string, category: string, title: string, body: string) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Auth required');
  const id = safeId(`disc-${Date.now().toString(36)}`);
  try {
    await setDoc(doc(db, 'discussions', id), {
      authorId: uid,
      authorName: authorName.trim().slice(0, 100),
      category: category.trim().slice(0, 80),
      title: title.trim().slice(0, 160),
      body: body.trim().slice(0, 3000),
      replyCount: 0,
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `discussions/${id}`);
  }
}

export async function fetchComments(discussionId: string): Promise<DiscussionComment[]> {
  try {
    const q = query(collection(db, 'discussions', discussionId, 'comments'), orderBy('createdAt', 'asc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DiscussionComment, 'id'>) }));
  } catch {
    return [];
  }
}

export async function addComment(discussionId: string, authorName: string, body: string) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Auth required');
  const commentId = safeId(`cmt-${Date.now().toString(36)}`);
  try {
    await setDoc(doc(db, 'discussions', discussionId, 'comments', commentId), {
      authorId: uid,
      authorName: authorName.trim().slice(0, 100),
      body: body.trim().slice(0, 2000),
      createdAt: serverTimestamp(),
    });
    await updateDoc(doc(db, 'discussions', discussionId), {
      replyCount: increment(1),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `discussions/${discussionId}/comments/${commentId}`);
  }
}
