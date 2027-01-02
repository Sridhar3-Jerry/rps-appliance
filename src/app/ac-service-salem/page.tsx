import { ServicePage, serviceMetadata } from "@/components/sections/ServicePage";

export const metadata = serviceMetadata("ac");

export default function Page() {
  return <ServicePage appliance="ac" />;
}
