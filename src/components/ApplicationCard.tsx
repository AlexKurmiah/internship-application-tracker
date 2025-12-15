import { InternshipApplication } from '../types';
import { formatDate, getStatusColor, getStatusLabel } from '../utils/helpers';
import { Edit2, Trash2, ExternalLink, MapPin, DollarSign, User, Mail } from 'lucide-react';

interface ApplicationCardProps {
  application: InternshipApplication;
  onEdit: (application: InternshipApplication) => void;
  onDelete: (id: string) => void;
}

export default function ApplicationCard({ application, onEdit, onDelete }: ApplicationCardProps) {
  const statusColor = getStatusColor(application.status);

  return (
    <div className="application-card">
      <div className="card-header">
        <div className="card-title-section">
          <h3 className="card-company">{application.company}</h3>
          <span className="card-position">{application.position}</span>
        </div>
        <div className="card-actions">
          <button
            className="icon-button"
            onClick={() => onEdit(application)}
            aria-label="Edit application"
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button
            className="icon-button icon-button-danger"
            onClick={() => onDelete(application.id)}
            aria-label="Delete application"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="card-body">
        <div className="card-status">
          <span
            className="status-badge"
            style={{ backgroundColor: statusColor }}
          >
            {getStatusLabel(application.status)}
          </span>
          <span className="card-date">Applied: {formatDate(application.dateApplied)}</span>
        </div>

        <div className="card-details">
          {application.location && (
            <div className="detail-item">
              <MapPin size={14} />
              <span>{application.location}</span>
            </div>
          )}
          {application.salary && (
            <div className="detail-item">
              <DollarSign size={14} />
              <span>{application.salary}</span>
            </div>
          )}
          {application.contactPerson && (
            <div className="detail-item">
              <User size={14} />
              <span>{application.contactPerson}</span>
            </div>
          )}
          {application.contactEmail && (
            <div className="detail-item">
              <Mail size={14} />
              <a href={`mailto:${application.contactEmail}`} className="link">
                {application.contactEmail}
              </a>
            </div>
          )}
          {application.jobPostingUrl && (
            <div className="detail-item">
              <ExternalLink size={14} />
              <a
                href={application.jobPostingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                View Job Posting
              </a>
            </div>
          )}
        </div>

        {application.notes && (
          <div className="card-notes">
            <p>{application.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}

