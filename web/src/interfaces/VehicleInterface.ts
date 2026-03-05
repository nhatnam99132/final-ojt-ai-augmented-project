import { type ErrorResponse } from '../interfaces/ResponseInterface';

// Define types for Vehicle
export interface Vehicle {
    id?: number;
    vin: string;
    wmi: string;
    vds: string;
    vis: string;
    manufacturer: string;
    brand: string;
    model: string;
    engine: string;
    year: number;
    trim: string;
    mileage: number;
    urlLink: string;
  }

export interface VehicleDetailTableProps {
  vehicle: VehicleData | null;
}

export interface VehicleCarouselProps {
  vehicles: VehicleData[];
}


export  interface VehicleQuery {
    page: number;
    size: number | null;
    search: string;
  }
  
export interface VehicleData {
    id: number;
    vin: string;
    wmi: string;
    vds: string;
    vis: string;
    manufacturer: string;
    brand: string;
    model: string;
    engine: string;
    year: number;
    trim: string;
    mileage: number;
    urlLink: string | undefined;
  }
  
   
export interface VehicleResponse {
      data: VehicleData[];
      error: ErrorResponse | null;
}

  
export interface VehicleFindByIDResponse {
      data: VehicleData;
      error: ErrorResponse | null;
  }
  
export interface VehicleListResponse extends VehicleResponse {
      totalItems?: number;
      totalPages?: number;
  }

export type VehicleErrors = {
    [K in keyof Vehicle]?: string;
}

export type VehicleFieldUpdate = {
    field: keyof Vehicle;
    value: string | number; // Union type to cover all possible types of Vehicle fields
};

export interface CreateVehicleModalProps {
    show: boolean;
    handleClose: () => void;
    handleCreate: (vehicleData: Vehicle) => void;
}

export interface UpdateVehicleModalProps {
  show: boolean;
  handleClose: () => void;
  handleUpdate: (id: number, vehicleData: VehicleData) => void;
}

export interface VehicleTableProps {
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}