import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Home, User } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import api from '../../lib/api';
import type { Unit } from '../../types';

const MOCK_UNITS: Unit[] = [
  { id: '1', unitNumber: 'A-101', floor: '1', building: 'A', type: 'APARTMENT', isOccupied: true, createdAt: new Date().toISOString(), resident: { id: 'r1', firstName: 'Ahmed', lastName: 'Al-Rashidi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '2', unitNumber: 'A-102', floor: '1', building: 'A', type: 'APARTMENT', isOccupied: false, createdAt: new Date().toISOString() },
  { id: '3', unitNumber: 'B-201', floor: '2', building: 'B', type: 'VILLA', isOccupied: true, createdAt: new Date().toISOString(), resident: { id: 'r2', firstName: 'Fatima', lastName: 'Al-Balushi', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '4', unitNumber: 'B-202', floor: '2', building: 'B', type: 'APARTMENT', isOccupied: false, createdAt: new Date().toISOString() },
  { id: '5', unitNumber: 'C-301', floor: '3', building: 'C', type: 'OFFICE', isOccupied: true, createdAt: new Date().toISOString(), resident: { id: 'r3', firstName: 'Mohammed', lastName: 'Al-Hinai', role: 'RESIDENT', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '6', unitNumber: 'C-302', floor: '3', building: 'C', type: 'APARTMENT', isOccupied: false, createdAt: new Date().toISOString() },
];

const typeColors: Record<string, string> = {
  APARTMENT: 'bg-blue-50 text-blue-700',
  VILLA: 'bg-green-50 text-green-700',
  OFFICE: 'bg-purple-50 text-purple-700',
};

export function UnitsPage() {
  const [filter, setFilter] = useState<'ALL' | 'OCCUPIED' | 'VACANT'>('ALL');

  const { data: units } = useQuery<Unit[]>({
    queryKey: ['units'],
    queryFn: () => api.get('/units').then((r) => r.data),
    placeholderData: MOCK_UNITS,
  });

  const all = units || MOCK_UNITS;
  const filtered = all.filter((u) =>
    filter === 'ALL' ? true : filter === 'OCCUPIED' ? u.isOccupied : !u.isOccupied,
  );

  const occupiedCount = all.filter((u) => u.isOccupied).length;

  return (
    <div className="p-6 space-y-6">
      <Header title="Units" subtitle="Manage all residential and commercial units" />

      <div className="grid grid-cols-3 gap-4">
        <Card className="text-center py-4">
          <p className="text-3xl font-bold text-gray-900">{all.length}</p>
          <p className="text-sm text-gray-500 mt-1">Total Units</p>
        </Card>
        <Card className="text-center py-4">
          <p className="text-3xl font-bold text-green-600">{occupiedCount}</p>
          <p className="text-sm text-gray-500 mt-1">Occupied</p>
        </Card>
        <Card className="text-center py-4">
          <p className="text-3xl font-bold text-gray-400">{all.length - occupiedCount}</p>
          <p className="text-sm text-gray-500 mt-1">Vacant</p>
        </Card>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {(['ALL', 'OCCUPIED', 'VACANT'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                filter === f ? 'bg-primary-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <Button icon={Plus}>Add Unit</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((unit) => (
          <Card key={unit.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Home size={18} className="text-gray-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{unit.unitNumber}</h3>
                  <p className="text-xs text-gray-500">Floor {unit.floor} · Building {unit.building}</p>
                </div>
              </div>
              <Badge variant={unit.isOccupied ? 'success' : 'default'}>
                {unit.isOccupied ? 'Occupied' : 'Vacant'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium px-2 py-1 rounded-md ${typeColors[unit.type] || 'bg-gray-50 text-gray-600'}`}>
                {unit.type}
              </span>
              {unit.resident && (
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  <User size={13} />
                  <span>{unit.resident.firstName} {unit.resident.lastName}</span>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
