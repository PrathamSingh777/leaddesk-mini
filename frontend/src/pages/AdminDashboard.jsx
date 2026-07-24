import React, { useEffect, useState, useCallback } from 'react';
import api from '../services/api.js';
import useDebounce from '../hooks/useDebounce.js';
import { formatDate } from '../utils/formatters.js';
import Toast from '../components/Common/Toast.jsx';
import Spinner from '../components/Common/Spinner.jsx';
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Calendar,
  DollarSign,
  User,
  Inbox,
  Filter,
  CheckCircle,
  HelpCircle,
  PhoneCall,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

export const AdminDashboard = () => {
  // Query States
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);

  // Debounced search query
  const debouncedSearch = useDebounce(search, 300);

  // Response/Data States
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Action status changes (for specific items to show minor spinners)
  const [updatingId, setUpdatingId] = useState(null);

  // Toast notifications
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Fetch leads callback
  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/leads', {
        params: {
          page,
          limit: 8,
          search: debouncedSearch,
          status,
          sortBy,
          sortOrder,
        },
      });

      if (response.data.success) {
        setLeads(response.data.leads);
        setTotalCount(response.data.pagination.totalCount);
        setTotalPages(response.data.pagination.totalPages);
      }
    } catch (error) {
      console.error('Error fetching leads:', error);
      setToast({
        show: true,
        message: error.response?.data?.message || 'Failed to fetch leads.',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, status, sortBy, sortOrder]);

  // Trigger fetch when parameters modify
  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  // Reset page to 1 when filters or search change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status]);

  // Handle status updates immediately
  const handleStatusChange = async (leadId, newStatus) => {
    setUpdatingId(leadId);
    try {
      const response = await api.patch(`/leads/${leadId}/status`, { status: newStatus });
      if (response.data.success) {
        setToast({
          show: true,
          message: `Lead status updated to "${newStatus}" successfully.`,
          type: 'success',
        });
        // Update local state immediately without full page refresh
        setLeads((prevLeads) =>
          prevLeads.map((lead) => (lead.id === leadId ? { ...lead, status: newStatus } : lead))
        );
      }
    } catch (error) {
      console.error('Error updating status:', error);
      setToast({
        show: true,
        message: error.response?.data?.message || 'Failed to update status.',
        type: 'error',
      });
    } finally {
      setUpdatingId(null);
    }
  };

  // Toggle sorting by date
  const handleSortToggle = () => {
    const nextOrder = sortOrder === 'desc' ? 'asc' : 'desc';
    setSortOrder(nextOrder);
    setSortBy('createdAt');
  };

  // Calculate quick metrics for visual top cards (from the database total matching state)
  // For standard displays, we show count summaries
  const statusCounts = {
    Total: totalCount,
    New: status === 'New' ? totalCount : 0,
    Contacted: status === 'Contacted' ? totalCount : 0,
    Closed: status === 'Closed' ? totalCount : 0,
  };

  const getStatusBadge = (leadStatus) => {
    switch (leadStatus) {
      case 'New':
        return (
          <span className="inline-flex items-center space-x-1 rounded-md bg-amber-500/10 px-2 py-1 text-xs font-semibold text-amber-400 border border-amber-500/20">
            <HelpCircle className="h-3 w-3" />
            <span>New</span>
          </span>
        );
      case 'Contacted':
        return (
          <span className="inline-flex items-center space-x-1 rounded-md bg-sky-500/10 px-2 py-1 text-xs font-semibold text-sky-400 border border-sky-500/20">
            <PhoneCall className="h-3 w-3" />
            <span>Contacted</span>
          </span>
        );
      case 'Closed':
        return (
          <span className="inline-flex items-center space-x-1 rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="h-3 w-3" />
            <span>Closed</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 bg-slate-950 px-4 py-8 sm:px-6 lg:px-8 font-sans">
      {/* Toast */}
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}

      <div className="mx-auto max-w-7xl space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div>
            <h1 className="font-heading text-3xl font-extrabold text-white">Lead Console</h1>
            <p className="text-sm text-slate-400 mt-1">Review, sort, filter, and track sales status movements</p>
          </div>
          
          {/* Quick Stats overview */}
          <div className="flex items-center space-x-3 text-xs text-slate-400">
            <span className="rounded-lg bg-slate-900 border border-slate-800 px-3 py-2">
              Showing <span className="font-bold text-white">{leads.length}</span> of{' '}
              <span className="font-bold text-emerald-400">{totalCount}</span> leads
            </span>
          </div>
        </div>

        {/* Dashboard Filters & Search Row */}
        <div className="glass rounded-2xl p-4 border border-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
              <Search className="h-4.5 w-4.5" />
            </span>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/40 pl-11 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-slate-700 focus:outline-none transition-all"
            />
          </div>

          {/* Filters and sorting Controls */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Status Filters */}
            <div className="flex items-center space-x-1.5 bg-slate-950/80 border border-slate-850 p-1 rounded-xl">
              {['All', 'New', 'Contacted', 'Closed'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatus(tab)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                    status === tab
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Sort Toggle Date Button */}
            <button
              onClick={handleSortToggle}
              className="inline-flex items-center space-x-1.5 rounded-xl border border-slate-800 bg-slate-900/40 px-3.5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-slate-905 hover:text-white transition-all"
            >
              <ArrowUpDown className="h-4 w-4" />
              <span>Date: {sortOrder === 'desc' ? 'Newest' : 'Oldest'}</span>
            </button>
          </div>

        </div>

        {/* Leads Table Card */}
        <div className="glass rounded-2xl border border-slate-900 shadow-xl overflow-hidden">
          
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 text-slate-400 space-y-4">
                <Spinner size="lg" />
                <p className="text-sm font-medium tracking-wide">Syncing lead updates...</p>
              </div>
            ) : leads.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500 space-y-4">
                <div className="rounded-full bg-slate-900/60 p-4 border border-slate-800/40 text-slate-600">
                  <Inbox className="h-10 w-10" />
                </div>
                <h3 className="text-base font-bold text-white font-heading">No leads found</h3>
                <p className="text-sm text-slate-400 max-w-xs text-center">
                  We couldn't find any lead submissions matching your search parameters or selected filters.
                </p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-900 bg-slate-900/10 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="px-6 py-4">Client Detail</th>
                    <th className="px-6 py-4">Budget</th>
                    <th className="px-6 py-4 max-w-xs">Requirement Brief</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Created At</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/50 text-sm">
                  {leads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="hover:bg-slate-900/20 transition-colors duration-150"
                    >
                      {/* Name & Email */}
                      <td className="px-6 py-4">
                        <div className="font-semibold text-white">{lead.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{lead.email}</div>
                      </td>

                      {/* Budget */}
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center space-x-1 text-slate-200">
                          <span className="font-semibold">{lead.budget}</span>
                        </span>
                      </td>

                      {/* Message */}
                      <td className="px-6 py-4 max-w-xs">
                        <p className="truncate text-slate-300 hover:text-white cursor-help hover:whitespace-normal hover:break-all transition-all duration-200" title={lead.message}>
                          {lead.message}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        {updatingId === lead.id ? (
                          <Spinner size="sm" />
                        ) : (
                          getStatusBadge(lead.status)
                        )}
                      </td>

                      {/* Created Date */}
                      <td className="px-6 py-4 text-slate-400">
                        <div className="flex items-center space-x-1.5 text-xs">
                          <Calendar className="h-3.5 w-3.5 text-slate-600" />
                          <span>{formatDate(lead.createdAt)}</span>
                        </div>
                      </td>

                      {/* Status Modification Dropdown/Buttons */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                            disabled={updatingId === lead.id}
                            className="bg-slate-900 text-xs font-semibold text-slate-300 rounded-lg border border-slate-800 px-2 py-1.5 hover:border-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-700 transition cursor-pointer"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Pagination Footer */}
          {!loading && leads.length > 0 && (
            <div className="border-t border-slate-900 bg-slate-950/20 px-6 py-4 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Page <span className="font-bold text-white">{page}</span> of{' '}
                <span className="font-bold text-white">{totalPages}</span>
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="inline-flex items-center space-x-1 rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 cursor-pointer disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={page === totalPages}
                  className="inline-flex items-center space-x-1 rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 cursor-pointer disabled:cursor-not-allowed transition"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
