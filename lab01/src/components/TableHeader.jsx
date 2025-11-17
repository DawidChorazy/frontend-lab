import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';

function TableHeader({ label, onSort }) {
  return (
    <th>
      <div className="d-flex justify-content-between align-items-center">
        <span>{label}</span>
        <DropdownButton 
          id={`dropdown-${label}`} 
          title="" 
          variant="link" 
          size="sm"
          className="p-0"
          drop="down"
        >
          <Dropdown.Item onClick={() => onSort('asc')}>Rosnąco</Dropdown.Item>
          <Dropdown.Item onClick={() => onSort('desc')}>Malejąco</Dropdown.Item>
          <Dropdown.Item onClick={() => onSort('reset')}>Reset</Dropdown.Item>
        </DropdownButton>
      </div>
    </th>
  );
}

export default TableHeader;
