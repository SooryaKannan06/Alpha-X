
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/ui/Layout';
import { useAuth } from '../context/AuthContext';
import { useRequests } from '../context/RequestContext';
import { RequestType } from '../types';

const ApplyODPage: React.FC = () => {
  const { user } = useAuth();
  const { addRequest } = useRequests();
  const navigate = useNavigate();

  const [date, setDate] = useState('');
  const [event, setEvent] = useState('');
  const [document, setDocument] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !date || !event) {
        alert('Please fill all required fields');
        return;
    }

    addRequest({
      studentId: user.id,
      studentName: user.name,
      type: RequestType.OD,
      date,
      event,
      document,
    });
    
    alert('On-Duty request submitted successfully!');
    navigate('/student');
  };

  return (
    <Layout title="Apply for On-Duty (OD)">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date of OD</label>
            <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
          </div>

          <div>
            <label htmlFor="event" className="block text-sm font-medium text-gray-700">Event / Purpose</label>
            <textarea id="event" rows={4} value={event} onChange={e => setEvent(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
          </div>
          
           <div>
            <label htmlFor="document" className="block text-sm font-medium text-gray-700">Upload OD Letter/Document</label>
            <input type="file" id="document" onChange={e => setDocument(e.target.files ? e.target.files[0] : null)} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
          </div>

          <div className="flex justify-end space-x-4">
            <button type="button" onClick={() => navigate('/student')} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
            <button type="submit" className="bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-600 transition-colors">Submit Request</button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default ApplyODPage;
