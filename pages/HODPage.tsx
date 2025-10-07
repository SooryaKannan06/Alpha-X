
import React, { useState, useMemo } from 'react';
import Layout from '../components/ui/Layout';
import { useRequests } from '../context/RequestContext';
import { useNotifications } from '../context/NotificationContext';
import RequestCard from '../components/common/RequestCard';
import { RequestStatus, RequestType, ApplicationRequest } from '../types';
import { USERS } from '../constants';

const HODPage: React.FC = () => {
  const { requests, updateRequestStatus } = useRequests();
  const { addNotification } = useNotifications();
  const [activeTab, setActiveTab] = useState('pending');

  const forwardedRequests = useMemo(() => requests.filter(req => req.status === RequestStatus.FORWARDED_TO_HOD), [requests]);
  const historicalRequests = useMemo(() => requests.filter(req => req.type === RequestType.OD && (req.status === RequestStatus.APPROVED || req.status === RequestStatus.DECLINED)), [requests]);

  const handleAction = (req: ApplicationRequest, newStatus: RequestStatus) => {
    let remarks = prompt(`Enter final remarks for this OD request (${newStatus}):`);
    updateRequestStatus(req.id, newStatus, remarks || 'HOD remarks.');
    
    const student = USERS.find(u => u.id === req.studentId);
    if(student) {
        const finalStatus = newStatus.toLowerCase();
        addNotification(student.id, `Your OD request has been ${finalStatus} by the HOD.`);
        if (student.teacherId) {
            addNotification(student.teacherId, `The OD request for ${student.name} has been ${finalStatus} by the HOD.`);
        }
    }
  };

  const TabButton = ({ tabName, title }: { tabName: string, title: string }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`px-4 py-2 font-medium rounded-t-lg transition-colors duration-300 ${activeTab === tabName ? 'bg-white border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
    >
      {title}
    </button>
  );

  return (
    <Layout title="HOD Dashboard">
        <div className="flex space-x-2 border-b border-gray-200">
          <TabButton tabName="pending" title={`Pending Approvals (${forwardedRequests.length})`} />
          <TabButton tabName="history" title={`Approval History (${historicalRequests.length})`} />
        </div>

        <div className="pt-6">
            {activeTab === 'pending' && (
                <div>
                    <h2 className="text-xl font-bold text-gray-700 mb-4">Forwarded On-Duty Requests for Approval</h2>
                    {forwardedRequests.length > 0 ? (
                        forwardedRequests.map(req => (
                        <RequestCard key={req.id} request={req}>
                            <button onClick={() => handleAction(req, RequestStatus.DECLINED)} className="bg-red-500 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-red-600">Decline</button>
                            <button onClick={() => handleAction(req, RequestStatus.APPROVED)} className="bg-green-500 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-green-600">Approve OD</button>
                        </RequestCard>
                        ))
                    ) : (
                        <p className="text-gray-500 bg-white p-6 rounded-lg shadow">No OD requests are currently pending your approval.</p>
                    )}
                </div>
            )}
            {activeTab === 'history' && (
                <div>
                    <h2 className="text-xl font-bold text-gray-700 mb-4">Past OD Approvals</h2>
                    {historicalRequests.length > 0 ? (
                        historicalRequests.map(req => <RequestCard key={req.id} request={req} />)
                    ) : (
                        <p className="text-gray-500 bg-white p-6 rounded-lg shadow">There is no history of OD approvals yet.</p>
                    )}
                </div>
            )}
        </div>
    </Layout>
  );
};

export default HODPage;
