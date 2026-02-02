export interface SponsorApplication {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  website?: string;
  message?: string;
  agreeToTerms: boolean;
}
