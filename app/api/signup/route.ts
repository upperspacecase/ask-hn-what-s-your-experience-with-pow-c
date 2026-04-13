import { NextResponse } from "next/server";

export const runtime = "edge";

type Signup = { email: string; project?: string; ts: string };
const memory: Signup[] = [];

export async function POST(req: Request) {
  let body: Partial<Signup> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad-json" }, { status: 400 });
  }
  const email = (body.email ?? "").toString().trim();
  const project = (body.project ?? "").toString().trim().slice(0, 200);
  if (!email.includes("@") || email.length > 200) {
    return NextResponse.json({ ok: false, error: "bad-email" }, { status: 400 });
  }
  memory.push({ email, project, ts: new Date().toISOString() });
  console.log(`[pow-c signup] ${email} :: ${project}`);
  return NextResponse.json({ ok: true });
}
