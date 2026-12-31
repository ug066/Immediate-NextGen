export type LeadLocation = { hostname: string; href: string };

export function buildLeadPayload(input: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: LeadLocation;
}) {
  return {
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    phone: input.phone,
    offerName: "ImmediateNextGen-Site",
    offerWebsite: input.location.hostname,
    custom1: input.location.hostname,
    custom2: input.location.href,
    custom3: "a",
  };
}
