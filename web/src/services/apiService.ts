import axios from 'axios';
import { type Vehicle, type VehicleData, type VehicleFindByIDResponse, type VehicleListResponse } from '../interfaces/VehicleInterface';

const API_URL = process.env.REACT_APP_API_URL + "/api";

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to update token before each request
axiosInstance.interceptors.request.use(
  (config) => {
    const storedAuth = localStorage.getItem("auth");
    const authData = storedAuth ? JSON.parse(storedAuth) : null;
    const token = authData ? authData.token : '';

    // Check if config.headers is defined
    if (config.headers) {
      if (token) {
        config.headers['Authorization'] = token;
      } else {
        delete config.headers['Authorization'];
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);



// Vehicle CRUD functions
// Get all vehicles
export const getVehicles = async (params?: Record<string, any>): Promise<VehicleListResponse> => {
  try {
    const response = await axiosInstance.get<VehicleListResponse>('/vehicles', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    throw error;
  }
};

// Get a specific vehicle by ID
export const getVehicleById = async (id: number): Promise<VehicleFindByIDResponse> => {
  try {
    const response = await axiosInstance.get<VehicleFindByIDResponse>(`/vehicles/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching vehicle with id ${id}:`, error);
    throw error;
  }
};

// Create a new vehicle
export const createVehicle = async (vehicle: Vehicle): Promise<VehicleFindByIDResponse> => {
  try {
    const response = await axiosInstance.post<VehicleFindByIDResponse>('/vehicles', vehicle);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.message || 'Unknown error';
    console.error('Error creating vehicle:', errorMessage);
    throw new Error(errorMessage);
  }
};

// Update an existing vehicle by ID
export const updateVehicle = async (id: number, vehicleDetails: Partial<VehicleData>): Promise<VehicleFindByIDResponse> => {
  try {
    const response = await axiosInstance.put<VehicleFindByIDResponse>(`/vehicles/${id}`, vehicleDetails);
    return response.data;
  } catch (error) {
    console.error(`Error updating vehicle with id ${id}:`, error);
    throw error;
  }
};

// Delete a vehicle by ID
export const deleteVehicle = async (id: number): Promise<void> => {
  try {
    await axiosInstance.delete(`/vehicles/${id}`);
  } catch (error) {
    console.error(`Error deleting vehicle with id ${id}:`, error);
    throw error;
  }
};
