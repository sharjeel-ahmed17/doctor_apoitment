import React, { useState, useEffect } from 'react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { Calendar, Clock, ArrowLeft, CheckCircle } from 'lucide-react';
import { Doctor, TimeSlot } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { doctorService } from '../../services/doctorService';
import Card from '../UI/Card';
import Button from '../UI/Button';
import Input from '../UI/Input';

interface AppointmentBookingProps {
  doctor: Doctor;
  onBack: () => void;
}

const AppointmentBooking: React.FC<AppointmentBookingProps> = ({
  doctor,
  onBack,
}) => {
  const { user } = useAuth();
  const { bookAppointment } = useApp();
  const [selectedDate, setSelectedDate] = useState<Date>(addDays(new Date(), 1));
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [reason, setReason] = useState('');
  const [step, setStep] = useState<'date' | 'time' | 'details' | 'confirmation'>('date');
  const [isLoading, setIsLoading] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  // Generate next 14 days for date selection
  const generateDateOptions = () => {
    const dates = [];
    for (let i = 1; i <= 14; i++) {
      dates.push(addDays(new Date(), i));
    }
    return dates;
  };

  useEffect(() => {
    const loadAvailableSlots = async () => {
      if (step === 'time') {
        setIsLoading(true);
        try {
          const slots = await doctorService.getDoctorAvailability(
            doctor.id,
            format(selectedDate, 'yyyy-MM-dd')
          );
          setAvailableSlots(slots.filter(slot => slot.isAvailable));
        } catch (error) {
          console.error('Error loading slots:', error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    loadAvailableSlots();
  }, [step, selectedDate, doctor.id]);

  const handleBookAppointment = async () => {
    if (!user || !selectedSlot || !reason) return;

    setIsLoading(true);
    try {
      const success = await bookAppointment({
        patientId: user.id,
        doctorId: doctor.id,
        date: selectedSlot.date,
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
        status: 'scheduled',
        reason: reason.trim(),
      });

      if (success) {
        setIsBooked(true);
        setStep('confirmation');
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 'date':
        return (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Select Date
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {generateDateOptions().map((date) => (
                <button
                  key={date.toISOString()}
                  onClick={() => {
                    setSelectedDate(date);
                    setStep('time');
                  }}
                  className={`p-3 rounded-lg border-2 text-center transition-all duration-200 ${
                    isSameDay(date, selectedDate)
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  <div className="text-sm font-medium">{format(date, 'EEE')}</div>
                  <div className="text-lg font-bold">{format(date, 'd')}</div>
                  <div className="text-xs text-gray-500">{format(date, 'MMM')}</div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'time':
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Available Times
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setStep('date')}
              >
                Change Date
              </Button>
            </div>
            
            <p className="text-gray-600 mb-4">
              {format(selectedDate, 'EEEE, MMMM d, yyyy')}
            </p>

            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : availableSlots.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {availableSlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => {
                      setSelectedSlot(slot);
                      setStep('details');
                    }}
                    className={`p-3 rounded-lg border-2 text-center transition-all duration-200 ${
                      selectedSlot?.id === slot.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    <div className="font-medium">{slot.startTime}</div>
                    <div className="text-xs text-gray-500">Available</div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No available slots for this date</p>
                <Button
                  variant="outline"
                  onClick={() => setStep('date')}
                >
                  Try Another Date
                </Button>
              </div>
            )}
          </div>
        );

      case 'details':
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Appointment Details</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setStep('time')}
              >
                Change Time
              </Button>
            </div>

            {/* Appointment Summary */}
            <Card className="mb-6 bg-blue-50 border-blue-200">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Doctor:</span>
                  <span className="font-medium">{doctor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{format(selectedDate, 'EEEE, MMMM d, yyyy')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{selectedSlot?.startTime} - {selectedSlot?.endTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fee:</span>
                  <span className="font-medium">${doctor.consultationFee}</span>
                </div>
              </div>
            </Card>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Visit <span className="text-red-500">*</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Please describe the reason for your visit..."
                rows={4}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="flex space-x-4">
              <Button
                variant="outline"
                onClick={() => setStep('time')}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={handleBookAppointment}
                loading={isLoading}
                disabled={!reason.trim()}
                className="flex-1"
              >
                Book Appointment
              </Button>
            </div>
          </div>
        );

      case 'confirmation':
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-4">Appointment Booked Successfully!</h3>
            <p className="text-gray-600 mb-6">
              Your appointment with {doctor.name} has been confirmed.
            </p>

            {/* Booking Details */}
            <Card className="mb-6 bg-green-50 border-green-200">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{format(selectedDate, 'EEEE, MMMM d, yyyy')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{selectedSlot?.startTime} - {selectedSlot?.endTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Doctor:</span>
                  <span className="font-medium">{doctor.name}</span>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              <Button
                variant="primary"
                onClick={() => onBack()}
                className="w-full"
              >
                Back to Doctor Profile
              </Button>
              <Button
                variant="outline"
                onClick={() => window.location.href = '/appointments'}
                className="w-full"
              >
                View My Appointments
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="mb-6"
          icon={ArrowLeft}
        >
          Back to Profile
        </Button>

        <Card>
          <div className="mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={doctor.profileImage}
                alt={doctor.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{doctor.name}</h2>
                <p className="text-blue-600">{doctor.specialty}</p>
              </div>
            </div>
          </div>

          {renderStepContent()}
        </Card>
      </div>
    </div>
  );
};

export default AppointmentBooking;