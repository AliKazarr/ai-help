import { Card } from "react-bootstrap";

export default function Message({ sender, text }) {
  const isUser = sender === "user";

  return (
    <Card
      bg={isUser ? "primary" : "secondary"}
      text="white"
      className={`mb-2 ${isUser ? "ms-auto" : "me-auto"}`}
      style={{ maxWidth: "80%" }}
    >
      <Card.Body>{text}</Card.Body>
    </Card>
  );
}
