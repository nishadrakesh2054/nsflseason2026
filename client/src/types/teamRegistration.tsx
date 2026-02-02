export interface SchoolRegistration {
    schoolName: string;
    clubName?: string;
    schoolAddress: string;
    cityDistrict: string;
  
    contactFullName: string;
    contactDesignation: string;
    contactPrimaryNumber: string;
    contactAlternateNumber?: string;
    contactEmail: string;
    agreeToRules: boolean;
    schoolLogo: File | null;
    proofOfSchoolId: File | null;
  }
  