export const PROPERTY_TYPES = ['House', 'Apartment', 'Condo', 'Townhouse'] as const;
export const PROPERTY_STATUSES = ['vacant', 'occupied', 'maintenance'] as const;

export interface PropertyInput {
  agentId: string;
  address: string;
  type: (typeof PROPERTY_TYPES)[number];
  bedrooms: number;
  bathrooms: number;
  rentAmount: number;
  status: (typeof PROPERTY_STATUSES)[number];
}

export interface Property extends PropertyInput {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}
