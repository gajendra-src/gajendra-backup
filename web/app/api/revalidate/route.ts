import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const SECRET = process.env.REVALIDATE_SECRET ?? "";

export async function POST(req: NextRequest) {
  if (!SECRET) {
    return Response.json({ ok: false, error: "REVALIDATE_SECRET not configured" }, { status: 500 });
  }

  const provided = req.headers.get("x-revalidate-secret");
  if (provided !== SECRET) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  let body: { paths?: unknown; reason?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  const paths = Array.isArray(body.paths) ? (body.paths as unknown[]).filter((p): p is string => typeof p === "string") : [];
  if (paths.length === 0) {
    return Response.json({ ok: false, error: "no paths" }, { status: 400 });
  }

  const results: { path: string; ok: boolean; error?: string }[] = [];
  for (const p of paths) {
    try {
      revalidatePath(p);
      results.push({ path: p, ok: true });
    } catch (err) {
      results.push({ path: p, ok: false, error: err instanceof Error ? err.message : String(err) });
    }
  }

  console.log(`[revalidate] ${typeof body.reason === "string" ? body.reason : "?"} → ${paths.join(", ")}`);
  return Response.json({ ok: true, count: results.length, results });
}
