import { Appointment } from '../types';

// Mock appointments database
let mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '2',
    doctorId: 'doc1',
    date: '2024-12-20',
    startTime: '10:00',
    endTime: '11:00',
    status: 'scheduled',
    reason: 'Regular checkup',
    createdAt: '2024-12-15T00:00:00Z',
  },
  {
    id: '2',
    patientId: '2',
    doctorId: 'doc2',
    date: '2024-12-22',
    startTime: '14:00',
    endTime: '15:00',
    status: 'scheduled',
    reason: 'Skin consultation',
    createdAt: '2024-12-15T00:00:00Z',
  },
];

export const appointmentService = {
  async getUserAppointments(userId?: string): Promise<Appointment[]> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    if (!userId) {
      // If no userId provided, return all appointments (for admin view)
      return mockAppointments;
    }
    
    return mockAppointments.filter(apt => apt.patientId === userId || apt.doctorId === userId);
  },

  async bookAppointment(appointmentData: Omit<Appointment, 'id' | 'createdAt'>): Promise<Appointment | null> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newAppointment: Appointment = {
      ...appointmentData,
      id: (mockAppointments.length + 1).toString(),
      createdAt: new Date().toISOString(),
    };
    
    mockAppointments.push(newAppointment);
    return newAppointment;
  },

  async cancelAppointment(appointmentId: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockAppointments.findIndex(apt => apt.id === appointmentId);
    if (index !== -1) {
      mockAppointments[index].status = 'cancelled';
      return true;
    }
    return false;
  },

  async getAppointmentsByDoctor(doctorId: string): Promise<Appointment[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockAppointments.filter(apt => apt.doctorId === doctorId);
  },
};