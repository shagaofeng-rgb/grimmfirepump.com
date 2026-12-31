import ProductList, { generateMetadata as listMetadata } from "../catalog-results/view";

export const dynamic = "force-static";
export const revalidate = 3600;

export function generateMetadata() {
  return listMetadata({ searchParams: Promise.resolve({}) });
}

export default function Directory() {
  return ProductList({ searchParams: Promise.resolve({}) });
}
