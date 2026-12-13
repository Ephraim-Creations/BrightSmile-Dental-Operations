'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  Clock,
  Calendar,
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Smile,
  HeartHandshake,
  Stethoscope,
  Crown,
  Award,
  Gem,
  Star,
  MessageCircle,
  ExternalLink,
  Navigation,
  Shield,
  Tag,
} from 'lucide-react';
import { DenpedentLogo } from './DenpedentLogo';
import { useBookingModal, useClinicData } from './ClinicProviders';

const ICON_MAP: Record<string, React.ElementType> = {
  Stethoscope,
  Sparkles,
  ShieldCheck,
  Smile,
  Crown,
  Award,
  HeartHandshake,
  Clock,
  Gem,
  Tooth: Stethoscope,
};

const SPECIAL_OFFERS = [
  {
    title: 'Tooth Fillings',
    price: 'KSh 1,500',
    was: 'Was KSh 2,000',
    tag: 'Special Offer',
    accent: 'from-emerald-600 to-green-500',
    service: 'Tooth Fillings',
  },
  {
    title: 'Tooth Replacement',
    price: 'KSh 2,000',
    was: 'Per Tooth',
    tag: 'Best Value',
    accent: 'from-blue-700 to-sky-500',
    service: 'Tooth Replacement & Dentures',
  },
  {
    title: 'Silver & Gold Crowns',
    price: 'From KSh 2,000',
    was: 'Silver 2,000 • Gold 3,000',
    tag: 'Durable Fit',
    accent: 'from-amber-600 to-yellow-500',
    service: 'Dental Crowns (Silver & Gold)',
  },
  {
    title: 'Braces & Whitening',
    price: 'Up to 40% OFF',
    was: 'Whitening 30% OFF',
    tag: 'Limited Offer',
    accent: 'from-indigo-700 to-blue-600',
    service: 'Braces & Orthodontics',
  },
];

const TESTIMONIALS = [
  {
    name: 'Mercy Wambui',
    area: 'Makongeni, Thika',
    treatment: 'Teeth Cleaning & Whitening',
    quote:
      'I visited Denpedent Dental Care opposite Family Bank and was amazed by how gentle and welcoming the team was. My teeth look visibly brighter and the pricing was very fair.',
  },
  {
    name: 'Peter Njoroge',
    area: 'Thika Town',
    treatment: 'Tooth Replacement & Crowns',
    quote:
      'Professionalism from reception to the dental chair. They explained every step of my tooth replacement and crown fitting clearly, and the final result feels completely natural.',
  },
  {
    name: 'Esther Muthoni',
    area: 'Section 9, Thika',
    treatment: 'Family Check-Up & Fillings',
    quote:
      'Finally found a reliable, affordable family dental clinic in Makongeni. My kids felt completely at ease and my tooth filling was painless and quick.',
  },
];

export const LandingPage: React.FC = () => {
  const { openBookingModal } = useBookingModal();
  const { services, settings, isLoading } = useClinicData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const phone = settings?.phone || '0714 955654';
  const secondaryPhone = settings?.secondary_phone || '+254 716 622247';
  const whatsapp = settings?.whatsapp || '254714955654';
  const address =
    settings?.address ||
    'Market Plaza, First Floor, 12th Street, Makongeni, Thika (Opposite Family Bank, next to Petanns Driving School)';
  const workingHours =
    settings?.working_hours || 'Mon - Sat: 7:00 AM - 7:00 PM • Sun: By Appointment';
  const facebookUrl =
    settings?.facebook_url || 'https://www.facebook.com/profile.php?id=61592133029850';
  const announcement =
    settings?.announcement ||
    'Special Offers: Tooth Fillings from KSh 1,500 • Tooth Replacement from KSh 2,000 • Up to 40% OFF Braces!';

  const whatsappDirectUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    'Hello DENPEDENT Dental Care! I would like to enquire or book a dental appointment.'
  )}`;

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Market+Plaza+12th+Street+Opposite+Family+Bank+Makongeni+Thika+Kenya';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Announcement & Utility Bar */}
      <div className="bg-blue-950 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1 text-blue-100">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Makongeni, Thika — Market Plaza, 1st Floor (Opp. Family Bank)</span>
            </span>
            <span className="hidden lg:inline text-blue-700">|</span>
            <span className="hidden lg:inline-flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{workingHours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-emerald-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{phone}</span>
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-200 hover:text-white font-semibold transition-colors hidden sm:inline"
            >
              Facebook Page
            </a>
          </div>
        </div>
      </div>

      {/* Special Offer Ticker Bar */}
      {announcement && (
        <div className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-blue-600 text-white text-xs font-bold py-1.5 px-4 text-center">
          <span className="inline-flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 shrink-0" />
            <span>{announcement}</span>
          </span>
        </div>
      )}

      {/* Sticky Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            <a href="#home" aria-label="Denpedent Dental Care Home">
              <DenpedentLogo />
            </a>

            <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
              <a href="#home" className="hover:text-blue-700 transition-colors">
                Home
              </a>
              <a href="#offers" className="hover:text-blue-700 transition-colors">
                Offers
              </a>
              <a href="#services" className="hover:text-blue-700 transition-colors">
                Services
              </a>
              <a href="#about" className="hover:text-blue-700 transition-colors">
                About Us
              </a>
              <a href="#location" className="hover:text-blue-700 transition-colors">
                Location
              </a>
              <a href="#reviews" className="hover:text-blue-700 transition-colors">
                Reviews
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700 shadow-md shadow-blue-600/25 transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-lg">
            <div className="flex flex-col space-y-2 text-sm font-semibold text-slate-700">
              {['Home', 'Offers', 'Services', 'About', 'Location', 'Reviews'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-blue-50 hover:text-blue-700"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBookingModal();
                }}
                className="w-full py-3 rounded-xl bg-blue-700 text-white font-bold text-sm"
              >
                Book Appointment Online
              </button>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm text-center"
              >
                Chat on WhatsApp ({phone})
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pb-20 md:pb-0">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-white pt-10 pb-16 lg:pt-16 lg:pb-24"
        >
          <div className="absolute -top-24 right-0 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 -left-24 w-80 h-80 bg-emerald-200/35 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-extrabold tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Healthy Smiles, Brighter Futures • Makongeni, Thika</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                  Quality, Affordable &{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-emerald-600">
                    Compassionate Dental Care.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                  At <strong className="text-slate-900">DENPEDENT Dental Care</strong>, we focus on
                  patient comfort, modern dental techniques, and personalised care for individuals
                  and families in Thika. From routine check-ups and fillings to crowns, braces,
                  dentures, and smile makeovers — we are here to serve you with excellence.
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => openBookingModal()}
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700 shadow-lg shadow-blue-700/25 transition-all hover:-translate-y-0.5"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp {phone}</span>
                  </a>
                </div>

                {/* Quick Trust Strip */}
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
                  <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                    <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
                    <div className="text-xs leading-tight">
                      <p className="font-bold text-slate-900">Market Plaza, 1st Flr</p>
                      <p className="text-slate-500">Opp. Family Bank</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                    <Clock className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div className="text-xs leading-tight">
                      <p className="font-bold text-slate-900">Opens 7:00 AM</p>
                      <p className="text-slate-500">Mon – Sat Care</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                    <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                    <div className="text-xs leading-tight">
                      <p className="font-bold text-slate-900">{phone}</p>
                      <p className="text-slate-500">Call / WhatsApp</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Imagery & Why Denpedent Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600/20 to-emerald-500/20 rounded-[2.5rem] blur-xl" />
                  <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl bg-slate-100 aspect-[4/4.6]">
                    <img
                      src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80"
                      alt="Confident healthy smile at Denpedent Dental Care Makongeni Thika"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 via-transparent to-transparent" />
                  </div>

                  {/* Floating Brand Card */}
                  <div className="absolute -bottom-6 -right-2 sm:-right-5 bg-gradient-to-br from-blue-800 via-blue-700 to-blue-900 text-white p-5 rounded-3xl shadow-xl border border-blue-400/30 max-w-[275px]">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/15">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-extrabold uppercase tracking-wider text-blue-100">
                        Why DENPEDENT
                      </span>
                    </div>
                    <ul className="space-y-2 text-xs font-medium text-blue-50">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Experienced & Compassionate Dentists</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Modern & Pain-Managed Techniques</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Transparent, Affordable KSh Pricing</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Convenient Makongeni Location</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SPECIAL OFFERS SECTION (Authentic Denpedent Flyer Pricing) */}
        <section id="offers" className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                  TRANSPARENT & AFFORDABLE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Featured Clinic Offers
                </h2>
              </div>
              <p className="text-sm text-slate-500 max-w-md">
                Restore your confidence today with our accessible dental packages at Makongeni,
                Thika.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SPECIAL_OFFERS.map((offer) => (
                <div
                  key={offer.title}
                  className="group relative rounded-3xl p-6 bg-slate-50 border border-slate-200/80 hover:border-blue-300 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white bg-gradient-to-r ${offer.accent}`}
                    >
                      {offer.tag}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 mt-4">{offer.title}</h3>
                    <p className="text-2xl font-extrabold text-blue-700 mt-1">{offer.price}</p>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">{offer.was}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBookingModal(offer.service)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 group-hover:translate-x-1 transition-all"
                  >
                    <span>Claim This Offer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DYNAMIC SERVICES GRID */}
        <section id="services" className="py-20 bg-slate-50/80 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
                OUR DENTAL SERVICES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2 mb-4">
                Complete Dental Care for Individuals & Families
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether you need a routine check-up, teeth cleaning, fillings, extractions, root
                canal treatment, braces, tooth replacement, crowns, dentures, or cosmetic dentistry,
                our team delivers gentle, modern care.
              </p>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-100 animate-pulse"
                  >
                    <div className="h-48 bg-slate-200" />
                    <div className="p-6 space-y-3">
                      <div className="h-5 w-2/3 bg-slate-200 rounded" />
                      <div className="h-4 w-full bg-slate-100 rounded" />
                      <div className="h-4 w-4/5 bg-slate-100 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {services.map((service) => {
                  const Icon = ICON_MAP[service.icon_reference] || Stethoscope;
                  return (
                    <div
                      key={service.id}
                      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-blue-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-48 overflow-hidden bg-slate-100">
                          <img
                            src={service.image_url}
                            alt={service.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />

                          {service.price_label && (
                            <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 text-blue-800 text-xs font-extrabold shadow-sm">
                              {service.price_label}
                            </span>
                          )}

                          <div className="absolute -bottom-5 left-6 w-11 h-11 rounded-2xl bg-white border-2 border-blue-100 shadow-md flex items-center justify-center text-blue-700 group-hover:bg-blue-700 group-hover:text-white group-hover:border-transparent transition-all">
                            <Icon className="w-5 h-5" />
                          </div>
                        </div>

                        <div className="pt-8 px-6 pb-4">
                          {service.badge && (
                            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                              {service.badge}
                            </span>
                          )}
                          <h3 className="text-lg font-extrabold text-slate-900 mt-1 mb-2 group-hover:text-blue-700 transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-2">
                        <button
                          type="button"
                          onClick={() => openBookingModal(service.title)}
                          className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900 group-hover:translate-x-1 transition-all"
                        >
                          <span>Book This Treatment</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ABOUT & LOCATION SECTION */}
        <section id="about" className="py-20 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
                  ABOUT DENPEDENT DENTAL CARE
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Your Smile, Our Passion — Serving Makongeni & Thika with Excellence
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  At <strong>DENPEDENT Dental Care</strong>, we are committed to providing
                  high-quality, affordable, and compassionate dental services for individuals and
                  families. Our experienced team offers a wide range of treatments, including dental
                  check-ups, professional teeth cleaning, tooth fillings, tooth extractions, root
                  canal treatment, braces, tooth replacement, crowns, dentures, and cosmetic
                  dentistry.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  We focus on patient comfort, modern dental techniques, and personalised care to
                  help you achieve a healthy, confident smile. Whether you need routine dental care
                  or advanced treatment, we are here to serve you with professionalism and
                  excellence.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  {[
                    'Sterile Modern Clinic',
                    'Gentle Family Dentists',
                    'Affordable KSh Rates',
                    'Walk-Ins & Emergencies',
                  ].map((point) => (
                    <div key={point} className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location & Contact Card */}
              <div id="location" className="lg:col-span-6">
                <div className="rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white p-7 sm:p-9 shadow-2xl space-y-6">
                  <div className="flex items-center justify-between">
                    <DenpedentLogo dark />
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                      Open Mon – Sat
                    </span>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-xs uppercase font-bold tracking-wider text-blue-300">
                          Clinic Location
                        </p>
                        <p className="font-semibold text-white mt-0.5 leading-relaxed">{address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-xs uppercase font-bold tracking-wider text-blue-300">
                          Call or WhatsApp
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5 font-bold text-white">
                          <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-emerald-300">
                            {phone}
                          </a>
                          <a
                            href={`tel:${secondaryPhone.replace(/\s+/g, '')}`}
                            className="hover:text-emerald-300 text-blue-200"
                          >
                            {secondaryPhone}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-xs uppercase font-bold tracking-wider text-blue-300">
                          Opening Hours
                        </p>
                        <p className="font-semibold text-white mt-0.5">{workingHours}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-900 hover:bg-blue-50 font-bold text-sm transition-colors"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Get Directions</span>
                    </a>
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Visit Facebook Page</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PATIENT TESTIMONIALS */}
        <section id="reviews" className="py-20 bg-slate-50/70 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                PATIENT EXPERIENCES
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Trusted by Families Across Makongeni & Thika
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">
                      {t.area} • <span className="text-blue-700 font-semibold">{t.treatment}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRE-FOOTER CTA */}
        <section className="py-16 bg-gradient-to-r from-blue-800 via-blue-700 to-emerald-600 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready for a Healthier, More Confident Smile?
            </h2>
            <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto">
              Visit us at Market Plaza, First Floor, Makongeni (opposite Family Bank) or book your
              visit online in under 30 seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-blue-900 hover:bg-blue-50 font-extrabold text-sm shadow-xl transition-all"
              >
                Book Appointment Now
              </button>
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call {phone}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-300 pt-14 pb-24 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
            <div className="md:col-span-2 space-y-4">
              <DenpedentLogo dark />
              <p className="text-sm text-slate-400 max-w-md leading-relaxed">
                High-quality, affordable, and compassionate dental services for individuals and
                families in Makongeni, Thika. Healthy Smiles, Brighter Futures.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Dental Services
                  </a>
                </li>
                <li>
                  <a href="#offers" className="hover:text-white transition-colors">
                    Special Offers
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Denpedent
                  </a>
                </li>
                <li>
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Facebook Page
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Clinic Admin Portal</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
                Contact & Location
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>{address}</li>
                <li>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-white font-bold">
                    {phone}
                  </a>
                </li>
                <li>{secondaryPhone}</li>
                <li>{workingHours}</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} DENPEDENT DENTAL CARE. All rights reserved.</p>
            <p>Makongeni, Thika • Opposite Family Bank</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action (Desktop) */}
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Denpedent Dental Care on WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp Us</span>
      </a>

      {/* Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-3 py-2.5 grid grid-cols-3 gap-2 shadow-2xl">
        <a
          href={`tel:${phone.replace(/\s+/g, '')}`}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 text-slate-900 font-bold text-xs"
        >
          <Phone className="w-4 h-4 text-blue-700" />
          <span>Call</span>
        </a>
        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openBookingModal()}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-700 text-white font-bold text-xs"
        >
          <Calendar className="w-4 h-4" />
          <span>Book</span>
        </button>
      </div>
    </div>
  );
};
