import saved from "@/data/files.json";
import { newestReleased } from "@/lib/released";

export const dynamic = "force-static";

export async function GET() {
  const { files } = await newestReleased(process.env.GITHUB_TOKEN);
  const known = new Set(saved.map(({ sha256 }) => sha256));
  return Response.json([...files.filter(({ sha256 }) => !known.has(sha256)), ...saved]);
}
