
import React, { ReactNode } from 'react';
import { ApplicationRequest, RequestType, RequestStatus } from '../../types';
import { format } from 'date-fns';

interface RequestCardProps {
  request: ApplicationRequest;
  children?: ReactNode; // For action buttons
}

const StatusBadge: React.FC<{ status: RequestStatus }> = ({ status }) => {
  const statusStyles: { [key in RequestStatus]: string } = {
    [RequestStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
    [RequestStatus.APPROVED]: 'bg-green-100 text-green-800',
    [RequestStatus.DECLINED]: 'bg-red-100 text-red-800',
    [RequestStatus.FORWARDED_TO_HOD]: 'bg-blue-100 text-blue-800',
  };
  return (
    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${statusStyles[status]}`}>
      {status}
    </span>
  );
};

const RequestCard: React.FC<RequestCardProps> = ({ request, children }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl mb-4">
      <div className={`p-5 border-l-4 ${request.type === RequestType.LEAVE ? 'border-orange-500' : 'border-indigo-500'}`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-500">Request ID: {request.id}</p>
            <p className="text-xl font-bold text-gray-800">{request.studentName}</p>
            <p className="text-md font-semibold text-gray-600">{request.type} Request</p>
          </div>
          <StatusBadge status={request.status} />
        </div>
        
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          <div>
            <p className="font-semibold">Date of Request:</p>
            <p>{format(new Date(request.date), 'MMMM d, yyyy')}</p>
          </div>
           <div>
            <p className="font-semibold">Submitted On:</p>
            <p>{format(new Date(request.submittedAt), 'MMMM d, yyyy, h:mm a')}</p>
          </div>
          {request.type === RequestType.LEAVE && (
            <>
              <div>
                <p className="font-semibold">Leave Type:</p>
                <p>{request.leaveType}</p>
              </div>
              <div className="md:col-span-2">
                <p className="font-semibold">Reason:</p>
                <p>{request.reason}</p>
              </div>
            </>
          )}
          {request.type === RequestType.OD && (
            <>
              <div>
                <p className="font-semibold">Event/Purpose:</p>
                <p>{request.event}</p>
              </div>
              <div>
                <p className="font-semibold">Supporting Document:</p>
                <p>{request.document ? request.document.name : 'Not provided'}</p>
              </div>
            </>
          )}
        </div>
        
        {request.remarks && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <p className="font-semibold text-gray-800">Remarks:</p>
            <p className="text-gray-600 italic">"{request.remarks}"</p>
          </div>
        )}

        {children && <div className="mt-6 flex justify-end space-x-3">{children}</div>}
      </div>
    </div>
  );
};

export default RequestCard;
