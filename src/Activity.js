import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import activity from './activity.jpeg'

function Activity() {
  return (
    <Card style={{ width: '18rem',backgroundColor:"lightgray" }}>
      <Card.Img variant="top" src={activity} />
      <Card.Body>
        <Card.Title>To Do List</Card.Title>
        <Button variant="primary" href='https://activity-tracker-snowy.vercel.app/'>Check Me</Button>
      </Card.Body>
    </Card>
  );
}

export default Activity;