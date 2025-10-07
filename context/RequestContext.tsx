
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { ApplicationRequest, LeaveRequest, ODRequest, RequestStatus } from '../types';
import { INITIAL_REQUESTS } from '../constants';

interface RequestContextType {
  requests: ApplicationRequest[];
  addRequest: (request: Omit<LeaveRequest, 'id' | 'status' | 'submittedAt'> | Omit<ODRequest, 'id' | 'status' | 'submittedAt'>) => void;
  updateRequestStatus: (requestId: string, status: RequestStatus, remarks?: string) => void;
}

const RequestContext = createContext<RequestContextType | undefined>(undefined);

export const RequestProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [requests, setRequests] = useState<ApplicationRequest[]>(INITIAL_REQUESTS);

  const addRequest = (newRequestData: Omit<LeaveRequest, 'id' | 'status' | 'submittedAt'> | Omit<ODRequest, 'id' | 'status' | 'submittedAt'>) => {
    const fullRequest: ApplicationRequest = {
      ...newRequestData,
      id: `req${Date.now()}`,
      status: RequestStatus.PENDING,
      submittedAt: new Date().toISOString(),
    };
    setRequests(prevRequests => [fullRequest, ...prevRequests]);
  };

  const updateRequestStatus = (requestId: string, status: RequestStatus, remarks?: string) => {
    setRequests(prevRequests =>
      prevRequests.map(req =>
        req.id === requestId ? { ...req, status, remarks } : req
      )
    );
  };

  return (
    <RequestContext.Provider value={{ requests, addRequest, updateRequestStatus }}>
      {children}
    </RequestContext.Provider>
  );
};

export const useRequests = () => {
  const context = useContext(RequestContext);
  if (context === undefined) {
    throw new Error('useRequests must be used within a RequestProvider');
  }
  return context;
};
