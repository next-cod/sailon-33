import { notFound } from "next/navigation";
import { LocalizedLegalPage } from "@/components/LocalizedLegalPage";
import { documents } from "@/content/documents";
import { pageMetadata, PageSchema } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(documents).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getDocumentSlug({ params }: Props) {
  const { slug } = await params;
  if (!Object.hasOwn(documents, slug)) notFound();
  return slug as keyof typeof documents;
}

export async function generateMetadata(props: Props) {
  return pageMetadata(await getDocumentSlug(props));
}

export default async function LegalPage(props: Props) {
  const slug = await getDocumentSlug(props);
  return (
    <>
      <LocalizedLegalPage document={documents[slug]} />
      <PageSchema page={slug} />
    </>
  );
}
