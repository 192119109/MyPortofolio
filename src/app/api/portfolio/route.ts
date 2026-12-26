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

    const blob = await savePortfolioToBlob(payload);

    revalidateTag(PORTFOLIO_CACHE_TAG, "max");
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
