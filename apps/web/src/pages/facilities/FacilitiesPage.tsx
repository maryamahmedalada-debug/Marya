import { useQuery } from '@tanstack/react-query';
import { Plus, Dumbbell, Waves, Flame, Users, Star, Volleyball } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import api from '../../lib/api';
import type { Facility, FacilityType } from '../../types';

const facilityIcons: Record<FacilityType, React.ReactNode> = {
  GYM: <Dumbbell size={20} />,
  POOL: <Waves size={20} />,
  BBQ: <Flame size={20} />,
  MEETING_ROOM: <Users size={20} />,
  CLUBHOUSE: <Star size={20} />,
  SPORTS_COURT: <Volleyball size={20} />,
};

const facilityColors: Record<FacilityType, string> = {
  GYM: 'bg-orange-100 text-orange-600',
  POOL: 'bg-blue-100 text-blue-600',
  BBQ: 'bg-red-100 text-red-600',
  MEETING_ROOM: 'bg-purple-100 text-purple-600',
  CLUBHOUSE: 'bg-yellow-100 text-yellow-600',
  SPORTS_COURT: 'bg-green-100 text-green-600',
};

const MOCK_FACILITIES: Facility[] = [
  { id: '1', name: 'Main Gym', type: 'GYM', capacity: 30, description: 'Fully equipped gym with modern equipment', isActive: true, openTime: '06:00', closeTime: '22:00', createdAt: new Date().toISOString() },
  { id: '2', name: 'Swimming Pool', type: 'POOL', capacity: 50, description: 'Olympic-size swimming pool', isActive: true, openTime: '07:00', closeTime: '21:00', createdAt: new Date().toISOString() },
  { id: '3', name: 'BBQ Area', type: 'BBQ', capacity: 20, description: 'Outdoor BBQ area with grills', isActive: true, openTime: '08:00', closeTime: '23:00', createdAt: new Date().toISOString() },
  { id: '4', name: 'Meeting Room A', type: 'MEETING_ROOM', capacity: 10, description: 'Fully equipped meeting room', isActive: true, openTime: '08:00', closeTime: '20:00', createdAt: new Date().toISOString() },
  { id: '5', name: 'Clubhouse', type: 'CLUBHOUSE', capacity: 100, description: 'Community clubhouse for events', isActive: true, openTime: '09:00', closeTime: '22:00', createdAt: new Date().toISOString() },
  { id: '6', name: 'Tennis Court', type: 'SPORTS_COURT', capacity: 4, description: 'Professional tennis court', isActive: false, openTime: '06:00', closeTime: '21:00', createdAt: new Date().toISOString() },
];

export function FacilitiesPage() {
  const { data: facilities } = useQuery<Facility[]>({
    queryKey: ['facilities'],
    queryFn: () => api.get('/facilities').then((r) => r.data),
    placeholderData: MOCK_FACILITIES,
  });

  return (
    <div className="p-6 space-y-6">
      <Header title="Facilities & Bookings" subtitle="Manage community facilities and booking requests" />

      <div className="flex justify-end">
        <Button icon={Plus}>Add Facility</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(facilities || MOCK_FACILITIES).map((facility) => (
          <Card key={facility.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${facilityColors[facility.type]}`}>
                {facilityIcons[facility.type]}
              </div>
              <Badge variant={facility.isActive ? 'success' : 'default'}>
                {facility.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <h3 className="font-semibold text-gray-900 text-lg">{facility.name}</h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{facility.description}</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <div className="text-gray-500">
                Capacity: <span className="font-medium text-gray-900">{facility.capacity} people</span>
              </div>
              <div className="text-gray-500">
                {facility.openTime} – {facility.closeTime}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
