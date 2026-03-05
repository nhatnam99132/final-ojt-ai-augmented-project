import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Vehicle, VehicleData, VehicleFieldUpdate } from '../../interfaces/VehicleInterface';

interface VehicleState {
    vehicle: Vehicle;
    selectedVehicle: VehicleData | undefined;
    vehicleList: VehicleData[];
    totalVehicles: number | undefined;
}

const initialState: VehicleState = {
    vehicle: {
        vin: '',
        wmi: '',
        vds: '',
        vis: '',
        manufacturer: '',
        brand: '',
        model: '',
        engine: '',
        year: new Date().getFullYear(),
        trim: '',
        mileage: 0,
        urlLink: ''
    },
    selectedVehicle: undefined,
    vehicleList: [],
    totalVehicles: 0
};

const vehicleSlice = createSlice({
    name: 'vehicle',
    initialState,
    reducers: {
        setVehicle: (state, action: PayloadAction<Vehicle>) => {
            state.vehicle = action.payload;
        },
        updateVehicleField: (state, action: PayloadAction<VehicleFieldUpdate>) => {
            const { field, value } = action.payload;
            (state.vehicle[field] as typeof value) = value;
        },
        resetVehicle: (state) => {
            state.vehicle = initialState.vehicle;
        },
        setSelectedVehicle(state, action: PayloadAction<VehicleData | undefined>) {
            state.selectedVehicle = action.payload;
        },
        updateSelectedVehicleField(state, action: PayloadAction<{ field: keyof VehicleData, value: any }>) {
            if (state.selectedVehicle) {
                (state.selectedVehicle[action.payload.field] as any) = action.payload.value;
            }
        },
        setVehicleList: (state, action: PayloadAction<VehicleData[]>) => {
          state.vehicleList = action.payload;
        },
        setTotalVehicles: (state, action: PayloadAction<number | undefined>) => {
          state.totalVehicles = action.payload;
        },
    },
});

export const { setVehicle, updateVehicleField, resetVehicle, setSelectedVehicle, updateSelectedVehicleField, setVehicleList, setTotalVehicles } = vehicleSlice.actions;
export default vehicleSlice.reducer;
