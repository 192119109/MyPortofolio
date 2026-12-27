"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Save,
  RotateCcw,
  ExternalLink,
  Plus,
  Trash2,
  User,
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Image as ImageIcon,
  FileJson,
  Cloud,
  HardDrive,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  LogOut,
  Upload,
} from "lucide-react";
import type {
  AccentColor,
  LocalizedText,
  PortfolioData,
  WorkCompany,
} from "@/types/portfolio";

type TabId =
  | "profile"
  | "work"
  | "education"
  | "skills"
  | "certificates"
  | "gallery"
  | "json";

const TABS: { id: TabId; label: string; icon: typeof User }[] = [
  { id: "profile", label: "Profile & Contact", icon: User },
  { id: "work", label: "Work Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills & Languages", icon: Code2 },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "gallery", label: "Awards Gallery", icon: ImageIcon },
  { id: "json", label: "Raw JSON", icon: FileJson },
];

const ACCENT_OPTIONS: AccentColor[] = [
  "blue",
  "indigo",
  "rose",
  "emerald",
  "purple",
  "amber",
];

const INPUT_CLASS =
  "w-full rounded-xl bg-neutral-900/80 border border-white/10 px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40 transition";

const LABEL_CLASS =
  "block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1.5";

function ImageUploadField({
  label,
  value,
  folder,
  onUploaded,
  previewClassName = "w-16 h-16 rounded-xl object-cover",
}: {
  label: string;
  value: string;
  folder: "profile" | "logos" | "gallery";
  onUploaded: (url: string, detectedOrientation?: "landscape" | "portrait") => void;
  previewClassName?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const detectFileOrientation = (
    file: File
  ): Promise<"landscape" | "portrait" | undefined> =>
    new Promise((resolve) => {
      const objectUrl = URL.createObjectURL(file);
      const img = new window.Image();
      img.onload = () => {
        const orientation =
          img.naturalHeight > img.naturalWidth ? "portrait" : "landscape";
        URL.revokeObjectURL(objectUrl);
        resolve(orientation);
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(undefined);
      };
      img.src = objectUrl;
    });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);
    try {
      const detectedOrientation = await detectFileOrientation(file);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Gagal upload gambar.");
      }
      onUploaded(result.url, detectedOrientation);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Gagal upload gambar."
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <span className={LABEL_CLASS}>{label}</span>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-neutral-900/60 p-3">
        <div
          className={`flex-shrink-0 overflow-hidden rounded-xl border flex items-center justify-center ${
            value
              ? "border-white/10 bg-neutral-950"
              : "border-dashed border-white/20 bg-neutral-950/80"
          }`}
        >
          {value ? (
            <img src={value} alt={label} className={previewClassName} />
          ) : (
            <div
              className={`${previewClassName} flex flex-col items-center justify-center gap-1 text-neutral-500`}
            >
              <ImageIcon size={20} />
              <span className="text-[9px] font-mono">No Image</span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-[180px] space-y-1.5">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-200 border border-blue-500/30 px-3.5 py-2 text-xs sm:text-sm font-medium transition disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Upload size={15} />
            )}
            <span>{uploading ? "Mengupload..." : "Upload Gambar"}</span>
          </button>
          <p className="text-[11px] text-neutral-500">
            JPG, PNG, WebP, GIF, SVG • Maks. 4.5 MB (klik <strong>Save ke Cloud</strong> setelah upload)
          </p>
          {uploadError && (
            <p className="text-xs text-rose-400">{uploadError}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function LocalizedInputs({
  label,
  value,
  onChange,
  multiline = false,
  placeholderEn = "",
  placeholderJp = "",
}: {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
  placeholderEn?: string;
  placeholderJp?: string;
}) {
  return (
    <div className="space-y-2">
      <span className={LABEL_CLASS}>{label}</span>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <span className="text-[11px] font-mono text-blue-400 mb-1 block">EN</span>
          {multiline ? (
            <textarea
              rows={3}
              value={value.en}
              placeholder={placeholderEn}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className={INPUT_CLASS}
            />
          ) : (
            <input
              type="text"
              value={value.en}
              placeholder={placeholderEn}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className={INPUT_CLASS}
            />
          )}
        </div>
        <div>
          <span className="text-[11px] font-mono text-indigo-400 mb-1 block">JP</span>
          {multiline ? (
            <textarea
              rows={3}
              value={value.jp}
              placeholder={placeholderJp}
              onChange={(e) => onChange({ ...value, jp: e.target.value })}
              className={INPUT_CLASS}
            />
          ) : (
            <input
              type="text"
              value={value.jp}
              placeholder={placeholderJp}
              onChange={(e) => onChange({ ...value, jp: e.target.value })}
              className={INPUT_CLASS}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminEditor({
  initialData,
  initialSource,
}: {
  initialData: PortfolioData;
  initialSource: "blob" | "local";
}) {
  const router = useRouter();
  const [data, setData] = useState<PortfolioData>(initialData);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };
  const [source, setSource] = useState<"blob" | "local">(initialSource);
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [selectedCompanyIdx, setSelectedCompanyIdx] = useState(0);
  const [rawJson, setRawJson] = useState(() => JSON.stringify(initialData, null, 2));
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const updateData = (updater: (prev: PortfolioData) => PortfolioData) => {
    setData((prev) => {
      const next = updater(prev);
      setRawJson(JSON.stringify(next, null, 2));
      setJsonError(null);
      return next;
    });
  };

  const validateBeforeSave = (payload: PortfolioData): string[] => {
    const errors: string[] = [];

    if (!payload.profile.name.en.trim()) errors.push("Profile: Nama (EN) masih kosong.");
    if (!payload.profile.role.en.trim()) errors.push("Profile: Role (EN) masih kosong.");
    if (!payload.profile.bio.en.trim()) errors.push("Profile: Bio (EN) masih kosong.");
    if (!payload.profile.email.trim()) errors.push("Profile: Email masih kosong.");
    if (!payload.profile.avatar.trim()) errors.push("Profile: Foto profil belum diupload.");

    payload.workHistory.companies.forEach((c, idx) => {
      if (!c.name.trim()) errors.push(`Work Experience #${idx + 1}: Short Name masih kosong.`);
      if (!c.fullName.trim()) errors.push(`Work Experience #${idx + 1}: Full Company Name masih kosong.`);
      if (!c.logo.trim()) errors.push(`Work Experience #${idx + 1}: Logo perusahaan belum diupload.`);
    });

    payload.certificates.forEach((cert, idx) => {
      if (!cert.title.en.trim()) errors.push(`Certificate #${idx + 1}: Title (EN) masih kosong.`);
      if (!cert.issuer.trim()) errors.push(`Certificate #${idx + 1}: Issuer masih kosong.`);
      if (!cert.date.trim()) errors.push(`Certificate #${idx + 1}: Date masih kosong.`);
    });

    payload.skills.forEach((skill, idx) => {
      if (!skill.name.trim()) errors.push(`Skill #${idx + 1}: Nama skill masih kosong.`);
    });

    payload.languages.forEach((item, idx) => {
      if (!item.name.en.trim()) errors.push(`Language #${idx + 1}: Nama bahasa (EN) masih kosong.`);
      if (!item.level.en.trim()) errors.push(`Language #${idx + 1}: Level (EN) masih kosong.`);
    });

    payload.gallery.items.forEach((item, idx) => {
      if (!item.src.trim()) errors.push(`Awards Gallery #${idx + 1}: Gambar belum diupload.`);
      if (!item.title.en.trim()) errors.push(`Awards Gallery #${idx + 1}: Title (EN) masih kosong.`);
      if (!item.issuer.en.trim()) errors.push(`Awards Gallery #${idx + 1}: Issuer (EN) masih kosong.`);
    });

    return errors;
  };

  const handleSave = async () => {
    if (activeTab === "json" && jsonError) {
      setStatusMsg({ type: "error", text: "Perbaiki error JSON sebelum menyimpan." });
      return;
    }

    const validationErrors = validateBeforeSave(data);
    if (validationErrors.length > 0) {
      const preview = validationErrors.slice(0, 3).join(" • ");
      const extra =
        validationErrors.length > 3
          ? ` (+${validationErrors.length - 3} field lainnya)`
          : "";
      setStatusMsg({
        type: "error",
        text: `Tidak bisa menyimpan, lengkapi dulu: ${preview}${extra}`,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data }),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Gagal menyimpan data.");
      }
      setSource("blob");
      setStatusMsg({
        type: "success",
        text: "Berhasil disimpan ke Vercel Blob! Halaman utama langsung terupdate.",
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefault = async () => {
    const confirmed = window.confirm(
      "Reset semua konten di Vercel Blob kembali ke data default lokal?"
    );
    if (!confirmed) return;

    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true }),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Gagal reset data.");
      }
      const fresh = await fetch("/api/portfolio").then((r) => r.json());
      if (fresh?.data) {
        setData(fresh.data);
        setRawJson(JSON.stringify(fresh.data, null, 2));
        setSource("blob");
      }
      setStatusMsg({
        type: "success",
        text: "Konten berhasil di-reset ke default dan disimpan ke Vercel Blob.",
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal reset data.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleRawJsonChange = (value: string) => {
    setRawJson(value);
    try {
      const parsed = JSON.parse(value) as PortfolioData;
      if (!parsed.profile || !parsed.workHistory) {
        setJsonError("JSON valid, tetapi struktur portfolio tidak lengkap.");
        return;
      }
      setData(parsed);
      setJsonError(null);
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : "JSON tidak valid.");
    }
  };

  const activeCompany: WorkCompany | undefined =
    data.workHistory.companies[selectedCompanyIdx] ?? data.workHistory.companies[0];

  const updateActiveCompany = (updater: (c: WorkCompany) => WorkCompany) => {
    if (!activeCompany) return;
    updateData((prev) => ({
      ...prev,
      workHistory: {
        ...prev.workHistory,
        companies: prev.workHistory.companies.map((c, idx) =>
          idx === selectedCompanyIdx ? updater(c) : c
        ),
      },
    }));
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight">
                Portfolio Admin
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                {source === "blob" ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    <Cloud size={12} /> Vercel Blob (Live)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                    <HardDrive size={12} /> Default Lokal (Belum tersimpan di Blob)
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-medium transition"
            >
              <ExternalLink size={15} />
              <span>Lihat Web</span>
            </Link>

            <button
              type="button"
              onClick={handleResetDefault}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-rose-500/15 hover:border-rose-500/30 hover:text-rose-200 px-3.5 py-2 text-xs sm:text-sm font-medium transition disabled:opacity-50"
            >
              <RotateCcw size={15} />
              <span className="hidden sm:inline">Reset Default</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition disabled:opacity-50"
            >
              {saving ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              <span>{saving ? "Menyimpan..." : "Save ke Cloud"}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 text-xs sm:text-sm font-medium text-neutral-300 transition disabled:opacity-50"
              title="Logout"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast / Status Banner */}
      {statusMsg && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div
            className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
              statusMsg.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                : "bg-rose-500/10 border-rose-500/30 text-rose-200"
            }`}
          >
            {statusMsg.type === "success" ? (
              <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertCircle size={18} className="text-rose-400 flex-shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        {/* Sidebar Tabs */}
        <aside className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition border ${
                  isActive
                    ? "bg-blue-600/15 border-blue-500/40 text-white"
                    : "bg-white/[0.02] border-white/5 text-neutral-400 hover:bg-white/5 hover:text-neutral-100"
                }`}
              >
                <Icon size={16} className={isActive ? "text-blue-400" : ""} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Editor Content Panel */}
        <main className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 space-y-6">
          {/* TAB 1: PROFILE & CONTACT */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-b border-white/10 pb-3">
                Profile & Contact
              </h2>

              <LocalizedInputs
                label="Welcome Text"
                value={data.profile.welcome}
                onChange={(welcome) =>
                  updateData((p) => ({ ...p, profile: { ...p.profile, welcome } }))
                }
              />

              <LocalizedInputs
                label="Status Badge (Available)"
                value={data.profile.available}
                onChange={(available) =>
                  updateData((p) => ({ ...p, profile: { ...p.profile, available } }))
                }
              />

              <LocalizedInputs
                label="Full Name"
                value={data.profile.name}
                onChange={(name) =>
                  updateData((p) => ({ ...p, profile: { ...p.profile, name } }))
                }
              />

              <LocalizedInputs
                label="Role / Title"
                value={data.profile.role}
                onChange={(role) =>
                  updateData((p) => ({ ...p, profile: { ...p.profile, role } }))
                }
              />

              <LocalizedInputs
                label="Bio"
                value={data.profile.bio}
                multiline
                onChange={(bio) =>
                  updateData((p) => ({ ...p, profile: { ...p.profile, bio } }))
                }
              />

              <LocalizedInputs
                label="Location"
                value={data.profile.location}
                onChange={(location) =>
                  updateData((p) => ({ ...p, profile: { ...p.profile, location } }))
                }
              />

              <LocalizedInputs
                label="Birth Date / Age"
                value={data.profile.birthInfo}
                onChange={(birthInfo) =>
                  updateData((p) => ({ ...p, profile: { ...p.profile, birthInfo } }))
                }
              />

              <div className="pt-2 border-t border-white/10 space-y-4">
                <ImageUploadField
                  label="Foto Profil (Avatar)"
                  value={data.profile.avatar}
                  folder="profile"
                  previewClassName="w-20 h-20 rounded-xl object-cover"
                  onUploaded={(avatar) =>
                    updateData((p) => ({
                      ...p,
                      profile: { ...p.profile, avatar },
                    }))
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLASS}>Email</label>
                    <input
                      type="email"
                      value={data.profile.email}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          profile: { ...p.profile, email: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Phone Display</label>
                    <input
                      type="text"
                      value={data.profile.phone}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          profile: { ...p.profile, phone: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Phone Link (tel:...)</label>
                    <input
                      type="text"
                      value={data.profile.phoneHref}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          profile: { ...p.profile, phoneHref: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>LinkedIn URL</label>
                    <input
                      type="url"
                      value={data.profile.linkedin}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          profile: { ...p.profile, linkedin: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={LABEL_CLASS}>Instagram URL</label>
                    <input
                      type="url"
                      value={data.profile.instagram}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          profile: { ...p.profile, instagram: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>

              {/* Downloads */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">CV / Document Downloads</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((p) => ({
                        ...p,
                        profile: {
                          ...p.profile,
                          downloads: [
                            ...p.profile.downloads,
                            {
                              label: { en: "New Doc", jp: "新規書類" },
                              href: "/document.pdf",
                              filename: "document.pdf",
                              gradient:
                                "from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border-blue-400/20",
                            },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-lg"
                  >
                    <Plus size={14} /> Tambah Download
                  </button>
                </div>

                {data.profile.downloads.map((dl, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-neutral-900/40 p-4 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-neutral-400">
                        Button #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((p) => ({
                            ...p,
                            profile: {
                              ...p.profile,
                              downloads: p.profile.downloads.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="text-rose-400 hover:text-rose-300 p-1"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <LocalizedInputs
                      label="Label"
                      value={dl.label}
                      onChange={(label) =>
                        updateData((p) => ({
                          ...p,
                          profile: {
                            ...p.profile,
                            downloads: p.profile.downloads.map((item, i) =>
                              i === idx ? { ...item, label } : item
                            ),
                          },
                        }))
                      }
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className={LABEL_CLASS}>File Path / URL</label>
                        <input
                          type="text"
                          value={dl.href}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              profile: {
                                ...p.profile,
                                downloads: p.profile.downloads.map((item, i) =>
                                  i === idx ? { ...item, href: e.target.value } : item
                                ),
                              },
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Download Filename</label>
                        <input
                          type="text"
                          value={dl.filename}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              profile: {
                                ...p.profile,
                                downloads: p.profile.downloads.map((item, i) =>
                                  i === idx
                                    ? { ...item, filename: e.target.value }
                                    : item
                                ),
                              },
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: WORK EXPERIENCE */}
          {activeTab === "work" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-b border-white/10 pb-3">
                Work Experience & Projects
              </h2>

              <LocalizedInputs
                label="Section Title"
                value={data.workHistory.sectionTitle}
                onChange={(sectionTitle) =>
                  updateData((p) => ({
                    ...p,
                    workHistory: { ...p.workHistory, sectionTitle },
                  }))
                }
              />

              <LocalizedInputs
                label="Section Subtitle"
                value={data.workHistory.sectionSubtitle}
                multiline
                onChange={(sectionSubtitle) =>
                  updateData((p) => ({
                    ...p,
                    workHistory: { ...p.workHistory, sectionSubtitle },
                  }))
                }
              />

              {/* Company selector */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {data.workHistory.companies.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCompanyIdx(idx)}
                        className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition ${
                          selectedCompanyIdx === idx
                            ? "bg-blue-600/20 border-blue-500/40 text-white"
                            : "bg-neutral-900/60 border-white/10 text-neutral-400 hover:text-white"
                        }`}
                      >
                        {c.name || `Company #${idx + 1}`}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const newCompany: WorkCompany = {
                        id: `company-${Date.now()}`,
                        name: "",
                        fullName: "",
                        logo: "",
                        badge: { en: "", jp: "" },
                        role: { en: "", jp: "" },
                        period: { en: "", jp: "" },
                        durationBadge: { en: "", jp: "" },
                        accentColor: "emerald",
                        responsibilities: [],
                        projects: [],
                      };
                      updateData((p) => ({
                        ...p,
                        workHistory: {
                          ...p.workHistory,
                          companies: [...p.workHistory.companies, newCompany],
                        },
                      }));
                      setSelectedCompanyIdx(data.workHistory.companies.length);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-2 rounded-lg"
                  >
                    <Plus size={14} /> Tambah Perusahaan
                  </button>
                </div>

                {activeCompany && (
                  <div className="rounded-2xl border border-white/10 bg-neutral-900/40 p-5 space-y-5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <h3 className="font-bold text-lg">{activeCompany.fullName}</h3>
                      {data.workHistory.companies.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            updateData((p) => ({
                              ...p,
                              workHistory: {
                                ...p.workHistory,
                                companies: p.workHistory.companies.filter(
                                  (_, i) => i !== selectedCompanyIdx
                                ),
                              },
                            }));
                            setSelectedCompanyIdx(0);
                          }}
                          className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300"
                        >
                          <Trash2 size={14} /> Hapus Perusahaan
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className={LABEL_CLASS}>Short Name (Tab)</label>
                        <input
                          type="text"
                          value={activeCompany.name}
                          onChange={(e) =>
                            updateActiveCompany((c) => ({ ...c, name: e.target.value }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Full Company Name</label>
                        <input
                          type="text"
                          value={activeCompany.fullName}
                          onChange={(e) =>
                            updateActiveCompany((c) => ({
                              ...c,
                              fullName: e.target.value,
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <ImageUploadField
                          label="Logo Perusahaan"
                          value={activeCompany.logo}
                          folder="logos"
                          previewClassName="w-14 h-14 rounded-lg object-contain bg-white p-1"
                          onUploaded={(logo) =>
                            updateActiveCompany((c) => ({ ...c, logo }))
                          }
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className={LABEL_CLASS}>Accent Color</label>
                        <select
                          value={activeCompany.accentColor}
                          onChange={(e) =>
                            updateActiveCompany((c) => ({
                              ...c,
                              accentColor: e.target.value as AccentColor,
                            }))
                          }
                          className={INPUT_CLASS}
                        >
                          {ACCENT_OPTIONS.map((color) => (
                            <option key={color} value={color}>
                              {color}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <LocalizedInputs
                      label="Tab Badge"
                      value={activeCompany.badge}
                      onChange={(badge) => updateActiveCompany((c) => ({ ...c, badge }))}
                    />
                    <LocalizedInputs
                      label="Role"
                      value={activeCompany.role}
                      onChange={(role) => updateActiveCompany((c) => ({ ...c, role }))}
                    />
                    <LocalizedInputs
                      label="Period"
                      value={activeCompany.period}
                      onChange={(period) =>
                        updateActiveCompany((c) => ({ ...c, period }))
                      }
                    />
                    <LocalizedInputs
                      label="Duration / Status Badge"
                      value={activeCompany.durationBadge}
                      onChange={(durationBadge) =>
                        updateActiveCompany((c) => ({ ...c, durationBadge }))
                      }
                    />
                    <LocalizedInputs
                      label="Development Environment (Opsional)"
                      value={activeCompany.devEnv ?? { en: "", jp: "" }}
                      multiline
                      onChange={(devEnv) =>
                        updateActiveCompany((c) => ({ ...c, devEnv }))
                      }
                    />

                    {/* Responsibilities */}
                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm">
                          Key Responsibilities ({activeCompany.responsibilities?.length ?? 0})
                        </h4>
                        <button
                          type="button"
                          onClick={() =>
                            updateActiveCompany((c) => ({
                              ...c,
                              responsibilities: [
                                ...(c.responsibilities ?? []),
                                { text: { en: "", jp: "" }, highlight: false },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded-lg"
                        >
                          <Plus size={13} /> Tambah Poin
                        </button>
                      </div>
                      {(activeCompany.responsibilities ?? []).map((resp, rIdx) => (
                        <div
                          key={rIdx}
                          className="rounded-xl border border-white/10 bg-neutral-950/60 p-3.5 space-y-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <label className="inline-flex items-center gap-2 text-xs text-amber-300 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={Boolean(resp.highlight)}
                                onChange={(e) =>
                                  updateActiveCompany((c) => ({
                                    ...c,
                                    responsibilities: (c.responsibilities ?? []).map(
                                      (r, i) =>
                                        i === rIdx
                                          ? { ...r, highlight: e.target.checked }
                                          : r
                                    ),
                                  }))
                                }
                              />
                              <Sparkles size={13} /> Highlight (Sparkle icon)
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                updateActiveCompany((c) => ({
                                  ...c,
                                  responsibilities: (c.responsibilities ?? []).filter(
                                    (_, i) => i !== rIdx
                                  ),
                                }))
                              }
                              className="text-rose-400 hover:text-rose-300"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <LocalizedInputs
                            label={`Responsibility #${rIdx + 1}`}
                            value={resp.text}
                            multiline
                            onChange={(text) =>
                              updateActiveCompany((c) => ({
                                ...c,
                                responsibilities: (c.responsibilities ?? []).map((r, i) =>
                                  i === rIdx ? { ...r, text } : r
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>

                    {/* Projects */}
                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm">
                          Projects & System Modules ({activeCompany.projects?.length ?? 0})
                        </h4>
                        <button
                          type="button"
                          onClick={() =>
                            updateActiveCompany((c) => ({
                              ...c,
                              projects: [
                                ...(c.projects ?? []),
                                { title: "New Project", desc: { en: "", jp: "" } },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded-lg"
                        >
                          <Plus size={13} /> Tambah Project
                        </button>
                      </div>
                      {(activeCompany.projects ?? []).map((proj, pIdx) => (
                        <div
                          key={pIdx}
                          className="rounded-xl border border-white/10 bg-neutral-950/60 p-3.5 space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <input
                              type="text"
                              value={proj.title}
                              placeholder="Project Title"
                              onChange={(e) =>
                                updateActiveCompany((c) => ({
                                  ...c,
                                  projects: (c.projects ?? []).map((pr, i) =>
                                    i === pIdx ? { ...pr, title: e.target.value } : pr
                                  ),
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateActiveCompany((c) => ({
                                  ...c,
                                  projects: (c.projects ?? []).filter(
                                    (_, i) => i !== pIdx
                                  ),
                                }))
                              }
                              className="text-rose-400 hover:text-rose-300 p-2"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <LocalizedInputs
                            label="Description"
                            value={proj.desc}
                            multiline
                            onChange={(desc) =>
                              updateActiveCompany((c) => ({
                                ...c,
                                projects: (c.projects ?? []).map((pr, i) =>
                                  i === pIdx ? { ...pr, desc } : pr
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: EDUCATION */}
          {activeTab === "education" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-b border-white/10 pb-3">
                Education
              </h2>
              <LocalizedInputs
                label="Section Title"
                value={data.education.sectionTitle}
                onChange={(sectionTitle) =>
                  updateData((p) => ({
                    ...p,
                    education: { ...p.education, sectionTitle },
                  }))
                }
              />
              <LocalizedInputs
                label="University"
                value={data.education.university}
                onChange={(university) =>
                  updateData((p) => ({
                    ...p,
                    education: { ...p.education, university },
                  }))
                }
              />
              <LocalizedInputs
                label="Degree"
                value={data.education.degree}
                onChange={(degree) =>
                  updateData((p) => ({
                    ...p,
                    education: { ...p.education, degree },
                  }))
                }
              />
              <LocalizedInputs
                label="Major Badge"
                value={data.education.majorBadge}
                onChange={(majorBadge) =>
                  updateData((p) => ({
                    ...p,
                    education: { ...p.education, majorBadge },
                  }))
                }
              />
              <LocalizedInputs
                label="Major Name"
                value={data.education.majorName}
                onChange={(majorName) =>
                  updateData((p) => ({
                    ...p,
                    education: { ...p.education, majorName },
                  }))
                }
              />
              <div>
                <label className={LABEL_CLASS}>Period</label>
                <input
                  type="text"
                  value={data.education.period}
                  onChange={(e) =>
                    updateData((p) => ({
                      ...p,
                      education: { ...p.education, period: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Highlights & Honors</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((p) => ({
                        ...p,
                        education: {
                          ...p.education,
                          highlights: [
                            ...p.education.highlights,
                            {
                              label: { en: "Honor:", jp: "受賞：" },
                              detail: { en: "", jp: "" },
                            },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-lg"
                  >
                    <Plus size={14} /> Tambah Highlight
                  </button>
                </div>

                {data.education.highlights.map((hl, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-neutral-900/40 p-4 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-neutral-400">
                        Highlight #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((p) => ({
                            ...p,
                            education: {
                              ...p.education,
                              highlights: p.education.highlights.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          }))
                        }
                        className="text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <LocalizedInputs
                      label="Bold Label"
                      value={hl.label}
                      onChange={(label) =>
                        updateData((p) => ({
                          ...p,
                          education: {
                            ...p.education,
                            highlights: p.education.highlights.map((item, i) =>
                              i === idx ? { ...item, label } : item
                            ),
                          },
                        }))
                      }
                    />
                    <LocalizedInputs
                      label="Detail"
                      value={hl.detail}
                      multiline
                      onChange={(detail) =>
                        updateData((p) => ({
                          ...p,
                          education: {
                            ...p.education,
                            highlights: p.education.highlights.map((item, i) =>
                              i === idx ? { ...item, detail } : item
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SKILLS, LANGUAGES & CREED */}
          {activeTab === "skills" && (
            <div className="space-y-8">
              {/* Technical Skills */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h2 className="text-xl font-bold">Technical Skills</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((p) => ({
                        ...p,
                        skills: [
                          ...p.skills,
                          { name: "", level: 80, type: "Intermediate" },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-lg"
                  >
                    <Plus size={14} /> Tambah Skill
                  </button>
                </div>

                {data.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-neutral-900/40 p-4 grid grid-cols-1 md:grid-cols-[1fr_140px_140px_auto] gap-3 items-center"
                  >
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          skills: p.skills.map((s, i) =>
                            i === idx ? { ...s, name: e.target.value } : s
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                    <select
                      value={skill.type}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          skills: p.skills.map((s, i) =>
                            i === idx
                              ? {
                                  ...s,
                                  type: e.target.value as
                                    | "Advanced"
                                    | "Intermediate"
                                    | "Basic",
                                }
                              : s
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="Advanced">Advanced</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Basic">Basic</option>
                    </select>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={skill.level}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            skills: p.skills.map((s, i) =>
                              i === idx ? { ...s, level: Number(e.target.value) } : s
                            ),
                          }))
                        }
                        className="w-full"
                      />
                      <span className="text-xs font-mono w-9 text-right">
                        {skill.level}%
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((p) => ({
                          ...p,
                          skills: p.skills.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-rose-400 hover:text-rose-300 p-2"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Languages */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">Languages</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((p) => ({
                        ...p,
                        languages: [
                          ...p.languages,
                          {
                            name: { en: "", jp: "" },
                            level: { en: "", jp: "" },
                            color: "blue",
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-lg"
                  >
                    <Plus size={14} /> Tambah Bahasa
                  </button>
                </div>

                {data.languages.map((langItem, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-neutral-900/40 p-4 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-neutral-400">
                        Language #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((p) => ({
                            ...p,
                            languages: p.languages.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <LocalizedInputs
                      label="Language Name"
                      value={langItem.name}
                      onChange={(name) =>
                        updateData((p) => ({
                          ...p,
                          languages: p.languages.map((item, i) =>
                            i === idx ? { ...item, name } : item
                          ),
                        }))
                      }
                    />
                    <LocalizedInputs
                      label="Proficiency Level"
                      value={langItem.level}
                      onChange={(level) =>
                        updateData((p) => ({
                          ...p,
                          languages: p.languages.map((item, i) =>
                            i === idx ? { ...item, level } : item
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>

              {/* Creed */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <h3 className="text-lg font-bold">Development Creed</h3>
                <LocalizedInputs
                  label="Creed Title"
                  value={data.creed.title}
                  onChange={(title) =>
                    updateData((p) => ({ ...p, creed: { ...p.creed, title } }))
                  }
                />
                <LocalizedInputs
                  label="Creed Body"
                  value={data.creed.body}
                  multiline
                  onChange={(body) =>
                    updateData((p) => ({ ...p, creed: { ...p.creed, body } }))
                  }
                />
              </div>
            </div>
          )}

          {/* TAB 5: CERTIFICATES */}
          {activeTab === "certificates" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="text-xl font-bold">
                  Certificates ({data.certificates.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateData((p) => ({
                      ...p,
                      certificates: [
                        ...p.certificates,
                        {
                          title: { en: "", jp: "" },
                          issuer: "",
                          date: "",
                          color: "from-blue-500/20 to-indigo-500/20",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-lg"
                >
                  <Plus size={14} /> Tambah Sertifikat
                </button>
              </div>

              {data.certificates.map((cert, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-neutral-900/40 p-4 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-neutral-400">
                      Certificate #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((p) => ({
                          ...p,
                          certificates: p.certificates.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <LocalizedInputs
                    label="Title"
                    value={cert.title}
                    onChange={(title) =>
                      updateData((p) => ({
                        ...p,
                        certificates: p.certificates.map((c, i) =>
                          i === idx ? { ...c, title } : c
                        ),
                      }))
                    }
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Issuer</label>
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            certificates: p.certificates.map((c, i) =>
                              i === idx ? { ...c, issuer: e.target.value } : c
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Date</label>
                      <input
                        type="text"
                        value={cert.date}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            certificates: p.certificates.map((c, i) =>
                              i === idx ? { ...c, date: e.target.value } : c
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 6: AWARDS GALLERY */}
          {activeTab === "gallery" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="text-xl font-bold">
                  Awards Gallery ({data.gallery.items.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateData((p) => ({
                      ...p,
                      gallery: {
                        ...p.gallery,
                        items: [
                          ...p.gallery.items,
                          {
                            src: "",
                            title: { en: "", jp: "" },
                            issuer: { en: "", jp: "" },
                            color: "from-amber-500/20 to-yellow-500/20",
                            orientation: "landscape",
                          },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-lg"
                >
                  <Plus size={14} /> Tambah Item Galeri
                </button>
              </div>

              <LocalizedInputs
                label="Section Title"
                value={data.gallery.sectionTitle}
                onChange={(sectionTitle) =>
                  updateData((p) => ({
                    ...p,
                    gallery: { ...p.gallery, sectionTitle },
                  }))
                }
              />
              <LocalizedInputs
                label="Section Subtitle"
                value={data.gallery.sectionSubtitle}
                multiline
                onChange={(sectionSubtitle) =>
                  updateData((p) => ({
                    ...p,
                    gallery: { ...p.gallery, sectionSubtitle },
                  }))
                }
              />

              <div className="space-y-4 pt-3 border-t border-white/10">
                {data.gallery.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-neutral-900/40 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-mono text-neutral-400">
                        Gallery #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((p) => ({
                            ...p,
                            gallery: {
                              ...p.gallery,
                              items: p.gallery.items.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <ImageUploadField
                      label="Gambar Sertifikat / Award"
                      value={item.src}
                      folder="gallery"
                      previewClassName={
                        item.orientation === "portrait"
                          ? "w-14 h-20 rounded-lg object-cover"
                          : "w-24 h-16 rounded-lg object-cover"
                      }
                      onUploaded={(src, detectedOrientation) =>
                        updateData((p) => ({
                          ...p,
                          gallery: {
                            ...p.gallery,
                            items: p.gallery.items.map((g, i) =>
                              i === idx
                                ? {
                                    ...g,
                                    src,
                                    orientation:
                                      detectedOrientation ?? g.orientation ?? "landscape",
                                  }
                                : g
                            ),
                          },
                        }))
                      }
                    />

                    <div>
                      <span className={LABEL_CLASS}>Orientasi Gambar</span>
                      <div className="inline-flex rounded-xl border border-white/10 bg-neutral-950/70 p-1 gap-1">
                        {(["landscape", "portrait"] as const).map((mode) => {
                          const selected = (item.orientation ?? "landscape") === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() =>
                                updateData((p) => ({
                                  ...p,
                                  gallery: {
                                    ...p.gallery,
                                    items: p.gallery.items.map((g, i) =>
                                      i === idx ? { ...g, orientation: mode } : g
                                    ),
                                  },
                                }))
                              }
                              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
                                selected
                                  ? "bg-blue-600 text-white shadow"
                                  : "text-neutral-400 hover:text-white"
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <LocalizedInputs
                      label="Title"
                      value={item.title}
                      placeholderEn="e.g. JLPT N3 Proficiency Certificate"
                      placeholderJp="例: 日本語能力試験 N3 合格証明書"
                      onChange={(title) =>
                        updateData((p) => ({
                          ...p,
                          gallery: {
                            ...p.gallery,
                            items: p.gallery.items.map((g, i) =>
                              i === idx ? { ...g, title } : g
                            ),
                          },
                        }))
                      }
                    />
                    <LocalizedInputs
                      label="Issuer"
                      value={item.issuer}
                      placeholderEn="e.g. The Japan Foundation"
                      placeholderJp="例: 国際交流基金"
                      onChange={(issuer) =>
                        updateData((p) => ({
                          ...p,
                          gallery: {
                            ...p.gallery,
                            items: p.gallery.items.map((g, i) =>
                              i === idx ? { ...g, issuer } : g
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: RAW JSON */}
          {activeTab === "json" && (
            <div className="space-y-4">
              <div className="border-b border-white/10 pb-3">
                <h2 className="text-xl font-bold">Raw JSON Editor</h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Edit langsung struktur JSON portfolio. Perubahan di sini otomatis
                  sinkron ke semua tab form di atas.
                </p>
              </div>
              {jsonError && (
                <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-3.5 py-2 text-xs text-rose-300 font-mono">
                  {jsonError}
                </div>
              )}
              <textarea
                rows={26}
                value={rawJson}
                onChange={(e) => handleRawJsonChange(e.target.value)}
                spellCheck={false}
                className="w-full rounded-xl bg-neutral-950 border border-white/10 p-4 text-xs font-mono text-neutral-200 focus:outline-none focus:border-blue-500/60"
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
