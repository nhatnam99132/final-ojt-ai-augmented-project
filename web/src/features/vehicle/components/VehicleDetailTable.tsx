import React from 'react';
import { type VehicleDetailTableProps } from '../../../interfaces/VehicleInterface';
import ImageDisplay from '../../home/components/ImageDisplay'
import VehicleCarousel from './VehicleCarousel';
import { useSelector } from 'react-redux';


const VehicleDetailTable: React.FC<VehicleDetailTableProps> = ({ vehicle }) => {
  const vehicles = useSelector((state: any) => state.vehicle.vehicleList);
  if (!vehicle) {
    return <p>No vehicle data available.</p>;
  }

  return (
    <div>
            <h1>Vehicle Details</h1>
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                <ImageDisplay src={vehicle.urlLink} alt={vehicle.urlLink} />
                <table className="table table-bordered" style={{ marginRight: '20px' }}>
                    <tbody>
                        <tr>
                            <th>ID</th>
                            <td>{vehicle.id}</td>
                        </tr>
                        <tr>
                            <th>VIN</th>
                            <td>{vehicle.vin}</td>
                        </tr>
                        <tr>
                            <th>WMI</th>
                            <td>{vehicle.wmi}</td>
                        </tr>
                        <tr>
                            <th>VDS</th>
                            <td>{vehicle.vds}</td>
                        </tr>
                        <tr>
                            <th>VIS</th>
                            <td>{vehicle.vis}</td>
                        </tr>
                        <tr>
                            <th>Manufacturer</th>
                            <td>{vehicle.manufacturer}</td>
                        </tr>
                        <tr>
                            <th>Brand</th>
                            <td>{vehicle.brand}</td>
                        </tr>
                        <tr>
                            <th>Model</th>
                            <td>{vehicle.model}</td>
                        </tr>
                        <tr>
                            <th>Engine</th>
                            <td>{vehicle.engine}</td>
                        </tr>
                        <tr>
                            <th>Year</th>
                            <td>{vehicle.year}</td>
                        </tr>
                        <tr>
                            <th>Trim</th>
                            <td>{vehicle.trim}</td>
                        </tr>
                        <tr>
                            <th>Mileage</th>
                            <td>{vehicle.mileage}</td>
                        </tr>
                        <tr>
                            <th>URL Link</th>
                            <td>
                                <a href={vehicle.urlLink || '#'} target="_blank" rel="noopener noreferrer">
                                    {vehicle.urlLink || 'N/A'}
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="d-flex justify-content-center">
              <VehicleCarousel vehicles={vehicles} />
            </div>
        </div>
    );
};

export default VehicleDetailTable;
