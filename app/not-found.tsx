import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="site-main">
      <h1>Page not found</h1>
      <p>Could not find the requested resource. Head back <Link href="/">home</Link>.</p>
    </main>
  );
}
