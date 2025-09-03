import React from 'react';
import { Star, MapPin, Clock, DollarSign } from 'lucide-react';
import { Doctor } from '../../types';
import Card from '../UI/Card';
import Button from '../UI/Button';

interface DoctorCardProps {
  doctor: Doctor;
  onViewProfile: (doctorId: string) => void;
  onBookAppointment: (doctorId: string) => void;
}

const DoctorCard: React.FC<DoctorCardProps> = ({
  doctor,
  onViewProfile,
  onBookAppointment,
}) => {
  return (
    <Card hover className="h-full">
      <div className="flex flex-col h-full">
        {/* Doctor Image and Basic Info */}
        <div className="flex items-start space-x-4 mb-4">
          <img
            src={doctor.profileImage || 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400'}
            alt={doctor.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{doctor.name}</h3>
            <p className="text-blue-600 font-medium mb-2">{doctor.specialty}</p>
            <div className="flex items-center space-x-1 mb-2">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">{doctor.rating}</span>
              <span className="text-sm text-gray-500">({doctor.reviewCount} reviews)</span>
            </div>
          </div>
        </div>

        {/* Doctor Details */}
        <div className="space-y-2 mb-4 flex-1">
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2" />
            <span>{doctor.experience} years experience</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2" />
            <span>${doctor.consultationFee} consultation fee</span>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2">{doctor.about}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-4 border-t">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewProfile(doctor.id)}
            className="flex-1"
          >
            View Profile
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onBookAppointment(doctor.id)}
            className="flex-1"
          >
            Book Appointment
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default DoctorCard;