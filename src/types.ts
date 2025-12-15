export type ApplicationStatus = 
  | 'not_applied'
  | 'applied'
  | 'interviewing'
  | 'offer'
  | 'rejected'
  | 'withdrawn';

export interface InternshipApplication {
  id: string;
  company: string;
  position: string;
  status: ApplicationStatus;
  dateApplied: string;
  location?: string;
  salary?: string;
  notes?: string;
  contactPerson?: string;
  contactEmail?: string;
  jobPostingUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationFilters {
  status?: ApplicationStatus;
  searchQuery?: string;
}

