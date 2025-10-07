import { User, ApplicationRequest, UserRole, RequestStatus, RequestType, LeaveType } from './types';

export const USERS: User[] = [
  { id: 'hod1', name: 'Dr. Yogesh Kumar', email: 'hod@slms.edu', role: UserRole.HOD },
  { id: 'teacher1', name: 'Mr. Siva Barath', email: 'teacher1@slms.edu', role: UserRole.TEACHER },
  { id: 'teacher2', name: 'Ms. Anjali Menon', email: 'teacher2@slms.edu', role: UserRole.TEACHER },
  { id: 'student1', name: 'Shyam Kumar', email: 'student1@slms.edu', role: UserRole.STUDENT, teacherId: 'teacher1', class: 'CSE-A' },
  { id: 'student2', name: 'Soorya Krishnan', email: 'student2@slms.edu', role: UserRole.STUDENT, teacherId: 'teacher1', class: 'CSE-A' },
  { id: 'student3', name: 'Priya Sharma', email: 'student3@slms.edu', role: UserRole.STUDENT, teacherId: 'teacher2', class: 'ECE-B' },
  { id: 'student4', name: 'Rohan Verma', email: 'student4@slms.edu', role: UserRole.STUDENT, teacherId: 'teacher2', class: 'ECE-B' },
];

export const INITIAL_REQUESTS: ApplicationRequest[] = [
  {
    id: 'req1',
    studentId: 'student1',
    studentName: 'Shyam Kumar',
    type: RequestType.LEAVE,
    date: '2024-07-28',
    status: RequestStatus.PENDING,
    reason: 'Family function.',
    leaveType: LeaveType.FULL_DAY,
    submittedAt: new Date('2024-07-26T10:00:00Z').toISOString(),
  },
  {
    id: 'req2',
    studentId: 'student2',
    studentName: 'Soorya Krishnan',
    type: RequestType.OD,
    date: '2024-07-29',
    status: RequestStatus.PENDING,
    event: 'Attending technical symposium at another college.',
    document: null,
    submittedAt: new Date('2024-07-27T14:30:00Z').toISOString(),
  },
  {
    id: 'req3',
    studentId: 'student3',
    studentName: 'Priya Sharma',
    type: RequestType.LEAVE,
    date: '2024-07-25',
    status: RequestStatus.APPROVED,
    reason: 'Medical appointment.',
    leaveType: LeaveType.HALF_DAY,
    submittedAt: new Date('2024-07-24T09:00:00Z').toISOString(),
    remarks: 'Approved. Please submit a medical certificate upon return.'
  },
  {
    id: 'req4',
    studentId: 'student4',
    studentName: 'Rohan Verma',
    type: RequestType.OD,
    date: '2024-07-22',
    status: RequestStatus.FORWARDED_TO_HOD,
    event: 'Inter-college sports competition.',
    document: null,
    submittedAt: new Date('2024-07-20T11:00:00Z').toISOString(),
    remarks: 'Verified participation. Forwarding for final approval.'
  },
  {
    id: 'req5',
    studentId: 'student1',
    studentName: 'Shyam Kumar',
    type: RequestType.LEAVE,
    date: '2024-06-15',
    status: RequestStatus.APPROVED,
    reason: 'Personal reasons.',
    leaveType: LeaveType.FULL_DAY,
    submittedAt: new Date('2024-06-13T18:00:00Z').toISOString(),
  },
];