import AdminEditor from "@/components/AdminEditor";
import AdminLogin from "@/components/AdminLogin";
import { isAdminAuthConfigured, isAdminAuthenticated } from "@/lib/admin-auth";
import { getFreshPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Panel | David Steven Portfolio",
  description: "Kelola konten portfolio yang tersimpan di Vercel Blob.",
};

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLogin isConfigured={isAdminAuthConfigured()} />;
  }

  const { data, source } = await getFreshPortfolioData();
  return <AdminEditor initialData={data} initialSource={source} />;
}
