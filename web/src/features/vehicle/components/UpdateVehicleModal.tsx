import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setErrors } from '../../error/errorSlice';
import { updateSelectedVehicleField } from '../vehicleSlice';
import { type VehicleData, type UpdateVehicleModalProps, type VehicleErrors } from '../../../interfaces/VehicleInterface';

const UpdateVehicleModal: React.FC<UpdateVehicleModalProps> = ({ show, handleClose, handleUpdate }) => {
    const dispatch = useDispatch();
    const errors = useSelector((state: any) => state.errors);
    const selectedVehicle = useSelector((state: any) => state.vehicle.selectedVehicle);

    const validateField = (name: keyof VehicleData, value: string | number) => {
        const newErrors: VehicleErrors = { ...errors };

        if (name === 'wmi' && (typeof value === 'string' && value.length !== 3)) {
            newErrors.wmi = "WMI must be exactly 3 characters";
        } else if (name === 'vds' && (typeof value === 'string' && (value.length < 4 || value.length > 5))) {
            newErrors.vds = "VDS must be between 4 and 5 characters";
        } else if (name === 'year' && (typeof value === 'number' && value < 1900)) {
            newErrors.year = "Year must be greater than or equal to 1900";
        } else if (name === 'mileage' && (typeof value === 'number' && value < 0)) {
            newErrors.mileage = "Mileage cannot be negative";
        } else if (name === 'vin' && (typeof value === 'string' && value.length !== 17)) {
            newErrors.vin = "VIN must be exactly 17 characters";
        } else {
            delete newErrors[name];
        }

        dispatch(setErrors(newErrors));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!selectedVehicle) return; // Ensure selectedVehicle is not null

        const { name, value } = e.target;
        const fieldName = name as keyof VehicleData;
        const fieldValue = fieldName === 'year' || fieldName === 'mileage' ? Number(value) : value;

        dispatch(updateSelectedVehicleField({ field: fieldName, value: fieldValue }));
        validateField(fieldName, fieldValue);
    };

    const handleSubmit = () => {
        if (!selectedVehicle) return; // Ensure selectedVehicle is not null

        const newErrors: VehicleErrors = {};
        Object.keys(selectedVehicle).forEach((key) => {
            const vehicleKey = key as keyof VehicleData;
            if (!selectedVehicle[vehicleKey]) {
                newErrors[vehicleKey] = `This field ${vehicleKey} is required`;
            }
        });

        if (Object.keys(newErrors).length > 0) {
            dispatch(setErrors(newErrors));
            return;
        }
        handleUpdate(selectedVehicle.id, selectedVehicle);
        handleClose();
    };

    return (
        <div className={`modal ${show ? 'd-block' : 'd-none'}`} tabIndex={-1} role="dialog">
            <div className="modal-dialog modal-lg" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Update Vehicle</h5>
                        <button type="button" className="btn btn-danger" onClick={handleClose} aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div className="modal-body">
                        <form>
                            <div className="form-group">
                                <label htmlFor="formId">ID</label>
                                <div className={`form-control ${errors.id ? "is-invalid" : ""}`}>
                                        {selectedVehicle?.id || ''}
                                </div>
                                <input type="hidden" name="id" value={selectedVehicle?.id || ''} />
                                    {errors.id && <div className="invalid-feedback">{errors.id}</div>}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="formVin">VIN</label>
                                    <div className={`form-control ${errors.vin ? "is-invalid" : ""}`}>
                                        {selectedVehicle?.vin || ''}
                                    </div>
                                    <input type="hidden" name="vin" value={selectedVehicle?.vin || ''} />
                                    {errors.vin && <div className="invalid-feedback">{errors.vin}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formWmi">WMI</label>
                                <input
                                type="text"
                                className={`form-control ${errors.wmi ? "is-invalid" : ""}`}
                                id="formWmi"
                                placeholder="Enter WMI"
                                name="wmi"
                                value={selectedVehicle?.wmi || ''}
                                onChange={handleChange}
                                />
                                {errors.wmi && <div className="invalid-feedback">{errors.wmi}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formVds">VDS</label>
                                <input
                                type="text"
                                className={`form-control ${errors.vds ? "is-invalid" : ""}`}
                                id="formVds"
                                placeholder="Enter VDS"
                                name="vds"
                                value={selectedVehicle?.vds || ''}
                                onChange={handleChange}
                                />
                                {errors.vds && <div className="invalid-feedback">{errors.vds}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formVis">VIS</label>
                                <input
                                type="text"
                                className={`form-control ${errors.vis ? "is-invalid" : ""}`}
                                id="formVis"
                                placeholder="Enter VIS"
                                name="vis"
                                value={selectedVehicle?.vis || ''}
                                onChange={handleChange}
                                />
                                {errors.vis && <div className="invalid-feedback">{errors.vis}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formManufacturer">Manufacturer</label>
                                <input
                                type="text"
                                className={`form-control ${errors.manufacturer ? "is-invalid" : ""}`}
                                id="formManufacturer"
                                placeholder="Enter manufacturer"
                                name="manufacturer"
                                value={selectedVehicle?.manufacturer || ''}
                                onChange={handleChange}
                                />
                                {errors.manufacturer && <div className="invalid-feedback">{errors.manufacturer}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formBrand">Brand</label>
                                <input
                                type="text"
                                className={`form-control ${errors.brand ? "is-invalid" : ""}`}
                                id="formBrand"
                                placeholder="Enter brand"
                                name="brand"
                                value={selectedVehicle?.brand || ''}
                                onChange={handleChange}
                                />
                                {errors.brand && <div className="invalid-feedback">{errors.brand}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formModel">Model</label>
                                <input
                                type="text"
                                className={`form-control ${errors.model ? "is-invalid" : ""}`}
                                id="formModel"
                                placeholder="Enter model"
                                name="model"
                                value={selectedVehicle?.model || ''}
                                onChange={handleChange}
                                />
                                {errors.model && <div className="invalid-feedback">{errors.model}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formEngine">Engine</label>
                                <input
                                type="text"
                                className={`form-control ${errors.engine ? "is-invalid" : ""}`}
                                id="formEngine"
                                placeholder="Enter engine"
                                name="engine"
                                value={selectedVehicle?.engine || ''}
                                onChange={handleChange}
                                />
                                {errors.engine && <div className="invalid-feedback">{errors.engine}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formYear">Year</label>
                                <input
                                type="number"
                                className={`form-control ${errors.year ? "is-invalid" : ""}`}
                                id="formYear"
                                placeholder="Enter year"
                                name="year"
                                value={selectedVehicle?.year || ''}
                                onChange={handleChange}
                                />
                                {errors.year && <div className="invalid-feedback">{errors.year}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formTrim">Trim</label>
                                <input
                                type="text"
                                className={`form-control ${errors.trim ? "is-invalid" : ""}`}
                                id="formTrim"
                                placeholder="Enter trim"
                                name="trim"
                                value={selectedVehicle?.trim || ''}
                                onChange={handleChange}
                                />
                                {errors.trim && <div className="invalid-feedback">{errors.trim}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formMileage">Mileage</label>
                                <input
                                type="number"
                                className={`form-control ${errors.mileage ? "is-invalid" : ""}`}
                                id="formMileage"
                                placeholder="Enter mileage"
                                name="mileage"
                                value={selectedVehicle?.mileage || ''}
                                onChange={handleChange}
                                />
                                {errors.mileage && <div className="invalid-feedback">{errors.mileage}</div>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="formUrlLink">URL Link</label>
                                <input
                                type="text"
                                className={`form-control ${errors.urlLink ? "is-invalid" : ""}`}
                                id="formUrlLink"
                                placeholder="Enter URL link"
                                name="urlLink"
                                value={selectedVehicle?.urlLink || ''}
                                onChange={handleChange}
                                />
                                {errors.urlLink && <div className="invalid-feedback">{errors.urlLink}</div>}
                            </div>
                        </form>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={handleClose}>Close</button>
                        <button type="button" className="btn btn-primary" onClick={handleSubmit}>Update</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdateVehicleModal;
