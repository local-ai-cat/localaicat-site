import type { Metadata } from "next";
import styles from "./vercel-x.module.css";

// Unlisted: not in the sitemap, not linked from any page, and asks search engines to stay away.
// The one-minute film for the Vercel X application (4 Dec 2026), served from our own site.
export const metadata: Metadata = {
  title: "Hello, Vercel X",
  description: "A one-minute film from Local AI Cat.",
  robots: { index: false, follow: false, nocache: true }
};

export default function VercelXPage(): React.JSX.Element {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Hello, Vercel X</h1>
      <p className={styles.lede}>
        A one-minute film from Local AI Cat, made on our Mac with the Cat&apos;s own film tools and local voices.
      </p>
      <video
        className={styles.film}
        src="/films/hello-vercel-x.mp4"
        poster="/films/hello-vercel-x.jpg"
        controls
        playsInline
        preload="metadata"
      />
    </main>
  );
}
