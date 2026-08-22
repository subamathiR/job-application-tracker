import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { createApplicationApi, updateApplicationApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

const AddEditModal = ({ isOpen, onClose, application = null, onSuccess }) => {
  const { showToast } = useAuth();
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    location: '',
    jobType: 'Full Time',
    jobUrl: '',
    applicationDate: new Date().toISOString().split('T')[0],
    status: 'Applied',
    interviewDate: '',
    salary: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (application) {
      setFormData({
        companyName: application.companyName || '',
        jobRole: application.jobRole || '',
        location: application.location || '',
        jobType: application.jobType || 'Full Time',
        jobUrl: application.jobUrl || '',
        applicationDate: application.applicationDate
          ? new Date(application.applicationDate).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0],
        status: application.status || 'Applied',
        interviewDate: application.interviewDate
          ? new Date(application.interviewDate).toISOString().split('T')[0]
          : '',
        salary: application.salary || '',
        notes: application.notes || ''
      });
    } else {
      setFormData({
        companyName: '',
        jobRole: '',
        location: 'Remote',
        jobType: 'Full Time',
        jobUrl: '',
        applicationDate: new Date().toISOString().split('T')[0],
        status: 'Applied',
        interviewDate: '',
        salary: '',
        notes: ''
      });
    }
    setError('');
  }, [application, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.companyName.trim() || !formData.jobRole.trim()) {
      setError('Company Name and Job Role are required');
      return;
    }

    setLoading(true);
    try {
      if (application) {
        await updateApplicationApi(application._id, formData);
        showToast('Application updated successfully!');
      } else {
        await createApplicationApi(formData);
        showToast('New application saved successfully!');
      }
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{application ? 'Edit Application' : 'Add Job Application'}</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {error && (
          <div style={{
            padding: '0.75rem 1rem',
            backgroundColor: 'var(--accent-red-bg)',
            border: '1px solid var(--accent-red)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--accent-red)',
            fontSize: '0.875rem',
            marginBottom: '1rem'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g. Google"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job Role *</label>
              <input
                type="text"
                name="jobRole"
                value={formData.jobRole}
                onChange={handleChange}
                placeholder="e.g. Software Engineer"
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Mountain View, CA / Remote"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select name="jobType" value={formData.jobType} onChange={handleChange} className="form-select">
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="form-select">
                <option value="Applied">Applied</option>
                <option value="Test">Test</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Application Date</label>
              <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Interview Date (Optional)</label>
              <input
                type="date"
                name="interviewDate"
                value={formData.interviewDate}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Salary Range</label>
              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g. $120,000 - $140,000"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Job Posting URL</label>
            <input
              type="url"
              name="jobUrl"
              value={formData.jobUrl}
              onChange={handleChange}
              placeholder="https://..."
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Notes & Prep Details</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add interview tips, contacts, referral info..."
              className="form-textarea"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : application ? 'Update Application' : 'Save Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditModal;
