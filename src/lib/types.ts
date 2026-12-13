export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  price_label?: string;
  badge?: string;
  icon_reference: string;
  image_url: string;
  is_active: number;
  created_at: string;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface AppointmentItem {
  id: number;
  patient_name: string;
  phone: string;
  email: string | null;
  service_requested: string;
  preferred_date: string;
  preferred_time: string;
  notes: string | null;
  status: AppointmentStatus;
  created_at: string;
}

export interface ClinicSettings {
  id: number;
  clinic_name: string;
  tagline: string;
  phone: string;
  secondary_phone: string;
  whatsapp: string;
  address: string;
  working_hours: string;
  email: string;
  facebook_url: string;
  announcement: string;
}

export interface AdminUserRecord {
  id: number;
  email: string;
  role: 'admin';
  password_hash: string;
}

export interface AdminUserPublic {
  id: number;
  email: string;
  role: 'admin';
}

export interface AppointmentStats {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
}
