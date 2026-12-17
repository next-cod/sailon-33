import { pageMetadata, PageSchema } from "@/lib/seo";

export const metadata = pageMetadata("contacts");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PageSchema page="contacts" />
    </>
  );
}
