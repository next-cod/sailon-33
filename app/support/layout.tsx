import { pageMetadata, PageSchema } from "@/lib/seo";

export const metadata = pageMetadata("support");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PageSchema page="support" />
    </>
  );
}
