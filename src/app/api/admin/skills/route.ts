import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "../_middleware-check";
import { getServiceClient } from "@/lib/supabase";

export async function PUT(req: NextRequest) {
  const err = await requireAdmin();
  if (err) return err;

  const skills = await req.json();
  const db = getServiceClient();

  await db.from("skills").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  const { error } = await db.from("skills").insert(skills);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
