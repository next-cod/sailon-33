import { ResponsiveLanding } from "@/components/responsive/ResponsiveLanding";
import { SaleonChat } from "@/components/layout/SaleonChat";
import { pageMetadata, PageSchema } from "@/lib/seo";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <SaleonChat>
        <ResponsiveLanding />
      </SaleonChat>
      <PageSchema page="home" />
    </>
  );
}
