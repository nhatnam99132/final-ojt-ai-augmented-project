import React, { useState, useEffect } from 'react';
import VehicleTable from './components/VehicleTable';
import { getVehicles, createVehicle, deleteVehicle, updateVehicle } from '../../services/apiService';
import { type Vehicle, type VehicleData, type VehicleQuery } from '../../interfaces/VehicleInterface';
import CreateVehicleModal from './components/CreateVehicleModal';
import VehicleSearchForm from './components/VehicleSearchForm';
import { useDispatch, useSelector } from 'react-redux';
import { clearErrors } from '../error/errorSlice';
import UpdateVehicleModal from './components/UpdateVehicleModal';
import { setSelectedVehicle, setVehicleList, setTotalVehicles, } from './vehicleSlice';
import { setPage, setSearch, setSize } from './querySlice';

const VehiclePage: React.FC = () => {
  const vehicles = useSelector((state: any) => state.vehicle.vehicleList); // Sử dụng useSelector để lấy vehicles
  const token = useSelector((state: any) => state.auth.auth);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedVehicleID, setSelectedVehicleID] = useState<number>(0);
  const vehicleData = useSelector((state: any) => state.vehicle.vehicle);
  const search = useSelector((state: any) => state.query.search);
  const size = useSelector((state: any) => state.query.size);
  const updatedVehicle: VehicleData | undefined = useSelector((state: any) => state.vehicle.selectedVehicle);
  const recordCount = useSelector((state: any) => state.query.size);
  const page = useSelector((state: any) => state.query.page);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<'success' | 'danger' | 'info' | null>(null);

  const dispatch = useDispatch();

  const handleRecordCountChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSize(Number(e.target.value)));
    dispatch(setPage(0));
  };

  // Fetch vehicles when the token changes
  useEffect(() => {
    const fetchVehicles = async () => {
      const query: VehicleQuery = {
        page: page,
        size: size,
        search: search
      };
      try {
        const data = await getVehicles(query);
        dispatch(setVehicleList(data.data));
        if (typeof data.totalItems === 'number') {
          dispatch(setTotalVehicles(data.totalItems));
        } else {
          console.warn('Total items is not a number, setting to default value.');
          dispatch(setTotalVehicles(0));
        }
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      }
    };

    if (token) {
      fetchVehicles();
    }
  }, [token, page, size, dispatch]);


  useEffect(() => {
    if (alertMessage) {
      const timer = setTimeout(() => {
        setAlertMessage(null); // Clear the alert after 5 seconds
      }, 5000);
      return () => clearTimeout(timer); // Cleanup timer on component unmount or when alertMessage changes
    }
  }, [alertMessage]);

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this vehicle?");
    if (!confirmDelete) {
      return;
    }

    try {
      await deleteVehicle(id);
      const updatedVehicles = vehicles.filter((vehicle: VehicleData) => vehicle.id !== id);
      dispatch(setVehicleList(updatedVehicles));
      setAlertMessage("Vehicle deleted successfully!");
      setAlertType('success');
    } catch (error) {
      console.error(`Error deleting vehicle with id ${id}:`, error);
      setAlertMessage("Error deleting vehicle. Please try again.");
      setAlertType('danger');
    }
  };

  const handleUpdate = async () => {
    if (!updatedVehicle) {
      console.error('No vehicle selected for update.');
      setAlertMessage("No vehicle selected for update.");
      setAlertType('info');
      return;
    }

    try {
      const updatedVehicleData = await updateVehicle(selectedVehicleID, updatedVehicle);
      const updatedVehicles = vehicles.map((vehicle: VehicleData) =>
        vehicle.id === selectedVehicleID ? updatedVehicleData.data : vehicle
      );
      dispatch(setVehicleList(updatedVehicles));
      setAlertMessage("Vehicle updated successfully!");
      setAlertType('success');
    } catch (error: any) {
      console.error(`Error updating vehicle with id ${selectedVehicleID}:`, error);
      setAlertMessage("Error updating vehicle: " + (error?.message || "Please try again."));
      setAlertType('danger');
    }
  };

  const handleCreate = async (vehicleName: Vehicle) => {
    if (vehicleName) {
      try {
        const createdVehicle = await createVehicle(vehicleData);
        dispatch(setVehicleList([...vehicles, createdVehicle.data]));
        setAlertMessage("Vehicle created successfully!");
        setAlertType('success');
      } catch (error: any) {
        setAlertMessage('Error creating vehicle: ' + (error?.message || 'Please try again.'));
        setAlertType('danger');
        console.error('Error creating vehicle:', error);
      }
    }
  };

  const handleCreateClose = () => {
    setShowCreateModal(false);
    dispatch(clearErrors());
  };

  const handleUpdateClose = () => {
    setShowUpdateModal(false);
  };

  const searchVehicle = async (searchQuery: string) => {
    try {
      const query: VehicleQuery = {
        page: 0,
        size: size,
        search: searchQuery
      };
      dispatch(setSearch(searchQuery));
      const response = await getVehicles(query);
      dispatch(setVehicleList(response.data));
    } catch (error) {
      console.error('Error fetching vehicles:', error);
    }
  };


  const handleEdit = (id: number) => {
    const vehicle = vehicles.find((vehicle: VehicleData) => vehicle.id === id);
    if (vehicle)
      setSelectedVehicleID(vehicle.id);
    dispatch(setSelectedVehicle(vehicle));
    setShowUpdateModal(true);
  };

  return (
    <div className="container mt-5">
      {alertMessage && (
        <div className={`alert alert-${alertType} alert-dismissible fade show`} role="alert">
          {alertMessage}
          <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      )}
      <h1>Vehicle Page</h1>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>Add Vehicle</button>
        <div>
          <label htmlFor="recordCount" className="mr-2">Records per page:</label>
          <select id="recordCount" value={recordCount} onChange={handleRecordCountChange} className="form-select">
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
        <VehicleSearchForm onSearch={searchVehicle} />
      </div>
      <VehicleTable onDelete={handleDelete} onEdit={handleEdit} />
      <CreateVehicleModal show={showCreateModal} handleClose={handleCreateClose} handleCreate={handleCreate} />
      <UpdateVehicleModal show={showUpdateModal} handleClose={handleUpdateClose} handleUpdate={handleUpdate} />
    </div>
  );
};

export default VehiclePage;