export default function Contact() {
  return (
    <div className="container">
      <h1>Contact Us</h1>

      <form className="form">
        <input placeholder="Your Name" />
        <input placeholder="Email" />
        <textarea placeholder="Message"></textarea>
        <button>Send</button>
      </form>
    </div>
  );
}