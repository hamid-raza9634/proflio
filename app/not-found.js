import Link from "next/link";
export default function NotFound() {
  return <main className="not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>This page went off the grid.</h1><p>The page you are looking for may have moved or no longer exists.</p><Link className="button button-primary" href="/">Back to home <span>↗</span></Link></main>;
}
