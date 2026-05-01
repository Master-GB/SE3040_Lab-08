function Banner({ title, subtitle, ctaText, bgColor }) {
  return (
    <div className="banner" style={{ backgroundColor: bgColor || '#6c63ff' }}>
      <h2 className="banner-title">{title}</h2>
      <p className="banner-subtitle">{subtitle}</p>
      {ctaText && <button className="banner-cta">{ctaText}</button>}
    </div>
  )
}

export default Banner
