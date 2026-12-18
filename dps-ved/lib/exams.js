// Shared exam data, used by Add Exam and by every page that lets you pick an exam.
import { schoolInfo } from './mockData';

export const EXAM_TYPES = ['Normal', 'Combined Exam', 'General Evaluation', 'Selective Exam'];

const seed = ['PA-II (11-12-COMMERCE)', 'PA-II (11-12-SCIENCE)', 'PA-II (3-7)', 'PA-II (8-10-CBSE)', 'PA-II (8-10-NEB)', 'TA-I (8-10-CBSE)', 'TA-I (8-10-NEB)'];
export const initialExams = seed.map((name, i) => ({ id: `EX${i + 1}`, name, type: 'Normal', role: 'Primary', primaryId: '', visible: true }));

// Exam years are Bikram Sambat years around the current academic year.
const current = parseInt(schoolInfo.academicYear, 10);
export const EXAM_YEARS = [current - 1, current, current + 1].map(String);
