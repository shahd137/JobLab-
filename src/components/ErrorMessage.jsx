function ErrorMessage({ message, onRetry }) {
  return (
    <div className="jh-error">
      <h3>Something went wrong</h3>
      <p>{message}</p>

      <button onClick={onRetry}>
        Try Again
      </button>
    </div>
  );
}
export default ErrorMessage;