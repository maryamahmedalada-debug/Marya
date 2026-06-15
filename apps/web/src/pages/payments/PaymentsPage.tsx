import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, DollarSign } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Table } from '../../components/ui/Table';
import api from '../../lib/api';
import { format } from 'date-fns';
import type { Invoice } from '../../types';

const MOCK_INVOICES: Invoice[] = [
  { id: '1', type: 'COMMUNITY_FEE', amount: 150.0, dueDate: '2024-03-31', status: 'PENDING', description: 'March 2024 Community Fee', createdAt: new Date().toISOString(), resident: { id: 'r1', firstName: 'Ahmed', lastName: 'Al-Rashidi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '2', type: 'COMMUNITY_FEE', amount: 150.0, dueDate: '2024-02-29', status: 'PAID', description: 'February 2024 Community Fee', createdAt: new Date().toISOString(), resident: { id: 'r2', firstName: 'Fatima', lastName: 'Al-Balushi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' }, paidAt: '2024-02-25T00:00:00Z' },
  { id: '3', type: 'MAINTENANCE_CHARGE', amount: 75.5, dueDate: '2024-03-15', status: 'OVERDUE', description: 'AC Repair Charge', createdAt: new Date().toISOString(), resident: { id: 'r3', firstName: 'Mohammed', lastName: 'Al-Hinai', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '4', type: 'SERVICE_FEE', amount: 30.0, dueDate: '2024-03-20', status: 'PENDING', description: 'Cleaning Service', createdAt: new Date().toISOString(), resident: { id: 'r4', firstName: 'Sara', lastName: 'Al-Maamari', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
];

export function PaymentsPage() {
  const [statusFilter, setStatusFilter] = useState('');

  const { data: invoices } = useQuery<Invoice[]>({
    queryKey: ['invoices', statusFilter],
    queryFn: () => api.get('/invoices', { params: { status: statusFilter || undefined } }).then((r) => r.data),
    placeholderData: MOCK_INVOICES,
  });

  const all = invoices || MOCK_INVOICES;
  const filtered = all.filter((i) => !statusFilter || i.status === statusFilter);
  const totalPending = all.filter((i) => i.status === 'PENDING').reduce((s, i) => s + Number(i.amount), 0);
  const totalCollected = all.filter((i) => i.status === 'PAID').reduce((s, i) => s + Number(i.amount), 0);
  const totalOverdue = all.filter((i) => i.status === 'OVERDUE').reduce((s, i) => s + Number(i.amount), 0);

  return (
    <div className="p-6 space-y-6">
      <Header title="Payments & Billing" subtitle="Manage invoices and payment collection" />

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <p className="text-sm text-gray-500">Total Collected</p>
          <p className="text-2xl font-bold text-green-600 mt-1">OMR {totalCollected.toFixed(3)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Pending Collection</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">OMR {totalPending.toFixed(3)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Overdue Amount</p>
          <p className="text-2xl font-bold text-red-600 mt-1">OMR {totalOverdue.toFixed(3)}</p>
        </Card>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {[{ label: 'All', value: '' }, { label: 'Pending', value: 'PENDING' }, { label: 'Paid', value: 'PAID' }, { label: 'Overdue', value: 'OVERDUE' }].map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                statusFilter === f.value ? 'bg-primary-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <Button icon={Plus}>Create Invoice</Button>
      </div>

      <Card padding={false}>
        <Table
          data={filtered}
          keyField="id"
          columns={[
            { key: 'resident', header: 'Resident', render: (i) => `${i.resident.firstName} ${i.resident.lastName}` },
            { key: 'description', header: 'Description' },
            { key: 'type', header: 'Type', render: (i) => i.type.replace(/_/g, ' ') },
            { key: 'amount', header: 'Amount', render: (i) => `OMR ${Number(i.amount).toFixed(3)}` },
            { key: 'dueDate', header: 'Due Date', render: (i) => format(new Date(i.dueDate), 'MMM d, yyyy') },
            { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} type="invoice" /> },
          ]}
        />
      </Card>
    </div>
  );
}
