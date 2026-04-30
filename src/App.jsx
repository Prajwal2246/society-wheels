import { useState } from "react";
import {
  Car,
  MapPin,
  Clock,
  Star,
  Shield,
  Plus,
  LogOut,
  Check,
  X,
  ChevronRight,
  Zap,
  AlertCircle,
  TrendingUp,
  Package,
  Users,
  Lock,
  Mail,
  Phone,
  User,
  Eye,
  EyeOff,
  Edit3,
  ToggleLeft,
  ToggleRight,
  Bike,
} from "lucide-react";

// ======================== MOCK DATA ========================

const INIT_USERS = [
  {
    id: "u1",
    name: "Priya Sharma",
    email: "priya@test.com",
    password: "pass123",
    role: "renter",
    avatar: "PS",
    verified: true,
    rating: 4.9,
    phone: "98765*****",
    totalRentals: 12,
  },
  {
    id: "u2",
    name: "Rajesh Kumar",
    email: "rajesh@test.com",
    password: "pass123",
    role: "owner",
    avatar: "RK",
    verified: true,
    rating: 4.8,
    phone: "87654*****",
    earnings: 8400,
  },
  {
    id: "u3",
    name: "Amit Patel",
    email: "amit@test.com",
    password: "pass123",
    role: "owner",
    avatar: "AP",
    verified: true,
    rating: 4.7,
    phone: "76543*****",
    earnings: 4200,
  },
];

const INIT_VEHICLES = [
  {
    id: "v1",
    ownerId: "u2",
    ownerName: "Rajesh Kumar",
    ownerAvatar: "RK",
    ownerRating: 4.8,
    type: "bike",
    brand: "Honda",
    model: "Activa 6G",
    year: 2022,
    color: "Wine Red",
    dusty: true,
    available: true,
    pricePerHour: 40,
    pricePerDay: 280,
    location: "Block A, Slot 23",
    description:
      "Well maintained scooter. Great for quick trips. Helmet and phone holder included. Full fuel guaranteed.",
    features: ["Helmet", "Phone Holder", "USB Charging"],
    rating: 4.6,
    totalRentals: 23,
    insurance: true,
    regNo: "MH02-AB-1234",
  },
  {
    id: "v2",
    ownerId: "u2",
    ownerName: "Rajesh Kumar",
    ownerAvatar: "RK",
    ownerRating: 4.8,
    type: "car",
    brand: "Maruti",
    model: "Swift Dzire",
    year: 2021,
    color: "Pearl White",
    dusty: false,
    available: true,
    pricePerHour: 120,
    pricePerDay: 800,
    location: "Block B, Slot 7",
    description:
      "AC sedan in excellent condition. Full tank on pickup. Dashcam included for security. Music system with BT.",
    features: ["AC", "Music System", "GPS", "Dashcam"],
    rating: 4.8,
    totalRentals: 31,
    insurance: true,
    regNo: "MH02-CD-5678",
  },
  {
    id: "v3",
    ownerId: "u3",
    ownerName: "Amit Patel",
    ownerAvatar: "AP",
    ownerRating: 4.7,
    type: "bike",
    brand: "TVS",
    model: "Jupiter Classic",
    year: 2023,
    color: "Matte Blue",
    dusty: true,
    available: true,
    pricePerHour: 35,
    pricePerDay: 250,
    location: "Block C, Slot 4",
    description:
      "Almost new scooter. Perfect for local errands. Very fuel efficient. Extra storage basket.",
    features: ["Helmet", "Back Rest", "Extra Basket"],
    rating: 4.5,
    totalRentals: 8,
    insurance: true,
    regNo: "MH02-EF-9012",
  },
  {
    id: "v4",
    ownerId: "u3",
    ownerName: "Amit Patel",
    ownerAvatar: "AP",
    ownerRating: 4.7,
    type: "car",
    brand: "Hyundai",
    model: "i20",
    year: 2020,
    color: "Typhoon Silver",
    dusty: true,
    available: false,
    pricePerHour: 100,
    pricePerDay: 700,
    location: "Block A, Slot 11",
    description:
      "Compact hatchback for city driving. Sunroof for a breezy feeling. Reverse camera and Bluetooth.",
    features: ["AC", "Sunroof", "Reverse Camera", "Bluetooth"],
    rating: 4.4,
    totalRentals: 19,
    insurance: true,
    regNo: "MH02-GH-3456",
  },
  {
    id: "v5",
    ownerId: "u3",
    ownerName: "Amit Patel",
    ownerAvatar: "AP",
    ownerRating: 4.7,
    type: "bike",
    brand: "Bajaj",
    model: "Chetak Electric",
    year: 2023,
    color: "Hazel Green",
    dusty: false,
    available: true,
    pricePerHour: 30,
    pricePerDay: 200,
    location: "Block D, Slot 2",
    description:
      "Eco-friendly electric scooter. Zero emissions, silent ride. App connected with ride analytics.",
    features: ["Helmet", "USB Charging", "App Connected", "Anti-theft"],
    rating: 4.9,
    totalRentals: 5,
    insurance: true,
    regNo: "MH02-IJ-7890",
  },
];

const INIT_BOOKINGS = [
  {
    id: "b1",
    vehicleId: "v2",
    renterId: "u1",
    ownerId: "u2",
    startTime: "2026-04-30T10:00",
    duration: 3,
    unit: "hours",
    totalCost: 360,
    status: "confirmed",
    createdAt: "2026-04-29",
    renterName: "Priya Sharma",
    renterAvatar: "PS",
    vehicleName: "Maruti Swift Dzire",
  },
  {
    id: "b2",
    vehicleId: "v1",
    renterId: "u1",
    ownerId: "u2",
    startTime: "2026-04-28T14:00",
    duration: 1,
    unit: "days",
    totalCost: 280,
    status: "completed",
    createdAt: "2026-04-27",
    renterName: "Priya Sharma",
    renterAvatar: "PS",
    vehicleName: "Honda Activa 6G",
  },
];

// ======================== STYLES ========================

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --orange: #F97316;
  --orange-light: #FFF7ED;
  --orange-mid: #FFEDD5;
  --orange-dark: #C2410C;
  --navy: #0F172A;
  --gray-50: #F8FAFC;
  --gray-100: #F1F5F9;
  --gray-200: #E2E8F0;
  --gray-300: #CBD5E1;
  --gray-400: #94A3B8;
  --gray-500: #64748B;
  --gray-600: #475569;
  --gray-700: #334155;
  --green: #16A34A;
  --green-bg: #F0FDF4;
  --red: #DC2626;
  --red-bg: #FEF2F2;
  --blue: #1D4ED8;
  --blue-bg: #EFF6FF;
  --shadow: 0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 16px rgba(0,0,0,0.08);
  --shadow-orange: 0 4px 20px rgba(249,115,22,0.15);
}

body { font-family: 'DM Sans', sans-serif; background: var(--gray-50); color: var(--navy); min-height: 100vh; }
#root { min-height: 100vh; }

/* NAV */
.nav { background: #fff; border-bottom: 1px solid var(--gray-200); height: 62px; display: flex; align-items: center; justify-content: space-between; padding: 0 24px; position: sticky; top: 0; z-index: 200; box-shadow: var(--shadow); }
.nav-logo { font-size: 18px; font-weight: 700; color: var(--navy); display: flex; align-items: center; gap: 8px; cursor: pointer; }
.nav-logo-accent { color: var(--orange); }
.nav-logo-dot { width: 8px; height: 8px; background: var(--orange); border-radius: 50%; }
.nav-right { display: flex; align-items: center; gap: 12px; }
.nav-user { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; color: var(--gray-700); }
.nav-badge { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--orange-light); color: var(--orange-dark); text-transform: uppercase; letter-spacing: 0.5px; }

/* LAYOUT */
.page { max-width: 1080px; margin: 0 auto; padding: 28px 20px; }
.page-sm { max-width: 520px; margin: 0 auto; padding: 28px 20px; }

/* BUTTONS */
.btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; border-radius: 10px; font-size: 14px; font-weight: 500; cursor: pointer; border: none; transition: all 0.15s ease; font-family: 'DM Sans', sans-serif; white-space: nowrap; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-primary { background: var(--orange); color: #fff; }
.btn-primary:hover:not(:disabled) { background: #EA6A0A; }
.btn-secondary { background: var(--gray-100); color: var(--navy); }
.btn-secondary:hover { background: var(--gray-200); }
.btn-outline { background: transparent; color: var(--navy); border: 1px solid var(--gray-300); }
.btn-outline:hover { background: var(--gray-50); border-color: var(--gray-400); }
.btn-danger { background: var(--red-bg); color: var(--red); }
.btn-danger:hover { background: #FECACA; }
.btn-success { background: var(--green-bg); color: var(--green); }
.btn-success:hover { background: #BBF7D0; }
.btn-ghost { background: transparent; color: var(--gray-600); border: none; padding: 8px; border-radius: 8px; }
.btn-ghost:hover { background: var(--gray-100); }
.btn-sm { padding: 6px 12px; font-size: 13px; }
.btn-lg { padding: 13px 28px; font-size: 16px; border-radius: 12px; }
.btn-full { width: 100%; justify-content: center; }

/* CARDS */
.card { background: #fff; border: 1px solid var(--gray-200); border-radius: 16px; padding: 20px; box-shadow: var(--shadow); }
.card-lg { padding: 28px; border-radius: 20px; }

/* FORM */
.form-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 14px; }
.form-label { font-size: 13px; font-weight: 500; color: var(--gray-700); }
.input { width: 100%; padding: 10px 13px; border: 1px solid var(--gray-300); border-radius: 10px; font-size: 14px; font-family: 'DM Sans', sans-serif; color: var(--navy); background: #fff; outline: none; transition: border-color 0.15s, box-shadow 0.15s; }
.input:focus { border-color: var(--orange); box-shadow: 0 0 0 3px rgba(249,115,22,0.1); }
.input-error { border-color: var(--red); }
.input-wrap { position: relative; }
.input-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); color: var(--gray-400); pointer-events: none; }
.input-icon-right { position: absolute; right: 11px; top: 50%; transform: translateY(-50%); cursor: pointer; color: var(--gray-400); }
.input.has-icon { padding-left: 38px; }
.select { width: 100%; padding: 10px 13px; border: 1px solid var(--gray-300); border-radius: 10px; font-size: 14px; font-family: 'DM Sans', sans-serif; color: var(--navy); background: #fff; outline: none; cursor: pointer; }
.select:focus { border-color: var(--orange); }
.textarea { width: 100%; padding: 10px 13px; border: 1px solid var(--gray-300); border-radius: 10px; font-size: 14px; font-family: 'DM Sans', sans-serif; color: var(--navy); background: #fff; outline: none; resize: vertical; min-height: 80px; }
.textarea:focus { border-color: var(--orange); }
.error-text { font-size: 12px; color: var(--red); margin-top: 3px; }
.help-text { font-size: 12px; color: var(--gray-500); margin-top: 3px; }

/* BADGES */
.badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 999px; font-size: 12px; font-weight: 500; }
.badge-orange { background: var(--orange-light); color: var(--orange-dark); }
.badge-green { background: var(--green-bg); color: var(--green); }
.badge-red { background: var(--red-bg); color: var(--red); }
.badge-blue { background: var(--blue-bg); color: var(--blue); }
.badge-gray { background: var(--gray-100); color: var(--gray-600); }
.badge-navy { background: var(--navy); color: #fff; }

/* AVATAR */
.avatar { border-radius: 50%; background: var(--orange-light); color: var(--orange-dark); font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 13px; }
.avatar-sm { width: 32px; height: 32px; font-size: 11px; }
.avatar-md { width: 40px; height: 40px; }
.avatar-lg { width: 52px; height: 52px; font-size: 16px; }

/* TABS */
.tab-bar { display: flex; gap: 3px; background: var(--gray-100); padding: 3px; border-radius: 12px; margin-bottom: 24px; }
.tab { flex: 1; padding: 8px 12px; border-radius: 9px; border: none; background: transparent; font-size: 13px; font-weight: 500; color: var(--gray-500); cursor: pointer; transition: all 0.15s; font-family: 'DM Sans', sans-serif; display: flex; align-items: center; justify-content: center; gap: 5px; }
.tab.active { background: #fff; color: var(--navy); box-shadow: var(--shadow); }

/* STATS */
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; margin-bottom: 24px; }
.stat-card { background: #fff; border: 1px solid var(--gray-200); border-radius: 14px; padding: 16px; box-shadow: var(--shadow); }
.stat-icon { width: 36px; height: 36px; border-radius: 10px; background: var(--orange-light); display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
.stat-val { font-size: 22px; font-weight: 700; color: var(--navy); }
.stat-label { font-size: 12px; color: var(--gray-500); margin-top: 2px; }

/* VEHICLE CARDS */
.vehicle-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 16px; }
.v-card { background: #fff; border: 1px solid var(--gray-200); border-radius: 16px; overflow: hidden; cursor: pointer; transition: all 0.2s ease; box-shadow: var(--shadow); }
.v-card:hover { border-color: var(--orange); box-shadow: var(--shadow-orange); transform: translateY(-2px); }
.v-card.unavailable { opacity: 0.6; }
.v-card.unavailable:hover { transform: none; border-color: var(--gray-200); box-shadow: var(--shadow); }
.v-image { background: linear-gradient(135deg, var(--orange-light) 0%, var(--orange-mid) 100%); height: 130px; display: flex; align-items: center; justify-content: center; font-size: 56px; position: relative; }
.v-image-car { background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%); }
.v-body { padding: 14px 16px; }
.v-name { font-size: 15px; font-weight: 600; color: var(--navy); }
.v-sub { font-size: 12px; color: var(--gray-500); margin-top: 2px; }
.v-price { font-size: 18px; font-weight: 700; color: var(--orange); }
.v-price-sub { font-size: 11px; color: var(--gray-400); font-weight: 400; }
.v-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--gray-100); }

/* FILTER */
.filter-bar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; align-items: center; }
.chip { padding: 6px 14px; border-radius: 999px; border: 1px solid var(--gray-300); background: #fff; font-size: 13px; font-weight: 500; color: var(--gray-600); cursor: pointer; transition: all 0.15s; font-family: 'DM Sans', sans-serif; display: flex; align-items: center; gap: 5px; }
.chip:hover { border-color: var(--orange); color: var(--orange-dark); }
.chip.active { background: var(--orange-light); border-color: var(--orange); color: var(--orange-dark); }

/* BOOKING ITEMS */
.booking-row { display: flex; align-items: center; gap: 12px; padding: 14px 16px; background: var(--gray-50); border: 1px solid var(--gray-100); border-radius: 12px; margin-bottom: 8px; }
.booking-actions { display: flex; gap: 6px; margin-left: auto; flex-shrink: 0; }

/* OWNER VEHICLE ROW */
.ov-row { display: flex; align-items: center; gap: 12px; padding: 14px 16px; background: var(--gray-50); border: 1px solid var(--gray-100); border-radius: 12px; margin-bottom: 8px; }

/* NOTIFICATION */
.notif { position: fixed; bottom: 24px; right: 24px; padding: 13px 18px; border-radius: 12px; font-size: 14px; font-weight: 500; z-index: 9999; display: flex; align-items: center; gap: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.15); animation: slideUp 0.3s ease; max-width: 320px; }
.notif-success { background: var(--navy); color: #fff; }
.notif-error { background: var(--red); color: #fff; }
@keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

/* LANDING */
.hero { text-align: center; padding: 72px 20px 56px; }
.hero-badge { display: inline-flex; align-items: center; gap: 6px; background: var(--orange-light); color: var(--orange-dark); padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 500; margin-bottom: 20px; }
.hero-title { font-size: 46px; font-weight: 700; line-height: 1.1; color: var(--navy); max-width: 640px; margin: 0 auto 16px; }
.hero-title span { color: var(--orange); }
.hero-sub { font-size: 17px; color: var(--gray-500); max-width: 480px; margin: 0 auto 36px; line-height: 1.6; }
.hero-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-top: 56px; }
.feature-card { background: #fff; border: 1px solid var(--gray-200); border-radius: 16px; padding: 20px; box-shadow: var(--shadow); }
.feature-icon { width: 44px; height: 44px; border-radius: 12px; background: var(--orange-light); display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
.feature-title { font-size: 15px; font-weight: 600; color: var(--navy); margin-bottom: 6px; }
.feature-desc { font-size: 13px; color: var(--gray-500); line-height: 1.5; }

/* AUTH */
.auth-wrap { min-height: calc(100vh - 62px); display: flex; align-items: center; justify-content: center; padding: 24px; }
.auth-card { width: 100%; max-width: 440px; background: #fff; border: 1px solid var(--gray-200); border-radius: 20px; padding: 32px; box-shadow: var(--shadow-md); }
.auth-title { font-size: 22px; font-weight: 700; color: var(--navy); margin-bottom: 4px; }
.auth-sub { font-size: 14px; color: var(--gray-500); margin-bottom: 24px; }
.role-selector { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
.role-card { border: 2px solid var(--gray-200); border-radius: 12px; padding: 14px; cursor: pointer; transition: all 0.15s; text-align: center; }
.role-card:hover { border-color: var(--orange); }
.role-card.selected { border-color: var(--orange); background: var(--orange-light); }
.role-card-icon { font-size: 24px; margin-bottom: 6px; }
.role-card-title { font-size: 13px; font-weight: 600; color: var(--navy); }
.role-card-desc { font-size: 11px; color: var(--gray-500); margin-top: 2px; }
.divider { display: flex; align-items: center; gap: 12px; margin: 16px 0; color: var(--gray-400); font-size: 13px; }
.divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: var(--gray-200); }
.demo-box { background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 10px; padding: 12px 14px; margin-top: 16px; }
.demo-title { font-size: 11px; font-weight: 600; color: var(--gray-500); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
.demo-user { display: flex; justify-content: space-between; font-size: 12px; color: var(--gray-600); padding: 4px 0; cursor: pointer; border-radius: 4px; padding: 4px 6px; transition: background 0.1s; }
.demo-user:hover { background: var(--gray-200); }
.demo-role { font-size: 11px; color: var(--gray-400); }

/* VEHICLE DETAIL */
.vd-hero { background: linear-gradient(135deg, var(--orange-light), var(--orange-mid)); border-radius: 16px; height: 180px; display: flex; align-items: center; justify-content: center; font-size: 80px; margin-bottom: 20px; position: relative; overflow: hidden; }
.vd-hero-car { background: linear-gradient(135deg, #EFF6FF, #DBEAFE); }
.vd-grid { display: grid; grid-template-columns: 1fr 340px; gap: 20px; }
.vd-feature { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--gray-600); padding: 6px 10px; background: var(--gray-50); border-radius: 8px; }
.vd-features-wrap { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
.info-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--gray-100); font-size: 14px; }
.info-label { color: var(--gray-500); }
.info-val { font-weight: 500; color: var(--navy); }
.booking-summary { background: var(--orange-light); border: 1px solid var(--orange-mid); border-radius: 12px; padding: 14px; margin: 16px 0; }
.booking-summary-row { display: flex; justify-content: space-between; font-size: 13px; padding: 4px 0; }
.booking-total { font-size: 16px; font-weight: 700; color: var(--orange-dark); border-top: 1px solid var(--orange-mid); padding-top: 10px; margin-top: 6px; }

/* EMPTY */
.empty { text-align: center; padding: 48px 24px; color: var(--gray-400); }
.empty-icon { font-size: 40px; margin-bottom: 12px; }

/* SECURITY BANNER */
.security-banner { display: flex; align-items: center; gap: 10px; background: var(--green-bg); border: 1px solid #BBF7D0; border-radius: 10px; padding: 10px 14px; font-size: 13px; color: #15803D; margin-bottom: 16px; }

/* SECTION */
.section-hd { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
.section-title { font-size: 16px; font-weight: 600; color: var(--navy); }

/* MISC */
.mono { font-family: 'DM Mono', monospace; }
.text-orange { color: var(--orange); }
.text-muted { color: var(--gray-500); font-size: 13px; }
.flex { display: flex; }
.flex-col { display: flex; flex-direction: column; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
.mt-1 { margin-top: 4px; }
.mt-2 { margin-top: 8px; }
.mt-3 { margin-top: 12px; }
.mb-4 { margin-bottom: 16px; }
.mb-6 { margin-bottom: 24px; }
.fw-600 { font-weight: 600; }
.fs-13 { font-size: 13px; }
.fs-12 { font-size: 12px; }
.back-link { display: flex; align-items: center; gap: 4px; font-size: 14px; color: var(--gray-500); cursor: pointer; margin-bottom: 20px; transition: color 0.15s; }
.back-link:hover { color: var(--navy); }
.confirm-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 500; padding: 20px; }
.confirm-card { background: #fff; border-radius: 16px; padding: 24px; max-width: 360px; width: 100%; box-shadow: 0 20px 60px rgba(0,0,0,0.15); }
.dusty-flag { display: flex; align-items: center; gap: 6px; background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 8px; padding: 7px 12px; font-size: 12px; color: #92400E; font-weight: 500; }
`;

// ======================== HELPERS ========================

const getVehicleEmoji = (type) => (type === "car" ? "🚗" : "🛵");
const formatCurrency = (n) => `₹${n.toLocaleString("en-IN")}`;
const getStatusColor = (status) => {
  if (status === "confirmed") return "badge-green";
  if (status === "pending") return "badge-orange";
  if (status === "declined") return "badge-red";
  if (status === "completed") return "badge-blue";
  return "badge-gray";
};

// ======================== COMPONENTS ========================

function Navbar({ user, onLogout, setPage }) {
  return (
    <nav className="nav">
      <div
        className="nav-logo"
        onClick={() =>
          setPage(
            user
              ? user.role === "owner"
                ? "owner-dashboard"
                : "renter-dashboard"
              : "landing",
          )
        }
      >
        <div className="nav-logo-dot" />
        Society<span className="nav-logo-accent">Wheels</span>
      </div>
      {user ? (
        <div className="nav-right">
          <div className="nav-user">
            <div className="avatar avatar-sm">{user.avatar}</div>
            <span style={{ fontSize: 14 }}>{user.name.split(" ")[0]}</span>
            <span className="nav-badge">{user.role}</span>
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={onLogout}
            title="Logout"
          >
            <LogOut size={15} />
          </button>
        </div>
      ) : (
        <button
          className="btn btn-primary btn-sm"
          onClick={() => setPage("auth")}
        >
          Get Started
        </button>
      )}
    </nav>
  );
}

function Notification({ notif }) {
  if (!notif) return null;
  return (
    <div className={`notif notif-${notif.type}`}>
      {notif.type === "success" ? (
        <Check size={15} />
      ) : (
        <AlertCircle size={15} />
      )}
      {notif.msg}
    </div>
  );
}

function LandingPage({ setPage }) {
  return (
    <div className="page">
      <div className="hero">
        <div className="hero-badge">🏘️ Built for your Society</div>
        <h1 className="hero-title">
          Rent vehicles from your <span>neighbours</span>
        </h1>
        <p className="hero-sub">
          Find nearby bikes and cars within your society. List your dusty
          vehicle and earn. Safe, verified, and insured.
        </p>
        <div className="hero-btns">
          <button
            className="btn btn-primary btn-lg"
            onClick={() => setPage("auth")}
          >
            🚗 Rent a Vehicle
          </button>
          <button
            className="btn btn-outline btn-lg"
            onClick={() => setPage("auth")}
          >
            List My Vehicle →
          </button>
        </div>
      </div>

      <div className="features-grid">
        {[
          {
            icon: "🔐",
            title: "Verified Users",
            desc: "Every user is verified with phone number and ID. Safe community.",
          },
          {
            icon: "🛡️",
            title: "Insurance Covered",
            desc: "All vehicles on our platform carry insurance for your peace of mind.",
          },
          {
            icon: "📍",
            title: "Nearby First",
            desc: "See only vehicles within your society. No long-distance hassle.",
          },
          {
            icon: "💸",
            title: "Earn While Idle",
            desc: "Your vehicle sitting dusty? List it and earn ₹200–₹800 per day.",
          },
          {
            icon: "⭐",
            title: "Rating System",
            desc: "Owners and renters rate each other. Trust built over time.",
          },
          {
            icon: "🔒",
            title: "Secure Payments",
            desc: "Transparent pricing. No hidden fees. Contact shared only after booking.",
          },
        ].map((f, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon" style={{ fontSize: 20 }}>
              {f.icon}
            </div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: 48,
          padding: "24px",
          background: "#fff",
          borderRadius: 16,
          border: "1px solid var(--gray-200)",
        }}
      >
        <div
          style={{
            fontSize: 13,
            color: "var(--gray-500)",
            marginBottom: 8,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            fontWeight: 600,
          }}
        >
          Trusted by societies across Mumbai
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 40,
            flexWrap: "wrap",
          }}
        >
          {[
            ["500+", "Vehicles Listed"],
            ["2.4K+", "Happy Renters"],
            ["₹12L+", "Owner Earnings"],
            ["4.8★", "Avg Rating"],
          ].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div
                style={{ fontSize: 24, fontWeight: 700, color: "var(--navy)" }}
              >
                {v}
              </div>
              <div
                style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 2 }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AuthPage({ onLogin, onRegister, setPage }) {
  const [tab, setTab] = useState("login");
  const [role, setRole] = useState("renter");
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleLogin = () => {
    if (!form.email || !form.password)
      return setLoginError("Please fill all fields.");
    const ok = onLogin(form.email.trim(), form.password);
    if (!ok) setLoginError("Invalid email or password.");
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (!/^\d{10}$/.test(form.phone.replace(/\s/g, "")))
      e.phone = "Enter 10-digit phone number";
    if (form.password.length < 6) e.password = "Minimum 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = () => {
    if (!validate()) return;
    onRegister({ ...form, phone: form.phone, role });
  };

  const fillDemo = (email, password) => {
    setForm((p) => ({ ...p, email, password }));
    setTab("login");
    setLoginError("");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="tab-bar" style={{ marginBottom: 24 }}>
          <button
            className={`tab ${tab === "login" ? "active" : ""}`}
            onClick={() => setTab("login")}
          >
            Sign In
          </button>
          <button
            className={`tab ${tab === "register" ? "active" : ""}`}
            onClick={() => setTab("register")}
          >
            Create Account
          </button>
        </div>

        {tab === "login" ? (
          <>
            <h2 className="auth-title">Welcome back</h2>
            <p className="auth-sub">Sign in to your SocietyWheels account</p>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrap">
                <Mail size={15} className="input-icon" />
                <input
                  className="input has-icon"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => {
                    set("email", e.target.value);
                    setLoginError("");
                  }}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <Lock size={15} className="input-icon" />
                <input
                  className="input has-icon"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => {
                    set("password", e.target.value);
                    setLoginError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />
                <span
                  className="input-icon-right"
                  onClick={() => setShowPass((p) => !p)}
                >
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </span>
              </div>
            </div>

            {loginError && (
              <div className="error-text" style={{ marginBottom: 12 }}>
                {loginError}
              </div>
            )}
            <button className="btn btn-primary btn-full" onClick={handleLogin}>
              Sign In
            </button>

            <div className="demo-box" style={{ marginTop: 16 }}>
              <div className="demo-title">⚡ Quick Demo Access</div>
              <div
                className="demo-user"
                onClick={() => fillDemo("priya@test.com", "pass123")}
              >
                <span>priya@test.com</span>
                <span className="demo-role">Renter — pass123</span>
              </div>
              <div
                className="demo-user"
                onClick={() => fillDemo("rajesh@test.com", "pass123")}
              >
                <span>rajesh@test.com</span>
                <span className="demo-role">Owner — pass123</span>
              </div>
              <div
                className="demo-user"
                onClick={() => fillDemo("amit@test.com", "pass123")}
              >
                <span>amit@test.com</span>
                <span className="demo-role">Owner — pass123</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 className="auth-title">Join SocietyWheels</h2>
            <p className="auth-sub">Choose your role to get started</p>

            <div className="role-selector">
              {[
                {
                  id: "renter",
                  icon: "🧳",
                  title: "Renter",
                  desc: "Find & rent vehicles",
                },
                {
                  id: "owner",
                  icon: "🔑",
                  title: "Owner",
                  desc: "List & earn from yours",
                },
              ].map((r) => (
                <div
                  key={r.id}
                  className={`role-card ${role === r.id ? "selected" : ""}`}
                  onClick={() => setRole(r.id)}
                >
                  <div className="role-card-icon">{r.icon}</div>
                  <div className="role-card-title">{r.title}</div>
                  <div className="role-card-desc">{r.desc}</div>
                </div>
              ))}
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-wrap">
                <User size={15} className="input-icon" />
                <input
                  className={`input has-icon ${errors.name ? "input-error" : ""}`}
                  placeholder="Priya Sharma"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                />
              </div>
              {errors.name && <div className="error-text">{errors.name}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrap">
                <Mail size={15} className="input-icon" />
                <input
                  className={`input has-icon ${errors.email ? "input-error" : ""}`}
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                />
              </div>
              {errors.email && <div className="error-text">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div className="input-wrap">
                <Phone size={15} className="input-icon" />
                <input
                  className={`input has-icon ${errors.phone ? "input-error" : ""}`}
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  maxLength={10}
                />
              </div>
              {errors.phone && <div className="error-text">{errors.phone}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <Lock size={15} className="input-icon" />
                <input
                  className={`input has-icon ${errors.password ? "input-error" : ""}`}
                  type={showPass ? "text" : "password"}
                  placeholder="Min 6 characters"
                  value={form.password}
                  onChange={(e) => set("password", e.target.value)}
                />
                <span
                  className="input-icon-right"
                  onClick={() => setShowPass((p) => !p)}
                >
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </span>
              </div>
              {errors.password && (
                <div className="error-text">{errors.password}</div>
              )}
            </div>

            <div className="security-banner">
              <Shield size={15} />
              Your data is encrypted and never shared without consent.
            </div>
            <button
              className="btn btn-primary btn-full"
              onClick={handleRegister}
            >
              Create Account
            </button>
          </>
        )}

        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 13,
            color: "var(--gray-500)",
          }}
        >
          {tab === "login" ? (
            <>
              New here?{" "}
              <span
                style={{
                  color: "var(--orange)",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
                onClick={() => setTab("register")}
              >
                Create account
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                style={{
                  color: "var(--orange)",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
                onClick={() => setTab("login")}
              >
                Sign in
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function VehicleCard({ vehicle, onClick }) {
  const isAvail = vehicle.available;
  return (
    <div
      className={`v-card ${!isAvail ? "unavailable" : ""}`}
      onClick={() => isAvail && onClick(vehicle)}
    >
      <div className={`v-image ${vehicle.type === "car" ? "v-image-car" : ""}`}>
        {getVehicleEmoji(vehicle.type)}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {vehicle.dusty && (
            <span className="badge badge-orange" style={{ fontSize: 11 }}>
              🧹 Dusty
            </span>
          )}
          {!isAvail && (
            <span className="badge badge-gray" style={{ fontSize: 11 }}>
              Unavailable
            </span>
          )}
          {isAvail && !vehicle.dusty && (
            <span className="badge badge-green" style={{ fontSize: 11 }}>
              ✓ Clean
            </span>
          )}
        </div>
        {vehicle.insurance && (
          <div style={{ position: "absolute", top: 10, right: 10 }}>
            <span className="badge badge-blue" style={{ fontSize: 11 }}>
              🛡️ Insured
            </span>
          </div>
        )}
      </div>
      <div className="v-body">
        <div className="v-name">
          {vehicle.brand} {vehicle.model}
        </div>
        <div className="v-sub">
          {vehicle.year} · {vehicle.color}
        </div>
        <div className="v-footer">
          <div>
            <span className="v-price">
              {formatCurrency(vehicle.pricePerHour)}
            </span>
            <span className="v-price-sub">/hr</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontSize: 12,
                color: "var(--gray-500)",
                display: "flex",
                alignItems: "center",
                gap: 3,
              }}
            >
              <MapPin size={11} /> {vehicle.location.split(",")[0]}
            </span>
            <span
              style={{
                fontSize: 12,
                color: "var(--gray-600)",
                display: "flex",
                alignItems: "center",
                gap: 3,
              }}
            >
              ★ {vehicle.rating}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RenterDashboard({
  user,
  vehicles,
  bookings,
  setPage,
  setSelectedVehicle,
}) {
  const [dashTab, setDashTab] = useState("browse");
  const [typeFilter, setTypeFilter] = useState("all");
  const [availFilter, setAvailFilter] = useState(true);
  const [search, setSearch] = useState("");

  const myBookings = bookings.filter((b) => b.renterId === user.id);
  const pendingCount = myBookings.filter((b) => b.status === "pending").length;

  const filtered = vehicles.filter((v) => {
    if (typeFilter !== "all" && v.type !== typeFilter) return false;
    if (availFilter && !v.available) return false;
    if (
      search &&
      !`${v.brand} ${v.model} ${v.location}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const openVehicle = (v) => {
    setSelectedVehicle(v);
    setPage("vehicle-detail");
  };

  return (
    <div className="page">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)" }}>
          Hello, {user.name.split(" ")[0]} 👋
        </h1>
        <p style={{ fontSize: 14, color: "var(--gray-500)", marginTop: 4 }}>
          Find nearby vehicles in Hiranandani Estate
        </p>
      </div>

      <div className="tab-bar">
        <button
          className={`tab ${dashTab === "browse" ? "active" : ""}`}
          onClick={() => setDashTab("browse")}
        >
          🔍 Browse Vehicles
        </button>
        <button
          className={`tab ${dashTab === "bookings" ? "active" : ""}`}
          onClick={() => setDashTab("bookings")}
        >
          📋 My Bookings{" "}
          {pendingCount > 0 && (
            <span className="badge badge-orange" style={{ fontSize: 11 }}>
              {pendingCount}
            </span>
          )}
        </button>
      </div>

      {dashTab === "browse" && (
        <>
          <div className="filter-bar">
            <input
              className="input"
              placeholder="🔍 Search vehicles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ maxWidth: 200, padding: "7px 13px" }}
            />
            <button
              className={`chip ${typeFilter === "all" ? "active" : ""}`}
              onClick={() => setTypeFilter("all")}
            >
              All
            </button>
            <button
              className={`chip ${typeFilter === "bike" ? "active" : ""}`}
              onClick={() => setTypeFilter("bike")}
            >
              🛵 Bikes
            </button>
            <button
              className={`chip ${typeFilter === "car" ? "active" : ""}`}
              onClick={() => setTypeFilter("car")}
            >
              🚗 Cars
            </button>
            <button
              className={`chip ${availFilter ? "active" : ""}`}
              onClick={() => setAvailFilter((p) => !p)}
            >
              ✓ Available Only
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">🔍</div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>
                No vehicles found
              </div>
              <div style={{ fontSize: 13 }}>Try changing your filters</div>
            </div>
          ) : (
            <div className="vehicle-grid">
              {filtered.map((v) => (
                <VehicleCard key={v.id} vehicle={v} onClick={openVehicle} />
              ))}
            </div>
          )}
        </>
      )}

      {dashTab === "bookings" && (
        <>
          {myBookings.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">📋</div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>
                No bookings yet
              </div>
              <div style={{ fontSize: 13 }}>
                Browse vehicles and make your first booking!
              </div>
            </div>
          ) : (
            myBookings.map((b) => (
              <div key={b.id} className="booking-row">
                <div style={{ fontSize: 28 }}>
                  {b.vehicleName.toLowerCase().includes("dzire") ||
                  b.vehicleName.toLowerCase().includes("i20")
                    ? "🚗"
                    : "🛵"}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 14,
                      color: "var(--navy)",
                    }}
                  >
                    {b.vehicleName}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--gray-500)",
                      marginTop: 2,
                    }}
                  >
                    {b.startTime.replace("T", " at ")} · {b.duration} {b.unit}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--gray-600)",
                      marginTop: 2,
                    }}
                  >
                    Total: <strong>{formatCurrency(b.totalCost)}</strong>
                  </div>
                </div>
                <span
                  className={`badge ${getStatusColor(b.status)}`}
                  style={{ textTransform: "capitalize" }}
                >
                  {b.status}
                </span>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

function VehicleDetail({ vehicle, user, users, onBook, setPage }) {
  const [unit, setUnit] = useState("hours");
  const [duration, setDuration] = useState(2);
  const [startTime, setStartTime] = useState("");
  const [errors, setErrors] = useState({});
  const [showConfirm, setShowConfirm] = useState(false);

  const totalCost =
    unit === "hours"
      ? vehicle.pricePerHour * duration
      : vehicle.pricePerDay * duration;
  const owner = users.find((u) => u.id === vehicle.ownerId);

  const handleBook = () => {
    const e = {};
    if (!startTime) e.startTime = "Select start date & time";
    if (duration < 1) e.duration = "Minimum 1";
    setErrors(e);
    if (Object.keys(e).length === 0) setShowConfirm(true);
  };

  const confirmBook = () => {
    onBook(vehicle.id, startTime, duration, unit);
    setShowConfirm(false);
  };

  return (
    <div className="page">
      <div className="back-link" onClick={() => setPage("renter-dashboard")}>
        ← Back to Browse
      </div>

      <div className={`vd-hero ${vehicle.type === "car" ? "vd-hero-car" : ""}`}>
        <span style={{ fontSize: 80 }}>{getVehicleEmoji(vehicle.type)}</span>
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            display: "flex",
            gap: 6,
          }}
        >
          {vehicle.dusty && (
            <span className="badge badge-orange">🧹 Dusty</span>
          )}
          {vehicle.insurance && (
            <span className="badge badge-blue">🛡️ Insured</span>
          )}
        </div>
      </div>

      <div className="vd-grid">
        {/* Left - Vehicle Info */}
        <div>
          <div style={{ marginBottom: 16 }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--navy)" }}>
              {vehicle.brand} {vehicle.model}
            </h1>
            <p style={{ fontSize: 14, color: "var(--gray-500)", marginTop: 4 }}>
              {vehicle.year} · {vehicle.color} ·{" "}
              <span className="mono" style={{ fontSize: 12 }}>
                {vehicle.regNo}
              </span>
            </p>
          </div>

          {vehicle.dusty && (
            <div className="dusty-flag" style={{ marginBottom: 14 }}>
              🧹 This vehicle hasn't been used recently — may need a quick clean
              before use.
            </div>
          )}

          <p
            style={{
              fontSize: 14,
              color: "var(--gray-600)",
              lineHeight: 1.6,
              marginBottom: 16,
            }}
          >
            {vehicle.description}
          </p>

          <div className="vd-features-wrap">
            {vehicle.features.map((f) => (
              <div key={f} className="vd-feature">
                <Check size={12} style={{ color: "var(--green)" }} /> {f}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <div className="section-title" style={{ marginBottom: 12 }}>
              Vehicle Details
            </div>
            {[
              ["Type", vehicle.type === "car" ? "Car" : "Scooter/Bike"],
              ["Location", vehicle.location],
              [
                "Rating",
                `★ ${vehicle.rating} (${vehicle.totalRentals} rentals)`,
              ],
              ["Insurance", vehicle.insurance ? "✓ Covered" : "Not covered"],
              [
                "Availability",
                vehicle.available ? "✓ Available Now" : "Currently Rented",
              ],
            ].map(([l, v]) => (
              <div key={l} className="info-row">
                <span className="info-label">{l}</span>
                <span className="info-val">{v}</span>
              </div>
            ))}
          </div>

          {owner && (
            <div className="card" style={{ marginTop: 20 }}>
              <div className="section-title" style={{ marginBottom: 12 }}>
                Vehicle Owner
              </div>
              <div className="flex items-center gap-3">
                <div className="avatar avatar-lg">{owner.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>
                    {owner.name}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--gray-500)",
                      marginTop: 2,
                    }}
                  >
                    ★ {owner.rating} ·{" "}
                    {owner.verified ? "✓ Verified" : "Unverified"}
                  </div>
                </div>
                {owner.verified && (
                  <span className="badge badge-green">ID Verified</span>
                )}
              </div>
              <div
                className="security-banner"
                style={{ marginTop: 12, marginBottom: 0 }}
              >
                <Shield size={13} />
                Owner contact shared only after booking is confirmed.
              </div>
            </div>
          )}
        </div>

        {/* Right - Booking Panel */}
        <div>
          <div className="card card-lg" style={{ position: "sticky", top: 80 }}>
            <div style={{ marginBottom: 16 }}>
              <span
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: "var(--orange)",
                }}
              >
                {formatCurrency(vehicle.pricePerHour)}
              </span>
              <span style={{ fontSize: 14, color: "var(--gray-400)" }}>
                /hr
              </span>
              <span style={{ margin: "0 8px", color: "var(--gray-300)" }}>
                |
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "var(--gray-700)",
                }}
              >
                {formatCurrency(vehicle.pricePerDay)}
              </span>
              <span style={{ fontSize: 14, color: "var(--gray-400)" }}>
                /day
              </span>
            </div>

            {vehicle.available ? (
              <>
                <div className="form-group">
                  <label className="form-label">Start Date & Time</label>
                  <input
                    className={`input ${errors.startTime ? "input-error" : ""}`}
                    type="datetime-local"
                    value={startTime}
                    onChange={(e) => {
                      setStartTime(e.target.value);
                      setErrors((p) => ({ ...p, startTime: "" }));
                    }}
                    min={new Date().toISOString().slice(0, 16)}
                  />
                  {errors.startTime && (
                    <div className="error-text">{errors.startTime}</div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Rental Duration</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      className="input"
                      type="number"
                      min={1}
                      max={unit === "hours" ? 12 : 7}
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      style={{ width: "40%" }}
                    />
                    <select
                      className="select"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      style={{ width: "60%" }}
                    >
                      <option value="hours">Hours (1–12)</option>
                      <option value="days">Days (1–7)</option>
                    </select>
                  </div>
                </div>

                <div className="booking-summary">
                  <div className="booking-summary-row">
                    <span>
                      {formatCurrency(
                        unit === "hours"
                          ? vehicle.pricePerHour
                          : vehicle.pricePerDay,
                      )}{" "}
                      × {duration} {unit}
                    </span>
                    <span>{formatCurrency(totalCost)}</span>
                  </div>
                  <div className="booking-summary-row">
                    <span>Platform fee (0%)</span>
                    <span>₹0</span>
                  </div>
                  <div className="booking-total flex justify-between">
                    <span>Total</span>
                    <span>{formatCurrency(totalCost)}</span>
                  </div>
                </div>

                <button
                  className="btn btn-primary btn-full btn-lg"
                  onClick={handleBook}
                >
                  Request to Book
                </button>
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--gray-400)",
                    textAlign: "center",
                    marginTop: 10,
                  }}
                >
                  No payment now. Owner confirms first.
                </p>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>🔴</div>
                <div style={{ fontWeight: 600, color: "var(--gray-700)" }}>
                  Currently Unavailable
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "var(--gray-500)",
                    marginTop: 4,
                  }}
                >
                  This vehicle is already rented out.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="confirm-overlay" onClick={() => setShowConfirm(false)}>
          <div className="confirm-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 8 }}>
              Confirm Booking Request
            </h3>
            <p
              style={{
                fontSize: 13,
                color: "var(--gray-500)",
                marginBottom: 16,
              }}
            >
              You're requesting to rent{" "}
              <strong>
                {vehicle.brand} {vehicle.model}
              </strong>{" "}
              for {duration} {unit} starting {startTime.replace("T", " at ")}.
            </p>
            <div
              style={{
                background: "var(--gray-50)",
                borderRadius: 10,
                padding: 12,
                marginBottom: 16,
              }}
            >
              <div className="flex justify-between" style={{ fontSize: 13 }}>
                <span style={{ color: "var(--gray-500)" }}>Total Amount</span>
                <span style={{ fontWeight: 700, color: "var(--orange)" }}>
                  {formatCurrency(totalCost)}
                </span>
              </div>
              <div
                className="flex justify-between"
                style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 4 }}
              >
                <span>Paid after owner confirms</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                className="btn btn-outline btn-full"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary btn-full"
                onClick={confirmBook}
              >
                Confirm Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OwnerDashboard({
  user,
  vehicles,
  bookings,
  users,
  setPage,
  setSelectedVehicle,
  updateBookingStatus,
  toggleAvailability,
  showNotif,
}) {
  const [dashTab, setDashTab] = useState("vehicles");

  const myVehicles = vehicles.filter((v) => v.ownerId === user.id);
  const myBookings = bookings.filter((b) => b.ownerId === user.id);
  const pendingBookings = myBookings.filter((b) => b.status === "pending");
  const earnings = myBookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + b.totalCost, 0);
  const activeRentals = myBookings.filter(
    (b) => b.status === "confirmed",
  ).length;

  return (
    <div className="page">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)" }}>
            Owner Dashboard
          </h1>
          <p style={{ fontSize: 14, color: "var(--gray-500)", marginTop: 4 }}>
            Manage your vehicles & bookings
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setPage("add-vehicle")}
        >
          <Plus size={15} /> List Vehicle
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {[
          {
            icon: <Package size={16} color="var(--orange)" />,
            val: myVehicles.length,
            label: "Vehicles Listed",
          },
          {
            icon: <TrendingUp size={16} color="var(--orange)" />,
            val: `₹${earnings.toLocaleString("en-IN")}`,
            label: "Total Earnings",
          },
          {
            icon: <Clock size={16} color="var(--orange)" />,
            val: activeRentals,
            label: "Active Rentals",
          },
          {
            icon: <AlertCircle size={16} color="var(--orange)" />,
            val: pendingBookings.length,
            label: "Pending Requests",
          },
          {
            icon: <Star size={16} color="var(--orange)" />,
            val: user.rating || "N/A",
            label: "Your Rating",
          },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="tab-bar">
        <button
          className={`tab ${dashTab === "vehicles" ? "active" : ""}`}
          onClick={() => setDashTab("vehicles")}
        >
          🚗 My Vehicles
        </button>
        <button
          className={`tab ${dashTab === "requests" ? "active" : ""}`}
          onClick={() => setDashTab("requests")}
        >
          📬 Requests{" "}
          {pendingBookings.length > 0 && (
            <span className="badge badge-orange" style={{ fontSize: 11 }}>
              {pendingBookings.length}
            </span>
          )}
        </button>
        <button
          className={`tab ${dashTab === "history" ? "active" : ""}`}
          onClick={() => setDashTab("history")}
        >
          📊 History
        </button>
      </div>

      {dashTab === "vehicles" && (
        <>
          {myVehicles.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">🚗</div>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>
                No vehicles listed yet
              </div>
              <div style={{ fontSize: 13, marginBottom: 20 }}>
                Start earning by listing your bike or car
              </div>
              <button
                className="btn btn-primary"
                onClick={() => setPage("add-vehicle")}
              >
                <Plus size={15} /> Add First Vehicle
              </button>
            </div>
          ) : (
            myVehicles.map((v) => (
              <div key={v.id} className="ov-row">
                <div style={{ fontSize: 32 }}>{getVehicleEmoji(v.type)}</div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 15,
                      color: "var(--navy)",
                    }}
                  >
                    {v.brand} {v.model}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--gray-500)",
                      marginTop: 2,
                    }}
                  >
                    {v.location} · {formatCurrency(v.pricePerHour)}/hr · ★{" "}
                    {v.rating || "New"}
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                    {v.dusty && (
                      <span
                        className="badge badge-orange"
                        style={{ fontSize: 11 }}
                      >
                        🧹 Dusty
                      </span>
                    )}
                    {v.insurance && (
                      <span
                        className="badge badge-blue"
                        style={{ fontSize: 11 }}
                      >
                        🛡️ Insured
                      </span>
                    )}
                    <span
                      className={`badge ${v.available ? "badge-green" : "badge-gray"}`}
                      style={{ fontSize: 11 }}
                    >
                      {v.available ? "✓ Available" : "Unavailable"}
                    </span>
                  </div>
                </div>
                <button
                  className={`btn btn-sm ${v.available ? "btn-secondary" : "btn-success"}`}
                  onClick={() => toggleAvailability(v.id)}
                >
                  {v.available ? "Mark Unavailable" : "Mark Available"}
                </button>
              </div>
            ))
          )}
        </>
      )}

      {dashTab === "requests" && (
        <>
          {pendingBookings.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">📬</div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>
                No pending requests
              </div>
              <div style={{ fontSize: 13 }}>
                New booking requests will appear here
              </div>
            </div>
          ) : (
            pendingBookings.map((b) => {
              const renter = users.find((u) => u.id === b.renterId);
              return (
                <div
                  key={b.id}
                  className="booking-row"
                  style={{ flexWrap: "wrap", gap: 12 }}
                >
                  <div className="avatar avatar-md">
                    {b.renterAvatar || "?"}
                  </div>
                  <div style={{ flex: 1, minWidth: 180 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>
                      {b.renterName}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--gray-500)",
                        marginTop: 2,
                      }}
                    >
                      {b.vehicleName} · {b.duration} {b.unit}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--gray-600)",
                        marginTop: 2,
                      }}
                    >
                      Start: {b.startTime.replace("T", " at ")}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--orange)",
                        marginTop: 4,
                      }}
                    >
                      {formatCurrency(b.totalCost)}
                    </div>
                    {renter?.verified && (
                      <span
                        className="badge badge-green"
                        style={{ fontSize: 11, marginTop: 6 }}
                      >
                        ✓ Verified Renter
                      </span>
                    )}
                  </div>
                  <div className="booking-actions">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => updateBookingStatus(b.id, "confirmed")}
                    >
                      <Check size={13} /> Accept
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => updateBookingStatus(b.id, "declined")}
                    >
                      <X size={13} /> Decline
                    </button>
                  </div>
                </div>
              );
            })
          )}

          {myBookings
            .filter((b) => b.status === "confirmed")
            .map((b) => (
              <div key={b.id} className="booking-row">
                <div className="avatar avatar-md">{b.renterAvatar || "?"}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>
                    {b.renterName}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--gray-500)",
                      marginTop: 2,
                    }}
                  >
                    {b.vehicleName} · {b.duration} {b.unit}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--orange)",
                      marginTop: 4,
                    }}
                  >
                    {formatCurrency(b.totalCost)}
                  </div>
                </div>
                <span className="badge badge-green">✓ Confirmed</span>
              </div>
            ))}
        </>
      )}

      {dashTab === "history" && (
        <>
          {myBookings.filter(
            (b) => b.status === "completed" || b.status === "declined",
          ).length === 0 ? (
            <div className="empty">
              <div className="empty-icon">📊</div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>
                No history yet
              </div>
              <div style={{ fontSize: 13 }}>
                Completed and declined bookings will appear here
              </div>
            </div>
          ) : (
            myBookings
              .filter(
                (b) => b.status === "completed" || b.status === "declined",
              )
              .map((b) => (
                <div key={b.id} className="booking-row">
                  <div className="avatar avatar-md">
                    {b.renterAvatar || "?"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>
                      {b.renterName}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--gray-500)",
                        marginTop: 2,
                      }}
                    >
                      {b.vehicleName} · {b.createdAt}
                    </div>
                    <div
                      style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}
                    >
                      {formatCurrency(b.totalCost)}
                    </div>
                  </div>
                  <span
                    className={`badge ${getStatusColor(b.status)}`}
                    style={{ textTransform: "capitalize" }}
                  >
                    {b.status}
                  </span>
                </div>
              ))
          )}
        </>
      )}
    </div>
  );
}

function AddVehiclePage({ onAdd, setPage }) {
  const [form, setForm] = useState({
    type: "bike",
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    color: "",
    pricePerHour: "",
    pricePerDay: "",
    location: "",
    description: "",
    regNo: "",
    insurance: true,
  });
  const [features, setFeatures] = useState([]);
  const [featInput, setFeatInput] = useState("");
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const addFeature = () => {
    if (featInput.trim() && !features.includes(featInput.trim())) {
      setFeatures((p) => [...p, featInput.trim()]);
      setFeatInput("");
    }
  };

  const validate = () => {
    const e = {};
    if (!form.brand.trim()) e.brand = "Required";
    if (!form.model.trim()) e.model = "Required";
    if (!form.pricePerHour || form.pricePerHour < 1)
      e.pricePerHour = "Enter valid hourly price";
    if (!form.pricePerDay || form.pricePerDay < 1)
      e.pricePerDay = "Enter valid daily price";
    if (!form.location.trim()) e.location = "Required";
    if (!form.regNo.trim()) e.regNo = "Registration number required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onAdd({
      ...form,
      pricePerHour: Number(form.pricePerHour),
      pricePerDay: Number(form.pricePerDay),
      year: Number(form.year),
      features,
      dusty: false,
    });
  };

  return (
    <div className="page" style={{ maxWidth: 640 }}>
      <div className="back-link" onClick={() => setPage("owner-dashboard")}>
        ← Back to Dashboard
      </div>

      <div className="card card-lg">
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
          List Your Vehicle
        </h2>
        <p style={{ fontSize: 14, color: "var(--gray-500)", marginBottom: 24 }}>
          Fill in the details. Your vehicle will be visible to renters in your
          society.
        </p>

        <div className="section-title" style={{ marginBottom: 12 }}>
          Vehicle Type
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {[
            { val: "bike", emoji: "🛵", label: "Bike / Scooter" },
            { val: "car", emoji: "🚗", label: "Car" },
          ].map((t) => (
            <button
              key={t.val}
              className={`btn ${form.type === t.val ? "btn-primary" : "btn-outline"}`}
              style={{ flex: 1, justifyContent: "center" }}
              onClick={() => set("type", t.val)}
            >
              {t.emoji} {t.label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0 16px",
          }}
        >
          <div className="form-group">
            <label className="form-label">Brand *</label>
            <input
              className={`input ${errors.brand ? "input-error" : ""}`}
              placeholder="Honda, Maruti..."
              value={form.brand}
              onChange={(e) => set("brand", e.target.value)}
            />
            {errors.brand && <div className="error-text">{errors.brand}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Model *</label>
            <input
              className={`input ${errors.model ? "input-error" : ""}`}
              placeholder="Activa 6G, Swift..."
              value={form.model}
              onChange={(e) => set("model", e.target.value)}
            />
            {errors.model && <div className="error-text">{errors.model}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Year</label>
            <input
              className="input"
              type="number"
              min={2010}
              max={2026}
              value={form.year}
              onChange={(e) => set("year", e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Color</label>
            <input
              className="input"
              placeholder="Pearl White, Matte Blue..."
              value={form.color}
              onChange={(e) => set("color", e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Registration Number *</label>
          <input
            className={`input mono ${errors.regNo ? "input-error" : ""}`}
            placeholder="MH02-AB-1234"
            value={form.regNo}
            onChange={(e) => set("regNo", e.target.value.toUpperCase())}
          />
          {errors.regNo && <div className="error-text">{errors.regNo}</div>}
          <div className="help-text">
            Required for verification. Shown to renters after booking confirmed.
          </div>
        </div>

        <div
          className="section-title"
          style={{ marginTop: 8, marginBottom: 12 }}
        >
          Pricing
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0 16px",
          }}
        >
          <div className="form-group">
            <label className="form-label">Price per Hour (₹) *</label>
            <input
              className={`input ${errors.pricePerHour ? "input-error" : ""}`}
              type="number"
              min={1}
              placeholder="40"
              value={form.pricePerHour}
              onChange={(e) => set("pricePerHour", e.target.value)}
            />
            {errors.pricePerHour && (
              <div className="error-text">{errors.pricePerHour}</div>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Price per Day (₹) *</label>
            <input
              className={`input ${errors.pricePerDay ? "input-error" : ""}`}
              type="number"
              min={1}
              placeholder="280"
              value={form.pricePerDay}
              onChange={(e) => set("pricePerDay", e.target.value)}
            />
            {errors.pricePerDay && (
              <div className="error-text">{errors.pricePerDay}</div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Location in Society *</label>
          <input
            className={`input ${errors.location ? "input-error" : ""}`}
            placeholder="Block A, Parking Lot 2, Slot 15"
            value={form.location}
            onChange={(e) => set("location", e.target.value)}
          />
          {errors.location && (
            <div className="error-text">{errors.location}</div>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="textarea"
            placeholder="Describe your vehicle — condition, any special notes, what's included..."
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Features & Inclusions</label>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              className="input"
              placeholder="Helmet, AC, GPS..."
              value={featInput}
              onChange={(e) => setFeatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addFeature()}
            />
            <button className="btn btn-secondary" onClick={addFeature}>
              Add
            </button>
          </div>
          {features.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                marginTop: 8,
              }}
            >
              {features.map((f) => (
                <span key={f} className="badge badge-orange">
                  {f}{" "}
                  <X
                    size={10}
                    style={{ cursor: "pointer" }}
                    onClick={() => setFeatures((p) => p.filter((x) => x !== f))}
                  />
                </span>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 0",
            borderTop: "1px solid var(--gray-100)",
            marginBottom: 20,
          }}
        >
          <input
            type="checkbox"
            checked={form.insurance}
            onChange={(e) => set("insurance", e.target.checked)}
            id="ins"
            style={{ width: 16, height: 16 }}
          />
          <label
            htmlFor="ins"
            style={{
              fontSize: 14,
              color: "var(--gray-700)",
              cursor: "pointer",
            }}
          >
            This vehicle has valid insurance coverage
          </label>
        </div>

        <div className="security-banner" style={{ marginBottom: 20 }}>
          <Shield size={14} />
          Your vehicle will be visible only to verified members of your society.
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            className="btn btn-outline"
            style={{ flex: 1, justifyContent: "center" }}
            onClick={() => setPage("owner-dashboard")}
          >
            Cancel
          </button>
          <button
            className="btn btn-primary"
            style={{ flex: 2, justifyContent: "center" }}
            onClick={handleSubmit}
          >
            <Plus size={15} /> List Vehicle
          </button>
        </div>
      </div>
    </div>
  );
}

// ======================== MAIN APP ========================

export default function App() {
  const [users, setUsers] = useState(INIT_USERS);
  const [vehicles, setVehicles] = useState(INIT_VEHICLES);
  const [bookings, setBookings] = useState(INIT_BOOKINGS);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("landing");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [notif, setNotif] = useState(null);

  const showNotif = (msg, type = "success") => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3500);
  };

  const login = (email, password) => {
    const user = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (user) {
      setCurrentUser(user);
      setPage(user.role === "owner" ? "owner-dashboard" : "renter-dashboard");
      showNotif(`Welcome back, ${user.name.split(" ")[0]}!`);
      return true;
    }
    return false;
  };

  const register = (userData) => {
    const initials = userData.name
      .trim()
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const newUser = {
      ...userData,
      id: `u_${Date.now()}`,
      avatar: initials,
      verified: false,
      rating: 0,
      totalRentals: 0,
      earnings: 0,
    };
    setUsers((p) => [...p, newUser]);
    setCurrentUser(newUser);
    setPage(newUser.role === "owner" ? "owner-dashboard" : "renter-dashboard");
    showNotif(`Account created! Welcome, ${newUser.name.split(" ")[0]}!`);
  };

  const logout = () => {
    setCurrentUser(null);
    setPage("landing");
    showNotif("Signed out successfully.");
  };

  const addVehicle = (vehicleData) => {
    const newVehicle = {
      ...vehicleData,
      id: `v_${Date.now()}`,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerAvatar: currentUser.avatar,
      ownerRating: currentUser.rating || 0,
      rating: 0,
      totalRentals: 0,
      available: true,
    };
    setVehicles((p) => [...p, newVehicle]);
    setPage("owner-dashboard");
    showNotif("Vehicle listed successfully! 🎉");
  };

  const createBooking = (vehicleId, startTime, duration, unit) => {
    const vehicle = vehicles.find((v) => v.id === vehicleId);
    const cost =
      unit === "hours"
        ? vehicle.pricePerHour * duration
        : vehicle.pricePerDay * duration;
    const newBooking = {
      id: `b_${Date.now()}`,
      vehicleId,
      renterId: currentUser.id,
      ownerId: vehicle.ownerId,
      startTime,
      duration,
      unit,
      totalCost: cost,
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
      renterName: currentUser.name,
      renterAvatar: currentUser.avatar,
      vehicleName: `${vehicle.brand} ${vehicle.model}`,
    };
    setBookings((p) => [...p, newBooking]);
    showNotif("Booking request sent! Owner will confirm shortly.");
    setPage("renter-dashboard");
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings((p) =>
      p.map((b) => (b.id === bookingId ? { ...b, status } : b)),
    );
    showNotif(
      status === "confirmed"
        ? "Booking confirmed! Renter notified."
        : "Booking declined.",
    );
  };

  const toggleAvailability = (vehicleId) => {
    setVehicles((p) =>
      p.map((v) =>
        v.id === vehicleId ? { ...v, available: !v.available } : v,
      ),
    );
    showNotif("Availability updated.");
  };

  const renderPage = () => {
    if (page === "landing") return <LandingPage setPage={setPage} />;
    if (page === "auth")
      return (
        <AuthPage onLogin={login} onRegister={register} setPage={setPage} />
      );

    if (!currentUser) {
      setPage("landing");
      return null;
    }

    if (page === "renter-dashboard")
      return (
        <RenterDashboard
          user={currentUser}
          vehicles={vehicles}
          bookings={bookings}
          setPage={setPage}
          setSelectedVehicle={setSelectedVehicle}
        />
      );

    if (page === "vehicle-detail" && selectedVehicle)
      return (
        <VehicleDetail
          vehicle={selectedVehicle}
          user={currentUser}
          users={users}
          onBook={createBooking}
          setPage={setPage}
        />
      );

    if (page === "owner-dashboard")
      return (
        <OwnerDashboard
          user={currentUser}
          vehicles={vehicles}
          bookings={bookings}
          users={users}
          setPage={setPage}
          setSelectedVehicle={setSelectedVehicle}
          updateBookingStatus={updateBookingStatus}
          toggleAvailability={toggleAvailability}
          showNotif={showNotif}
        />
      );

    if (page === "add-vehicle")
      return <AddVehiclePage onAdd={addVehicle} setPage={setPage} />;

    return <LandingPage setPage={setPage} />;
  };

  return (
    <>
      <style>{CSS}</style>
      <div>
        <Navbar user={currentUser} onLogout={logout} setPage={setPage} />
        {renderPage()}
        <Notification notif={notif} />
      </div>
    </>
  );
}
