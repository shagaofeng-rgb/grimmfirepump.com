import ProductPage from "../../catalog-results/[slug]/view";
export { generateMetadata } from "../../catalog-results/[slug]/view";

// Only the unprefixed English overview uses ISR. The tab URLs are live.
export const dynamic = "force-static";
export const revalidate = 3600;
export function generateStaticParams() { return []; }

export default function Overview({ params }: { params: Promise<{ slug: string }> }) {
  return ProductPage({ params, searchParams: Promise.resolve({}) });
}
