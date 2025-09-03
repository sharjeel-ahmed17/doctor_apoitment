import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, DollarSign, Calendar, MapPin, Award, GraduationCap } from 'lucide-react';
import { Doctor, TimeSlot } from '../../types';
import { doctorService } from '../../services/doctorService';
import Card from '../UI/Card';
import Button from '../UI/Button';
import AppointmentBooking from '../Appointments/AppointmentBooking';

const DoctorProfile: React.FC = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDoctor = async () => {
      if (!doctorId) return;
      
      try {
        const doctorData = await doctorService.getDoctorById(doctorId);
        setDoctor(doctorData);
      } catch (error) {
        console.error('Error loading doctor:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDoctor();
  }, [doctorId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Doctor Not Found</h1>
          <p className="text-gray-600 mb-4">The doctor you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/doctors')}>Back to Doctors</Button>
        </Card>
      </div>
    );
  }

  if (showBooking) {
    return (
      <AppointmentBooking 
        doctor={doctor} 
        onBack={() => setShowBooking(false)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="outline" 
          onClick={() => navigate('/doctors')}
          className="mb-6"
        >
          ← Back to Doctors
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Information */}
          <div className="lg:col-span-2">
            <Card>
              <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
                <img
                  src={doctor.profileImage}
                  alt={doctor.name}
                  className="w-32 h-32 rounded-lg object-cover mx-auto sm:mx-0"
                />
                <div className="flex-1 text-center sm:text-left">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
                  <p className="text-xl text-blue-600 font-semibold mb-3">{doctor.specialty}</p>
                  
                  <div className="flex items-center justify-center sm:justify-start space-x-1 mb-4">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="text-lg font-semibold text-gray-700">{doctor.rating}</span>
                    <span className="text-gray-500">({doctor.reviewCount} reviews)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center justify-center sm:justify-start text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{doctor.experience} years experience</span>
                    </div>
                    <div className="flex items-center justify-center sm:justify-start text-gray-600">
                      <DollarSign className="h-4 w-4 mr-2" />
                      <span>${doctor.consultationFee} consultation</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* About Section */}
            <Card className="mt-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About Dr. {doctor.name.split(' ').pop()}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{doctor.about}</p>
              
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <GraduationCap className="h-5 w-5 mr-2" />
                  Education & Credentials
                </h3>
                <p className="text-gray-600">{doctor.education}</p>
              </div>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div>
            <Card className="sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Book Appointment</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Consultation Fee:</span>
                  <span className="font-semibold text-gray-900">${doctor.consultationFee}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Next Available:</span>
                  <span className="text-green-600 font-medium">Today, 2:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Response Time:</span>
                  <span className="text-gray-900">Within 1 hour</span>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={() => setShowBooking(true)}
                className="w-full"
                icon={Calendar}
              >
                Book Appointment
              </Button>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  Free cancellation up to 2 hours before appointment
                </p>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Patients</span>
                  <span className="font-semibold text-gray-900">1,200+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Success Rate</span>
                  <span className="font-semibold text-green-600">98.5%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Response Rate</span>
                  <span className="font-semibold text-blue-600">99.2%</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;