import { notFound } from "next/navigation";
import { MENU, SINGLETONS, COLLECTIONS } from "../../../../lib/schema.mjs";
import Manager from "../../../../components/admin/Manager";

export default async function Page({ params }) {
  const { slug } = await params;
  const menu = MENU.find((m) => m.slug === slug);
  if (!menu) notFound();
  return <Manager menu={menu} singletonDef={menu.singleton ? SINGLETONS[menu.singleton] : null} collectionDef={menu.collection ? COLLECTIONS[menu.collection] : null} />;
}
