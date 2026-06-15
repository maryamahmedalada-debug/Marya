import { useQuery } from '@tanstack/react-query';
import { Plus, Building2, MapPin } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import api from '../../lib/api';
import type { Community } from '../../types';

const MOCK_COMMUNITIES: Community[] = [
  { id: '1', name: 'Al Noor Compound', address: 'Al Khuwair, Muscat', city: 'Muscat', description: 'Premium gated community with modern amenities', isActive: true, createdAt: new Date().toISOString() },
  { id: '2', name: 'The Gardens Residence', address: 'Madinat Al Sultan Qaboos', city: 'Muscat', description: 'Luxury apartments surrounded by lush gardens', isActive: true, createdAt: new Date().toISOString() },
  { id: '3', name: 'Bawshar Heights', address: 'Bawshar, Muscat', city: 'Muscat', description: 'Affordable family-friendly residential community', isActive: false, createdAt: new Date().toISOString() },
];

export function CommunitiesPage() {
  const { data: communities } = useQuery<Community[]>({
    queryKey: ['communities'],
    queryFn: () => api.get('/communities').then((r) => r.data),
    placeholderData: MOCK_COMMUNITIES,
  });

  return (
    <div className="p-6 space-y-6">
      <Header title="Communities" subtitle="Manage all registered communities" />

      <div className="flex justify-end">
        <Button icon={Plus}>Add Community</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(communities || MOCK_COMMUNITIES).map((community) => (
          <Card key={community.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <Building2 size={22} className="text-primary-700" />
              </div>
              <Badge variant={community.isActive ? 'success' : 'default'}>
                {community.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <h3 className="font-semibold text-gray-900 text-lg">{community.name}</h3>
            {community.address && (
              <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1.5">
                <MapPin size={13} />
                <span>{community.address}, {community.city}</span>
              </div>
            )}
            {community.description && (
              <p className="text-sm text-gray-500 mt-2 line-clamp-2">{community.description}</p>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
