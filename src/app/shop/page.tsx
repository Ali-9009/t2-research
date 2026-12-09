import ShopClient from "@/components/shop/ShopClient";

export const metadata = {
  title: "Shop Research Products | T² Research Labs",
  description: "Browse the T² Research Labs research product collection.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const params = await searchParams;
  return <ShopClient initialSearch={params?.search || ""} />;
}
