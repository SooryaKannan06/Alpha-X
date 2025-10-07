
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/ui/Layout';
import { useAuth } from '../context/AuthContext';
import { useRequests } from '../context/RequestContext';
import RequestCard from '../components/common/RequestCard';
import { RequestStatus } from '../types';

const StudentPage: React.FC = () => {
  const { user } = useAuth();
  const { requests } = useRequests();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pending');

  const myRequests = useMemo(() => requests.filter(req => req.studentId === user?.id), [requests, user]);
  
  const pendingRequests = useMemo(() => myRequests.filter(req => req.status === RequestStatus.PENDING || req.status === RequestStatus.FORWARDED_TO_HOD), [myRequests]);
  const historicalRequests = useMemo(() => myRequests.filter(req => req.status === RequestStatus.APPROVED || req.status === RequestStatus.DECLINED), [myRequests]);

  const TabButton = ({ tabName, title }: { tabName: string, title: string }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`px-4 py-2 font-medium rounded-t-lg transition-colors duration-300 ${activeTab === tabName ? 'bg-white border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
    >
      {title}
    </button>
  );

  return (
    <Layout title={`Welcome, ${user?.name || 'Student'}!`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <button
          onClick={() => navigate('/student/apply-leave')}
          className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold p-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
        >
          <h2 className="text-2xl">Apply for Leave</h2>
        </button>
        <button
          onClick={() => navigate('/student/apply-od')}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold p-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
        >
          <h2 className="text-2xl">Apply for On-Duty</h2>
        </button>
      </div>

      <div>
        <div className="flex space-x-2 border-b border-gray-200">
          <TabButton tabName="pending" title={`Pending Requests (${pendingRequests.length})`} />
          <TabButton tabName="history" title={`Request History (${historicalRequests.length})`} />
        </div>
        
        <div className="pt-6">
            {activeTab === 'pending' && (
            <div>
                {pendingRequests.length > 0 ? (
                pendingRequests.map(req => <RequestCard key={req.id} request={req} />)
                ) : (
                <p className="text-gray-500 bg-white p-6 rounded-lg shadow">You have no pending requests.</p>
                )}
            </div>
            )}

            {activeTab === 'history' && (
            <div>
                {historicalRequests.length > 0 ? (
                historicalRequests.map(req => <RequestCard key={req.id} request={req} />)
                ) : (
                <p className="text-gray-500 bg-white p-6 rounded-lg shadow">You have no past requests.</p>
                )}
            </div>
            )}
        </div>
      </div>
    </Layout>
  );
};

export default StudentPage;
