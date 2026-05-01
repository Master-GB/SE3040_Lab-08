import './App.css'
import Greeting from './components/Greeting'
import NavBar from './components/NavBar'
import Banner from './components/Banner'
import Card from './components/Card'
import Button from './components/Button'
import Testimonial from './components/Testimonial'
import Footer from './components/Footer'

const products = [
  {
    id: 1,
    title: 'Premium Headphones',
    description: 'Immersive sound quality with active noise cancellation and 30-hour battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=250&fit=crop',
  },
  {
    id: 2,
    title: 'Smart Watch',
    description: 'Track your fitness, heart rate, and notifications right from your wrist.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=250&fit=crop',
  },
  {
    id: 3,
    title: 'Wireless Keyboard',
    description: 'Compact, ergonomic keyboard with multi-device pairing and silent keys.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=250&fit=crop',
  },
]

const testimonials = [
  {
    id: 1,
    quote: 'Absolutely love this product! It exceeded all my expectations.',
    name: 'Sarah Johnson',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 2,
    quote: 'Top-notch quality and incredible customer support. Highly recommended!',
    name: 'James Carter',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
]

function App() {
  return (
    <div className="app">
      {/* Exercise 02 – NavBar */}
      <NavBar />

      {/* Exercise 01 – Greeting */}
      <Greeting />

      {/* Exercise 03 – Banner */}
      <Banner
        title="🚀 Summer Sale is Here!"
        subtitle="Up to 50% off on all products. Limited time offer."
        ctaText="Shop Now"
        bgColor="#6c63ff"
      />

      {/* Exercise 03 – Cards */}
      <section className="section">
        <h2 className="section-title">Our Products</h2>
        <div className="cards-grid">
          {products.map((p) => (
            <Card key={p.id} title={p.title} description={p.description} image={p.image} />
          ))}
        </div>
      </section>

      {/* Exercise 03 – Buttons */}
      <section className="section buttons-section">
        <h2 className="section-title">Button Styles &amp; Sizes</h2>

        <p className="buttons-label">Variants</p>
        <div className="buttons-row">
          <Button label="Primary" variant="primary" size="md" />
          <Button label="Secondary" variant="secondary" size="md" />
          <Button label="Danger" variant="danger" size="md" />
          <Button label="Outline" variant="outline" size="md" />
          <Button label="Success" variant="success" size="md" />
        </div>

        <p className="buttons-label">Sizes</p>
        <div className="buttons-row">
          <Button label="Small" variant="primary" size="sm" />
          <Button label="Medium" variant="primary" size="md" />
          <Button label="Large" variant="primary" size="lg" />
        </div>
      </section>

      {/* Exercise 03 – Testimonials */}
      <section className="section">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <Testimonial key={t.id} quote={t.quote} name={t.name} photo={t.photo} />
          ))}
        </div>
      </section>

      {/* Exercise 03 – Footer */}
      <Footer />
    </div>
  )
}

export default App