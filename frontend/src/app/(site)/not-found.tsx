import { LinkButton } from "@/components/shared/LinkButton";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-svh flex-col items-center justify-center gap-6 pt-24 text-center">
      <p className="section-label">Error 404</p>
      <h1 className="text-display">Page not found</h1>
      <p className="text-muted-foreground max-w-md text-lg">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <LinkButton href="/">Back to home</LinkButton>
        <LinkButton href="/#projects" variant="outline">
          View projects
        </LinkButton>
      </div>
    </div>
  );
}
