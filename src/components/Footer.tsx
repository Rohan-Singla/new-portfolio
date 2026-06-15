"use client";

export function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-border/50 py-8 px-4 text-center">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()}{" "}
        <span className="gradient-text font-semibold">{name}</span>. Built with Next.js &
        Supabase.
      </p>
    </footer>
  );
}
