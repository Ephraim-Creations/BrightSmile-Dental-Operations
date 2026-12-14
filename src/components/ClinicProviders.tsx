'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { api, setStoredToken } from '@/lib/api-client';
import type { AdminUserPublic, ClinicSettings, ServiceItem } from '@/lib/types';
import { AppointmentModal } from './AppointmentModal';

interface BookingModalContextType {
  isOpen: boolean;
  preselectedService: string;
  openBookingModal: (service?: string) => void;
  closeBookingModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextType | undefined>(undefined);

interface AuthContextType {
  user: AdminUserPublic | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithPassword: (email: string, password: string) => Promise<any>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<any>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface ClinicDataContextType {
  services: ServiceItem[];
  settings: ClinicSettings | null;
  isLoading: boolean;
  hydratePublicData: (services: ServiceItem[], settings: ClinicSettings) => void;
  refreshPublicData: () => Promise<void>;
}

const ClinicDataContext = createContext<ClinicDataContextType | undefined>(undefined);

export const ClinicProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Booking Modal State
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');

  const openBookingModal = useCallback((service?: string) => {
    setPreselectedService(service || '');
    setIsOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Auth State (only checked on /admin to avoid 401 console noise on public pages)
  const [user, setUser] = useState<AdminUserPublic | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const checkAuth = useCallback(async () => {
    try {
      setAuthLoading(true);
      const res = await api.get('/api/auth/me');
      if (res.authenticated && res.user) {
        setUser(res.user);
      } else {
        setUser(null);
        setStoredToken(null);
      }
    } catch {
      setUser(null);
      setStoredToken(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const loginWithPassword = useCallback(async (email: string, password: string) => {
    const res = await api.post('/api/auth/login', { email, password });
    if (res.token) setStoredToken(res.token);
    if (res.user) setUser(res.user);
    return res;
  }, []);

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      return api.put('/api/auth/change-password', { currentPassword, newPassword });
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await api.post('/api/auth/logout');
    } catch {
      // Ignore logout network errors
    } finally {
      setStoredToken(null);
      setUser(null);
    }
  }, []);

  // Public Clinic Data (hydrated from SSR on "/" — zero CLS, zero initial client waterfall)
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [dataLoading, setDataLoading] = useState(false);

  const hydratePublicData = useCallback(
    (initialServices: ServiceItem[], initialSettings: ClinicSettings) => {
      setServices(initialServices);
      setSettings(initialSettings);
    },
    []
  );

  const refreshPublicData = useCallback(async () => {
    try {
      setDataLoading(true);
      const [servicesRes, settingsRes] = await Promise.all([
        api.get('/api/services'),
        api.get('/api/settings'),
      ]);
      setServices(servicesRes.services || []);
      setSettings(settingsRes.settings || null);
    } catch (err) {
      console.error('Failed to load clinic public data:', err);
    } finally {
      setDataLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading: authLoading,
        loginWithPassword,
        changePassword,
        logout,
        checkAuth,
      }}
    >
      <ClinicDataContext.Provider
        value={{
          services,
          settings,
          isLoading: dataLoading,
          hydratePublicData,
          refreshPublicData,
        }}
      >
        <BookingModalContext.Provider
          value={{ isOpen, preselectedService, openBookingModal, closeBookingModal }}
        >
          {children}
          <AppointmentModal />
        </BookingModalContext.Provider>
      </ClinicDataContext.Provider>
    </AuthContext.Provider>
  );
};

export function useBookingModal() {
  const ctx = useContext(BookingModalContext);
  if (!ctx) throw new Error('useBookingModal must be used inside ClinicProviders');
  return ctx;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside ClinicProviders');
  return ctx;
}

export function useClinicData() {
  const ctx = useContext(ClinicDataContext);
  if (!ctx) throw new Error('useClinicData must be used inside ClinicProviders');
  return ctx;
}
