import { Button, Container } from "@/components/ui";
export default function NotFound() {
  return (
    <Container className="py-48 text-center">
      <p className="text-xs font-bold uppercase tracking-[.3em] text-steel">Error 404</p>
      <h1 className="font-display mt-4 text-[clamp(4rem,14vw,12rem)]">Off road</h1>
      <p className="mx-auto mt-4 max-w-md text-ink/60">The page you were looking for has taken a different route.</p>
      <Button href="/" className="mt-8" size="lg">Back to home</Button>
    </Container>
  );
}
