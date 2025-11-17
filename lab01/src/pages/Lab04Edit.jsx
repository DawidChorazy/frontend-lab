import { useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { Button, Container, Form, Alert } from 'react-bootstrap';
import AppContext from '../data/AppContext';

function Lab04Edit() {
  const { id } = useParams();
  const context = useContext(AppContext);
  const dispatch = context.dispatch;
  const navigate = useNavigate();
  
  const person = context.items.find(p => p.id === parseInt(id));
  
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    defaultValues: person || {}
  });
  
  useEffect(() => {
    if (person) {
      reset(person);
    }
  }, [person, reset]);
  
  if (!id || !person) {
    return (
      <Container className="my-5">
        <Alert variant="danger">
          <Alert.Heading>Błąd</Alert.Heading>
          <p>Nie znaleziono osoby o podanym ID</p>
          <Button variant="outline-danger" onClick={() => navigate('/lab03')}>
            Powrót do listy
          </Button>
        </Alert>
      </Container>
    );
  }
  
  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    dispatch({
      type: 'edit',
      person: {
        ...data,
        id: parseInt(id),
        rating: person.rating,
        checked: person.checked
      }
    });
    
    navigate('/lab03');
  };

  return (
    <Container className="my-5">
      <h1 className="mb-4">Edytuj osobę</h1>
      
      <Form onSubmit={handleSubmit(onSubmit)} className="border p-4 rounded bg-light">
        <input type="hidden" {...register('id')} value={id} />
        
        <Form.Group className="mb-3">
          <Form.Label htmlFor="name">Imię i nazwisko *</Form.Label>
          <Form.Control
            id="name"
            type="text"
            {...register('name', {
              required: 'Imię jest wymagane',
              minLength: { value: 2, message: 'Imię musi mieć minimum 2 znaki' },
              maxLength: { value: 50, message: 'Imię może mieć maksymalnie 50 znaków' }
            })}
            isInvalid={!!errors.name}
            placeholder="Wprowadź imię i nazwisko"
          />
          <Form.Control.Feedback type="invalid">
            {errors.name?.message}
          </Form.Control.Feedback>
          <Form.Text className="text-muted">
            Minimum 2 znaki, maksymalnie 50 znaków
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="email">Email *</Form.Label>
          <Form.Control
            id="email"
            type="email"
            {...register('email', {
              required: 'Email jest wymagany',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Nieprawidłowy format email'
              },
              maxLength: { value: 100, message: 'Email może mieć maksymalnie 100 znaków' }
            })}
            isInvalid={!!errors.email}
            placeholder="Wprowadź adres email"
          />
          <Form.Control.Feedback type="invalid">
            {errors.email?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="phone">Telefon *</Form.Label>
          <Form.Control
            id="phone"
            type="tel"
            {...register('phone', {
              required: 'Telefon jest wymagany',
              minLength: { value: 9, message: 'Telefon musi mieć minimum 9 znaków' },
              maxLength: { value: 15, message: 'Telefon może mieć maksymalnie 15 znaków' }
            })}
            isInvalid={!!errors.phone}
            placeholder="123-456-789"
          />
          <Form.Control.Feedback type="invalid">
            {errors.phone?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="birthDate">Data urodzin *</Form.Label>
          <Form.Control
            id="birthDate"
            type="date"
            {...register('birthDate', {
              required: 'Data urodzin jest wymagana'
            })}
            isInvalid={!!errors.birthDate}
          />
          <Form.Control.Feedback type="invalid">
            {errors.birthDate?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="url">URL profilu</Form.Label>
          <Form.Control
            id="url"
            type="url"
            {...register('url', {
              maxLength: { value: 200, message: 'URL może mieć maksymalnie 200 znaków' }
            })}
            isInvalid={!!errors.url}
            placeholder="https://example.com/profile"
          />
          <Form.Control.Feedback type="invalid">
            {errors.url?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor="photo">URL zdjęcia</Form.Label>
          <Form.Control
            id="photo"
            type="url"
            {...register('photo', {
              maxLength: { value: 200, message: 'URL może mieć maksymalnie 200 znaków' }
            })}
            isInvalid={!!errors.photo}
            placeholder="https://example.com/photo.jpg"
          />
          <Form.Control.Feedback type="invalid">
            {errors.photo?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <div className="d-grid gap-2">
          <Button 
            disabled={isSubmitting} 
            type="submit" 
            variant="primary" 
            size="lg"
          >
            {isSubmitting ? 'Zapisywanie...' : 'Zapisz zmiany'}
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

export default Lab04Edit;
