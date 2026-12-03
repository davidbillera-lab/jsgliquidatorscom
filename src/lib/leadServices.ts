export const LEAD_SERVICES = [
  "Estate cleanout",
  "Estate sale / auction",
  "Consignment (items to sell)",
  "Commercial liquidation",
  "Junk removal / hauling",
  "Other",
] as const;
export type LeadService = (typeof LEAD_SERVICES)[number];
