import { ServicePage, serviceMetadata } from "@/components/sections/ServicePage";

export const metadata = serviceMetadata("refrigerator");

export default function Page() {
  return <ServicePage appliance="refrigerator" />;
}
