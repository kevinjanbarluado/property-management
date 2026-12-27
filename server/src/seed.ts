import { createAgent, createProperty } from './store.js';
import type { PropertyInput } from './types/property.js';

// Made-up people and addresses, so the app has something to show on first run
const people = [
  ['Maria', 'Santos', '+63 917 555 0101'],
  ['Jose', 'Reyes', '+63 918 555 0102'],
  ['Andrea', 'Peña', '+63 919 555 0103'],
  ['Paolo', 'Cruz', '+63 920 555 0104'],
];

type Row = [number, string, PropertyInput['type'], number, number, number, PropertyInput['status']];

const homes: Row[] = [
  [0, '24 Mabini Street, Makati', 'House', 3, 2, 45000, 'occupied'],
  [1, '108 Kalayaan Avenue, Quezon City', 'Apartment', 2, 1, 22000, 'vacant'],
  [0, '7 Acacia Lane, Mandaluyong', 'Townhouse', 3, 2.5, 38000, 'occupied'],
  [0, '51B Rizal Street, Pasig', 'Apartment', 1, 1, 16500, 'occupied'],
  [3, '330 Osmeña Boulevard, Cebu City', 'Condo', 2, 2, 31000, 'maintenance'],
  [1, '19 Sampaguita Street, Marikina', 'House', 4, 3, 40000, 'occupied'],
  [2, '66 Shaw Boulevard, Mandaluyong', 'Condo', 1, 1, 27000, 'vacant'],
  [3, '12 Lapu-Lapu Street, Davao City', 'House', 3, 2, 26000, 'occupied'],
  [0, '205 Ayala Avenue, Makati', 'Condo', 2, 2, 58000, 'occupied'],
  [1, '83 Maginhawa Street, Quezon City', 'Townhouse', 3, 2, 34000, 'vacant'],
  [1, '4 Session Road, Baguio', 'Apartment', 2, 1, 19000, 'maintenance'],
  [0, '147 Katipunan Avenue, Quezon City', 'Condo', 1, 1, 24500, 'occupied'],
];

export const seed = (): void => {
  const agentIds = people.map(([firstName, lastName, mobileNumber]) => {
    const email = `${firstName}.${lastName}@example.com`.toLowerCase().replace('ñ', 'n');
    return createAgent({ firstName, lastName, email, mobileNumber }).id;
  });
  for (const [agent, address, type, bedrooms, bathrooms, rentAmount, status] of homes) {
    createProperty({ agentId: agentIds[agent], address, type, bedrooms, bathrooms, rentAmount, status });
  }
};
