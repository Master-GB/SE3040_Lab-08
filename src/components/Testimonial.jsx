function Testimonial({ quote, name, photo }) {
  return (
    <div className="testimonial">
      <img src={photo} alt={name} className="testimonial-photo" />
      <blockquote className="testimonial-quote">"{quote}"</blockquote>
      <p className="testimonial-name">— {name}</p>
    </div>
  )
}

export default Testimonial
