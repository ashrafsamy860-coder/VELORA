import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container page-pad empty-state">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>We could not find that piece.</h1>
      <p>The link may be outdated or the page may have moved.</p>
      <Link href="/shop" className="btn btn-dark">RETURN TO THE COLLECTION</Link>
    </div>
  );
}
