"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ApplianceKey } from "@/types";

interface ContactContextValue {
  activeAppliance: ApplianceKey | null;
  customWhatsappMessage: string | null;
  setActiveAppliance: (appliance: ApplianceKey | null) => void;
  setCustomWhatsappMessage: (message: string | null) => void;
}

const ContactContext = createContext<ContactContextValue | null>(null);

export function ContactContextProvider({ children }: { children: ReactNode }) {
  const [activeAppliance, setActiveApplianceState] =
    useState<ApplianceKey | null>(null);
  const [customWhatsappMessage, setCustomWhatsappMessageState] = useState<
    string | null
  >(null);

  const setActiveAppliance = useCallback((appliance: ApplianceKey | null) => {
    setActiveApplianceState(appliance);
  }, []);

  const setCustomWhatsappMessage = useCallback((message: string | null) => {
    setCustomWhatsappMessageState(message);
  }, []);

  const value = useMemo(
    () => ({
      activeAppliance,
      customWhatsappMessage,
      setActiveAppliance,
      setCustomWhatsappMessage,
    }),
    [
      activeAppliance,
      customWhatsappMessage,
      setActiveAppliance,
      setCustomWhatsappMessage,
    ]
  );

  return (
    <ContactContext.Provider value={value}>
      {children}
    </ContactContext.Provider>
  );
}

export function useContactContext(): ContactContextValue {
  const ctx = useContext(ContactContext);
  if (!ctx) {
    throw new Error(
      "useContactContext must be used within a ContactContextProvider"
    );
  }
  return ctx;
}
