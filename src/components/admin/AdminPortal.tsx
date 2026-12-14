'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  LayoutDashboard,
  Calendar,
  Sparkles,
  Settings,
  LogOut,
  ArrowLeft,
  Lock,
  Mail,
  Eye,
  EyeOff,
  CheckCircle2,
  CheckCheck,
  XCircle,
  Trash2,
  Plus,
  RefreshCw,
  Search,
  Phone,
  Clock,
  AlertCircle,
  Save,
  X,
} from 'lucide-react';
import { DenpedentLogo } from '../DenpedentLogo';
import { StatusBadge } from '../StatusBadge';
import { useAuth, useClinicData } from '../ClinicProviders';
import { api } from '@/lib/api-client';
import type {
  AppointmentItem,
  AppointmentStats,
  ClinicSettings,
  ServiceItem,
} from '@/lib/types';

type AdminTab = 'overview' | 'appointments' | 'services' | 'settings';

export const AdminPortal: React.FC = () => {
  const {
    user,
    isAuthenticated,
    isLoading: authLoading,
    loginWithPassword,
    logout,
    changePassword,
    checkAuth,
  } = useAuth();
  const { refreshPublicData } = useClinicData();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Login Form State
  const [email, setEmail] = useState('ephraimcreations254@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginSubmitting, setLoginSubmitting] = useState(false);

  // Dashboard State
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<AppointmentStats>({
    total: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
  });
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [settingsForm, setSettingsForm] = useState<ClinicSettings | null>(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAppt, setSelectedAppt] = useState<AppointmentItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // New Service Form State
  const [newServiceOpen, setNewServiceOpen] = useState(false);
  const [svcTitle, setSvcTitle] = useState('');
  const [svcDesc, setSvcDesc] = useState('');
  const [svcPrice, setSvcPrice] = useState('');
  const [svcBadge, setSvcBadge] = useState('');
  const [svcImage, setSvcImage] = useState('');

  // Password Change State
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [pwStatus, setPwStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const fetchAdminData = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setDataLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (searchQuery.trim()) params.set('search', searchQuery.trim());

      const [statsRes, apptsRes, svcsRes, settingsRes] = await Promise.all([
        api.get('/api/appointments/stats'),
        api.get(`/api/appointments?${params.toString()}`),
        api.get('/api/services?all=true'),
        api.get('/api/settings'),
      ]);

      setStats(statsRes.stats || { total: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 });
      setAppointments(apptsRes.appointments || []);
      setServices(svcsRes.services || []);
      setSettingsForm(settingsRes.settings || null);
    } catch (err) {
      console.error('Admin data load error:', err);
    } finally {
      setDataLoading(false);
    }
  }, [isAuthenticated, statusFilter, searchQuery]);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      setLoginSubmitting(true);
      await loginWithPassword(email, password);
      setPassword('');
    } catch (err: any) {
      setLoginError(err.message || 'Login failed. Check your credentials.');
    } finally {
      setLoginSubmitting(false);
    }
  };

  const handleUpdateApptStatus = async (id: number, status: string) => {
    try {
      await api.put(`/api/appointments/${id}`, { status });
      showToast(`Appointment #DD-${id} marked as ${status}.`);
      fetchAdminData();
      if (selectedAppt && selectedAppt.id === id) {
        setSelectedAppt({ ...selectedAppt, status: status as any });
      }
    } catch (err: any) {
      showToast(err.message || 'Failed to update status');
    }
  };

  const handleDeleteAppt = async (id: number) => {
    if (!window.confirm(`Delete appointment #DD-${id}?`)) return;
    try {
      await api.delete(`/api/appointments/${id}`);
      setSelectedAppt(null);
      showToast(`Appointment #DD-${id} deleted.`);
      fetchAdminData();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete appointment');
    }
  };

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/api/services', {
        title: svcTitle,
        description: svcDesc,
        price_label: svcPrice,
        badge: svcBadge,
        image_url: svcImage,
      });
      setSvcTitle('');
      setSvcDesc('');
      setSvcPrice('');
      setSvcBadge('');
      setSvcImage('');
      setNewServiceOpen(false);
      showToast('New dental service added.');
      fetchAdminData();
      refreshPublicData();
    } catch (err: any) {
      showToast(err.message || 'Failed to add service');
    }
  };

  const handleToggleService = async (svc: ServiceItem) => {
    try {
      await api.put(`/api/services/${svc.id}`, { is_active: svc.is_active === 1 ? 0 : 1 });
      showToast(`${svc.title} ${svc.is_active === 1 ? 'hidden' : 'activated'}.`);
      fetchAdminData();
      refreshPublicData();
    } catch (err: any) {
      showToast(err.message || 'Failed to update service');
    }
  };

  const handleDeleteService = async (svc: ServiceItem) => {
    if (!window.confirm(`Delete service "${svc.title}"?`)) return;
    try {
      await api.delete(`/api/services/${svc.id}`);
      showToast(`Service "${svc.title}" removed.`);
      fetchAdminData();
      refreshPublicData();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete service');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm) return;
    try {
      await api.put('/api/settings', settingsForm);
      showToast('Clinic settings saved and published.');
      refreshPublicData();
    } catch (err: any) {
      showToast(err.message || 'Failed to save settings');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwStatus(null);
    try {
      const res = await changePassword(currentPw, newPw);
      setPwStatus({ type: 'ok', msg: res.message || 'Password updated!' });
      setCurrentPw('');
      setNewPw('');
    } catch (err: any) {
      setPwStatus({ type: 'err', msg: err.message || 'Password update failed' });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Verifying Admin Session...
          </p>
        </div>
      </div>
    );
  }

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-emerald-50/50 p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200/80 p-8 space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <DenpedentLogo />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Clinic Admin Portal</h1>
              <p className="text-xs text-slate-500 mt-1">
                Secure Operations Console • Makongeni, Thika
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Authorized Personnel Only:</strong> Administrative access is restricted to
              verified Denpedent Dental Care staff.
            </span>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-700/25 transition-all disabled:opacity-60"
            >
              {loginSubmitting ? 'Signing In...' : 'Sign In as Admin'}
            </button>
          </form>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-700"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Denpedent Public Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN CONSOLE
  const navItems: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'services', label: 'Services & Pricing', icon: Sparkles },
    { id: 'settings', label: 'Clinic Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <DenpedentLogo />
            </Link>
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[11px] font-extrabold uppercase tracking-wider">
              Admin Console
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-xs font-semibold text-slate-500">
              {user?.email}
            </span>
            <Link
              href="/"
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto pb-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-2xl animate-fadeIn">
          {toast}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-800 via-blue-700 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
                  DENPEDENT DENTAL CARE • MAKONGENI, THIKA
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                  Operations Overview
                </h2>
                <p className="text-sm text-blue-100 mt-1">
                  Manage incoming patient bookings, treatment pricing, and clinic announcements.
                </p>
              </div>
              <button
                type="button"
                onClick={fetchAdminData}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold self-start sm:self-center"
              >
                <RefreshCw className={`w-4 h-4 ${dataLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Total Bookings</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats.total}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
              <div className="bg-white rounded-2xl p-5 border border-amber-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-amber-700 uppercase">Pending</p>
                  <p className="text-3xl font-extrabold text-amber-700 mt-1">{stats.pending}</p>
                </div>
                <Clock className="w-8 h-8 text-amber-500" />
              </div>
              <div className="bg-white rounded-2xl p-5 border border-emerald-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-emerald-700 uppercase">Confirmed</p>
                  <p className="text-3xl font-extrabold text-emerald-700 mt-1">{stats.confirmed}</p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Active Services</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {services.filter((s) => s.is_active === 1).length}
                  </p>
                </div>
                <Sparkles className="w-8 h-8 text-blue-600" />
              </div>
            </div>

            {/* Recent Appointments */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900">Recent Patient Requests</h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('appointments')}
                  className="text-xs font-bold text-blue-700 hover:underline"
                >
                  View All →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-5">Patient</th>
                      <th className="py-3 px-5">Service</th>
                      <th className="py-3 px-5">Date & Time</th>
                      <th className="py-3 px-5">Phone</th>
                      <th className="py-3 px-5">Status</th>
                      <th className="py-3 px-5 text-right">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {appointments.slice(0, 5).map((appt) => (
                      <tr key={appt.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-5 font-bold text-slate-900">
                          {appt.patient_name}
                          <div className="text-[11px] font-mono text-slate-400">#DD-{appt.id}</div>
                        </td>
                        <td className="py-3.5 px-5 text-slate-700">{appt.service_requested}</td>
                        <td className="py-3.5 px-5 text-xs text-slate-600">
                          <div className="font-bold text-slate-800">{appt.preferred_date}</div>
                          <div>{appt.preferred_time}</div>
                        </td>
                        <td className="py-3.5 px-5 text-xs font-bold text-blue-700">
                          <a href={`tel:${appt.phone}`}>{appt.phone}</a>
                        </td>
                        <td className="py-3.5 px-5">
                          <StatusBadge status={appt.status} />
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          {appt.status === 'pending' && (
                            <button
                              type="button"
                              onClick={() => handleUpdateApptStatus(appt.id, 'confirmed')}
                              className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200"
                            >
                              Confirm
                            </button>
                          )}
                          {appt.status === 'confirmed' && (
                            <button
                              type="button"
                              onClick={() => handleUpdateApptStatus(appt.id, 'completed')}
                              className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200"
                            >
                              Complete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* APPOINTMENTS TAB */}
        {activeTab === 'appointments' && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize ${
                      statusFilter === st
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="relative min-w-[260px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search patient, phone, service..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-5">Patient</th>
                      <th className="py-3.5 px-5">Contact</th>
                      <th className="py-3.5 px-5">Service</th>
                      <th className="py-3.5 px-5">Slot</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {appointments.map((appt) => (
                      <tr key={appt.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-5 font-bold text-slate-900">
                          {appt.patient_name}
                          <div className="text-[11px] font-mono text-slate-400">#DD-{appt.id}</div>
                        </td>
                        <td className="py-3.5 px-5 text-xs">
                          <a
                            href={`tel:${appt.phone}`}
                            className="font-bold text-blue-700 flex items-center gap-1"
                          >
                            <Phone className="w-3 h-3" /> {appt.phone}
                          </a>
                          {appt.email && <div className="text-slate-500">{appt.email}</div>}
                        </td>
                        <td className="py-3.5 px-5 text-xs font-semibold text-slate-700">
                          {appt.service_requested}
                        </td>
                        <td className="py-3.5 px-5 text-xs">
                          <div className="font-bold text-slate-900">{appt.preferred_date}</div>
                          <div className="text-slate-500">{appt.preferred_time}</div>
                        </td>
                        <td className="py-3.5 px-5">
                          <StatusBadge status={appt.status} />
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {appt.status !== 'confirmed' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateApptStatus(appt.id, 'confirmed')}
                                title="Confirm"
                                className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 border border-emerald-200"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}
                            {appt.status !== 'completed' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateApptStatus(appt.id, 'completed')}
                                title="Complete"
                                className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 border border-blue-200"
                              >
                                <CheckCheck className="w-4 h-4" />
                              </button>
                            )}
                            {appt.status !== 'cancelled' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateApptStatus(appt.id, 'cancelled')}
                                title="Cancel"
                                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 border border-rose-200"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setSelectedAppt(appt)}
                              title="View Notes"
                              className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteAppt(appt.id)}
                              title="Delete"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Dental Services & Pricing</h2>
                <p className="text-xs text-slate-500">
                  Manage treatments displayed on the Denpedent website.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNewServiceOpen((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            {newServiceOpen && (
              <form
                onSubmit={handleCreateService}
                className="bg-white rounded-3xl p-6 border border-blue-200 shadow-sm space-y-4"
              >
                <h3 className="font-bold text-slate-900">Add New Dental Service</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    value={svcTitle}
                    onChange={(e) => setSvcTitle(e.target.value)}
                    placeholder="Service Title (e.g. Pediatric Dentistry)"
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                  <input
                    type="text"
                    value={svcPrice}
                    onChange={(e) => setSvcPrice(e.target.value)}
                    placeholder="Price Label (e.g. From KSh 1,500)"
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                  <input
                    type="text"
                    value={svcBadge}
                    onChange={(e) => setSvcBadge(e.target.value)}
                    placeholder="Badge (e.g. Special Offer)"
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  value={svcDesc}
                  onChange={(e) => setSvcDesc(e.target.value)}
                  placeholder="Clear patient-friendly description of the treatment..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  type="url"
                  value={svcImage}
                  onChange={(e) => setSvcImage(e.target.value)}
                  placeholder="Optional Image URL (https://...)"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-xs font-bold"
                  >
                    Save Service
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewServiceOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-extrabold text-slate-900">{svc.title}</h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          svc.is_active === 1
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {svc.is_active === 1 ? 'Active' : 'Hidden'}
                      </span>
                    </div>
                    {svc.price_label && (
                      <p className="text-xs font-bold text-blue-700 mt-1">{svc.price_label}</p>
                    )}
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{svc.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleToggleService(svc)}
                      className="text-xs font-bold text-blue-700 hover:underline"
                    >
                      {svc.is_active === 1 ? 'Hide from Website' : 'Show on Website'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteService(svc)}
                      className="text-xs font-bold text-rose-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && settingsForm && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSaveSettings}
              className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 space-y-4"
            >
              <h2 className="text-lg font-extrabold text-slate-900">
                Denpedent Clinic Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Clinic Name</label>
                  <input
                    type="text"
                    value={settingsForm.clinic_name}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, clinic_name: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Primary Phone
                  </label>
                  <input
                    type="text"
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Secondary Phone
                  </label>
                  <input
                    type="text"
                    value={settingsForm.secondary_phone}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, secondary_phone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    WhatsApp Number (254...)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.whatsapp}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Address</label>
                <input
                  type="text"
                  value={settingsForm.address}
                  onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Working Hours</label>
                <input
                  type="text"
                  value={settingsForm.working_hours}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, working_hours: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Top Offer Banner Announcement
                </label>
                <input
                  type="text"
                  value={settingsForm.announcement}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, announcement: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
              >
                <Save className="w-4 h-4" />
                <span>Save Clinic Settings</span>
              </button>
            </form>

            {/* Change Password Card */}
            <form
              onSubmit={handleChangePassword}
              className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 space-y-4 h-fit"
            >
              <h2 className="text-lg font-extrabold text-slate-900">Change Admin Password</h2>
              {pwStatus && (
                <div
                  className={`p-3 rounded-xl text-xs font-bold ${
                    pwStatus.type === 'ok'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {pwStatus.msg}
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  New Password (min 6 chars)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
              >
                Update Password
              </button>
            </form>
          </div>
        )}
      </main>

      {/* Appointment Details Modal */}
      {selectedAppt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-mono text-slate-400">
                  Ref #DD-{selectedAppt.id}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {selectedAppt.patient_name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppt(null)}
                className="p-2 rounded-full hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs space-y-2 bg-slate-50 p-4 rounded-2xl">
              <p>
                <strong>Phone:</strong> {selectedAppt.phone}
              </p>
              <p>
                <strong>Email:</strong> {selectedAppt.email || 'Not provided'}
              </p>
              <p>
                <strong>Service:</strong> {selectedAppt.service_requested}
              </p>
              <p>
                <strong>Preferred Slot:</strong> {selectedAppt.preferred_date} •{' '}
                {selectedAppt.preferred_time}
              </p>
              <p>
                <strong>Notes:</strong> {selectedAppt.notes || 'None'}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Status</span>
              <StatusBadge status={selectedAppt.status} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
