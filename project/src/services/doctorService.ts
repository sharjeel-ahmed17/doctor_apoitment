import { Doctor, TimeSlot } from '../types';
import { addDays, format, setHours, setMinutes } from 'date-fns';

// Generate mock time slots for the next 30 days
const generateTimeSlots = (doctorId: string): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  
  for (let i = 1; i <= 30; i++) {
    const date = addDays(new Date(), i);
    const dateStr = format(date, 'yyyy-MM-dd');
    
    // Generate morning slots (9 AM - 12 PM)
    for (let hour = 9; hour < 12; hour++) {
      const startTime = `${hour.toString().padStart(2, '0')}:00`;
      const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
      
      slots.push({
        id: `${doctorId}-${dateStr}-${hour}`,
        doctorId,
        date: dateStr,
        startTime,
        endTime,
        isAvailable: Math.random() > 0.3, // 70% availability
      });
    }
    
    // Generate afternoon slots (2 PM - 6 PM)
    for (let hour = 14; hour < 18; hour++) {
      const startTime = `${hour.toString().padStart(2, '0')}:00`;
      const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
      
      slots.push({
        id: `${doctorId}-${dateStr}-${hour}`,
        doctorId,
        date: dateStr,
        startTime,
        endTime,
        isAvailable: Math.random() > 0.3, // 70% availability
      });
    }
  }
  
  return slots;
};

const mockDoctors: Doctor[] = [
  {
    id: 'doc1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    role: 'doctor',
    phone: '+1-555-0101',
    specialty: 'Cardiology',
    experience: 15,
    rating: 4.8,
    reviewCount: 127,
    education: 'MD from Harvard Medical School',
    about: 'Dr. Johnson is a leading cardiologist with over 15 years of experience in treating heart conditions. She specializes in preventive cardiology and advanced cardiac procedures.',
    consultationFee: 200,
    availability: [],
    profileImage: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'doc2',
    name: 'Dr. Michael Chen',
    email: 'michael.chen@hospital.com',
    role: 'doctor',
    phone: '+1-555-0102',
    specialty: 'Dermatology',
    experience: 12,
    rating: 4.9,
    reviewCount: 89,
    education: 'MD from Stanford University',
    about: 'Dr. Chen is a board-certified dermatologist specializing in medical and cosmetic dermatology. He has extensive experience in treating skin conditions and advanced aesthetic procedures.',
    consultationFee: 180,
    availability: [],
    profileImage: 'https://images.pexels.com/photos/6129967/pexels-photo-6129967.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'doc3',
    name: 'Dr. Emily Rodriguez',
    email: 'emily.rodriguez@hospital.com',
    role: 'doctor',
    phone: '+1-555-0103',
    specialty: 'Pediatrics',
    experience: 10,
    rating: 4.7,
    reviewCount: 203,
    education: 'MD from Johns Hopkins University',
    about: 'Dr. Rodriguez is a compassionate pediatrician dedicated to providing comprehensive healthcare for children from birth to adolescence. She has a special interest in developmental pediatrics.',
    consultationFee: 160,
    availability: [],
    profileImage: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'doc4',
    name: 'Dr. Robert Williams',
    email: 'robert.williams@hospital.com',
    role: 'doctor',
    phone: '+1-555-0104',
    specialty: 'Orthopedics',
    experience: 20,
    rating: 4.6,
    reviewCount: 156,
    education: 'MD from Mayo Clinic',
    about: 'Dr. Williams is an experienced orthopedic surgeon specializing in sports medicine and joint replacement. He has performed over 2000 successful surgeries.',
    consultationFee: 250,
    availability: [],
    profileImage: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-01T00:00:00Z',
  },
];

// Generate availability for all doctors
mockDoctors.forEach(doctor => {
  doctor.availability = generateTimeSlots(doctor.id);
});

export const doctorService = {
  async getAllDoctors(): Promise<Doctor[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockDoctors;
  },

  async getDoctorById(id: string): Promise<Doctor | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockDoctors.find(doctor => doctor.id === id) || null;
  },

  async getDoctorsBySpecialty(specialty: string): Promise<Doctor[]> {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockDoctors.filter(doctor => doctor.specialty === specialty);
  },

  async getDoctorAvailability(doctorId: string, date: string): Promise<TimeSlot[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const doctor = mockDoctors.find(d => d.id === doctorId);
    if (!doctor) return [];
    
    return doctor.availability.filter(slot => slot.date === date);
  },
};