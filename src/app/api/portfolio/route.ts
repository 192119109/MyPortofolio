import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getDefaultPortfolioData,
  getFreshPortfolioData,
  PORTFOLIO_CACHE_TAG,
  savePortfolioToBlob,
} from "@/lib/portfolio";
import type { PortfolioData } from "@/types/portfolio";

export const dynamic = "force-dynamic";

function validatePortfolioData(data: PortfolioData): string[] {
  const errors: string[] = [];

  if (!data.profile?.name?.en?.trim()) errors.push("Profile: Nama (EN) wajib diisi.");
  if (!data.profile?.role?.en?.trim()) errors.push("Profile: Role (EN) wajib diisi.");
  if (!data.profile?.bio?.en?.trim()) errors.push("Profile: Bio (EN) wajib diisi.");
  if (!data.profile?.email?.trim()) errors.push("Profile: Email wajib diisi.");
  if (!data.profile?.avatar?.trim()) errors.push("Profile: Foto profil wajib diupload.");

  data.workHistory?.companies?.forEach((c, idx) => {
    const label = `Work Experience #${idx + 1}`;
    if (!c.name?.trim()) errors.push(`${label}: Short Name wajib diisi.`);
    if (!c.fullName?.trim()) errors.push(`${label}: Full Company Name wajib diisi.`);
    if (!c.logo?.trim()) errors.push(`${label}: Logo perusahaan wajib diupload.`);
  });

  data.certificates?.forEach((cert, idx) => {
    const label = `Certificate #${idx + 1}`;
    if (!cert.title?.en?.trim()) errors.push(`${label}: Title (EN) wajib diisi.`);
    if (!cert.issuer?.trim()) errors.push(`${label}: Issuer wajib diisi.`);
    if (!cert.date?.trim()) errors.push(`${label}: Date wajib diisi.`);
  });

  data.skills?.forEach((skill, idx) => {
    if (!skill.name?.trim()) errors.push(`Skill #${idx + 1}: Nama skill wajib diisi.`);
  });

  data.languages?.forEach((item, idx) => {
    if (!item.name?.en?.trim()) errors.push(`Language #${idx + 1}: Nama bahasa (EN) wajib diisi.`);
    if (!item.level?.en?.trim()) errors.push(`Language #${idx + 1}: Level (EN) wajib diisi.`);
  });

  data.gallery?.items?.forEach((item, idx) => {
    const label = `Gallery #${idx + 1}`;
    if (!item.src?.trim()) errors.push(`${label}: Gambar award wajib diupload.`);
    if (!item.title?.en?.trim()) errors.push(`${label}: Title (EN) wajib diisi.`);
    if (!item.issuer?.en?.trim()) errors.push(`${label}: Issuer (EN) wajib diisi.`);
  });

  return errors;
}

export async function GET() {
  try {
    const result = await getFreshPortfolioData();
    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to load portfolio data:", error);
    return NextResponse.json(
      { error: "Gagal memuat data portfolio." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "Unauthorized. Silakan login admin terlebih dahulu." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      data?: PortfolioData;
      reset?: boolean;
    };

    const payload = body.reset ? getDefaultPortfolioData() : body.data;
    if (!payload || !payload.profile || !payload.workHistory) {
      return NextResponse.json(
        { error: "Format data portfolio tidak valid." },
        { status: 400 }
      );
    }

    if (!body.reset) {
      const validationErrors = validatePortfolioData(payload);
      if (validationErrors.length > 0) {
        return NextResponse.json(
          {
            error: `Data belum lengkap: ${validationErrors[0]}`,
            errors: validationErrors,
          },
          { status: 400 }
        );
      }
    }

    const blob = await savePortfolioToBlob(payload);

    // Immediate cache invalidation (expire: 0) so changes appear right away
    revalidateTag(PORTFOLIO_CACHE_TAG, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/admin");

    return NextResponse.json({
      ok: true,
      url: blob.url,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Failed to save portfolio data:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Gagal menyimpan data portfolio ke Vercel Blob.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
