export const inquiryTypeLabel: Record<string, string> = {
  GENERAL: "General", PROPOSAL: "Proposal", PARTNERSHIP: "Partnership", DIASPORA: "Diaspora", AI_DEMO: "AI demo", PORTAL_WAITLIST: "Portal waitlist", NETWORK_SIGNUP: "Network signup",
};

export const inquiryStatusLabel: Record<string, string> = {
  NEW: "New", CONTACTED: "Contacted", QUALIFIED: "Qualified", PROPOSAL_SENT: "Proposal sent", WON: "Won", CLOSED: "Closed",
};

export const inquiryStatusTone: Record<string, "green" | "grey" | "amber" | "blue" | "red" | "dark"> = {
  NEW: "amber", CONTACTED: "blue", QUALIFIED: "blue", PROPOSAL_SENT: "dark", WON: "green", CLOSED: "grey",
};

export const bookingStatusLabel: Record<string, string> = { REQUESTED: "Requested", CONFIRMED: "Confirmed", COMPLETED: "Completed", CANCELLED: "Cancelled" };
export const bookingStatusTone: Record<string, "green" | "grey" | "amber" | "blue" | "red" | "dark"> = { REQUESTED: "amber", CONFIRMED: "green", COMPLETED: "dark", CANCELLED: "grey" };

export const projectStatusLabel: Record<string, string> = { COMPLETED: "Completed", ONGOING: "In Progress", PROPOSED: "Planned" };

export const fmtDate = (d: Date | string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(d));
