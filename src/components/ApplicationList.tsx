import { InternshipApplication, ApplicationFilters } from '../types';
import ApplicationCard from './ApplicationCard';
import { Search, Filter } from 'lucide-react';

interface ApplicationListProps {
  applications: InternshipApplication[];
  filters: ApplicationFilters;
  onFiltersChange: (filters: ApplicationFilters) => void;
  onEdit: (application: InternshipApplication) => void;
  onDelete: (id: string) => void;
}

export default function ApplicationList({
  applications,
  filters,
  onFiltersChange,
  onEdit,
  onDelete,
}: ApplicationListProps) {
  const filteredApplications = applications.filter(app => {
    if (filters.status && app.status !== filters.status) {
      return false;
    }
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      return (
        app.company.toLowerCase().includes(query) ||
        app.position.toLowerCase().includes(query) ||
        (app.location && app.location.toLowerCase().includes(query))
      );
    }
    return true;
  });

  const statusOptions: Array<{ value: string; label: string }> = [
    { value: '', label: 'All Statuses' },
    { value: 'not_applied', label: 'Not Applied' },
    { value: 'applied', label: 'Applied' },
    { value: 'interviewing', label: 'Interviewing' },
    { value: 'offer', label: 'Offer' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'withdrawn', label: 'Withdrawn' },
  ];

  return (
    <div className="application-list">
      <div className="list-filters">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by company, position, or location..."
            value={filters.searchQuery || ''}
            onChange={(e) => onFiltersChange({ ...filters, searchQuery: e.target.value })}
            className="search-input"
          />
        </div>
        <div className="filter-box">
          <Filter size={18} />
          <select
            value={filters.status || ''}
            onChange={(e) =>
              onFiltersChange({ ...filters, status: e.target.value as any || undefined })
            }
            className="filter-select"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="list-stats">
        Showing {filteredApplications.length} of {applications.length} applications
      </div>

      {filteredApplications.length === 0 ? (
        <div className="empty-state">
          <p>No applications found.</p>
          {applications.length === 0 && (
            <p className="empty-state-hint">Click "Add New Application" to get started!</p>
          )}
        </div>
      ) : (
        <div className="card-grid">
          {filteredApplications.map(application => (
            <ApplicationCard
              key={application.id}
              application={application}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

