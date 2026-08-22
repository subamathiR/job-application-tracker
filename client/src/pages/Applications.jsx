import React, { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import {
  Search,
  Filter,
  PlusCircle,
  Eye,
  Edit2,
  Trash2,
  Calendar,
  MapPin,
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import { getApplicationsApi, deleteApplicationApi } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import AddEditModal from '../components/AddEditModal';
import ConfirmModal from '../components/ConfirmModal';
import { useAuth } from '../context/AuthContext';

const Applications = () => {
  const { refreshTrigger, triggerRefresh, openAddModal } = useOutletContext();
  const { showToast } = useAuth();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search and Filter state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Modals state
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchApplications = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (statusFilter !== 'All') params.status = statusFilter;
      if (jobTypeFilter !== 'All') params.jobType = jobTypeFilter;
      if (dateFilter !== 'All') {
        params.dateFilter = dateFilter;
        if (dateFilter === 'Custom' && startDate && endDate) {
          params.startDate = startDate;
          params.endDate = endDate;
        }
      }

      const response = await getApplicationsApi(params);
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();

    // Live Real-Time Auto Sync (Polls database every 8s)
    const interval = setInterval(() => {
      fetchApplications(true);
    }, 8000);

    return () => clearInterval(interval);
  }, [search, statusFilter, jobTypeFilter, dateFilter, startDate, endDate, refreshTrigger]);

  const handleEditClick = (app) => {
    setSelectedApplication(app);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setDeletingId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingId) return;
    setDeleteLoading(true);
    try {
      await deleteApplicationApi(deletingId);
      showToast('Application deleted successfully!');
      triggerRefresh();
      setIsDeleteModalOpen(false);
      fetchApplications();
    } catch (error) {
      showToast('Failed to delete application', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setJobTypeFilter('All');
    setDateFilter('All');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Job Applications</h1>
          <p className="page-subtitle">Manage, search, and filter all your career applications</p>
        </div>

        <button onClick={openAddModal} className="btn btn-primary">
          <PlusCircle size={18} />
          <span>Add Application</span>
        </button>
      </div>

      {/* Search and Filters Section */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Top Search Bar */}
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by company name, job role, or location..."
              className="form-input"
              style={{ paddingLeft: '2.75rem' }}
            />
            <Search
              size={20}
              style={{
                position: 'absolute',
                left: '0.9rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
          </div>

          {/* Filter Dropdowns */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Status</label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="form-select">
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Test">Test</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Job Type</label>
              <select value={jobTypeFilter} onChange={(e) => setJobTypeFilter(e.target.value)} className="form-select">
                <option value="All">All Job Types</option>
                <option value="Full Time">Full Time</option>
                <option value="Internship">Internship</option>
                <option value="Part Time">Part Time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Application Date</label>
              <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="form-select">
                <option value="All">All Time</option>
                <option value="Today">Today</option>
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
                <option value="Custom">Custom Range</option>
              </select>
            </div>

            {(search || statusFilter !== 'All' || jobTypeFilter !== 'All' || dateFilter !== 'All') && (
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button
                  onClick={resetFilters}
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%', height: '42px', justifyContent: 'center' }}
                >
                  <RefreshCw size={14} />
                  <span>Reset Filters</span>
                </button>
              </div>
            )}
          </div>

          {/* Custom Date Range Inputs */}
          {dateFilter === 'Custom' && (
            <div className="form-row" style={{ marginTop: '0.5rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Applications Table */}
      {loading ? (
        <div className="spinner-center" style={{ minHeight: '40vh' }}>
          <div className="spinner"></div>
        </div>
      ) : applications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            No applications match your search or filter criteria.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
            <button onClick={resetFilters} className="btn btn-secondary">
              Reset Filters
            </button>
            <button onClick={openAddModal} className="btn btn-primary">
              + Add New Application
            </button>
          </div>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Location</th>
                <th>Status</th>
                <th>Applied Date</th>
                <th>Interview Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>
                    <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                      {app.companyName}
                    </div>
                    {app.jobUrl && (
                      <a
                        href={app.jobUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
                      >
                        <span>Link</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                  </td>
                  <td>
                    <div>{app.jobRole}</div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{app.jobType}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem' }}>
                      <MapPin size={14} color="var(--text-muted)" />
                      <span>{app.location || 'Remote'}</span>
                    </div>
                  </td>
                  <td>
                    <StatusBadge status={app.status} />
                  </td>
                  <td>
                    {new Date(app.applicationDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                  <td>
                    {app.interviewDate ? (
                      <div style={{ color: 'var(--accent-amber)', fontSize: '0.85rem', fontWeight: '500' }}>
                        {new Date(app.interviewDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>—</span>
                    )}
                  </td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                      <Link
                        to={`/applications/${app._id}`}
                        className="btn btn-secondary btn-sm"
                        title="View Details"
                        style={{ padding: '0.35rem 0.6rem' }}
                      >
                        <Eye size={15} />
                      </Link>

                      <button
                        onClick={() => handleEditClick(app)}
                        className="btn btn-secondary btn-sm"
                        title="Edit Application"
                        style={{ padding: '0.35rem 0.6rem' }}
                      >
                        <Edit2 size={15} />
                      </button>

                      <button
                        onClick={() => handleDeleteClick(app._id)}
                        className="btn btn-secondary btn-sm"
                        title="Delete Application"
                        style={{ padding: '0.35rem 0.6rem', color: 'var(--accent-red)' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Application Modal */}
      <AddEditModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedApplication(null);
        }}
        application={selectedApplication}
        onSuccess={() => {
          triggerRefresh();
          fetchApplications();
        }}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete Job Application"
        message="Are you sure you want to delete this application? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
        loading={deleteLoading}
      />
    </div>
  );
};

export default Applications;
