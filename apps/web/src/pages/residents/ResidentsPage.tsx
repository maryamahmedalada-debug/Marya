import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Search, Mail, Phone } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import api from '../../lib/api';
import { format } from 'date-fns';
import type { User } from '../../types';

const MOCK_RESIDENTS: User[] = [
  { id: '1', firstName: 'Ahmed', lastName: 'Al-Rashidi', email: 'ahmed@email.com', phone: '+968 9123 4567', role: 'RESIDENT', isActive: true, createdAt: '2024-01-15T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '2', firstName: 'Fatima', lastName: 'Al-Balushi', email: 'fatima@email.com', phone: '+968 9234 5678', role: 'RESIDENT', isActive: true, createdAt: '2024-02-01T00:00:00Z', updatedAt: '2024-02-01T00:00:00Z' },
  { id: '3', firstName: 'Mohammed', lastName: 'Al-Hinai', email: 'mohammed@email.com', phone: '+968 9345 6789', role: 'RESIDENT', isActive: false, createdAt: '2024-01-20T00:00:00Z', updatedAt: '2024-01-20T00:00:00Z' },
  { id: '4', firstName: 'Sara', lastName: 'Al-Maamari', email: 'sara@email.com', phone: '+968 9456 7890', role: 'RESIDENT', isActive: true, createdAt: '2024-03-05T00:00:00Z', updatedAt: '2024-03-05T00:00:00Z' },
  { id: '5', firstName: 'Khalid', lastName: 'Al-Siyabi', email: 'khalid@email.com', phone: '+968 9567 8901', role: 'RESIDENT', isActive: true, createdAt: '2024-02-18T00:00:00Z', updatedAt: '2024-02-18T00:00:00Z' },
];

export function ResidentsPage() {
  const [search, setSearch] = useState('');

  const { data: residents } = useQuery<User[]>({
    queryKey: ['residents', search],
    queryFn: () => api.get('/users', { params: { role: 'RESIDENT', search } }).then((r) => r.data),
    placeholderData: MOCK_RESIDENTS,
  });

  const filtered = (residents || MOCK_RESIDENTS).filter(
    (r) =>
      !search ||
      `${r.firstName} ${r.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      r.email?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-6 space-y-6">
      <Header title="Residents" subtitle="Manage all registered residents" />

      <div className="flex items-center justify-between">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search residents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 w-72"
          />
        </div>
        <Button icon={Plus}>Add Resident</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((resident) => (
          <Card key={resident.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-700 font-bold text-lg flex-shrink-0">
                {resident.firstName[0]}{resident.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-gray-900">{resident.firstName} {resident.lastName}</h3>
                  <Badge variant={resident.isActive ? 'success' : 'default'}>
                    {resident.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <div className="mt-2 space-y-1">
                  {resident.email && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Mail size={13} />
                      <span className="truncate">{resident.email}</span>
                    </div>
                  )}
                  {resident.phone && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Phone size={13} />
                      <span>{resident.phone}</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Joined {format(new Date(resident.createdAt), 'MMM yyyy')}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
