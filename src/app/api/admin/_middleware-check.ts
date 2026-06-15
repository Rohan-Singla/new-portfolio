import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function requireAdmin() {
  const store = await cookies();
  const token = store.get("admin-token");
  if (!token || token.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}
