import { useState, useRef, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import Message from "./Message";
import axios from "axios";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: input,
      });

      setMessages((prev) => [...prev, { sender: "ai", text: res.data.reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Sunucu hatası!", error },
      ]);
    }

    setInput("");
    setLoading(false);
  };

  return (
    <div className="d-flex flex-column align-items-center mt-4">
      <div
        className="d-flex flex-column w-75 p-3 bg-light rounded"
        style={{ height: "400px", overflowY: "auto" }}
      >
        {messages.map((msg, idx) => (
          <Message key={idx} sender={msg.sender} text={msg.text} />
        ))}

        {loading && <div className="text-muted">AI yazıyor...</div>}
        <div ref={messagesEndRef}></div>
      </div>

      <Form
        className="d-flex mt-3 w-75"
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
      >
        <Form.Control
          type="text"
          placeholder="Mesaj yaz..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button className="ms-2" onClick={sendMessage}>
          Gönder
        </Button>
      </Form>
    </div>
  );
}
