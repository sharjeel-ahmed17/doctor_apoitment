import { User, RegisterData } from '../types';

// Mock user database
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    role: 'doctor',
    phone: '+1-555-0101',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'John Smith',
    email: 'john.smith@email.com',
    role: 'patient',
    phone: '+1-555-0102',
    dateOfBirth: '1990-05-15',
    createdAt: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@healthsystem.com',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
];

export const authService = {
  async login(email: string, password: string): Promise<User | null> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      // In a real app, you'd verify the password hash
      return user;
    }
    return null;
  },

  async register(userData: RegisterData): Promise<User | null> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      name: userData.name,
      email: userData.email,
      role: userData.role,
      phone: userData.phone,
      dateOfBirth: userData.dateOfBirth,
      createdAt: new Date().toISOString(),
    };

    mockUsers.push(newUser);
    return newUser;
  },

  async getCurrentUser(): Promise<User | null> {
    // In a real app, this would verify the JWT token
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  },
};