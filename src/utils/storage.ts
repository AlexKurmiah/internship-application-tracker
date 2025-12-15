import { InternshipApplication } from '../types';

const STORAGE_KEY = 'internship_applications';

export const getApplications = (): InternshipApplication[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading applications from storage:', error);
    return [];
  }
};

export const saveApplications = (applications: InternshipApplication[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch (error) {
    console.error('Error saving applications to storage:', error);
  }
};

export const addApplication = (application: InternshipApplication): void => {
  const applications = getApplications();
  applications.push(application);
  saveApplications(applications);
};

export const updateApplication = (id: string, updates: Partial<InternshipApplication>): void => {
  const applications = getApplications();
  const index = applications.findIndex(app => app.id === id);
  if (index !== -1) {
    applications[index] = { ...applications[index], ...updates, updatedAt: new Date().toISOString() };
    saveApplications(applications);
  }
};

export const deleteApplication = (id: string): void => {
  const applications = getApplications();
  const filtered = applications.filter(app => app.id !== id);
  saveApplications(filtered);
};

