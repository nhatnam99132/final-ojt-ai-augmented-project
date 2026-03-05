import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import VehicleTable from '../../../features/vehicle/components/VehicleTable';
import vehicleReducer, { setVehicleList } from '../../../features/vehicle/vehicleSlice';
import authReducer from '../../../features/auth/authSlice';
import searchReducer from '../../../features/vehicle/querySlice'
import { logRoles } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import VehicleSearchForm from '../../../features/vehicle/components/VehicleSearchForm';

describe('List Vehicle', () => {
  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  const store = configureStore({
    reducer: {
      query: searchReducer,
      vehicle: vehicleReducer,
      auth: authReducer,
    },
  });
  beforeEach(() => {
    store.dispatch(setVehicleList([
      {
        id: 1,
        vin: '2HGCM82633A121440',
        wmi: '2HG',
        vds: 'CM826',
        vis: '4',
        manufacturer: 'Honda',
        brand: 'Civic',
        model: '2017',
        engine: '8',
        year: 2024,
        trim: '4',
        mileage: 5,
        urlLink: 'https://giaxemercedes.vn/wp-content/uploads/2021/09/C-300-AMG-Mau-Do-Giaxemercedes-vn.jpg#main'
      },
      {
        id: 2,
        vin: '2HGCM82633A121456',
        wmi: '2HG',
        vds: 'CM826',
        vis: '4',
        manufacturer: 'Honda',
        brand: 'Fortuner',
        model: 'Demo',
        engine: '8zz',
        year: 2024,
        trim: '4',
        mileage: 5,
        urlLink: 'https://dummyimage.com/600x600.png/123123/ac123'
      }
    ]));
  });

  test('renders list no vehicle', async () => {
    store.dispatch(setVehicleList([]));
    const { container } = render(
      <Provider store={store}>
        <MemoryRouter>
          <VehicleTable onDelete={mockOnDelete} onEdit={mockOnEdit} />
        </MemoryRouter>
      </Provider>
    );
    logRoles(container);
    expect(screen.getByText('No vehicles available')).toBeInTheDocument();
  });

  test('renders list some vehicles', async () => {
    const { container } = render(
      <Provider store={store}>
        <MemoryRouter>
          <VehicleTable onDelete={mockOnDelete} onEdit={mockOnEdit} />
        </MemoryRouter>
      </Provider>
    );
    logRoles(container);
    expect(screen.getByText('Civic')).toBeInTheDocument();
    expect(screen.getByText('Fortuner')).toBeInTheDocument();
  
  });

  test('search vehicle', async () => {
    const mockOnSearch = jest.fn();
    const { container } = render(
      <Provider store={store}>
          <MemoryRouter>
            <VehicleSearchForm onSearch={mockOnSearch}/>
          </MemoryRouter>
      </Provider>
    );
    logRoles(container);
    const inputElement = screen.getByPlaceholderText('Search Vehicles') as HTMLInputElement;
    const buttonElement = screen.getByText('Search');
    
    fireEvent.change(inputElement, { target: { value: 'Honda' } });
    expect(inputElement.value).toBe('Honda');
    fireEvent.click(buttonElement);
    expect(mockOnSearch).toHaveBeenCalledWith('Honda');
  });

  test('mock delete vehicle button', async () => {
    const { container } = render(
      <Provider store={store}>
        <MemoryRouter>
          <VehicleTable onDelete={mockOnDelete} onEdit={mockOnEdit} />
        </MemoryRouter>
      </Provider>
    );
    logRoles(container);
    const deleteButton = screen.getAllByRole('button', { name: /delete/i });
    const firstDeleteButton = deleteButton[0];
    fireEvent.click(firstDeleteButton);
    expect(mockOnDelete).toHaveBeenCalledTimes(1);
  });

  test('mock edit vehicle button', async () => {
    const { container } = render(
      <Provider store={store}>
        <MemoryRouter>
          <VehicleTable onDelete={mockOnDelete} onEdit={mockOnEdit} />
        </MemoryRouter>
      </Provider>
    );
    logRoles(container);
    const editButton = screen.getAllByRole('button', { name: /edit/i });
    const firstEditButton = editButton[0];
    fireEvent.click(firstEditButton);
    expect(mockOnEdit).toHaveBeenCalledTimes(1);
  });
});
