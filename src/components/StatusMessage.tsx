import type { RequestStatus } from '../types/crypto';

interface Props {
  status: RequestStatus;
  message: string;
}

export default function StatusMessage({
  status,
  message,
}: Props) {
  return (
    <p
      className={`status-message ${status}`}
      role={status === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      {message}
    </p>
  );
}