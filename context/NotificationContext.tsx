
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Notification } from '../types';

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (userId: string, message: string) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: (userId: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const addNotification = (userId: string, message: string) => {
        const newNotification: Notification = {
            id: `notif-${Date.now()}-${Math.random()}`,
            userId,
            message,
            read: false,
            createdAt: new Date().toISOString(),
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    const markAsRead = (notificationId: string) => {
        setNotifications(prev =>
            prev.map(n => (n.id === notificationId ? { ...n, read: true } : n))
        );
    };
    
    const markAllAsRead = (userId: string) => {
        setNotifications(prev =>
            prev.map(n => (n.userId === userId && !n.read ? { ...n, read: true } : n))
        );
    }

    return (
        <NotificationContext.Provider value={{ notifications, addNotification, markAsRead, markAllAsRead }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotifications must be used within a NotificationProvider');
    }
    return context;
};
