// Mock API for CarePoint - simulates network calls with configurable delays

import ambulanceProfile from '../mocks/ambulanceProfile.json';
import cebAccounts from '../mocks/cebAccounts.json';
import nwsdbAccounts from '../mocks/nwsdbAccounts.json';
import railTrains from '../mocks/railTrains.json';
import busRoutes from '../mocks/busRoutes.json';
import otpData from '../mocks/otp.json';

// Configurable delay for testing
const API_DELAY = 1000; // 1 second

const delay = (ms: number = API_DELAY) => new Promise(resolve => setTimeout(resolve, ms));

export interface AmbulanceResponse {
  status: 'called';
  etaMinutes: number;
  dispatcher: string;
  location: { lat: number; lng: number };
}

export interface OTPResponse {
  status: 'ok';
  code: string;
}

export interface Booking {
  id: string;
  type: 'rail' | 'bus';
  date: string;
  details: any;
  transactionId: string;
}

// Ambulance API
export async function callAmbulance(profile: any, location: { lat: number; lng: number }): Promise<AmbulanceResponse> {
  await delay();
  
  const etaMinutes = Math.floor(Math.random() * 13) + 8; // 8-20 minutes
  const dispatchers = [
    'Kolonnawa Station',
    'Colombo General Hospital',
    'National Hospital',
    'Base Hospital Colombo'
  ];
  
  return {
    status: 'called',
    etaMinutes,
    dispatcher: dispatchers[Math.floor(Math.random() * dispatchers.length)],
    location
  };
}

// Utility Bills API
export async function getCebAccounts(): Promise<typeof cebAccounts> {
  await delay(500);
  return cebAccounts;
}

export async function getNwsdbAccounts(): Promise<typeof nwsdbAccounts> {
  await delay(500);
  return nwsdbAccounts;
}

export async function getCebBillDetails(accountId: string) {
  await delay();
  const account = cebAccounts.find(acc => acc.id === accountId);
  return account;
}

export async function getNwsdbBillDetails(accountId: string) {
  await delay();
  const account = nwsdbAccounts.find(acc => acc.id === accountId);
  return account;
}

// OTP API
export async function sendOtp(phone: string): Promise<OTPResponse> {
  await delay();
  return {
    status: 'ok',
    code: otpData.code
  };
}

export async function validateOtp(phone: string, code: string): Promise<boolean> {
  await delay(500);
  return code === otpData.code;
}

// Transport API
export async function searchTrains(from: string, to: string, date: string) {
  await delay();
  return railTrains.filter(train => 
    train.from.toLowerCase().includes(from.toLowerCase()) &&
    train.to.toLowerCase().includes(to.toLowerCase())
  );
}

export async function searchBuses(from: string, to: string, date: string) {
  await delay();
  return busRoutes.filter(bus => 
    bus.route.toLowerCase().includes(from.toLowerCase()) &&
    bus.route.toLowerCase().includes(to.toLowerCase())
  );
}

// Booking API
export async function createBooking(type: 'rail' | 'bus', payload: any): Promise<Booking> {
  await delay();
  
  const booking: Booking = {
    id: `${type}-${Date.now()}`,
    type,
    date: new Date().toISOString(),
    details: payload,
    transactionId: `TXN${Math.random().toString(36).substr(2, 9).toUpperCase()}`
  };
  
  // In a real app, this would save to a database
  // For now, we'll store in localStorage
  const existingBookings = JSON.parse(localStorage.getItem('carePointBookings') || '[]');
  existingBookings.push(booking);
  localStorage.setItem('carePointBookings', JSON.stringify(existingBookings));
  
  return booking;
}

export async function getBookings(): Promise<Booking[]> {
  await delay(300);
  return JSON.parse(localStorage.getItem('carePointBookings') || '[]');
}

// Payment simulation
export async function processPayment(amount: number, otp: string): Promise<{ success: boolean; transactionId?: string }> {
  await delay(2000); // Longer delay for payment processing
  
  if (otp !== otpData.code) {
    return { success: false };
  }
  
  // 90% success rate simulation
  const success = Math.random() < 0.9;
  
  return {
    success,
    transactionId: success ? `PAY${Math.random().toString(36).substr(2, 9).toUpperCase()}` : undefined
  };
}

// Profile API
export async function getProfile() {
  await delay(300);
  const savedProfile = localStorage.getItem('carePointProfile');
  return savedProfile ? JSON.parse(savedProfile) : ambulanceProfile;
}

export async function updateProfile(profile: any) {
  await delay(500);
  localStorage.setItem('carePointProfile', JSON.stringify(profile));
  return profile;
}