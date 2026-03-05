import React from 'react';
import { type VehicleCarouselProps } from '../../../interfaces/VehicleInterface';


const VehicleCarousel: React.FC<VehicleCarouselProps> = ({ vehicles }) => {
    // Shuffle vehicles array to display random vehicles
    const shuffledVehicles = [...vehicles].sort(() => 0.5 - Math.random());

    return (
        <div id="vehicleCarousel" className="carousel slide w-50" data-bs-ride="carousel">
            <div className="carousel-inner">
                {shuffledVehicles.map((vehicle, index) => (
                    <div key={vehicle.id} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                        <img src={vehicle.urlLink} className="d-block w-100" alt={vehicle.brand} />
                        <div className="carousel-caption d-none d-md-block">
                            <h5>{vehicle.brand} - {vehicle.model}</h5>
                        </div>
                    </div>
                ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#vehicleCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#vehicleCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

export default VehicleCarousel;
