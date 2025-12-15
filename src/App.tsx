import { useState, useEffect } from 'react';
import { InternshipApplication, ApplicationFilters } from './types';
import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} from './utils/storage';
import { generateId } from './utils/helpers';
import ApplicationList from './components/ApplicationList';
import ApplicationForm from './components/ApplicationForm';
import { Plus, Briefcase } from 'lucide-react';
import './App.css';

function App() {
  const [applications, setApplications] = useState<InternshipApplication[]>([]);
  const [filters, setFilters] = useState<ApplicationFilters>({});
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState<InternshipApplication | null>(null);

  useEffect(() => {
    setApplications(getApplications());
  }, []);

  const handleAdd = (formData: Omit<InternshipApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newApplication: InternshipApplication = {
      ...formData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    addApplication(newApplication);
    setApplications(getApplications());
    setIsFormOpen(false);
  };

  const handleUpdate = (formData: Omit<InternshipApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingApplication) {
      updateApplication(editingApplication.id, formData);
      setApplications(getApplications());
      setEditingApplication(null);
      setIsFormOpen(false);
    }
  };

  const handleEdit = (application: InternshipApplication) => {
    setEditingApplication(application);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      deleteApplication(id);
      setApplications(getApplications());
    }
  };

  const handleFormSubmit = (formData: Omit<InternshipApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingApplication) {
      handleUpdate(formData);
    } else {
      handleAdd(formData);
    }
  };

  const handleFormCancel = () => {
    setIsFormOpen(false);
    setEditingApplication(null);
  };

  const handleNewClick = () => {
    setEditingApplication(null);
    setIsFormOpen(true);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-title">
            <Briefcase size={32} />
            <h1>Internship Application Tracker</h1>
          </div>
          <button className="button button-primary" onClick={handleNewClick}>
            <Plus size={20} />
            Add New Application
          </button>
        </div>
      </header>

      <main className="app-main">
        <ApplicationList
          applications={applications}
          filters={filters}
          onFiltersChange={setFilters}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>

      {isFormOpen && (
        <ApplicationForm
          application={editingApplication}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
}

export default App;

