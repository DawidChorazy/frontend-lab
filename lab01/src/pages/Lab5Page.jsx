import { useReducer, useEffect } from "react";
import { Link } from 'react-router';
import useFetch from "../data/useFetch";
import Table from 'react-bootstrap/Table';
import Accordion from 'react-bootstrap/Accordion';
import TableHeader from "../components/TableHeader";
import './Lab5Page.css';

function tableDataReducer(state, action) {
  switch (action.type) {
    case 'SET_DATA':
      return action.data;
    case 'SORT_USER':
      if (action.order === 'asc') {
        return [...state].sort((a, b) => a.user?.name.localeCompare(b.user?.name || ''));
      } else if (action.order === 'desc') {
        return [...state].sort((a, b) => b.user?.name.localeCompare(a.user?.name || ''));
      } else {
        return action.originalData;
      }
    case 'SORT_TITLE':
      if (action.order === 'asc') {
        return [...state].sort((a, b) => a.post.title.localeCompare(b.post.title));
      } else if (action.order === 'desc') {
        return [...state].sort((a, b) => b.post.title.localeCompare(a.post.title));
      } else {
        return action.originalData;
      }
    case 'SORT_COMMENTS':
      if (action.order === 'asc') {
        return [...state].sort((a, b) => a.comments.length - b.comments.length);
      } else if (action.order === 'desc') {
        return [...state].sort((a, b) => b.comments.length - a.comments.length);
      } else {
        return action.originalData;
      }
    case 'RESET':
      return action.originalData;
    default:
      return state;
  }
}

function Lab5Page() {
  const [posts] = useFetch("https://jsonplaceholder.typicode.com/posts");
  const [users] = useFetch("https://jsonplaceholder.typicode.com/users");
  const [comments] = useFetch("https://jsonplaceholder.typicode.com/comments");
  
  const [tableData, dispatch] = useReducer(tableDataReducer, []);

  useEffect(() => {
    if (posts.length > 0 && users.length > 0 && comments.length > 0) {
      const newTableData = posts.map((p) => {
        return {
          user: users.find((u) => u.id === p.userId),
          post: p,
          comments: comments.filter((c) => c.postId === p.id),
        };
      });
      dispatch({ type: 'SET_DATA', data: newTableData });
    }
  }, [posts, users, comments]);

  const originalTableData = posts.map((p) => {
    return {
      user: users.find((u) => u.id === p.userId),
      post: p,
      comments: comments.filter((c) => c.postId === p.id),
    };
  });

  const handleSortUser = (order) => {
    dispatch({ type: 'SORT_USER', order, originalData: originalTableData });
  };

  const handleSortTitle = (order) => {
    dispatch({ type: 'SORT_TITLE', order, originalData: originalTableData });
  };

  const handleSortComments = (order) => {
    dispatch({ type: 'SORT_COMMENTS', order, originalData: originalTableData });
  };

  return (
    <div className="container mt-4">
      <h1>Laboratorium 5</h1>
      <p>Dane pobrane z JSONPlaceholder API</p>
      
      <div className="table-responsive" style={{ overflow: 'visible' }}>
        <Table striped bordered hover>
          <thead>
            <tr>
            <TableHeader label="User" onSort={handleSortUser} />
            <TableHeader label="Post Title" onSort={handleSortTitle} />
            <TableHeader label="Comments Count" onSort={handleSortComments} />
          </tr>
        </thead>
        <tbody>
          {tableData.map((item, index) => (
            <tr key={index}>
              <td>
                <Link to={`/lab5/users/${item.user?.id}`}>
                  {item.user?.name || 'Unknown'}
                </Link>
              </td>
              <td>
                <Accordion>
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>{item.post.title}</Accordion.Header>
                    <Accordion.Body>{item.post.body}</Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </td>
              <td>
                <Link to={`/lab5/posts/${item.post.id}/comments`}>
                  {item.comments.length}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      </div>
    </div>
  );
}

export default Lab5Page;
