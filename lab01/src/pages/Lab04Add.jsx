import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { Button, Container, Form } from 'react-bootstrap';
import AppContext from '../data/AppContext';

function Lab04Add() {
  const context = useContext(AppContext);
  const dispatch = context.dispatch;
  const navigate = useNavigate();
  
  const [errors, setErrors] = useState([]);
  const [isSending, setSending] = useState(false);

  const onSubmitFunction = async (e) => {
    e.preventDefault();
    setErrors([]);
    
    const data = new FormData(e.target);
    
    // Walidacja programowa
    const newErrors = [];
    
    if (!data.get('name') || data.get('name').length < 2) {
      newErrors.push('Imię musi mieć minimum 2 znaki');
    }
    
    if (!data.get('email') || !data.get('email').includes('@')) {
      newErrors.push('Nieprawidłowy adres email');
    }
    
    if (!data.get('phone') || data.get('phone').length < 9) {
      newErrors.push('Numer telefonu musi mieć minimum 9 znaków');
    }
    
    if (!data.get('birthDate')) {
      newErrors.push('Data urodzin jest wymagana');
    }
    
    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Wysłanie akcji do reducera
    dispatch({
      type: 'add',
      person: {
        name: data.get('name'),
        email: data.get('email'),
        phone: data.get('phone'),
        birthDate: data.get('birthDate'),
        url: data.get('url') || '',
        photo: data.get('photo') || 'https://i.pravatar.cc/150?img=1',
        rating: 0,
        checked: false
      }
    });
    
    setSending(false);
    navigate('/lab03');
  };

  return (
    <Container className="my-5">
      <h1 className="mb-4">Dodaj nową osobę</h1>
      
      {errors.length > 0 && (
        <div className="alert alert-danger">
          {errors.map((error, i) => <p key={i} className="mb-0">{error}</p>)}
        </div>
      )}
      
      <Form onSubmit={onSubmitFunction} className="border p-4 rounded bg-light">
        <Form.Group className="mb-3">
          <Form.Label htmlFor="name">Imię i nazwisko *</Form.Label>
          <Form.Control
            required
            id="name"
            type="text"
            name="name"
            minLength={2}
            maxLength={50}
            placeholder="Wprowadź imię i nazwisko"
          />
          <Form.Text className="text-muted">
            Minimum 2 znaki, maksymalnie 50 znaków
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="email">Email *</Form.Label>
          <Form.Control
            required
            id="email"
            type="email"
            name="email"
            maxLength={100}
            placeholder="Wprowadź adres email"
          />
          <Form.Text className="text-muted">
            Prawidłowy adres email
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="phone">Telefon *</Form.Label>
          <Form.Control
            required
            id="phone"
            type="tel"
            name="phone"
            minLength={9}
            maxLength={15}
            placeholder="123-456-789"
          />
          <Form.Text className="text-muted">
            Minimum 9 znaków
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="birthDate">Data urodzin *</Form.Label>
          <Form.Control
            required
            id="birthDate"
            type="date"
            name="birthDate"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="url">URL profilu</Form.Label>
          <Form.Control
            id="url"
            type="url"
            name="url"
            maxLength={200}
            placeholder="https://example.com/profile"
          />
          <Form.Text className="text-muted">
            Opcjonalny link do profilu
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="photo">URL zdjęcia</Form.Label>
          <Form.Control
            id="photo"
            type="url"
            name="photo"
            maxLength={200}
            placeholder="https://example.com/photo.jpg"
          />
          <Form.Text className="text-muted">
            Opcjonalny link do zdjęcia
          </Form.Text>
        </Form.Group>

        <div className="d-grid gap-2">
          <Button 
            disabled={isSending} 
            type="submit" 
            variant="primary" 
            size="lg"
          >
            {isSending ? 'Dodawanie...' : 'Dodaj osobę'}
          </Button>
          <Button 
            variant="secondary" 
            size="lg"
            onClick={() => navigate('/lab03')}
          >
            Anuluj
          </Button>
        </div>
      </Form>
    </Container>
  );
}

export default Lab04Add;
