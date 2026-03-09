export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__content">
        <h2 className="section-title">Contact</h2>
        <div className="contact__links">
          <a href="mailto:jetronglomar@gmail.com" className="contact__link">
            jetronglomar@gmail.com
          </a>
          <a href="tel:+639276618696" className="contact__link">
            +63 927 661 8696
          </a>
          <a
            href="https://www.linkedin.com/in/jetronglomar"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__link"
          >
            LinkedIn
          </a>
        </div>
        <p className="contact__location">Quezon City, Philippines</p>
        <p className="contact__cert">
          Lean Six Sigma White Belt · Lean Six Sigma Yellow Belt
        </p>
      </div>
    </section>
  )
}
