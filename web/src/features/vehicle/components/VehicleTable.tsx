import React from 'react';
import { type VehicleData, type VehicleTableProps } from '../../../interfaces/VehicleInterface';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { nextPage, prevPage } from '../querySlice';


const VehicleTable: React.FC<VehicleTableProps> = ({ onEdit ,onDelete }) => {
    const navigate = useNavigate();
    const currentPage = useSelector((state: any) => state.query.page);
    const pageSize = useSelector((state: any) => state.query.size);
    const totalItems = useSelector((state: any) => state.vehicle.totalVehicles);
    const dispatch = useDispatch();
    const vehicles = useSelector((state: any) => state.vehicle.vehicleList);

    const handleNextPage = () => {
        dispatch(nextPage());
    };

    const handlePreviousPage = () => {
        dispatch(prevPage());
    };

    const handleRowClick = (id: number) => {
        navigate(`/admin/vehicle-detail/${id}`);
    };
  return (
    <div>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles && vehicles.length > 0 ? (
            vehicles.map((vehicle: VehicleData) => (
              <tr key={vehicle.id} onClick={() => handleRowClick(vehicle.id)} style={{ cursor: 'pointer' }}>
                <td>{vehicle.id}</td>
                <td>
                {vehicle.brand}
                    <div>
                    <img
                        src={`${vehicle.urlLink}`}
                        //   src='https://dummyimage.com/600x600.png/cc0000/ffffff'
                        alt={`${vehicle.urlLink}`}
                        style={{ width: '70px', height: '70px' }}
                        />
                    </div>
                </td>
                <td>{vehicle.model}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={(e) => { e.stopPropagation(); onEdit(vehicle.id); }}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={(e) => { e.stopPropagation(); onDelete(vehicle.id); }}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="text-center">No vehicles available</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="d-flex justify-content-between">
        <button className="btn btn-secondary" onClick={handlePreviousPage} disabled={currentPage === 0}>Previous</button>
        <span>Page {currentPage + 1}</span>
        <button className="btn btn-secondary" onClick={handleNextPage} disabled={(currentPage + 1) * pageSize >= totalItems}>Next</button>
      </div>
    </div>
  );
};

export default VehicleTable;
