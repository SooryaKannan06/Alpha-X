
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/ui/Layout';
import { useAuth } from '../context/AuthContext';
import { useRequests } from '../context/RequestContext';
import { RequestType, LeaveType } from '../types';

const ApplyLeavePage: React.FC = () => {
  const { user } = useAuth();
  const { addRequest } = useRequests();
  const navigate = useNavigate();

  const [date, setDate] = useState('');
  const [leaveType, setLeaveType] = useState<LeaveType>(LeaveType.FULL_DAY);
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !date || !reason) {
        alert('Please fill all fields');
        return;
    }

    addRequest({
      studentId: user.id,
      studentName: user.name,
      type: RequestType.LEAVE,
      date,
      leaveType,
      reason,
    });
    
    alert('Leave request submitted successfully!');
    navigate('/student');
  };

  return (
    <Layout title="Apply for Leave">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date of Leave</label>
            <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Leave Type</label>
            <select value={leaveType} onChange={e => setLeaveType(e.target.value as LeaveType)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900">
              <option value={LeaveType.FULL_DAY}>Full Day</option>
              <option value={LeaveType.HALF_DAY}>Half Day</option>
            </select>
          </div>

          <div>
            <label htmlFor="reason" className="block text-sm font-medium text-gray-700">Reason for Leave</label>
            <textarea id="reason" rows={4} value={reason} onChange={e => setReason(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
          </div>

          <div className="flex justify-end space-x-4">
            <button type="button" onClick={() => navigate('/student')} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
            <button type="submit" className="bg-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors">Submit Request</button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default ApplyLeavePage;
