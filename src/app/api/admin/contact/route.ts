import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "../_middleware-check";
import { getServiceClient } from "@/lib/supabase";

export async function PUT(req: NextRequest) {
  const err = await requireAdmin();
  if (err) return err;

  const body = await req.json();
  const db = getServiceClient();

  const { error } = await db.from("contact").upsert({ id: 1, ...body });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
