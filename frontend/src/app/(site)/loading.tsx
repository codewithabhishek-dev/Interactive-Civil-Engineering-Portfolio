export default function Loading() {
  return (
    <div
      className="container-page min-h-svh pt-40"
      role="status"
      aria-label="Loading"
    >
      <div className="bg-muted h-16 w-72 animate-pulse" />
      <div className="bg-muted mt-8 h-4 w-96 max-w-full animate-pulse" />
    </div>
  );
}
