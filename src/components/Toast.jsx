export default function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className={`toast ${toast ? 'show' : ''}`}>
      <span className="toast-i">{toast.icon}</span>
      <div className="toast-b">
        <h3>Achievement!</h3>
        <p>{toast.msg}</p>
      </div>
    </div>
  );
}
