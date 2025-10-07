
import React, { useState, useMemo } from 'react';
import Layout from '../components/ui/Layout';
import { useAuth } from '../context/AuthContext';
import { useRequests } from '../context/RequestContext';
import { useNotifications } from '../context/NotificationContext';
import RequestCard from '../components/common/RequestCard';
import { USERS } from '../constants';
import { RequestStatus, RequestType, User, UserRole, ApplicationRequest } from '../types';
import HistoryChart from '../components/analytics/HistoryChart';

const StudentHistoryModal: React.FC<{ student: User; onClose: () => void }> = ({ student, onClose }) => {
  const { requests } = useRequests();
  const [historyRange, setHistoryRange] = useState(3);
  const studentRequests = useMemo(() => requests.filter(r => r.studentId === student.id), [requests, student.id]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-3xl m-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">History for {student.name}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl leading-none">&times;</button>
        </div>
        <div className="mb-4">
            <div className="flex space-x-2">
                {[1, 3, 6].map(m => (
                    <button key={m} onClick={() => setHistoryRange(m)} className={`px-4 py-2 rounded-md text-sm font-medium ${historyRange === m ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
                        Last {m} Month{m > 1 ? 's' : ''}
                    </button>
                ))}
            </div>
        </div>
        <HistoryChart requests={studentRequests} months={historyRange} />
        <div className="mt-4 text-right">
          <button onClick={onClose} className="bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-600">Close</button>
        </div>
      </div>
    </div>
  );
};

const TeacherPage: React.FC = () => {
  const { user } = useAuth();
  const { requests, updateRequestStatus } = useRequests();
  const { addNotification } = useNotifications();
  const [selectedStudent, setSelectedStudent] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('pending');

  const myStudents = useMemo(() => USERS.filter(u => u.teacherId === user?.id), [user]);
  const myStudentIds = useMemo(() => myStudents.map(s => s.id), [myStudents]);
  
  const pendingRequests = useMemo(() => requests.filter(req => myStudentIds.includes(req.studentId) && req.status === RequestStatus.PENDING), [requests, myStudentIds]);
  const historicalRequests = useMemo(() => requests.filter(req => myStudentIds.includes(req.studentId) && req.status !== RequestStatus.PENDING), [requests, myStudentIds]);
  
  const handleAction = (req: ApplicationRequest, newStatus: RequestStatus) => {
    let remarks = prompt(`Enter remarks for this action (${newStatus}):`);
    updateRequestStatus(req.id, newStatus, remarks || 'No remarks provided.');
    
    if (newStatus === RequestStatus.FORWARDED_TO_HOD) {
      const hod = USERS.find(u => u.role === UserRole.HOD);
      if (hod && user) {
        addNotification(hod.id, `OD request for ${req.studentName} has been forwarded by ${user.name}.`);
      }
      addNotification(req.studentId, 'Your OD request has been forwarded to the HOD for final approval.');
    }
  };

  const openHistoryModal = (studentId: string) => {
    const student = myStudents.find(s => s.id === studentId);
    if(student) setSelectedStudent(student);
  }

  const TabButton = ({ tabName, title }: { tabName: string, title: string }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`px-4 py-2 font-medium rounded-t-lg transition-colors duration-300 ${activeTab === tabName ? 'bg-white border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
    >
      {title}
    </button>
  );

  return (
    <Layout title="Teacher Dashboard">
       {selectedStudent && <StudentHistoryModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />}
        <div className="flex space-x-2 border-b border-gray-200">
          <TabButton tabName="pending" title={`Pending Requests (${pendingRequests.length})`} />
          <TabButton tabName="history" title={`Action History (${historicalRequests.length})`} />
        </div>

        <div className="pt-6">
            {activeTab === 'pending' && (
                <div>
                    <h2 className="text-xl font-bold text-gray-700 mb-4">Pending Student Requests</h2>
                    {pendingRequests.length > 0 ? (
                        pendingRequests.map(req => (
                        <RequestCard key={req.id} request={req}>
                            <button onClick={() => openHistoryModal(req.studentId)} className="bg-gray-500 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-gray-600">View History</button>
                            {req.type === RequestType.LEAVE ? (
                            <>
                                <button onClick={() => handleAction(req, RequestStatus.DECLINED)} className="bg-red-500 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-red-600">Decline</button>
                                <button onClick={() => handleAction(req, RequestStatus.APPROVED)} className="bg-green-500 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-green-600">Approve</button>
                            </>
                            ) : (
                            <>
                                <button onClick={() => handleAction(req, RequestStatus.DECLINED)} className="bg-red-500 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-red-600">Decline</button>
                                <button onClick={() => handleAction(req, RequestStatus.FORWARDED_TO_HOD)} className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-blue-600">Forward to HOD</button>
                            </>
                            )}
                        </RequestCard>
                        ))
                    ) : (
                        <p className="text-gray-500 bg-white p-6 rounded-lg shadow">No pending requests from your students.</p>
                    )}
                </div>
            )}
            {activeTab === 'history' && (
                 <div>
                    <h2 className="text-xl font-bold text-gray-700 mb-4">Completed Actions</h2>
                    {historicalRequests.length > 0 ? (
                        historicalRequests.map(req => <RequestCard key={req.id} request={req} />)
                    ) : (
                        <p className="text-gray-500 bg-white p-6 rounded-lg shadow">You have not acted on any requests yet.</p>
                    )}
                </div>
            )}
        </div>
    </Layout>
  );
};

export default TeacherPage;
