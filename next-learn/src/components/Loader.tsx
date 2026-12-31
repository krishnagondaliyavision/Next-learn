interface LoaderProps {
  message?: string;
}

export function Loader({ message = 'Loading...' }: LoaderProps) {
  return (
    <div className="card center">
      <p>{message}</p>
    </div>
  );
}
