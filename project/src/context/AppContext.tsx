import React, { createContext, useContext, useState, useEffect } from 'react';
import { Doctor, Appointment } from '../types';
import { doctorService } from '../services/doctorService';
import { appointmentService } from '../services/appointmentService';

interface AppContextType {
  doctors: Doctor[];
  appointments: Appointment[];
  isLoading: boolean;
  searchDoctors: (query: string, specialty?: string) => Doctor[];
  bookAppointment: (appointmentData: Omit<Appointment, 'id' | 'createdAt'>) => Promise<boolean>;
  cancelAppointment: (appointmentId: string) => Promise<boolean>;
  refreshAppointments: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [doctorsData, appointmentsData] = await Promise.all([
          doctorService.getAllDoctors(),
          appointmentService.getUserAppointments(),
        ]);
        setDoctors(doctorsData);
        setAppointments(appointmentsData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const searchDoctors = (query: string, specialty?: string): Doctor[] => {
    return doctors.filter(doctor => {
      const matchesQuery = doctor.name.toLowerCase().includes(query.toLowerCase()) ||
                          doctor.specialty.toLowerCase().includes(query.toLowerCase());
      const matchesSpecialty = !specialty || doctor.specialty === specialty;
      return matchesQuery && matchesSpecialty;
    });
  };

  const bookAppointment = async (appointmentData: Omit<Appointment, 'id' | 'createdAt'>): Promise<boolean> => {
    try {
      const newAppointment = await appointmentService.bookAppointment(appointmentData);
      if (newAppointment) {
        setAppointments(prev => [...prev, newAppointment]);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error booking appointment:', error);
      return false;
    }
  };

  const cancelAppointment = async (appointmentId: string): Promise<boolean> => {
    try {
      const success = await appointmentService.cancelAppointment(appointmentId);
      if (success) {
        setAppointments(prev => 
          prev.map(apt => 
            apt.id === appointmentId 
              ? { ...apt, status: 'cancelled' as const }
              : apt
          )
        );
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      return false;
    }
  };

  const refreshAppointments = async () => {
    try {
      const appointmentsData = await appointmentService.getUserAppointments();
      setAppointments(appointmentsData);
    } catch (error) {
      console.error('Error refreshing appointments:', error);
    }
  };

  const value: AppContextType = {
    doctors,
    appointments,
    isLoading,
    searchDoctors,
    bookAppointment,
    cancelAppointment,
    refreshAppointments,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};