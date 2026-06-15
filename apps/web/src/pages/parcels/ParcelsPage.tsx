import { useQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Table } from '../../components/ui/Table';
import api from '../../lib/api';
import { format } from 'date-fns';
import type { Parcel } from '../../types';

const MOCK_PARCELS: Parcel[] = [
  { id: '1', trackingNumber: 'JE123456789OM', description: 'Amazon Package', carrier: 'Aramex', status: 'RECEIVED', loggedAt: new Date().toISOString(), createdAt: new Date().toISOString(), resident: { id: 'r1', firstName: 'Ahmed', lastName: 'Al-Rashidi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '2', trackingNumber: 'DHL987654321', description: 'Electronics', carrier: 'DHL', status: 'NOTIFIED', loggedAt: new Date().toISOString(), createdAt: new Date().toISOString(), resident: { id: 'r2', firstName: 'Fatima', lastName: 'Al-Balushi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '3', trackingNumber: 'FX456789012', description: 'Clothing items', carrier: 'FedEx', status: 'COLLECTED', loggedAt: new Date().toISOString(), createdAt: new Date().toISOString(), collectedAt: new Date().toISOString(), resident: { id: 'r3', firstName: 'Sara', lastName: 'Al-Maamari', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
];

export function ParcelsPage() {
  const { data: parcels } = useQuery<Parcel[]>({
    queryKey: ['parcels'],
    queryFn: () => api.get('/parcels').then((r) => r.data),
    placeholderData: MOCK_PARCELS,
  });

  return (
    <div className="p-6 space-y-6">
      <Header title="Parcel & Delivery Tracking" subtitle="Log and track resident packages" />

      <div className="flex justify-end">
        <Button icon={Plus}>Log New Parcel</Button>
      </div>

      <Card padding={false}>
        <Table
          data={parcels || MOCK_PARCELS}
          keyField="id"
          columns={[
            { key: 'trackingNumber', header: 'Tracking #', render: (p) => <span className="font-mono text-sm">{p.trackingNumber || '—'}</span> },
            { key: 'description', header: 'Description' },
            { key: 'carrier', header: 'Carrier' },
            { key: 'resident', header: 'Resident', render: (p) => `${p.resident.firstName} ${p.resident.lastName}` },
            { key: 'loggedAt', header: 'Received', render: (p) => format(new Date(p.loggedAt), 'MMM d, yyyy HH:mm') },
            { key: 'status', header: 'Status', render: (p) => <StatusBadge status={p.status} type="parcel" /> },
          ]}
        />
      </Card>
    </div>
  );
}
