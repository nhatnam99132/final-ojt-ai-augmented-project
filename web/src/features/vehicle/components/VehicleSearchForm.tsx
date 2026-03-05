import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearch } from '../querySlice';

interface VehicleSearchFormProps {
  onSearch: (query: string) => void;
}

const VehicleSearchForm: React.FC<VehicleSearchFormProps> = ({ onSearch }) => {
//   const [search, setSearch] = useState('');
  const dispatch = useDispatch();
  const search = useSelector((state: any) => state.query.search);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(search);
  };

  return (
    <form className="d-flex" onSubmit={handleSubmit}>
        <div className="form-group mx-sm-3 mb-2">
            <input
            type="search"
            id="search"
            className="form-control me-2"
            placeholder="Search Vehicles"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            />
        </div>
        <button type="submit" className="btn btn-outline-success">Search</button>
    </form>
  );
};

export default VehicleSearchForm;
