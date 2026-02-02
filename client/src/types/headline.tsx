export interface Headline {
  id: string;
  text: string;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface HeadlineResponse {
  docs: Headline[];
  totalDocs: number;
  limit: number;
  page: number;
  totalPages: number;
}
