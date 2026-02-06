import './Contact.css'

function Contact() {
  const contactInfo = [
    { label: 'Email', value: 'savn@gmail.com', icon: '✉️' },
    { label: 'Phone', value: '+91 7497098325', icon: '📱' },
    { label: 'Location', value: 'Chandigarh', icon: '📍' },
    { label: 'LinkedIn', value: 'linkedin.com/in/savn', icon: '💼' },
  ]

  return (
    <section className="contact-page">
      <h1>Get In Touch</h1>
      <p className="contact-intro">
        Have a project in mind or want to collaborate? I'd love to hear from you.
      </p>
      <div className="contact-info">
        <h2>Contact Information</h2>
        {contactInfo.map((item) => (
          <div key={item.label} className="contact-item">
            <span className="contact-icon">{item.icon}</span>
            <div>
              <strong>{item.label}</strong>
              <p>{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Contact
