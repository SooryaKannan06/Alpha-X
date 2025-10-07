
export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  HOD = 'HOD',
}

export enum RequestType {
  LEAVE = 'Leave',
  OD = 'On-Duty',
}

export enum RequestStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  DECLINED = 'Declined',
  FORWARDED_TO_HOD = 'Forwarded to HOD',
}

export enum LeaveType {
  FULL_DAY = 'Full Day',
  HALF_DAY = 'Half Day',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  teacherId?: string; // For students
  class?: string; // For students
}

interface BaseRequest {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  status: RequestStatus;
  submittedAt: string; // ISO string
  remarks?: string;
}

export interface LeaveRequest extends BaseRequest {
  type: RequestType.LEAVE;
  reason: string;
  leaveType: LeaveType;
}

export interface ODRequest extends BaseRequest {
  type: RequestType.OD;
  event: string;
  document: File | null;
}

export type ApplicationRequest = LeaveRequest | ODRequest;

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: string; // ISO String
}
