import 'bootstrap/dist/css/bootstrap.css';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

function ListGroupExample() {
  return (
    <Card style={{ width: '18rem' }}>
      <ListGroup variant="flush">
        <ListGroup.Item>Group 1 Items</ListGroup.Item>
        <ListGroup.Item>Group 2 Items</ListGroup.Item>
        <ListGroup.Item>Group 3 Items</ListGroup.Item>
      </ListGroup>
    </Card>
  );
}
export default ListGroupExample;