import { useQuery } from '@tanstack/react-query';
import { Plus, Pin } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import api from '../../lib/api';
import { format } from 'date-fns';
import type { CommunityPost, PostType } from '../../types';

const postTypeColors: Record<PostType, { bg: string; text: string }> = {
  ANNOUNCEMENT: { bg: 'bg-red-100', text: 'text-red-700' },
  EVENT: { bg: 'bg-green-100', text: 'text-green-700' },
  NEWS: { bg: 'bg-blue-100', text: 'text-blue-700' },
  POLL: { bg: 'bg-purple-100', text: 'text-purple-700' },
  DISCUSSION: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
};

const MOCK_POSTS: CommunityPost[] = [
  { id: '1', title: 'Community Clean-Up Day', content: 'Join us this Friday for our monthly community clean-up day. Volunteers needed! Meet at the main entrance at 8 AM.', type: 'ANNOUNCEMENT', isPinned: true, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), author: { id: 'a1', firstName: 'Management', lastName: 'Team', role: 'MANAGER', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '2', title: 'Eid Al-Fitr Celebration Event', content: 'We are pleased to invite all residents to our Eid celebration at the Clubhouse. Food, activities, and entertainment for all ages.', type: 'EVENT', isPinned: true, isActive: true, eventDate: '2024-04-10T18:00:00Z', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), author: { id: 'a1', firstName: 'Management', lastName: 'Team', role: 'MANAGER', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '3', title: 'Pool Maintenance Schedule', content: 'The swimming pool will be closed for maintenance from March 25-27. We apologize for the inconvenience.', type: 'NEWS', isPinned: false, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), author: { id: 'a1', firstName: 'Management', lastName: 'Team', role: 'MANAGER', isActive: true, createdAt: '', updatedAt: '' } },
  { id: '4', title: 'Preferred Gym Hours?', content: 'What hours do you prefer the gym to be open? Vote in our poll to help us set the best schedule for everyone.', type: 'POLL', isPinned: false, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), author: { id: 'a1', firstName: 'Management', lastName: 'Team', role: 'MANAGER', isActive: true, createdAt: '', updatedAt: '' } },
];

export function CommunityFeedPage() {
  const { data: posts } = useQuery<CommunityPost[]>({
    queryKey: ['community-feed'],
    queryFn: () => api.get('/community-feed').then((r) => r.data),
    placeholderData: MOCK_POSTS,
  });

  return (
    <div className="p-6 space-y-6">
      <Header title="Community Feed" subtitle="Manage announcements, events, and community posts" />

      <div className="flex justify-end">
        <Button icon={Plus}>New Post</Button>
      </div>

      <div className="space-y-4">
        {(posts || MOCK_POSTS).map((post) => {
          const colors = postTypeColors[post.type];
          return (
            <Card key={post.id} className="hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${colors.bg} ${colors.text}`}>
                      {post.type}
                    </span>
                    {post.isPinned && (
                      <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                        <Pin size={10} /> Pinned
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg">{post.title}</h3>
                  <p className="text-gray-600 mt-1 text-sm leading-relaxed">{post.content}</p>
                  {post.eventDate && (
                    <p className="text-sm text-accent-600 font-medium mt-2">
                      Event: {format(new Date(post.eventDate), 'MMMM d, yyyy • h:mm a')}
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-xs text-gray-400">
                      By {post.author.firstName} {post.author.lastName} · {format(new Date(post.createdAt), 'MMM d, yyyy')}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">Edit</Button>
                  <Button variant="ghost" size="sm">Delete</Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
