import ChatBox from "../components/ChatBox";

export default function Home() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Kişisel Yapay Zekânız</h2>
      <p className="text-center text-muted mb-4">
        Sorular sorun, komut verin, sohbet edin!
      </p>
      <ChatBox />
    </div>
  );
}
