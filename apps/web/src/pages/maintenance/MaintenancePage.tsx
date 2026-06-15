import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Filter } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Table } from '../../components/ui/Table';
import api from '../../lib/api';
import { format } from 'date-fns';
import type { MaintenanceRequest, MaintenanceStatus } from '../../types';

const STATUS_FILTERS: { label: string; value: string }[] = [
  { label: 'All', value: '' },
  { label: 'Submitted', value: 'SUBMITTED' },
  { label: 'In Progress', value: 'IN_PROGRESS' },
  { label: 'Assigned', value: 'ASSIGNED' },
  { label: 'Completed', value: 'COMPLETED' },
  { label: 'Closed', value: 'CLOSED' },
];

const MOCK_DATA: MaintenanceRequest[] = [
  { id: '1', title: 'AC not cooling properly', description: '', category: 'AC', status: 'IN_PROGRESS', priority: 'HIGH', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', title: 'Water leak in bathroom', description: '', category: 'PLUMBING', status: 'SUBMITTED', priority: 'URGENT', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', title: 'Electrical socket sparking', description: '', category: 'ELECTRICAL', status: 'ASSIGNED', priority: 'HIGH', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '4', title: 'Door hinge broken', description: '', category: 'CARPENTRY', status: 'COMPLETED', priority: 'LOW', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '5', title: 'Paint peeling in bedroom', description: '', category: 'PAINTING', status: 'SUBMITTED', priority: 'MEDIUM', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '6', title: 'Swimming pool pump issue', description: '', category: 'OTHER', status: 'CLOSED', priority: 'MEDIUM', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export function MaintenancePage() {
  const [statusFilter, setStatusFilter] = useState('');

  const { data: requests } = useQuery<MaintenanceRequest[]>({
    queryKey: ['maintenance', statusFilter],
    queryFn: () => api.get('/maintenance', { params: { status: statusFilter || undefined } }).then((r) => r.data),
    placeholderData: MOCK_DATA,
  });

  const filtered = (requests || MOCK_DATA).filter((r) => !statusFilter || r.status === statusFilter);

  return (
    <div className="p-6 space-y-6">
      <Header title="Maintenance Requests" subtitle="Track and manage all maintenance tickets" />

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                statusFilter === f.value
                  ? 'bg-primary-700 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <Button icon={Plus}>New Request</Button>
      </div>

      <Card padding={false}>
        <Table
          data={filtered}
          keyField="id"
          columns={[
            { key: 'title', header: 'Title', render: (r) => <span className="font-medium text-gray-900">{r.title}</span> },
            { key: 'category', header: 'Category' },
            { key: 'priority', header: 'Priority', render: (r) => <StatusBadge status={r.priority} type="priority" /> },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} type="maintenance" /> },
            {
              key: 'submittedBy',
              header: 'Submitted By',
              render: (r) => r.submittedBy ? `${r.submittedBy.firstName} ${r.submittedBy.lastName}` : '—',
            },
            {
              key: 'createdAt',
              header: 'Date',
              render: (r) => format(new Date(r.createdAt), 'MMM d, yyyy'),
            },
          ]}
          emptyMessage="No maintenance requests found"
        />
      </Card>
    </div>
  );
}
