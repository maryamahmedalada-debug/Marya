import { Badge } from './Badge';

const maintenanceStatusMap: Record<string, { label: string; variant: any }> = {
  SUBMITTED: { label: 'Submitted', variant: 'info' },
  IN_PROGRESS: { label: 'In Progress', variant: 'warning' },
  ASSIGNED: { label: 'Assigned', variant: 'purple' },
  COMPLETED: { label: 'Completed', variant: 'success' },
  CLOSED: { label: 'Closed', variant: 'default' },
};

const bookingStatusMap: Record<string, { label: string; variant: any }> = {
  PENDING: { label: 'Pending', variant: 'warning' },
  APPROVED: { label: 'Approved', variant: 'success' },
  REJECTED: { label: 'Rejected', variant: 'danger' },
  CANCELLED: { label: 'Cancelled', variant: 'default' },
};

const invoiceStatusMap: Record<string, { label: string; variant: any }> = {
  PENDING: { label: 'Pending', variant: 'warning' },
  PAID: { label: 'Paid', variant: 'success' },
  OVERDUE: { label: 'Overdue', variant: 'danger' },
};

const visitorStatusMap: Record<string, { label: string; variant: any }> = {
  PENDING: { label: 'Pending', variant: 'warning' },
  APPROVED: { label: 'Approved', variant: 'info' },
  CHECKED_IN: { label: 'Checked In', variant: 'success' },
  CHECKED_OUT: { label: 'Checked Out', variant: 'default' },
  EXPIRED: { label: 'Expired', variant: 'danger' },
};

const parcelStatusMap: Record<string, { label: string; variant: any }> = {
  RECEIVED: { label: 'Received', variant: 'info' },
  NOTIFIED: { label: 'Notified', variant: 'warning' },
  COLLECTED: { label: 'Collected', variant: 'success' },
};

const priorityMap: Record<string, { label: string; variant: any }> = {
  LOW: { label: 'Low', variant: 'default' },
  MEDIUM: { label: 'Medium', variant: 'info' },
  HIGH: { label: 'High', variant: 'warning' },
  URGENT: { label: 'Urgent', variant: 'danger' },
};

type StatusType = 'maintenance' | 'booking' | 'invoice' | 'visitor' | 'parcel' | 'priority';

const maps: Record<StatusType, Record<string, { label: string; variant: any }>> = {
  maintenance: maintenanceStatusMap,
  booking: bookingStatusMap,
  invoice: invoiceStatusMap,
  visitor: visitorStatusMap,
  parcel: parcelStatusMap,
  priority: priorityMap,
};

interface StatusBadgeProps {
  status: string;
  type: StatusType;
}

export function StatusBadge({ status, type }: StatusBadgeProps) {
  const map = maps[type];
  const config = map[status] || { label: status, variant: 'default' };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
