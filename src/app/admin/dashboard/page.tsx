"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LogOut, User, Briefcase, Code, LayoutGrid, Mail, Zap, Plus, Trash2, Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import type { PortfolioData, Project, Experience, Skill } from "@/lib/types";
import { dummyData } from "@/lib/dummy-data";

const TABS = [
  { id: "hero", label: "Hero", icon: Zap },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: LayoutGrid },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Code },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function Dashboard() {
  const router = useRouter();
  const [data, setData] = useState<PortfolioData>(dummyData);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/portfolio")
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => {});
  }, []);

  const logout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin");
  };

  const save = async (section: string, payload: unknown) => {
    setSaving(section);
    try {
      const res = await fetch(`/api/admin/${section}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        toast.success(`${section.charAt(0).toUpperCase() + section.slice(1)} saved!`);
      } else {
        toast.error("Failed to save. Check Supabase connection.");
      }
    } finally {
      setSaving(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed background */}
      <div className="fixed inset-0 -z-10">
        <div className="orb-2 absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle at center, var(--purple) 0%, transparent 70%)" }} />
      </div>

      {/* Top bar */}
      <header className="sticky top-0 z-50 glass border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
              <Zap className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="font-semibold text-sm">Portfolio CMS</span>
          </div>
          <Button variant="ghost" size="sm" onClick={logout} className="text-muted-foreground hover:text-destructive">
            <LogOut className="h-3.5 w-3.5 mr-1.5" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
          <p className="text-sm text-muted-foreground mb-8">Manage your portfolio content</p>

          <Tabs defaultValue="hero">
            <TabsList className="flex flex-wrap gap-1 h-auto p-1 mb-8 glass border">
              {TABS.map(({ id, label, icon: Icon }) => (
                <TabsTrigger key={id} value={id} className="flex items-center gap-1.5 text-xs rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Icon className="h-3 w-3" />
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* HERO */}
            <TabsContent value="hero">
              <HeroEditor data={data} setData={setData} onSave={() => save("hero", data.hero)} saving={saving === "hero"} />
            </TabsContent>

            {/* ABOUT */}
            <TabsContent value="about">
              <AboutEditor data={data} setData={setData} onSave={() => save("about", data.about)} saving={saving === "about"} />
            </TabsContent>

            {/* PROJECTS */}
            <TabsContent value="projects">
              <ProjectsEditor data={data} setData={setData} onSave={() => save("projects", data.projects)} saving={saving === "projects"} />
            </TabsContent>

            {/* EXPERIENCE */}
            <TabsContent value="experience">
              <ExperienceEditor data={data} setData={setData} onSave={() => save("experience", data.experience)} saving={saving === "experience"} />
            </TabsContent>

            {/* SKILLS */}
            <TabsContent value="skills">
              <SkillsEditor data={data} setData={setData} onSave={() => save("skills", data.skills)} saving={saving === "skills"} />
            </TabsContent>

            {/* CONTACT */}
            <TabsContent value="contact">
              <ContactEditor data={data} setData={setData} onSave={() => save("contact", data.contact)} saving={saving === "contact"} />
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}

/* ──────────────────────────────────────────────────── */
/* Section editors                                     */
/* ──────────────────────────────────────────────────── */

function SaveBar({ onSave, saving }: { onSave: () => void; saving: boolean }) {
  return (
    <div className="flex justify-end mt-6">
      <Button onClick={onSave} disabled={saving} className="rounded-xl"
        style={{ background: "linear-gradient(135deg, var(--pink) 0%, var(--purple) 100%)" }}>
        <Save className="h-4 w-4 mr-2" />
        {saving ? "Saving..." : "Save Changes"}
      </Button>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{label}</Label>
      {children}
    </div>
  );
}

function HeroEditor({ data, setData, onSave, saving }: { data: PortfolioData; setData: React.Dispatch<React.SetStateAction<PortfolioData>>; onSave: () => void; saving: boolean }) {
  const h = data.hero;
  const set = (key: string, val: string) => setData((d) => ({ ...d, hero: { ...d.hero, [key]: val } }));
  return (
    <div className="glass rounded-2xl p-6 space-y-4">
      <h2 className="font-semibold mb-4">Hero Section</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Name"><Input value={h.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label="Title"><Input value={h.title} onChange={(e) => set("title", e.target.value)} /></Field>
        <Field label="CTA Primary Text"><Input value={h.cta_primary_text} onChange={(e) => set("cta_primary_text", e.target.value)} /></Field>
        <Field label="CTA Primary Link"><Input value={h.cta_primary_link} onChange={(e) => set("cta_primary_link", e.target.value)} /></Field>
        <Field label="CTA Secondary Text"><Input value={h.cta_secondary_text} onChange={(e) => set("cta_secondary_text", e.target.value)} /></Field>
        <Field label="CTA Secondary Link"><Input value={h.cta_secondary_link} onChange={(e) => set("cta_secondary_link", e.target.value)} /></Field>
        <Field label="Resume URL"><Input value={h.resume_url} onChange={(e) => set("resume_url", e.target.value)} /></Field>
        <Field label="Avatar URL"><Input value={h.avatar_url} onChange={(e) => set("avatar_url", e.target.value)} /></Field>
      </div>
      <Field label="Subtitle"><Input value={h.subtitle} onChange={(e) => set("subtitle", e.target.value)} /></Field>
      <Field label="Description"><Textarea value={h.description} onChange={(e) => set("description", e.target.value)} rows={3} /></Field>
      <SaveBar onSave={onSave} saving={saving} />
    </div>
  );
}

function AboutEditor({ data, setData, onSave, saving }: { data: PortfolioData; setData: React.Dispatch<React.SetStateAction<PortfolioData>>; onSave: () => void; saving: boolean }) {
  const a = data.about;
  const set = (key: string, val: string | number) => setData((d) => ({ ...d, about: { ...d.about, [key]: val } }));
  return (
    <div className="glass rounded-2xl p-6 space-y-4">
      <h2 className="font-semibold mb-4">About Section</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Location"><Input value={a.location} onChange={(e) => set("location", e.target.value)} /></Field>
        <Field label="Availability"><Input value={a.availability} onChange={(e) => set("availability", e.target.value)} /></Field>
        <Field label="Years Experience"><Input type="number" value={a.years_experience} onChange={(e) => set("years_experience", parseInt(e.target.value) || 0)} /></Field>
        <Field label="Projects Count"><Input type="number" value={a.projects_count} onChange={(e) => set("projects_count", parseInt(e.target.value) || 0)} /></Field>
        <Field label="Clients Count"><Input type="number" value={a.clients_count} onChange={(e) => set("clients_count", parseInt(e.target.value) || 0)} /></Field>
        <Field label="Image URL"><Input value={a.image_url} onChange={(e) => set("image_url", e.target.value)} /></Field>
      </div>
      <Field label="Bio (separate paragraphs with blank line)">
        <Textarea value={a.bio} onChange={(e) => set("bio", e.target.value)} rows={6} />
      </Field>
      <SaveBar onSave={onSave} saving={saving} />
    </div>
  );
}

function ProjectsEditor({ data, setData, onSave, saving }: { data: PortfolioData; setData: React.Dispatch<React.SetStateAction<PortfolioData>>; onSave: () => void; saving: boolean }) {
  const projects = data.projects;

  const update = (id: string, key: keyof Project, val: unknown) =>
    setData((d) => ({ ...d, projects: d.projects.map((p) => (p.id === id ? { ...p, [key]: val } : p)) }));

  const remove = (id: string) =>
    setData((d) => ({ ...d, projects: d.projects.filter((p) => p.id !== id) }));

  const add = () =>
    setData((d) => ({
      ...d,
      projects: [
        ...d.projects,
        { id: Date.now().toString(), title: "New Project", description: "", tech_stack: [], github_url: "", live_url: "", image_url: "", featured: false, order_index: d.projects.length + 1 },
      ],
    }));

  return (
    <div className="space-y-4">
      {projects.map((p) => (
        <div key={p.id} className="glass rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">{p.title || "Untitled"}</h3>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                <input type="checkbox" checked={p.featured} onChange={(e) => update(p.id, "featured", e.target.checked)} className="accent-primary" />
                Featured
              </label>
              <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => remove(p.id)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Title"><Input value={p.title} onChange={(e) => update(p.id, "title", e.target.value)} /></Field>
            <Field label="Tech Stack (comma separated)">
              <Input value={p.tech_stack.join(", ")} onChange={(e) => update(p.id, "tech_stack", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} />
            </Field>
            <Field label="GitHub URL"><Input value={p.github_url} onChange={(e) => update(p.id, "github_url", e.target.value)} /></Field>
            <Field label="Live URL"><Input value={p.live_url} onChange={(e) => update(p.id, "live_url", e.target.value)} /></Field>
          </div>
          <Field label="Description">
            <Textarea value={p.description} onChange={(e) => update(p.id, "description", e.target.value)} rows={2} />
          </Field>
        </div>
      ))}
      <Button variant="outline" onClick={add} className="w-full border-dashed rounded-xl">
        <Plus className="h-4 w-4 mr-2" /> Add Project
      </Button>
      <SaveBar onSave={onSave} saving={saving} />
    </div>
  );
}

function ExperienceEditor({ data, setData, onSave, saving }: { data: PortfolioData; setData: React.Dispatch<React.SetStateAction<PortfolioData>>; onSave: () => void; saving: boolean }) {
  const experience = data.experience;

  const update = (id: string, key: keyof Experience, val: unknown) =>
    setData((d) => ({ ...d, experience: d.experience.map((e) => (e.id === id ? { ...e, [key]: val } : e)) }));

  const remove = (id: string) =>
    setData((d) => ({ ...d, experience: d.experience.filter((e) => e.id !== id) }));

  const add = () =>
    setData((d) => ({
      ...d,
      experience: [
        ...d.experience,
        { id: Date.now().toString(), company: "Company", role: "Role", start_date: "2024-01", end_date: null, description: "", logo_url: "", location: "", order_index: d.experience.length + 1 },
      ],
    }));

  return (
    <div className="space-y-4">
      {experience.map((exp) => (
        <div key={exp.id} className="glass rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">{exp.role} @ {exp.company}</h3>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => remove(exp.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Company"><Input value={exp.company} onChange={(e) => update(exp.id, "company", e.target.value)} /></Field>
            <Field label="Role"><Input value={exp.role} onChange={(e) => update(exp.id, "role", e.target.value)} /></Field>
            <Field label="Start Date (YYYY-MM)"><Input value={exp.start_date} onChange={(e) => update(exp.id, "start_date", e.target.value)} /></Field>
            <Field label="End Date (YYYY-MM or leave blank)"><Input value={exp.end_date ?? ""} onChange={(e) => update(exp.id, "end_date", e.target.value || null)} /></Field>
            <Field label="Location"><Input value={exp.location} onChange={(e) => update(exp.id, "location", e.target.value)} /></Field>
          </div>
          <Field label="Description">
            <Textarea value={exp.description} onChange={(e) => update(exp.id, "description", e.target.value)} rows={3} />
          </Field>
        </div>
      ))}
      <Button variant="outline" onClick={add} className="w-full border-dashed rounded-xl">
        <Plus className="h-4 w-4 mr-2" /> Add Experience
      </Button>
      <SaveBar onSave={onSave} saving={saving} />
    </div>
  );
}

function SkillsEditor({ data, setData, onSave, saving }: { data: PortfolioData; setData: React.Dispatch<React.SetStateAction<PortfolioData>>; onSave: () => void; saving: boolean }) {
  const skills = data.skills;
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  const update = (id: string, key: keyof Skill, val: string) =>
    setData((d) => ({ ...d, skills: d.skills.map((s) => (s.id === id ? { ...s, [key]: val } : s)) }));

  const remove = (id: string) =>
    setData((d) => ({ ...d, skills: d.skills.filter((s) => s.id !== id) }));

  const add = () =>
    setData((d) => ({
      ...d,
      skills: [...d.skills, { id: Date.now().toString(), name: "New Skill", category: "Frontend", icon: "⭐", order_index: d.skills.length + 1 }],
    }));

  return (
    <div className="space-y-6">
      {categories.map((cat) => (
        <div key={cat} className="glass rounded-2xl p-5">
          <h3 className="font-semibold text-sm mb-4 text-primary">{cat}</h3>
          <div className="space-y-2">
            {skills.filter((s) => s.category === cat).map((skill) => (
              <div key={skill.id} className="flex items-center gap-2">
                <Input className="w-12 text-center text-lg p-1" value={skill.icon} onChange={(e) => update(skill.id, "icon", e.target.value)} />
                <Input value={skill.name} onChange={(e) => update(skill.id, "name", e.target.value)} className="flex-1" />
                <Input value={skill.category} onChange={(e) => update(skill.id, "category", e.target.value)} className="w-28" />
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive shrink-0" onClick={() => remove(skill.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      ))}
      <Button variant="outline" onClick={add} className="w-full border-dashed rounded-xl">
        <Plus className="h-4 w-4 mr-2" /> Add Skill
      </Button>
      <SaveBar onSave={onSave} saving={saving} />
    </div>
  );
}

function ContactEditor({ data, setData, onSave, saving }: { data: PortfolioData; setData: React.Dispatch<React.SetStateAction<PortfolioData>>; onSave: () => void; saving: boolean }) {
  const c = data.contact;
  const set = (key: string, val: string) => setData((d) => ({ ...d, contact: { ...d.contact, [key]: val } }));
  return (
    <div className="glass rounded-2xl p-6 space-y-4">
      <h2 className="font-semibold mb-4">Contact Section</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Email"><Input value={c.email} onChange={(e) => set("email", e.target.value)} /></Field>
        <Field label="Phone"><Input value={c.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
        <Field label="Location"><Input value={c.location} onChange={(e) => set("location", e.target.value)} /></Field>
        <Field label="GitHub URL"><Input value={c.github_url} onChange={(e) => set("github_url", e.target.value)} /></Field>
        <Field label="LinkedIn URL"><Input value={c.linkedin_url} onChange={(e) => set("linkedin_url", e.target.value)} /></Field>
        <Field label="Twitter URL"><Input value={c.twitter_url} onChange={(e) => set("twitter_url", e.target.value)} /></Field>
      </div>
      <Field label="Availability Message">
        <Textarea value={c.availability_message} onChange={(e) => set("availability_message", e.target.value)} rows={3} />
      </Field>
      <SaveBar onSave={onSave} saving={saving} />
    </div>
  );
}
