import React, { useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import AppointmentCard from '../components/Appointments/AppointmentCard';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const AppointmentsPage: React.FC = () => {
  const { user } = useAuth();
  const { appointments, doctors, cancelAppointment } = useApp();
  const [filter, setFilter] = useState<'all' | 'scheduled' | 'completed' | 'cancelled'>('all');
  
  if (!user) return [];
  const userAppointments = appointments.filter(apt => 
    user?.role === 'patient' ? apt.patientId === user.id : apt.doctorId === user.id
  );

  const filteredAppointments = filter === 'all' 
    ? userAppointments 
    : userAppointments.filter(apt => apt.status === filter);

  const getDoctorForAppointment = (appointmentId: string) => {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    return appointment ? doctors.find(doc => doc.id === appointment.doctorId) : undefined;
  };

  const handleCancelAppointment = async (appointmentId: string) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      await cancelAppointment(appointmentId);
    }
  };

  const handleRescheduleAppointment = (appointmentId: string) => {
    // Navigate to reschedule page (would be implemented)
    console.log('Reschedule appointment:', appointmentId);
  };

  const getFilterCounts = () => {
    return {
      all: userAppointments.length,
      scheduled: userAppointments.filter(apt => apt.status === 'scheduled').length,
      completed: userAppointments.filter(apt => apt.status === 'completed').length,
      cancelled: userAppointments.filter(apt => apt.status === 'cancelled').length,
    };
  };

  const filterCounts = getFilterCounts();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Appointments</h1>
            <p className="text-gray-600">
              {user?.role === 'patient' ? 'Manage your upcoming and past appointments' : 'View your patient appointments'}
            </p>
          </div>
          {user?.role === 'patient' && (
            <Button variant="primary" icon={Plus} onClick={() => window.location.href = '/doctors'}>
              Book New Appointment
            </Button>
          )}
        </div>

        {/* Filter Tabs */}
        <Card className="mb-8">
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All', count: filterCounts.all },
              { key: 'scheduled', label: 'Scheduled', count: filterCounts.scheduled },
              { key: 'completed', label: 'Completed', count: filterCounts.completed },
              { key: 'cancelled', label: 'Cancelled', count: filterCounts.cancelled },
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  filter === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>
        </Card>

        {/* Appointments List */}
        {filteredAppointments.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredAppointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                doctor={getDoctorForAppointment(appointment.id)}
                onCancel={user?.role === 'patient' ? handleCancelAppointment : undefined}
                onReschedule={user?.role === 'patient' ? handleRescheduleAppointment : undefined}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {filter === 'all' ? 'No appointments found' : `No ${filter} appointments`}
            </h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all' && user?.role === 'patient' 
                ? "You haven't booked any appointments yet."
                : `You have no ${filter} appointments.`
              }
            </p>
            {filter === 'all' && user?.role === 'patient' && (
              <Button variant="primary" onClick={() => window.location.href = '/doctors'}>
                Find a Doctor
              </Button>
            )}
            {filter !== 'all' && (
              <Button variant="outline" onClick={() => setFilter('all')}>
                View All Appointments
              </Button>
            )}
          </Card>
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage;