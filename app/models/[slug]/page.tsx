import { notFound } from "next/navigation";
import Showroom from "../../Showroom";
import { cars } from "../../cars";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return cars.map((c) => ({ slug: c.id }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title:
      "Ferrari " + cars.find((c) => c.id === slug)?.name + " — Характеристики",
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const i = cars.findIndex((c) => c.id === slug);
  if (i < 0) notFound();
  return <Showroom detail={i} />;
}
