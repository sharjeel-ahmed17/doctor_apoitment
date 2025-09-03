import React from 'react';
import { format, parseISO } from 'date-fns';
import { Calendar, Clock, User, FileText, MoreVertical, X } from 'lucide-react';
import { Appointment, Doctor } from '../../types';
import Card from '../UI/Card';
import Button from '../UI/Button';

interface AppointmentCardProps {
  appointment: Appointment;
  doctor?: Doctor;
  onCancel?: (appointmentId: string) => void;
  onReschedule?: (appointmentId: string) => void;
  showPatientInfo?: boolean;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  doctor,
  onCancel,
  onReschedule,
  showPatientInfo = false,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const canCancel = appointment.status === 'scheduled' || appointment.status === 'pending';
  const canReschedule = appointment.status === 'scheduled';

  return (
    <Card hover>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {doctor?.profileImage && (
            <img
              src={doctor.profileImage}
              alt={doctor.name}
              className="w-12 h-12 rounded-full object-cover"
            />
          )}
          <div>
            <h3 className="font-semibold text-gray-900">
              {doctor ? `Dr. ${doctor.name}` : 'Doctor Information'}
            </h3>
            <p className="text-sm text-blue-600">{doctor?.specialty || 'Medical Consultation'}</p>
          </div>
        </div>
        
        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2" />
          <span>{format(parseISO(appointment.date), 'EEEE, MMMM d, yyyy')}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="h-4 w-4 mr-2" />
          <span>{appointment.startTime} - {appointment.endTime}</span>
        </div>
      </div>

      {appointment.reason && (
        <div className="mb-4">
          <div className="flex items-start text-sm text-gray-600">
            <FileText className="h-4 w-4 mr-2 mt-0.5" />
            <div>
              <span className="font-medium">Reason: </span>
              <span>{appointment.reason}</span>
            </div>
          </div>
        </div>
      )}

      {appointment.notes && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Notes: </span>
            {appointment.notes}
          </p>
        </div>
      )}

      {(canCancel || canReschedule) && (
        <div className="flex space-x-3 pt-4 border-t">
          {canReschedule && onReschedule && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onReschedule(appointment.id)}
              className="flex-1"
            >
              Reschedule
            </Button>
          )}
          {canCancel && onCancel && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => onCancel(appointment.id)}
              icon={X}
              className="flex-1"
            >
              Cancel
            </Button>
          )}
        </div>
      )}
    </Card>
  );
};

export default AppointmentCard;