import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import discord from './discord.jpeg'

function DiscordClone() {
  return (
    <Card style={{ width: '18rem',backgroundColor:"lightgray" }}>
      <Card.Img variant="top" src={discord} />
      <Card.Body>
        <Card.Title>Discord Clone</Card.Title>
        <Button variant="primary" href='https://discord-clone-smoky-one.vercel.app/'>Check Me</Button>
      </Card.Body>
    </Card>
  );
}

export default DiscordClone;