import FutureFarmsSite from "../components/FutureFarmsSite";
import { getSite } from "../lib/data";

export const dynamic = "force-dynamic"; // always fresh: admin edits show immediately

export default async function Page() {
  let data;
  try { data = await getSite(); } catch (e) {
    return <main style={{ padding: 40, fontFamily: "sans-serif" }}><h1>Website is being set up</h1><p>The database is not connected yet. Add DATABASE_URL and run <code>npm run db:setup</code>.</p></main>;
  }
  return <FutureFarmsSite data={data} />;
}
