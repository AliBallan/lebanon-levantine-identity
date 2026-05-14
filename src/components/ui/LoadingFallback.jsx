export default function LoadingFallback() {
  return (
    <div style={{
      minHeight: '50vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#080808',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: 48, height: 48,
          border: '2px solid rgba(201,168,76,0.2)',
          borderTop: '2px solid #C9A84C',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 1rem',
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ color: '#A09890', fontSize: '0.875rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Loading
        </p>
      </div>
    </div>
  )
}
