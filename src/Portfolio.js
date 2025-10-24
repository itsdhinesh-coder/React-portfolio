import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import portfolio from './portfolio.jpeg'

function Portfolio() {
  return (
    <Card style={{ width: '18rem',backgroundColor:"lightgray" }}>
      <Card.Img variant="top" src={portfolio} />
      <Card.Body>
        <Card.Title>First Portfolio</Card.Title>
        <Button variant="primary" href='https://portfolio-roan-five-j8m3yjxkd8.vercel.app/'>Check Me</Button>
      </Card.Body>
    </Card>
  );
}

export default Portfolio;