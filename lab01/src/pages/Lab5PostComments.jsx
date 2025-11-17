import { useParams } from 'react-router';
import useFetch from '../data/useFetch';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

function Lab5PostComments() {
  const { id } = useParams();
  const [posts] = useFetch("https://jsonplaceholder.typicode.com/posts");
  const [comments] = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
  
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) {
    return <div className="container mt-4"><p>Ładowanie danych posta...</p></div>;
  }

  return (
    <div className="container mt-4">
      <Card className="mb-4">
        <Card.Header as="h3">{post.title}</Card.Header>
        <Card.Body>
          <Card.Text>{post.body}</Card.Text>
        </Card.Body>
      </Card>

      <h4>Komentarze ({comments.length})</h4>
      <ListGroup>
        {comments.map((comment) => (
          <ListGroup.Item key={comment.id}>
            <h6>{comment.name}</h6>
            <p className="mb-1">{comment.body}</p>
            <small className="text-muted">Autor: {comment.email}</small>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default Lab5PostComments;
