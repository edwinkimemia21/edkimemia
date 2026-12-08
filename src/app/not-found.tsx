import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <Container>
        <p className="font-heading text-7xl font-bold text-navy/15">404</p>
        <h1 className="mt-2 font-heading text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-navy/65">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white">Home</Link>
          <Link href="/articles" className="rounded-full border border-navy/15 bg-white px-6 py-3 text-sm font-bold">Articles</Link>
        </div>
      </Container>
    </div>
  );
}
