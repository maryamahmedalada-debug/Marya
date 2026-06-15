import { useQuery } from '@tanstack/react-query';
import { Users, Wrench, CalendarCheck, CreditCard, Package, Building2, Home, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Header } from '../../components/layout/Header';
import { StatCard } from '../../components/ui/StatCard';
import { Card } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import api from '../../lib/api';
import { format } from 'date-fns';
import type { DashboardStats, MaintenanceRequest } from '../../types';

const PIE_COLORS = ['#3b82f6', '#f59e0b', '#8b5cf6', '#10b981', '#6b7280'];

const MOCK_STATS: DashboardStats = {
  activeResidents: 248,
  openTickets: 34,
  pendingBookings: 12,
  pendingPayments: 18,
  parcelsAwaitingCollection: 7,
  totalCommunities: 3,
  totalUnits: 320,
};

const MOCK_CHART_DATA = [
  { status: 'Submitted', count: 12 },
  { status: 'Assigned', count: 8 },
  { status: 'In Progress', count: 9 },
  { status: 'Completed', count: 45 },
  { status: 'Closed', count: 62 },
];

const MOCK_RECENT: Partial<MaintenanceRequest>[] = [
  { id: '1', title: 'AC not cooling', category: 'AC', status: 'IN_PROGRESS', priority: 'HIGH', createdAt: new Date().toISOString() },
  { id: '2', title: 'Water leak in bathroom', category: 'PLUMBING', status: 'SUBMITTED', priority: 'URGENT', createdAt: new Date().toISOString() },
  { id: '3', title: 'Electrical socket sparking', category: 'ELECTRICAL', status: 'ASSIGNED', priority: 'HIGH', createdAt: new Date().toISOString() },
  { id: '4', title: 'Door hinge broken', category: 'CARPENTRY', status: 'COMPLETED', priority: 'LOW', createdAt: new Date().toISOString() },
  { id: '5', title: 'Paint peeling in bedroom', category: 'PAINTING', status: 'SUBMITTED', priority: 'MEDIUM', createdAt: new Date().toISOString() },
];

export function DashboardPage() {
  const { data: stats } = useQuery<DashboardStats>({
    queryKey: ['dashboard-stats'],
    queryFn: () => api.get('/dashboard/stats').then((r) => r.data),
    placeholderData: MOCK_STATS,
  });

  const { data: chartData } = useQuery({
    queryKey: ['maintenance-chart'],
    queryFn: () => api.get('/dashboard/maintenance-chart').then((r) => r.data),
    placeholderData: MOCK_CHART_DATA,
  });

  const s = stats || MOCK_STATS;

  return (
    <div className="p-6 space-y-6">
      <Header title="Dashboard" subtitle="Welcome back — here's what's happening in your communities" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Residents"
          value={s.activeResidents}
          icon={Users}
          iconColor="text-blue-600"
          iconBg="bg-blue-50"
          trend={{ value: 4.2, direction: 'up' }}
        />
        <StatCard
          label="Open Tickets"
          value={s.openTickets}
          icon={Wrench}
          iconColor="text-orange-600"
          iconBg="bg-orange-50"
          trend={{ value: 2.1, direction: 'down' }}
        />
        <StatCard
          label="Pending Bookings"
          value={s.pendingBookings}
          icon={CalendarCheck}
          iconColor="text-purple-600"
          iconBg="bg-purple-50"
        />
        <StatCard
          label="Pending Payments"
          value={s.pendingPayments}
          icon={CreditCard}
          iconColor="text-red-600"
          iconBg="bg-red-50"
          trend={{ value: 1.5, direction: 'up' }}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <StatCard
          label="Parcels Awaiting"
          value={s.parcelsAwaitingCollection}
          icon={Package}
          iconColor="text-teal-600"
          iconBg="bg-teal-50"
        />
        <StatCard
          label="Communities"
          value={s.totalCommunities}
          icon={Building2}
          iconColor="text-indigo-600"
          iconBg="bg-indigo-50"
        />
        <StatCard
          label="Total Units"
          value={s.totalUnits}
          icon={Home}
          iconColor="text-green-600"
          iconBg="bg-green-50"
        />
      </div>

      <div className="grid grid-cols-5 gap-6">
        <Card className="col-span-3" padding={false}>
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Maintenance Requests by Status</h3>
            <p className="text-sm text-gray-500 mt-0.5">Current distribution of all tickets</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData || MOCK_CHART_DATA} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="status" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="count" fill="#00A896" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="col-span-2" padding={false}>
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Status Distribution</h3>
            <p className="text-sm text-gray-500 mt-0.5">Percentage breakdown</p>
          </div>
          <div className="p-6 flex flex-col items-center">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={MOCK_CHART_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={2} dataKey="count">
                  {MOCK_CHART_DATA.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1.5 w-full mt-2">
              {MOCK_CHART_DATA.map((item, i) => (
                <div key={item.status} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                    <span className="text-gray-600">{item.status}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card padding={false}>
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Recent Maintenance Requests</h3>
            <p className="text-sm text-gray-500 mt-0.5">Latest submitted tickets</p>
          </div>
          <a href="/maintenance" className="text-sm text-accent-600 hover:text-accent-700 font-medium">View all →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-6 py-3 font-medium text-gray-500">Title</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Category</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Priority</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Status</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Date</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_RECENT.map((req) => (
                <tr key={req.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-gray-900">{req.title}</td>
                  <td className="px-4 py-3.5 text-gray-600">{req.category}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={req.priority!} type="priority" /></td>
                  <td className="px-4 py-3.5"><StatusBadge status={req.status!} type="maintenance" /></td>
                  <td className="px-4 py-3.5 text-gray-500">{req.createdAt ? format(new Date(req.createdAt), 'MMM d, yyyy') : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
