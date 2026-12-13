import fs from 'fs';
import path from 'path';
import { AUTHORIZED_ADMIN_EMAIL, hashPassword } from './auth';
import type {
  AdminUserRecord,
  AppointmentItem,
  ClinicSettings,
  ServiceItem,
} from './types';

interface StoreData {
  users: AdminUserRecord[];
  services: ServiceItem[];
  appointments: AppointmentItem[];
  settings: ClinicSettings;
  nextServiceId: number;
  nextAppointmentId: number;
}

const REDIS_URL =
  process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
const REDIS_TOKEN =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
const REDIS_KEY = 'denpedent:dental:store:v1';

const LOCAL_FILE_PATH =
  process.env.VERCEL || process.platform !== 'win32'
    ? '/tmp/denpedent-dental-store.json'
    : path.join(process.cwd(), '.denpedent-store.json');

let memoryCache: StoreData | null = null;

function createSeedData(): StoreData {
  const now = new Date().toISOString();
  const defaultPassword = process.env.ADMIN_DEFAULT_PASSWORD || '12345678';

  const services: ServiceItem[] = [
    {
      id: 1,
      title: 'Dental Check-Ups & Consultation',
      description:
        'Comprehensive oral examinations, early cavity detection, digital assessments, and personalised dental care plans for individuals and families.',
      price_label: 'Walk-Ins Welcome',
      badge: 'Routine Care',
      icon_reference: 'Stethoscope',
      image_url:
        'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
    {
      id: 2,
      title: 'Teeth Cleaning & Whitening',
      description:
        'Professional ultrasonic scaling, polishing, fluoride care, and safe teeth whitening to remove stains and give you a brighter, healthier smile.',
      price_label: '30% OFF Whitening',
      badge: 'Special Offer',
      icon_reference: 'Sparkles',
      image_url:
        'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
    {
      id: 3,
      title: 'Tooth Fillings',
      description:
        'Natural-looking, durable tooth-colored composite fillings that restore strength, stop decay, and blend seamlessly with your natural teeth.',
      price_label: 'From KSh 1,500',
      badge: 'Special Offer',
      icon_reference: 'ShieldCheck',
      image_url:
        'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
    {
      id: 4,
      title: 'Tooth Replacement & Dentures',
      description:
        'Affordable, natural-looking tooth replacements and custom-fitted dentures designed to restore comfortable chewing, clear speech, and full confidence.',
      price_label: 'From KSh 2,000 / tooth',
      badge: 'Popular',
      icon_reference: 'Smile',
      image_url:
        'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
    {
      id: 5,
      title: 'Dental Crowns (Silver & Gold)',
      description:
        'Strong, long-lasting dental crowns for protection and aesthetics. Silver Crowns from KSh 2,000 per tooth and premium Gold Crowns from KSh 3,000 per tooth.',
      price_label: 'Silver 2,000 • Gold 3,000',
      badge: 'Quality & Durability',
      icon_reference: 'Crown',
      image_url:
        'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
    {
      id: 6,
      title: 'Braces & Orthodontics',
      description:
        'Straighten crowded or misaligned teeth with modern, comfortable orthodontic braces for teenagers and adults, backed by friendly follow-up care.',
      price_label: 'Up to 40% OFF Offer',
      badge: 'Smile Transformation',
      icon_reference: 'Award',
      image_url:
        'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
    {
      id: 7,
      title: 'Root Canal Treatment',
      description:
        'Gentle, pain-managed modern root canal therapy that eliminates deep tooth infection and preserves your natural tooth comfortably.',
      price_label: 'Pain-Managed Care',
      badge: 'Restorative',
      icon_reference: 'HeartHandshake',
      image_url:
        'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
    {
      id: 8,
      title: 'Tooth Extractions & Emergency Care',
      description:
        'Safe, gentle tooth extractions and prompt same-day dental relief for severe toothaches, swelling, broken teeth, or urgent dental trauma.',
      price_label: 'Same-Day Relief',
      badge: 'Urgent Care',
      icon_reference: 'Clock',
      image_url:
        'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
    {
      id: 9,
      title: 'Cosmetic Dentistry & Custom Grills',
      description:
        'Complete smile enhancements, aesthetic bonding, and precision custom-made dental grills crafted for comfort, shine, and a confident look.',
      price_label: 'Custom Fitted',
      badge: 'Cosmetic',
      icon_reference: 'Gem',
      image_url:
        'https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=800&q=80',
      is_active: 1,
      created_at: now,
    },
  ];

  const appointments: AppointmentItem[] = [
    {
      id: 1,
      patient_name: 'Grace Wanjiku',
      phone: '0722 418902',
      email: 'grace.wanjiku@example.com',
      service_requested: 'Teeth Cleaning & Whitening',
      preferred_date: '2026-12-15',
      preferred_time: '09:00 AM',
      notes: 'Interested in the teeth whitening special offer.',
      status: 'confirmed',
      created_at: now,
    },
    {
      id: 2,
      patient_name: 'Brian Kamau',
      phone: '0712 883410',
      email: 'bkamau@example.com',
      service_requested: 'Tooth Fillings',
      preferred_date: '2026-12-16',
      preferred_time: '11:00 AM',
      notes: 'Mild sensitivity on lower right molar.',
      status: 'pending',
      created_at: now,
    },
    {
      id: 3,
      patient_name: 'Faith Njeri',
      phone: '0790 551234',
      email: 'faith.njeri@example.com',
      service_requested: 'Braces & Orthodontics',
      preferred_date: '2026-12-17',
      preferred_time: '02:00 PM',
      notes: 'Consultation for braces and installment options.',
      status: 'pending',
      created_at: now,
    },
    {
      id: 4,
      patient_name: 'Samuel Mwangi',
      phone: '0701 334920',
      email: null,
      service_requested: 'Dental Crowns (Silver & Gold)',
      preferred_date: '2026-12-14',
      preferred_time: '10:30 AM',
      notes: 'Enquiring about Gold Crown fitting.',
      status: 'confirmed',
      created_at: now,
    },
  ];

  return {
    users: [
      {
        id: 1,
        email: AUTHORIZED_ADMIN_EMAIL,
        role: 'admin',
        password_hash: hashPassword(defaultPassword),
      },
    ],
    services,
    appointments,
    settings: {
      id: 1,
      clinic_name: 'DENPEDENT DENTAL CARE',
      tagline: 'Healthy Smiles, Brighter Futures',
      phone: '0714 955654',
      secondary_phone: '+254 716 622247',
      whatsapp: '254714955654',
      address:
        'Market Plaza, First Floor, 12th Street, Makongeni, Thika (Opposite Family Bank, next to Petanns Driving School)',
      working_hours: 'Mon - Sat: 7:00 AM - 7:00 PM • Sun: By Appointment',
      email: 'ephraimcreations254@gmail.com',
      facebook_url: 'https://www.facebook.com/profile.php?id=61592133029850',
      announcement:
        'Special Offers: Tooth Fillings from KSh 1,500 • Tooth Replacement from KSh 2,000 • Up to 40% OFF Braces!',
    },
    nextServiceId: services.length + 1,
    nextAppointmentId: appointments.length + 1,
  };
}

export function getStorageMode(): 'upstash-redis' | 'memory-tmp' {
  return REDIS_URL && REDIS_TOKEN ? 'upstash-redis' : 'memory-tmp';
}

async function readFromRedis(): Promise<StoreData | null> {
  if (!REDIS_URL || !REDIS_TOKEN) return null;
  try {
    const res = await fetch(`${REDIS_URL}/get/${encodeURIComponent(REDIS_KEY)}`, {
      headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: string | null };
    if (!json.result) return null;
    return JSON.parse(json.result) as StoreData;
  } catch {
    return null;
  }
}

async function writeToRedis(data: StoreData): Promise<void> {
  if (!REDIS_URL || !REDIS_TOKEN) return;
  try {
    await fetch(`${REDIS_URL}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${REDIS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(JSON.stringify(data)),
    });
  } catch {
    // Fall back silently to memory/tmp cache
  }
}

function readFromDisk(): StoreData | null {
  try {
    if (fs.existsSync(LOCAL_FILE_PATH)) {
      const raw = fs.readFileSync(LOCAL_FILE_PATH, 'utf8');
      return JSON.parse(raw) as StoreData;
    }
  } catch {
    // Ignore read errors
  }
  return null;
}

function writeToDisk(data: StoreData): void {
  try {
    fs.writeFileSync(LOCAL_FILE_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // Ignore read-only fs errors
  }
}

export async function loadStore(): Promise<StoreData> {
  if (REDIS_URL && REDIS_TOKEN) {
    const remote = await readFromRedis();
    if (remote) {
      memoryCache = remote;
      return remote;
    }
    const seed = createSeedData();
    memoryCache = seed;
    await writeToRedis(seed);
    return seed;
  }

  if (memoryCache) return memoryCache;

  const fromDisk = readFromDisk();
  if (fromDisk) {
    memoryCache = fromDisk;
    return fromDisk;
  }

  const seed = createSeedData();
  memoryCache = seed;
  writeToDisk(seed);
  return seed;
}

export async function saveStore(data: StoreData): Promise<void> {
  memoryCache = data;
  if (REDIS_URL && REDIS_TOKEN) {
    await writeToRedis(data);
  } else {
    writeToDisk(data);
  }
}
