import { Suspense } from "react";
import ServicePage, { serviceMetadata, serviceStaticParams } from "@/components/ServicePage";

type Props = { params: Promise<{ service: string }> };

export const generateStaticParams = () => serviceStaticParams("courses");

export async function generateMetadata({ params }: Props) {
  return serviceMetadata("courses", (await params).service);
}

async function Service({ params }: Props) {
  return <ServicePage section="courses" slug={(await params).service} />;
}

// Reading `params` happens inside Suspense, as the cacheComponents setup requires.
export default function Page({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <Service params={params} />
    </Suspense>
  );
}
