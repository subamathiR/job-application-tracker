import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building,
  Briefcase,
  MapPin,
  Calendar,
  DollarSign,
  ExternalLink,
  FileText,
  Edit2,
  Trash2,
  Clock
} from 'lucide-react';
import { getApplicationByIdApi, deleteApplicationApi } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import StatusTimeline from '../components/StatusTimeline';
import AddEditModal from '../components/AddEditModal';
import ConfirmModal from '../components/ConfirmModal';
import { useAuth } from '../context/AuthContext';

const ApplicationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useAuth();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchDetails = async () => {
    setLoading(true);
    try {
      const response = await getApplicationByIdApi(id);
      setApplication(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Application not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteApplicationApi(id);
      showToast('Application deleted successfully');
      navigate('/applications');
    } catch (err) {
      showToast('Failed to delete application', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="spinner-center" style={{ minHeight: '60vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <h2 style={{ fontSize: '1.25rem', color: 'var(--accent-red)', marginBottom: '1rem' }}>
          {error || 'Application not found'}
        </h2>
        <Link to="/applications" className="btn btn-secondary">
          <ArrowLeft size={16} />
          <span>Back to Applications</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Back Button */}
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/applications" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <ArrowLeft size={18} />
          <span>Back to Applications</span>
        </Link>
      </div>

      {/* Header Info Banner */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <h1 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                {application.companyName}
              </h1>
              <StatusBadge status={application.status} />
            </div>

            <h2 style={{ fontSize: '1.2rem', color: 'var(--accent-blue)', fontWeight: '600' }}>
              {application.jobRole}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginTop: '0.75rem', flexWrap: 'wrap', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={16} />
                {application.location || 'Remote'}
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Briefcase size={16} />
                {application.jobType}
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={16} />
                Applied {new Date(application.applicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button onClick={() => setIsEditModalOpen(true)} className="btn btn-secondary">
              <Edit2 size={16} />
              <span>Edit</span>
            </button>
            <button onClick={() => setIsDeleteModalOpen(true)} className="btn btn-danger">
              <Trash2 size={16} />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* Visual Timeline Progress Bar */}
        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            Application Progress Pipeline
          </h3>
          <StatusTimeline currentStatus={application.status} />
        </div>
      </div>

      {/* Grid for Details, Interview & Notes */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Key Job Info */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1.25rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            Application Metadata
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Salary Range</span>
              <div style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                {application.salary || 'Not specified'}
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Job Posting URL</span>
              <div style={{ marginTop: '0.2rem' }}>
                {application.jobUrl ? (
                  <a href={application.jobUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', wordBreak: 'break-all' }}>
                    <span>{application.jobUrl}</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No URL provided</span>
                )}
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Interview Schedule</span>
              <div style={{ marginTop: '0.2rem' }}>
                {application.interviewDate ? (
                  <div style={{ color: 'var(--accent-amber)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Clock size={16} />
                    <span>
                      {new Date(application.interviewDate).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                ) : (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No interview date set</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Notes & Prep Section */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1.25rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            Preparation & Notes
          </h3>

          <div style={{ minHeight: '120px', whiteSpace: 'pre-wrap', color: application.notes ? 'var(--text-primary)' : 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            {application.notes || 'No notes added for this job application.'}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <AddEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        application={application}
        onSuccess={fetchDetails}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete Application"
        message={`Are you sure you want to delete your application for ${application.jobRole} at ${application.companyName}?`}
        onConfirm={handleDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
        loading={deleteLoading}
      />
    </div>
  );
};

export default ApplicationDetails;
