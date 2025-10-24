import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import homekart from './homekart.jpeg'

function Portfolio() {
  return (
    <Card style={{ width: '18rem',backgroundColor:"lightgray" }}>
      <Card.Img variant="top" src={homekart} />
      <Card.Body>
        <Card.Title>HomeKart</Card.Title>
        <Button variant="primary" href='https://first-project-three-blue.vercel.app/'>Check Me</Button>
      </Card.Body>
    </Card>
  );
}

export default Portfolio;