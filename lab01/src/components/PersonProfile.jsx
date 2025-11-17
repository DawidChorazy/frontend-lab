import { useNavigate } from 'react-router';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Form from 'react-bootstrap/Form';
import RatingBar from './RatingBar';
import useDispatch from '../data/useDispatch';

function PersonProfile({ id, name, email, birthDate, phone, rating = 0, checked = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/lab4/edit/${id}`);
  };

  const handleCheck = () => {
    dispatch({
      type: "check",
      id: id
    });
  };

  const handleDelete = () => {
    dispatch({
      type: "delete",
      id: id
    });
  };

  const handleRate = () => {
    dispatch({
      type: "rate",
      id: id,
      rating: rating
    });
  };

  return (
    <div className={`card shadow-sm h-100 ${checked ? 'border-success border-3' : ''}`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="card-title h4 mb-0">Profil użytkownika</h2>
          <Form.Check 
            type="checkbox"
            checked={checked}
            onChange={handleCheck}
            className="fs-5"
          />
        </div>
        
        <div className="border-bottom pb-3 mb-3"></div>

        <div className="mb-3">
          <strong className="text-primary">Imię:</strong>
          <p className="text-muted mb-0">{name}</p>
        </div>

        <div className="mb-3">
          <strong className="text-primary">Email:</strong>
          <p className="text-muted mb-0">{email}</p>
        </div>

        <div className="mb-3">
          <strong className="text-primary">Telefon:</strong>
          <p className="text-muted mb-0">{phone}</p>
        </div>

        <div className="mb-3">
          <strong className="text-primary">Data urodzin:</strong>
          <p className="text-muted mb-0">{birthDate}</p>
        </div>

        <div className="mb-3">
          <strong className="text-primary">Rating:</strong>
          <RatingBar rate={rating} />
        </div>

        <ButtonGroup className="w-100 mt-3">
          <Button variant="primary" size="sm" onClick={handleEdit}>
            Edit
          </Button>
          <Button variant="success" size="sm" onClick={handleCheck}>
            Check
          </Button>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Delete
          </Button>
          <Button variant="warning" size="sm" onClick={handleRate}>
            Rate
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
}

export default PersonProfile;
