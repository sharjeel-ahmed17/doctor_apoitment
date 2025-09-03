import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { Doctor } from '../types';
import { useApp } from '../context/AppContext';
import DoctorCard from '../components/Doctors/DoctorCard';
// import Input from '../components/UI/Input';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
const DoctorsPage: React.FC = () => {
  const { doctors, searchDoctors } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const navigate = useNavigate();

  const specialties = [
    'All Specialties',
    'Cardiology',
    'Dermatology',
    'Pediatrics',
    'Orthopedics',
    'Neurology',
    'Psychiatry',
    'Gynecology',
    'Internal Medicine',
  ];

  useEffect(() => {
    const filtered = searchDoctors(searchQuery, selectedSpecialty === 'All Specialties' ? '' : selectedSpecialty);
    setFilteredDoctors(filtered);
  }, [searchQuery, selectedSpecialty, doctors, searchDoctors]);

  const handleViewProfile = (doctorId: string) => {
    navigate(`/doctors/${doctorId}`);
  };

  const handleBookAppointment = (doctorId: string) => {
    navigate(`/doctors/${doctorId}/book`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Find Your Doctor</h1>
          <p className="text-xl text-gray-600">Browse our network of qualified healthcare professionals</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by doctor name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="lg:w-64">
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {specialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Results */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            {filteredDoctors.length} {filteredDoctors.length === 1 ? 'doctor' : 'doctors'} found
          </h2>
          <div className="hidden sm:flex items-center space-x-4 text-sm text-gray-600">
            <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>

        {/* Doctor Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onViewProfile={handleViewProfile}
                onBookAppointment={handleBookAppointment}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or browse all available doctors.
            </p>
            <Button
              variant="primary"
              onClick={() => {
                setSearchQuery('');
                setSelectedSpecialty('All Specialties');
              }}
            >
              Clear Filters
            </Button>
          </Card>
        )}

        {/* Popular Specialties */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Specialties</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {specialties.slice(1, 9).map((specialty) => (
              <button
                key={specialty}
                onClick={() => setSelectedSpecialty(specialty)}
                className="p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200 text-center"
              >
                <div className="text-sm font-medium text-gray-900">{specialty}</div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DoctorsPage;