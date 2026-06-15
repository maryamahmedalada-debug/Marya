import { useQuery } from '@tanstack/react-query';
import { Bell, CheckCheck } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import api from '../../lib/api';
import { format } from 'date-fns';
import type { Notification } from '../../types';
import clsx from 'clsx';

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'Maintenance Request Updated', body: 'Your AC maintenance request has been assigned to a technician.', type: 'MAINTENANCE', isRead: false, createdAt: new Date().toISOString(), user: { id: 'u1', firstName: 'Ahmed', lastName: 'Al-Rashidi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '2', title: 'New Community Event', body: 'Join us for the Eid Celebration at the Clubhouse on April 10th.', type: 'ANNOUNCEMENT', isRead: false, createdAt: new Date().toISOString(), user: { id: 'u2', firstName: 'Fatima', lastName: 'Al-Balushi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '3', title: 'Payment Reminder', body: 'Your community fee for March is due in 3 days.', type: 'PAYMENT', isRead: true, createdAt: new Date().toISOString(), user: { id: 'u3', firstName: 'Mohammed', lastName: 'Al-Hinai', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '4', title: 'Parcel Received', body: 'A parcel has been received for you at reception.', type: 'PARCEL', isRead: true, createdAt: new Date().toISOString(), user: { id: 'u4', firstName: 'Sara', lastName: 'Al-Maamari', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
];

const typeColors: Record<string, string> = {
  MAINTENANCE: 'bg-orange-100 text-orange-600',
  ANNOUNCEMENT: 'bg-blue-100 text-blue-600',
  PAYMENT: 'bg-red-100 text-red-600',
  PARCEL: 'bg-teal-100 text-teal-600',
  VISITOR: 'bg-green-100 text-green-600',
  BOOKING: 'bg-purple-100 text-purple-600',
  GENERAL: 'bg-gray-100 text-gray-600',
};

export function NotificationsPage() {
  const { data: notifications } = useQuery<Notification[]>({
    queryKey: ['notifications'],
    queryFn: () => api.get('/notifications').then((r) => r.data),
    placeholderData: MOCK_NOTIFICATIONS,
  });

  const all = notifications || MOCK_NOTIFICATIONS;
  const unreadCount = all.filter((n) => !n.isRead).length;

  return (
    <div className="p-6 space-y-6">
      <Header title="Notifications" subtitle={`${unreadCount} unread notifications`} />

      <div className="flex justify-end">
        <Button variant="secondary" icon={CheckCheck} size="sm">Mark all as read</Button>
      </div>

      <div className="space-y-3">
        {all.map((notification) => (
          <Card
            key={notification.id}
            className={clsx('hover:shadow-md transition-shadow cursor-pointer', !notification.isRead && 'border-l-4 border-l-accent-500')}
          >
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${typeColors[notification.type] || 'bg-gray-100 text-gray-600'}`}>
                <Bell size={18} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className={clsx('font-semibold', !notification.isRead ? 'text-gray-900' : 'text-gray-600')}>{notification.title}</h4>
                    <p className="text-sm text-gray-500 mt-0.5">{notification.body}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded ${typeColors[notification.type] || 'bg-gray-100 text-gray-600'}`}>
                        {notification.type}
                      </span>
                      <span className="text-xs text-gray-400">{format(new Date(notification.createdAt), 'MMM d, yyyy HH:mm')}</span>
                      <span className="text-xs text-gray-400">→ {notification.user.firstName} {notification.user.lastName}</span>
                    </div>
                  </div>
                  {!notification.isRead && (
                    <div className="w-2.5 h-2.5 bg-accent-500 rounded-full flex-shrink-0 mt-1" />
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
