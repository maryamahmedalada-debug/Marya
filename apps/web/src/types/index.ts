export type UserRole = 'RESIDENT' | 'MANAGER' | 'PROVIDER' | 'SECURITY' | 'SUPER_ADMIN';

export interface User {
  id: string;
  email?: string;
  phone?: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Community {
  id: string;
  name: string;
  address?: string;
  city?: string;
  description?: string;
  logo?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Unit {
  id: string;
  unitNumber: string;
  floor?: string;
  building?: string;
  type: 'APARTMENT' | 'VILLA' | 'OFFICE';
  community?: Community;
  resident?: User;
  isOccupied: boolean;
  createdAt: string;
}

export type MaintenanceStatus = 'SUBMITTED' | 'IN_PROGRESS' | 'ASSIGNED' | 'COMPLETED' | 'CLOSED';
export type MaintenanceCategory = 'PLUMBING' | 'ELECTRICAL' | 'AC' | 'CARPENTRY' | 'PAINTING' | 'OTHER';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  category: MaintenanceCategory;
  status: MaintenanceStatus;
  priority: Priority;
  photos?: string[];
  unit?: Unit;
  submittedBy?: User;
  assignedTo?: User;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type FacilityType = 'GYM' | 'POOL' | 'BBQ' | 'MEETING_ROOM' | 'CLUBHOUSE' | 'SPORTS_COURT';
export type BookingStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';

export interface Facility {
  id: string;
  name: string;
  type: FacilityType;
  capacity?: number;
  description?: string;
  images?: string[];
  isActive: boolean;
  community?: Community;
  openTime?: string;
  closeTime?: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  facility: Facility;
  resident: User;
  date: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
}

export type VisitorStatus = 'PENDING' | 'APPROVED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'EXPIRED';

export interface Visitor {
  id: string;
  name: string;
  phone?: string;
  purpose?: string;
  host: User;
  expectedDate?: string;
  qrCode?: string;
  status: VisitorStatus;
  createdAt: string;
  checkedInAt?: string;
  checkedOutAt?: string;
}

export type PostType = 'ANNOUNCEMENT' | 'EVENT' | 'NEWS' | 'POLL' | 'DISCUSSION';

export interface CommunityPost {
  id: string;
  title: string;
  content: string;
  type: PostType;
  author: User;
  community?: Community;
  images?: string[];
  isPinned: boolean;
  isActive: boolean;
  eventDate?: string;
  createdAt: string;
}

export type ServiceCategory = 'CLEANING' | 'LAUNDRY' | 'PEST_CONTROL' | 'MAINTENANCE' | 'CAR_WASH' | 'MOVING';

export interface ServiceProvider {
  id: string;
  name: string;
  category: ServiceCategory;
  description?: string;
  logo?: string;
  phone?: string;
  rating: number;
  totalRatings: number;
  isActive: boolean;
  community?: Community;
  createdAt: string;
}

export type InvoiceType = 'COMMUNITY_FEE' | 'MAINTENANCE_CHARGE' | 'SERVICE_FEE';
export type InvoiceStatus = 'PENDING' | 'PAID' | 'OVERDUE';

export interface Invoice {
  id: string;
  resident: User;
  unit?: Unit;
  type: InvoiceType;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
  paidAt?: string;
  receiptUrl?: string;
  description?: string;
  createdAt: string;
}

export type ParcelStatus = 'RECEIVED' | 'NOTIFIED' | 'COLLECTED';

export interface Parcel {
  id: string;
  trackingNumber?: string;
  description?: string;
  carrier?: string;
  resident: User;
  unit?: Unit;
  loggedAt: string;
  status: ParcelStatus;
  collectedAt?: string;
  photo?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  user: User;
  title: string;
  body: string;
  type: string;
  isRead: boolean;
  data?: Record<string, unknown>;
  createdAt: string;
}

export interface DashboardStats {
  activeResidents: number;
  openTickets: number;
  pendingBookings: number;
  pendingPayments: number;
  parcelsAwaitingCollection: number;
  totalCommunities: number;
  totalUnits: number;
}

export interface MaintenanceChartData {
  status: string;
  count: number;
}
