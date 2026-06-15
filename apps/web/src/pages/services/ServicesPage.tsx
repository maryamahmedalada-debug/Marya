import { useQuery } from '@tanstack/react-query';
import { Plus, Star, Phone } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import api from '../../lib/api';
import type { ServiceProvider, ServiceCategory } from '../../types';

const categoryColors: Record<ServiceCategory, string> = {
  CLEANING: 'bg-blue-100 text-blue-700',
  LAUNDRY: 'bg-cyan-100 text-cyan-700',
  PEST_CONTROL: 'bg-red-100 text-red-700',
  MAINTENANCE: 'bg-orange-100 text-orange-700',
  CAR_WASH: 'bg-indigo-100 text-indigo-700',
  MOVING: 'bg-purple-100 text-purple-700',
};

const MOCK_PROVIDERS: ServiceProvider[] = [
  { id: '1', name: 'Crystal Clean Services', category: 'CLEANING', description: 'Professional home and office cleaning services', phone: '+968 2411 2233', rating: 4.8, totalRatings: 124, isActive: true, createdAt: new Date().toISOString() },
  { id: '2', name: 'SparkWash Laundry', category: 'LAUNDRY', description: 'Same-day laundry and dry cleaning service', phone: '+968 2411 3344', rating: 4.6, totalRatings: 89, isActive: true, createdAt: new Date().toISOString() },
  { id: '3', name: 'BugBuster Pest Control', category: 'PEST_CONTROL', description: 'Certified pest control and fumigation services', phone: '+968 2411 4455', rating: 4.5, totalRatings: 67, isActive: true, createdAt: new Date().toISOString() },
  { id: '4', name: 'ShineAuto Car Wash', category: 'CAR_WASH', description: 'Mobile car wash at your doorstep', phone: '+968 2411 5566', rating: 4.7, totalRatings: 203, isActive: true, createdAt: new Date().toISOString() },
  { id: '5', name: 'MoveEasy Movers', category: 'MOVING', description: 'Professional moving and packing services', phone: '+968 2411 6677', rating: 4.3, totalRatings: 45, isActive: false, createdAt: new Date().toISOString() },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star size={13} className="text-yellow-400 fill-yellow-400" />
      <span className="text-sm font-semibold text-gray-700">{Number(rating).toFixed(1)}</span>
    </div>
  );
}

export function ServicesPage() {
  const { data: providers } = useQuery<ServiceProvider[]>({
    queryKey: ['service-providers'],
    queryFn: () => api.get('/service-providers').then((r) => r.data),
    placeholderData: MOCK_PROVIDERS,
  });

  return (
    <div className="p-6 space-y-6">
      <Header title="Service Marketplace" subtitle="Manage approved service providers" />

      <div className="flex justify-end">
        <Button icon={Plus}>Add Provider</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(providers || MOCK_PROVIDERS).map((provider) => (
          <Card key={provider.id} className="hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl font-bold text-gray-400">
                {provider.name[0]}
              </div>
              <Badge variant={provider.isActive ? 'success' : 'default'}>
                {provider.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <h3 className="font-semibold text-gray-900">{provider.name}</h3>
            <span className={`text-xs font-medium px-2 py-0.5 rounded mt-1 inline-block ${categoryColors[provider.category]}`}>
              {provider.category.replace(/_/g, ' ')}
            </span>
            <p className="text-sm text-gray-500 mt-2 line-clamp-2">{provider.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <StarRating rating={provider.rating} />
              {provider.phone && (
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <Phone size={13} />
                  <span>{provider.phone}</span>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
