import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getVehicleById } from '../../services/apiService';
import { type VehicleData } from '../../interfaces/VehicleInterface';
import VehicleDetailTable from './components/VehicleDetailTable';

const VehicleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [vehicle, setVehicle] = useState<VehicleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const response  = await getVehicleById(Number(id));
        if (response.data) {
            setVehicle(response.data);
          }
      } catch (error) {
        console.error('Error fetching vehicle:', error);
        setError('Failed to fetch vehicle details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <VehicleDetailTable vehicle={vehicle} />
    </div>
  );
};

export default VehicleDetailPage;
