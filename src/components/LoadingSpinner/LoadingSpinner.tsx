import './LoadingSpinner.css';

type LoadingSpinnerProps = {
  message: string;
};

export function LoadingSpinner({ message }: LoadingSpinnerProps) {
  return (
    <output className="loading-spinner">
      <div className="loading-spinner-circle" aria-hidden="true" />
      <p>{message}</p>
    </output>
  );
}
