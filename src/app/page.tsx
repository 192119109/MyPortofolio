import Hero from "@/components/Hero";
import { getCachedPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getCachedPortfolioData();

  return (
    <div className="relative isolate w-screen h-screen lg:w-[96vw] lg:h-[94vh] lg:max-w-[96%] lg:max-h-[94%] flex justify-center items-center lg:mx-auto lg:my-auto lg:rounded-[2.5rem] lg:shadow-[0_25px_60px_-10px_rgba(0,0,0,0.6)] lg:mt-6 overflow-hidden">
      <Hero data={data} />
    </div>
  );
}
