import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Clock, TrendingUp, Plus, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import AppointmentCard from '../components/Appointments/AppointmentCard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { appointments, doctors } = useApp();

  if (!user) return [];

  const userAppointments = appointments.filter(apt => 
    user?.role === 'patient' ? apt.patientId === user.id : apt.doctorId === user.id
  );

  const upcomingAppointments = userAppointments
    .filter(apt => apt.status === 'scheduled')
    .slice(0, 3);

  const getDoctorForAppointment = (appointmentId: string) => {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    return appointment ? doctors.find(doc => doc.id === appointment.doctorId) : undefined;
  };

  const getQuickStats = () => {
    if (user?.role === 'patient') {
      return [
        { icon: Calendar, label: 'Upcoming Appointments', value: upcomingAppointments.length.toString() },
        { icon: Users, label: 'Doctors Consulted', value: new Set(userAppointments.map(apt => apt.doctorId)).size.toString() },
        { icon: Clock, label: 'Total Appointments', value: userAppointments.length.toString() },
      ];
    } else if (user?.role === 'doctor') {
      return [
        { icon: Calendar, label: 'Today\'s Appointments', value: '8' },
        { icon: Users, label: 'Total Patients', value: '127' },
        { icon: TrendingUp, label: 'This Month', value: '45' },
      ];
    }
    return [];
  };

  const quickStats = getQuickStats();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}
          </h1>
          <p className="text-gray-600">
            {user?.role === 'patient' 
              ? 'Here\'s an overview of your healthcare activities'
              : user?.role === 'doctor'
                ? 'Manage your practice and patient appointments'
                : 'Manage your healthcare platform'
            }
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <Card key={index}>
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <stat.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Quick Actions */}
            <Card className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user?.role === 'patient' && (
                  <>
                    <Link to="/doctors">
                      <Button variant="primary" className="w-full" icon={Plus}>
                        Book New Appointment
                      </Button>
                    </Link>
                    <Link to="/appointments">
                      <Button variant="outline" className="w-full" icon={Calendar}>
                        View All Appointments
                      </Button>
                    </Link>
                  </>
                )}
                {user?.role === 'doctor' && (
                  <>
                    <Button variant="primary" className="w-full" icon={Calendar}>
                      View Today's Schedule
                    </Button>
                    <Button variant="outline" className="w-full" icon={Users}>
                      Patient Records
                    </Button>
                  </>
                )}
                {user?.role === 'admin' && (
                  <>
                    <Link to="/admin">
                      <Button variant="primary" className="w-full" icon={TrendingUp}>
                        Admin Panel
                      </Button>
                    </Link>
                    <Button variant="outline" className="w-full" icon={Users}>
                      User Management
                    </Button>
                  </>
                )}
              </div>
            </Card>

            {/* Upcoming Appointments */}
            {upcomingAppointments.length > 0 && (
              <Card>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    {user?.role === 'patient' ? 'Upcoming Appointments' : 'Today\'s Appointments'}
                  </h2>
                  <Link to="/appointments">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      doctor={getDoctorForAppointment(appointment.id)}
                    />
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div>
            {/* Notifications */}
            <Card className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Notifications
                </h3>
                <span className="text-xs text-gray-500">Mark all as read</span>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm font-medium text-gray-900">Appointment Reminder</p>
                  <p className="text-xs text-gray-600">You have an appointment tomorrow at 10:00 AM</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <p className="text-sm font-medium text-gray-900">Booking Confirmed</p>
                  <p className="text-xs text-gray-600">Your appointment with Dr. Johnson is confirmed</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                  <p className="text-sm font-medium text-gray-900">Profile Update</p>
                  <p className="text-xs text-gray-600">Please update your emergency contact information</p>
                </div>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Appointment booked</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Profile updated</p>
                    <p className="text-xs text-gray-500">1 day ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Bell className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Reminder sent</p>
                    <p className="text-xs text-gray-500">2 days ago</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;