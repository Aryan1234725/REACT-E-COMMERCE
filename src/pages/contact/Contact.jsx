import "./Contact.css"

function Contact() {
  return (
    <div className="contact">
      <form action="https://formspree.io/f/xzzzbvnl" method="POST">
        <input name="name" placeholder="Your Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <textarea name="message" placeholder="Message" required />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}

export default Contact
