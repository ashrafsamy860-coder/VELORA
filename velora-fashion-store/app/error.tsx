"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("VELORA application error:", error);
  }, [error]);

  return (
    <div className="container page-pad empty-state">
      <span className="eyebrow">Something interrupted the page</span>
      <h1>Please try again.</h1>
      <p>Your saved bag and wishlist are still available.</p>
      <button type="button" className="btn btn-dark" onClick={reset}>RELOAD THIS PAGE</button>
    </div>
  );
}
