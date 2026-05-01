function Button({ label = 'Click Me', variant = 'primary', size = 'md', onClick }) {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default Button
