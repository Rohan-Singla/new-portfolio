import { dummyData } from "./dummy-data";
import type { PortfolioData } from "./types";

export async function getPortfolioData(): Promise<PortfolioData> {
  // When Supabase is configured, fetch from DB. Otherwise fall back to dummy data.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url === "YOUR_SUPABASE_URL") {
    return dummyData;
  }

  try {
    const { getServiceClient } = await import("./supabase");
    const db = getServiceClient();

    const [
      { data: hero },
      { data: about },
      { data: projects },
      { data: experience },
      { data: skills },
      { data: contact },
    ] = await Promise.all([
      db.from("hero").select("*").single(),
      db.from("about").select("*").single(),
      db.from("projects").select("*").order("order_index"),
      db.from("experience").select("*").order("order_index"),
      db.from("skills").select("*").order("order_index"),
      db.from("contact").select("*").single(),
    ]);

    if (!hero || !about || !contact) return dummyData;

    return {
      hero,
      about,
      projects: projects ?? [],
      experience: experience ?? [],
      skills: skills ?? [],
      contact,
    };
  } catch {
    return dummyData;
  }
}
