import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="label">
        <span className="text-signal">404</span>
        <span className="mx-2 text-border">/</span>
        Not found
      </p>
      <h1 className="mt-6 text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">
        Nothing <em className="font-serif font-normal italic tracking-normal">shipped</em> here.
      </h1>
      <p className="mt-5 max-w-sm text-[15px] text-muted-foreground">The page you&apos;re after doesn&apos;t exist — or it moved.</p>
      <Link href="/" className="btn-primary mt-9">
        Back to home
      </Link>
    </main>
  );
}
