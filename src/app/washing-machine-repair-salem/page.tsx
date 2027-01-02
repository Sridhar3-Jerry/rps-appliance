import { ServicePage, serviceMetadata } from "@/components/sections/ServicePage";

export const metadata = serviceMetadata("washing-machine");

export default function Page() {
  return <ServicePage appliance="washing-machine" />;
}
