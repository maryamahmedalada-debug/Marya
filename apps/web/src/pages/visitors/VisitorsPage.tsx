import { useQuery } from '@tanstack/react-query';
import { Plus, UserCheck } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Table } from '../../components/ui/Table';
import api from '../../lib/api';
import { format } from 'date-fns';
import type { Visitor } from '../../types';

const MOCK_VISITORS: Visitor[] = [
  { id: '1', name: 'John Smith', phone: '+968 9111 2222', purpose: 'Family visit', status: 'CHECKED_IN', createdAt: new Date().toISOString(), host: { id: 'h1', firstName: 'Ahmed', lastName: 'Al-Rashidi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' }, expectedDate: new Date().toISOString().split('T')[0] },
  { id: '2', name: 'Maria Garcia', phone: '+968 9222 3333', purpose: 'Maintenance technician', status: 'APPROVED', createdAt: new Date().toISOString(), host: { id: 'h2', firstName: 'Fatima', lastName: 'Al-Balushi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' }, expectedDate: new Date().toISOString().split('T')[0] },
  { id: '3', name: 'David Lee', phone: '+968 9333 4444', purpose: 'Business meeting', status: 'PENDING', createdAt: new Date().toISOString(), host: { id: 'h3', firstName: 'Sara', lastName: 'Al-Maamari', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' }, expectedDate: new Date().toISOString().split('T')[0] },
  { id: '4', name: 'Emma Wilson', phone: '+968 9444 5555', purpose: 'Delivery', status: 'CHECKED_OUT', createdAt: new Date().toISOString(), host: { id: 'h4', firstName: 'Khalid', lastName: 'Al-Siyabi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' }, expectedDate: new Date().toISOString().split('T')[0] },
];

export function VisitorsPage() {
  const { data: visitors } = useQuery<Visitor[]>({
    queryKey: ['visitors'],
    queryFn: () => api.get('/visitors').then((r) => r.data),
    placeholderData: MOCK_VISITORS,
  });

  return (
    <div className="p-6 space-y-6">
      <Header title="Visitor Management" subtitle="Pre-registered visitors and access logs" />

      <div className="flex justify-end">
        <Button icon={Plus}>Pre-register Visitor</Button>
      </div>

      <Card padding={false}>
        <Table
          data={visitors || MOCK_VISITORS}
          keyField="id"
          columns={[
            { key: 'name', header: 'Visitor Name', render: (v) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 text-sm font-semibold">
                  {v.name[0]}
                </div>
                <span className="font-medium text-gray-900">{v.name}</span>
              </div>
            )},
            { key: 'phone', header: 'Phone' },
            { key: 'purpose', header: 'Purpose' },
            { key: 'host', header: 'Host', render: (v) => `${v.host.firstName} ${v.host.lastName}` },
            { key: 'expectedDate', header: 'Expected Date', render: (v) => v.expectedDate ? format(new Date(v.expectedDate), 'MMM d, yyyy') : '—' },
            { key: 'status', header: 'Status', render: (v) => <StatusBadge status={v.status} type="visitor" /> },
          ]}
        />
      </Card>
    </div>
  );
}
